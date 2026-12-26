(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Va="172",dh=0,Tc=1,fh=2,ou=1,au=2,Yn=3,Nn=0,Zt=1,Ot=2,gi=0,os=1,Ac=2,Rc=3,Cc=4,ph=5,Li=100,mh=101,gh=102,_h=103,xh=104,vh=200,yh=201,Mh=202,wh=203,jo=204,$o=205,Sh=206,bh=207,Eh=208,Th=209,Ah=210,Rh=211,Ch=212,Ph=213,Ih=214,Ko=0,Jo=1,Zo=2,us=3,Qo=4,ea=5,ta=6,na=7,cu=0,Dh=1,Lh=2,_i=0,Nh=1,Uh=2,Fh=3,lu=4,Oh=5,Bh=6,kh=7,Pc="attached",zh="detached",uu=300,hs=301,ds=302,ia=303,sa=304,Zr=306,on=1e3,In=1001,Gr=1002,Qt=1003,hu=1004,zs=1005,un=1006,Dr=1007,Zn=1008,ii=1009,du=1010,fu=1011,qs=1012,Wa=1013,Bi=1014,bn=1015,Qs=1016,Xa=1017,qa=1018,fs=1020,pu=35902,mu=1021,gu=1022,gn=1023,_u=1024,xu=1025,as=1026,ps=1027,Ya=1028,ja=1029,vu=1030,$a=1031,Ka=1033,Lr=33776,Nr=33777,Ur=33778,Fr=33779,ra=35840,oa=35841,aa=35842,ca=35843,la=36196,ua=37492,ha=37496,da=37808,fa=37809,pa=37810,ma=37811,ga=37812,_a=37813,xa=37814,va=37815,ya=37816,Ma=37817,wa=37818,Sa=37819,ba=37820,Ea=37821,Or=36492,Ta=36494,Aa=36495,yu=36283,Ra=36284,Ca=36285,Pa=36286,Ys=2300,js=2301,oo=2302,Ic=2400,Dc=2401,Lc=2402,Hh=2500,Gh=0,Mu=1,Ia=2,Vh=3200,Wh=3201,wu=0,Xh=1,Jn="",mt="srgb",tn="srgb-linear",Vr="linear",gt="srgb",Gi=7680,Nc=519,qh=512,Yh=513,jh=514,Su=515,$h=516,Kh=517,Jh=518,Zh=519,Da=35044,Qh=35048,Uc="300 es",Qn=2e3,Wr=2001;class Ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fc=1234567;const Gs=Math.PI/180,ms=180/Math.PI;function Tn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[s&255]+qt[s>>8&255]+qt[s>>16&255]+qt[s>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function Ja(s,e){return(s%e+e)%e}function ed(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function td(s,e,t){return s!==e?(t-s)/(e-s):0}function Vs(s,e,t){return(1-t)*s+t*e}function nd(s,e,t,n){return Vs(s,e,1-Math.exp(-t*n))}function id(s,e=1){return e-Math.abs(Ja(s,e*2)-e)}function sd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function od(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ad(s,e){return s+Math.random()*(e-s)}function cd(s){return s*(.5-Math.random())}function ld(s){s!==void 0&&(Fc=s);let e=Fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ud(s){return s*Gs}function hd(s){return s*ms}function dd(s){return(s&s-1)===0&&s!==0}function fd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function md(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),h=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*h,a*l);break;case"YXY":s.set(c*h,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function dt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ui={DEG2RAD:Gs,RAD2DEG:ms,generateUUID:Tn,clamp:Qe,euclideanModulo:Ja,mapLinear:ed,inverseLerp:td,lerp:Vs,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:od,randFloat:ad,randFloatSpread:cd,seededRandom:ld,degToRad:ud,radToDeg:hd,isPowerOfTwo:dd,ceilPowerOfTwo:fd,floorPowerOfTwo:pd,setQuaternionFromProperEuler:md,normalize:dt,denormalize:wn};class Ye{constructor(e=0,t=0){Ye.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ke{constructor(e,t,n,i,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],m=n[8],_=i[0],g=i[3],p=i[6],S=i[1],M=i[4],y=i[7],T=i[2],w=i[5],E=i[8];return r[0]=o*_+a*S+c*T,r[3]=o*g+a*M+c*w,r[6]=o*p+a*y+c*E,r[1]=l*_+u*S+d*T,r[4]=l*g+u*M+d*w,r[7]=l*p+u*y+d*E,r[2]=f*_+h*S+m*T,r[5]=f*g+h*M+m*w,r[8]=f*p+h*y+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,h=l*r-o*c,m=t*d+n*f+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=h*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ao.makeScale(e,t)),this}rotate(e){return this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new Ke;function bu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gd(){const s=$s("canvas");return s.style.display="block",s}const Oc={};function is(s){s in Oc||(Oc[s]=!0,console.warn(s))}function _d(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xd(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Bc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){const s={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?Vr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[tn]:{primaries:e,whitePoint:n,transfer:Vr,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),s}const it=yd();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Vi;class Md{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=$s("canvas")),Vi.width=e.width,Vi.height=e.height;const n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let wd=0;class Eu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(co(i[o].image)):r.push(co(i[o]))}else r=co(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function co(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Md.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sd=0;class kt extends Ss{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=In,i=In,r=un,o=Zn,a=gn,c=ii,l=kt.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Tn(),this.name="",this.source=new Eu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=uu;kt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(h+1)/2,T=(p+1)/2,w=(u+f)/4,E=(d+_)/4,C=(m+g)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=E/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=C/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=C/r),this.set(n,i,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-_)/S,this.z=(f-u)/S,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bd extends Ss{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Eu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends bd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Tu extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Mi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3];const f=r[o+0],h=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=_;return}if(d!==_||c!==f||l!==h||u!==m){let g=1-a;const p=c*f+l*h+u*m+d*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*S);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}const y=a*S;if(c=c*g+f*y,l=l*g+h*y,u=u*g+m*y,d=d*g+_*y,g===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[o],f=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+u*d+c*h-l*f,e[t+1]=c*m+u*f+l*d-a*h,e[t+2]=l*m+u*h+a*f-c*d,e[t+3]=u*m-a*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),d=a(r/2),f=c(n/2),h=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"YZX":this._x=f*u*d+l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d-f*h*m;break;case"XZY":this._x=f*u*d-l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-i)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+l)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=i+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new N,zc=new Mi;class An{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),or.subVectors(this.max,Cs),Wi.subVectors(e.a,Cs),Xi.subVectors(e.b,Cs),qi.subVectors(e.c,Cs),oi.subVectors(Xi,Wi),ai.subVectors(qi,Xi),bi.subVectors(Wi,qi);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-bi.z,bi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,bi.z,0,-bi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-bi.y,bi.x,0];return!uo(t,Wi,Xi,qi,or)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,Wi,Xi,qi,or))?!1:(ar.crossVectors(oi,ai),t=[ar.x,ar.y,ar.z],uo(t,Wi,Xi,qi,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hn=[new N,new N,new N,new N,new N,new N,new N,new N],vn=new N,rr=new An,Wi=new N,Xi=new N,qi=new N,oi=new N,ai=new N,bi=new N,Cs=new N,or=new N,ar=new N,Ei=new N;function uo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ei.fromArray(s,r);const a=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),c=e.dot(Ei),l=t.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Td=new An,Ps=new N,ho=new N;class On{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Td.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);const t=Ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(ho)),this.expandByPoint(Ps.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new N,fo=new N,cr=new N,ci=new N,po=new N,lr=new N,mo=new N;class Qr{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){fo.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(fo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(cr),a=ci.dot(this.direction),c=-ci.dot(cr),l=ci.lengthSq(),u=Math.abs(1-o*o);let d,f,h,m;if(u>0)if(d=o*c-a,f=o*a-c,m=r*u,d>=0)if(f>=-m)if(f<=m){const _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(fo).addScaledVector(cr,f),h}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,r){po.subVectors(t,e),lr.subVectors(n,e),mo.crossVectors(po,lr);let o=this.direction.dot(mo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);const c=a*this.direction.dot(lr.crossVectors(ci,lr));if(c<0)return null;const l=a*this.direction.dot(po.cross(ci));if(l<0||c+l>o)return null;const u=-a*ci.dot(mo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,i,r,o,a,c,l,u,d,f,h,m,_,g){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,d,f,h,m,_,g)}set(e,t,n,i,r,o,a,c,l,u,d,f,h,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),o=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=o*u,h=o*d,m=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+m*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=m+h*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,h=c*d,m=l*u,_=l*d;t[0]=f+_*a,t[4]=m*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,h=c*d,m=l*u,_=l*d;t[0]=f-_*a,t[4]=-o*d,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,h=o*d,m=a*u,_=a*d;t[0]=c*u,t[4]=m*l-h,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=h*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,h=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-f*d,t[8]=m*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+m,t[10]=f-_*d}else if(e.order==="XZY"){const f=o*c,h=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=o*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ad,e,Rd)}lookAt(e,t,n){const i=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),li.crossVectors(n,cn),li.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),li.crossVectors(n,cn)),li.normalize(),ur.crossVectors(cn,li),i[0]=li.x,i[4]=ur.x,i[8]=cn.x,i[1]=li.y,i[5]=ur.y,i[9]=cn.y,i[2]=li.z,i[6]=ur.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],M=n[7],y=n[11],T=n[15],w=i[0],E=i[4],C=i[8],x=i[12],v=i[1],I=i[5],U=i[9],D=i[13],B=i[2],W=i[6],k=i[10],$=i[14],F=i[3],Z=i[7],oe=i[11],ae=i[15];return r[0]=o*w+a*v+c*B+l*F,r[4]=o*E+a*I+c*W+l*Z,r[8]=o*C+a*U+c*k+l*oe,r[12]=o*x+a*D+c*$+l*ae,r[1]=u*w+d*v+f*B+h*F,r[5]=u*E+d*I+f*W+h*Z,r[9]=u*C+d*U+f*k+h*oe,r[13]=u*x+d*D+f*$+h*ae,r[2]=m*w+_*v+g*B+p*F,r[6]=m*E+_*I+g*W+p*Z,r[10]=m*C+_*U+g*k+p*oe,r[14]=m*x+_*D+g*$+p*ae,r[3]=S*w+M*v+y*B+T*F,r[7]=S*E+M*I+y*W+T*Z,r[11]=S*C+M*U+y*k+T*oe,r[15]=S*x+M*D+y*$+T*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*h-n*c*h)+_*(+t*c*h-t*l*f+r*o*f-i*o*h+i*l*u-r*c*u)+g*(+t*l*d-t*a*h-r*o*d+n*o*h+r*a*u-n*l*u)+p*(-i*a*u-t*c*d+t*a*f+i*o*d-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],_=e[13],g=e[14],p=e[15],S=d*g*l-_*f*l+_*c*h-a*g*h-d*c*p+a*f*p,M=m*f*l-u*g*l-m*c*h+o*g*h+u*c*p-o*f*p,y=u*_*l-m*d*l+m*a*h-o*_*h-u*a*p+o*d*p,T=m*d*c-u*_*c-m*a*f+o*_*f+u*a*g-o*d*g,w=t*S+n*M+i*y+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=S*E,e[1]=(_*f*r-d*g*r-_*i*h+n*g*h+d*i*p-n*f*p)*E,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*p+n*c*p)*E,e[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*h-n*c*h)*E,e[4]=M*E,e[5]=(u*g*r-m*f*r+m*i*h-t*g*h-u*i*p+t*f*p)*E,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*E,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*h+t*c*h)*E,e[8]=y*E,e[9]=(m*d*r-u*_*r-m*n*h+t*_*h+u*n*p-t*d*p)*E,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*h-t*a*h)*E,e[12]=T*E,e[13]=(u*_*i-m*d*i+m*n*f-t*_*f-u*n*g+t*d*g)*E,e[14]=(m*a*i-o*_*i-m*n*c+t*_*c+o*n*g-t*a*g)*E,e[15]=(o*d*i-u*a*i+u*n*c-t*d*c-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,h=r*u,m=r*d,_=o*u,g=o*d,p=a*d,S=c*l,M=c*u,y=c*d,T=n.x,w=n.y,E=n.z;return i[0]=(1-(_+p))*T,i[1]=(h+y)*T,i[2]=(m-M)*T,i[3]=0,i[4]=(h-y)*w,i[5]=(1-(f+p))*w,i[6]=(g+S)*w,i[7]=0,i[8]=(m+M)*E,i[9]=(g-S)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Yi.set(i[0],i[1],i[2]).length();const o=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);const l=1/r,u=1/o,d=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Qn){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let h,m;if(a===Qn)h=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Wr)h=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Qn){const c=this.elements,l=1/(t-e),u=1/(n-i),d=1/(o-r),f=(t+e)*l,h=(n+i)*u;let m,_;if(a===Qn)m=(o+r)*d,_=-2*d;else if(a===Wr)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yi=new N,yn=new je,Ad=new N(0,0,0),Rd=new N(1,1,1),li=new N,ur=new N,cn=new N,Hc=new je,Gc=new Mi;class Un{constructor(e=0,t=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cd=0;const Vc=new N,ji=new Mi,Vn=new je,hr=new N,Is=new N,Pd=new N,Id=new Mi,Wc=new N(1,0,0),Xc=new N(0,1,0),qc=new N(0,0,1),Yc={type:"added"},Dd={type:"removed"},$i={type:"childadded",child:null},go={type:"childremoved",child:null};class wt extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new N,t=new Un,n=new Mi,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new Ke}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Is,hr,this.up):Vn.lookAt(hr,Is,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Vn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}wt.DEFAULT_UP=new N(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new N,Wn=new N,_o=new N,Xn=new N,Ki=new N,Ji=new N,jc=new N,xo=new N,vo=new N,yo=new N,Mo=new ct,wo=new ct,So=new ct;class Sn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Mn.subVectors(i,t),Wn.subVectors(n,t),_o.subVectors(e,t);const o=Mn.dot(Mn),a=Mn.dot(Wn),c=Mn.dot(_o),l=Wn.dot(Wn),u=Wn.dot(_o),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,h=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Mo.setScalar(0),wo.setScalar(0),So.setScalar(0),Mo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Mo,r.x),o.addScaledVector(wo,r.y),o.addScaledVector(So,r.z),o}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),Wn.subVectors(e,t),Mn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ki.subVectors(i,n),Ji.subVectors(r,n),xo.subVectors(e,n);const c=Ki.dot(xo),l=Ji.dot(xo);if(c<=0&&l<=0)return t.copy(n);vo.subVectors(e,i);const u=Ki.dot(vo),d=Ji.dot(vo);if(u>=0&&d<=u)return t.copy(i);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ki,o);yo.subVectors(e,r);const h=Ki.dot(yo),m=Ji.dot(yo);if(m>=0&&h<=m)return t.copy(r);const _=h*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ji,a);const g=u*m-h*d;if(g<=0&&d-u>=0&&h-m>=0)return jc.subVectors(r,i),a=(d-u)/(d-u+(h-m)),t.copy(i).addScaledVector(jc,a);const p=1/(g+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Ki,o).addScaledVector(Ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},dr={h:0,s:0,l:0};function bo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=it.workingColorSpace){if(e=Ja(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bo(o,r,e+1/3),this.g=bo(o,r,e),this.b=bo(o,r,e-1/3)}return it.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const n=Ru[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return it.fromWorkingColorSpace(Yt.copy(this),e),Math.round(Qe(Yt.r*255,0,255))*65536+Math.round(Qe(Yt.g*255,0,255))*256+Math.round(Qe(Yt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Yt.copy(this),t);const n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=mt){it.fromWorkingColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,i=Yt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(dr);const n=Vs(ui.h,dr.h,t),i=Vs(ui.s,dr.s,t),r=Vs(ui.l,dr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new ge;ge.NAMES=Ru;let Ld=0;class Dn extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=os,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=$o,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Mt extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new N,fr=new Ye;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Da,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Da&&(e.usage=this.usage),e}}class Cu extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pu extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class vt extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Nd=0;const pn=new je,Eo=new wt,Zi=new N,ln=new An,Ds=new An,Gt=new N;class St extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bu(e)?Pu:Cu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(ln.min,Ds.min),ln.expandByPoint(Gt),Gt.addVectors(ln.max,Ds.max),ln.expandByPoint(Gt)):(ln.expandByPoint(Ds.min),ln.expandByPoint(Ds.max))}ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Gt.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(e,l),Gt.add(Zi)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new N,c[C]=new N;const l=new N,u=new N,d=new N,f=new Ye,h=new Ye,m=new Ye,_=new N,g=new N;function p(C,x,v){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,x),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,C),h.fromBufferAttribute(r,x),m.fromBufferAttribute(r,v),u.sub(l),d.sub(l),h.sub(f),m.sub(f);const I=1/(h.x*m.y-m.x*h.y);isFinite(I)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(I),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(I),a[C].add(_),a[x].add(_),a[v].add(_),c[C].add(g),c[x].add(g),c[v].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,x=S.length;C<x;++C){const v=S[C],I=v.start,U=v.count;for(let D=I,B=I+U;D<B;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new N,y=new N,T=new N,w=new N;function E(C){T.fromBufferAttribute(i,C),w.copy(T);const x=a[C];M.copy(x),M.sub(T.multiplyScalar(T.dot(x))).normalize(),y.crossVectors(w,x);const I=y.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,x=S.length;C<x;++C){const v=S[C],I=v.start,U=v.count;for(let D=I,B=I+U;D<B;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,d=new N;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let h=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?h=c[_]*a.data.stride+a.offset:h=c[_]*u;for(let p=0;p<u;p++)f[m++]=l[h++]}return new Lt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],h=e(f,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $c=new je,Ti=new Qr,pr=new On,Kc=new N,mr=new N,gr=new N,_r=new N,To=new N,xr=new N,Jc=new N,vr=new N;class P extends wt{constructor(e=new St,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],d=r[c];u!==0&&(To.fromBufferAttribute(d,e),o?xr.addScaledVector(To,u):xr.addScaledVector(To.sub(t),u))}t.add(xr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(pr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(pr,Kc)===null||Ti.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&($c.copy(r).invert(),Ti.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],S=Math.max(g.start,h.start),M=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let y=S,T=M;y<T;y+=3){const w=a.getX(y),E=a.getX(y+1),C=a.getX(y+2);i=yr(this,p,e,n,l,u,d,w,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let g=m,p=_;g<p;g+=3){const S=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);i=yr(this,o,e,n,l,u,d,S,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],S=Math.max(g.start,h.start),M=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let y=S,T=M;y<T;y+=3){const w=y,E=y+1,C=y+2;i=yr(this,p,e,n,l,u,d,w,E,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),_=Math.min(c.count,h.start+h.count);for(let g=m,p=_;g<p;g+=3){const S=g,M=g+1,y=g+2;i=yr(this,o,e,n,l,u,d,S,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Ud(s,e,t,n,i,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Nn,a),c===null)return null;vr.copy(a),vr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(vr);return l<t.near||l>t.far?null:{distance:l,point:vr.clone(),object:s}}function yr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,mr),s.getVertexPosition(c,gr),s.getVertexPosition(l,_r);const u=Ud(s,e,t,n,mr,gr,_r,Jc);if(u){const d=new N;Sn.getBarycoord(Jc,mr,gr,_r,d),i&&(u.uv=Sn.getInterpolatedAttribute(i,a,c,l,d,new Ye)),r&&(u.uv1=Sn.getInterpolatedAttribute(r,a,c,l,d,new Ye)),o&&(u.normal=Sn.getInterpolatedAttribute(o,a,c,l,d,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};Sn.getNormal(mr,gr,_r,f.normal),u.face=f,u.barycoord=d}return u}class X extends St{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],d=[];let f=0,h=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function m(_,g,p,S,M,y,T,w,E,C,x){const v=y/E,I=T/C,U=y/2,D=T/2,B=w/2,W=E+1,k=C+1;let $=0,F=0;const Z=new N;for(let oe=0;oe<k;oe++){const ae=oe*I-D;for(let Ae=0;Ae<W;Ae++){const Be=Ae*v-U;Z[_]=Be*S,Z[g]=ae*M,Z[p]=B,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=w>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(Ae/E),d.push(1-oe/C),$+=1}}for(let oe=0;oe<C;oe++)for(let ae=0;ae<E;ae++){const Ae=f+ae+W*oe,Be=f+ae+W*(oe+1),Q=f+(ae+1)+W*(oe+1),O=f+(ae+1)+W*oe;c.push(Ae,Be,O),c.push(Be,Q,O),F+=6}a.addGroup(h,F,x),h+=F,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new X(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Kt(s){const e={};for(let t=0;t<s.length;t++){const n=gs(s[t]);for(const i in n)e[i]=n[i]}return e}function Fd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Iu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Od={clone:gs,merge:Kt};var Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Du extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new N,Zc=new Ye,Qc=new Ye;class Jt extends Du{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Zc,Qc),t.subVectors(Qc,Zc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,es=1;class zd extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Jt(Qi,es,e,t);i.layers=this.layers,this.add(i);const r=new Jt(Qi,es,e,t);r.layers=this.layers,this.add(r);const o=new Jt(Qi,es,e,t);o.layers=this.layers,this.add(o);const a=new Jt(Qi,es,e,t);a.layers=this.layers,this.add(a);const c=new Jt(Qi,es,e,t);c.layers=this.layers,this.add(c);const l=new Jt(Qi,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Lu extends kt{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hd extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Lu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new X(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:gi});r.uniforms.tEquirect.value=t;const o=new P(i,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=un),new zd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Za{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new Za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Gd extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Vd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $t=new N;class Qa{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),i=dt(i,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const el=new N,tl=new ct,nl=new ct,Wd=new N,il=new je,Mr=new N,Ao=new On,sl=new je,Ro=new Qr;class Xd extends P{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pc,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mr),this.boundingBox.expandByPoint(Mr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mr),this.boundingSphere.expandByPoint(Mr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),e.ray.intersectsSphere(Ao)!==!1&&(sl.copy(i).invert(),Ro.copy(e.ray).applyMatrix4(sl),!(this.boundingBox!==null&&Ro.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ro)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;tl.fromBufferAttribute(i.attributes.skinIndex,e),nl.fromBufferAttribute(i.attributes.skinWeight,e),el.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=nl.getComponent(r);if(o!==0){const a=tl.getComponent(r);il.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Wd.copy(el).applyMatrix4(il),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Nu extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Uu extends kt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Qt,u=Qt,d,f){super(null,o,a,c,l,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rl=new je,qd=new je;class ec{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:qd;rl.multiplyMatrices(a,t[r]),rl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ec(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Uu(t,e,e,gn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Nu),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class La extends Lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ts=new je,ol=new je,wr=[],al=new An,Yd=new je,Ls=new P,Ns=new On;class Fu extends P{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new La(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),al.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(al)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Ns.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ts),ol.multiplyMatrices(n,ts),Ls.matrixWorld=ol,Ls.raycast(e,wr);for(let o=0,a=wr.length;o<a;o++){const c=wr[o];c.instanceId=r,c.object=this,t.push(c)}wr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new La(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uu(new Float32Array(i*this.count),i,this.count,Ya,bn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Co=new N,jd=new N,$d=new Ke;class Ii{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Co.subVectors(n,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Co),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$d.getNormalMatrix(e),i=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new On,Sr=new N;class tc{constructor(e=new Ii,t=new Ii,n=new Ii,i=new Ii,r=new Ii,o=new Ii){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],h=i[8],m=i[9],_=i[10],g=i[11],p=i[12],S=i[13],M=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,g-h,y-p).normalize(),n[1].setComponents(c+r,f+l,g+h,y+p).normalize(),n[2].setComponents(c+o,f+u,g+m,y+S).normalize(),n[3].setComponents(c-o,f-u,g-m,y-S).normalize(),n[4].setComponents(c-a,f-d,g-_,y-M).normalize(),t===Qn)n[5].setComponents(c+a,f+d,g+_,y+M).normalize();else if(t===Wr)n[5].setComponents(a,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Sr.x=i.normal.x>0?e.max.x:e.min.x,Sr.y=i.normal.y>0?e.max.y:e.min.y,Sr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zi extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xr=new N,qr=new N,cl=new je,Us=new Qr,br=new On,Po=new N,ll=new N;class si extends wt{constructor(e=new St,t=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xr.fromBufferAttribute(t,i-1),qr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xr.distanceTo(qr);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;cl.copy(i).invert(),Us.copy(e.ray).applyMatrix4(cl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=h,g=m-1;_<g;_+=l){const p=u.getX(_),S=u.getX(_+1),M=Er(this,e,Us,c,p,S);M&&t.push(M)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(h),p=Er(this,e,Us,c,_,g);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=h,g=m-1;_<g;_+=l){const p=Er(this,e,Us,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=Er(this,e,Us,c,m-1,h);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Er(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Xr.fromBufferAttribute(o,i),qr.fromBufferAttribute(o,r),t.distanceSqToSegment(Xr,qr,Po,ll)>n)return;Po.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Po);if(!(c<e.near||c>e.far))return{distance:c,point:ll.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ul=new N,hl=new N;class Kd extends si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ul.fromBufferAttribute(t,i),hl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ul.distanceTo(hl);e.setAttribute("lineDistance",new vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jd extends si{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Yr extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dl=new je,Na=new Qr,Tr=new On,Ar=new N;class Ua extends wt{constructor(e=new St,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(i),Tr.radius+=r,e.ray.intersectsSphere(Tr)===!1)return;dl.copy(i).invert(),Na.copy(e.ray).applyMatrix4(dl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let m=f,_=h;m<_;m++){const g=l.getX(m);Ar.fromBufferAttribute(d,g),fl(Ar,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let m=f,_=h;m<_;m++)Ar.fromBufferAttribute(d,m),fl(Ar,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fl(s,e,t,n,i,r,o){const a=Na.distanceSqToPoint(s);if(a<t){const c=new N;Na.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Oe extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ri extends kt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ou extends kt{constructor(e,t,n,i,r,o,a,c,l,u=as){if(u!==as&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===as&&(n=Bi),n===void 0&&u===ps&&(n=fs),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=c!==void 0?c:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Zd{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,h=(o-u)/f;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ye:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new N,i=[],r=[],o=[],a=new N,c=new je;for(let h=0;h<=e;h++){const m=h/e;i[h]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Qe(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,m))}o[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(Qe(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],h*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Qd(s,e){const t=1-s;return t*t*e}function ef(s,e){return 2*(1-s)*s*e}function tf(s,e){return s*s*e}function Io(s,e,t,n){return Qd(s,e)+ef(s,t)+tf(s,n)}class nf extends Zd{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,i.x,r.x,o.x),Io(e,i.y,r.y,o.y),Io(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eo extends St{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new N,u=new Ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const h=n+d/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ce extends St{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],d=[],f=[],h=[];let m=0;const _=[],g=n/2;let p=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(h,2));function S(){const y=new N,T=new N;let w=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const x=[],v=C/r,I=v*(t-e)+e;for(let U=0;U<=i;U++){const D=U/i,B=D*c+a,W=Math.sin(B),k=Math.cos(B);T.x=I*W,T.y=-v*n+g,T.z=I*k,d.push(T.x,T.y,T.z),y.set(W,E,k).normalize(),f.push(y.x,y.y,y.z),h.push(D,1-v),x.push(m++)}_.push(x)}for(let C=0;C<i;C++)for(let x=0;x<r;x++){const v=_[x][C],I=_[x+1][C],U=_[x+1][C+1],D=_[x][C+1];(e>0||x!==0)&&(u.push(v,I,D),w+=3),(t>0||x!==r-1)&&(u.push(I,U,D),w+=3)}l.addGroup(p,w,0),p+=w}function M(y){const T=m,w=new Ye,E=new N;let C=0;const x=y===!0?e:t,v=y===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,g*v,0),f.push(0,v,0),h.push(.5,.5),m++;const I=m;for(let U=0;U<=i;U++){const B=U/i*c+a,W=Math.cos(B),k=Math.sin(B);E.x=x*k,E.y=g*v,E.z=x*W,d.push(E.x,E.y,E.z),f.push(0,v,0),w.x=W*.5+.5,w.y=k*.5*v+.5,h.push(w.x,w.y),m++}for(let U=0;U<i;U++){const D=T+U,B=I+U;y===!0?u.push(B,B+1,D):u.push(B+1,B,D),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ce(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class It extends Ce{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new It(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class to extends St{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const M=new N,y=new N,T=new N;for(let w=0;w<t.length;w+=3)h(t[w+0],M),h(t[w+1],y),h(t[w+2],T),c(M,y,T,S)}function c(S,M,y,T){const w=T+1,E=[];for(let C=0;C<=w;C++){E[C]=[];const x=S.clone().lerp(y,C/w),v=M.clone().lerp(y,C/w),I=w-C;for(let U=0;U<=I;U++)U===0&&C===w?E[C][U]=x:E[C][U]=x.clone().lerp(v,U/I)}for(let C=0;C<w;C++)for(let x=0;x<2*(w-C)-1;x++){const v=Math.floor(x/2);x%2===0?(f(E[C][v+1]),f(E[C+1][v]),f(E[C][v])):(f(E[C][v+1]),f(E[C+1][v+1]),f(E[C+1][v]))}}function l(S){const M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(S),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){const S=new N;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const y=g(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;o.push(y,1-T)}m(),d()}function d(){for(let S=0;S<o.length;S+=6){const M=o[S+0],y=o[S+2],T=o[S+4],w=Math.max(M,y,T),E=Math.min(M,y,T);w>.9&&E<.1&&(M<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),T<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function h(S,M){const y=S*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){const S=new N,M=new N,y=new N,T=new N,w=new Ye,E=new Ye,C=new Ye;for(let x=0,v=0;x<r.length;x+=9,v+=6){S.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),w.set(o[v+0],o[v+1]),E.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),T.copy(S).add(M).add(y).divideScalar(3);const I=g(T);_(w,v+0,S,I),_(E,v+2,M,I),_(C,v+4,y,I)}}function _(S,M,y,T){T<0&&S.x===1&&(o[M]=S.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new to(e.vertices,e.indices,e.radius,e.details)}}class nc extends to{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nc(e.radius,e.detail)}}class ic extends to{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ic(e.radius,e.detail)}}class xt extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,d=e/a,f=t/c,h=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const S=p*f-o;for(let M=0;M<l;M++){const y=M*d-r;m.push(y,-S,0),_.push(0,0,1),g.push(M/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const M=S+l*p,y=S+l*(p+1),T=S+1+l*(p+1),w=S+1+l*p;h.push(M,y,w),h.push(y,T,w)}this.setIndex(h),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xt(e.width,e.height,e.widthSegments,e.heightSegments)}}class sc extends St{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let d=e;const f=(t-e)/i,h=new N,m=new Ye;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,u.push(m.x,m.y)}d+=f}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const S=p+g,M=S,y=S+n+1,T=S+n+2,w=S+1;a.push(M,y,w),a.push(y,T,w)}}this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class rt extends St{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new N,f=new N,h=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const w=T/t;d.x=-e*Math.cos(i+w*r)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(i+w*r)*Math.sin(o+M*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(w+y,1-M),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const M=u[p][S+1],y=u[p][S],T=u[p+1][S],w=u[p+1][S+1];(p!==0||o>0)&&h.push(M,y,w),(p!==n-1||c<Math.PI)&&h.push(y,T,w)}this.setIndex(h),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xi extends St{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new N,d=new N,f=new N;for(let h=0;h<=n;h++)for(let m=0;m<=i;m++){const _=m/i*r,g=h/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=i;m++){const _=(i+1)*h+m-1,g=(i+1)*(h-1)+m-1,p=(i+1)*(h-1)+m,S=(i+1)*h+m;o.push(_,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class me extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bn extends me{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sf extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rf extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Rr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function of(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function af(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function pl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Bu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class er{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class cf extends er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dc:r=e,a=2*t-n;break;case Lc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dc:o=e,c=2*n-t;break;case Lc:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,S=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,M=(-1-h)*g+(1.5+h)*_+.5*m,y=h*g-h*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+S*o[l+T]+M*o[c+T]+y*o[d+T];return r}}class lf extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}}class uf extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class kn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&of(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===oo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const d=a*n,f=d-n,h=d+n;for(let m=0;m!==n;++m){const _=t[d+m];if(_!==t[f+m]||_!==t[h+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=js;class bs extends kn{constructor(e,t,n){super(e,t,n)}}bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ys;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class ku extends kn{}ku.prototype.ValueTypeName="color";class _s extends kn{}_s.prototype.ValueTypeName="number";class hf extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Mi.slerpFlat(r,0,o,l-a,o,l,c);return r}}class xs extends kn{InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}}xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Es extends kn{constructor(e,t,n){super(e,t,n)}}Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ys;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends kn{}vs.prototype.ValueTypeName="vector";class df{constructor(e="",t=-1,n=[],i=Hh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Tn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(pf(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=af(c);c=pl(c,1,u),l=pl(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _s(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const d=u[1];let f=i[d];f||(i[d]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,f,h,m,_){if(h.length!==0){const g=[],p=[];Bu(h,g,p,m),g.length!==0&&_.push(new d(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const f=l[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const h={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)h[f[m].morphTargets[_]]=-1;for(const _ in h){const g=[],p=[];for(let S=0;S!==f[m].morphTargets.length;++S){const M=f[m];g.push(M.time),p.push(M.morphTarget===_?1:0)}i.push(new _s(".morphTargetInfluence["+_+"]",g,p))}c=h.length*o}else{const h=".bones["+t[d].name+"]";n(vs,h+".position",f,"pos",i),n(xs,h+".quaternion",f,"rot",i),n(vs,h+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function ff(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return ku;case"quaternion":return xs;case"bool":case"boolean":return bs;case"string":return Es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function pf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ff(s.type);if(s.times===void 0){const t=[],n=[];Bu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class mf{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const h=l[d],m=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null}}}const gf=new mf;class Ts{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class _f extends Error{constructor(e,t){super(e),this.response=t}}class zu extends Ts{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:i});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=qn[e],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=f?parseInt(f):0,m=h!==0;let _=0;const g=new ReadableStream({start(p){S();function S(){d.read().then(({done:M,value:y})=>{if(M)p.close();else{_+=y.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:h});for(let w=0,E=u.length;w<E;w++){const C=u[w];C.onProgress&&C.onProgress(T)}p.enqueue(y),S()}},M=>{p.error(M)})}}});return new Response(g)}else throw new _f(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(f);return l.arrayBuffer().then(m=>h.decode(m))}}}).then(l=>{pi.add(e,l);const u=qn[e];delete qn[e];for(let d=0,f=u.length;d<f;d++){const h=u[d];h.onLoad&&h.onLoad(l)}}).catch(l=>{const u=qn[e];if(u===void 0)throw this.manager.itemError(e),l;delete qn[e];for(let d=0,f=u.length;d<f;d++){const h=u[d];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class xf extends Ts{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=$s("img");function c(){u(),pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){u(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Hu extends Ts{constructor(e){super(e)}load(e,t,n,i){const r=new kt,o=new xf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class tr extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class vf extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Do=new je,ml=new N,gl=new N;class rc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(ml),gl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gl),t.updateMatrixWorld(),Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class yf extends rc{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Mf extends tr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const _l=new je,Fs=new N,Lo=new N;class wf extends rc{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ye(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fs),Lo.copy(n.position),Lo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lo),n.updateMatrixWorld(),i.makeTranslation(-Fs.x,-Fs.y,-Fs.z),_l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l)}}class Ws extends tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class oc extends Du{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sf extends rc{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gu extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Sf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bf extends tr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Xs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ef extends Ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(e,c),r.manager.itemStart(e)}}class Tf extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const ac="\\[\\]\\.:\\/",Af=new RegExp("["+ac+"]","g"),cc="[^"+ac+"]",Rf="[^"+ac.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",cc),Pf=/(WCOD+)?/.source.replace("WCOD",Rf),If=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Lf=new RegExp("^"+Cf+Pf+If+Df+"$"),Nf=["material","materials","bones","map"];class Uf{constructor(e,t,n){const i=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ft{constructor(e,t,n){this.path=t,this.parsedPath=n||ft.parseTrackName(t),this.node=ft.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ft.Composite(e,t,n):new ft(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){const t=Lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ft.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ft.Composite=Uf;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function xl(s,e,t,n){const i=Ff(n);switch(t){case mu:return s*e;case _u:return s*e;case xu:return s*e*2;case Ya:return s*e/i.components*i.byteLength;case ja:return s*e/i.components*i.byteLength;case vu:return s*e*2/i.components*i.byteLength;case $a:return s*e*2/i.components*i.byteLength;case gu:return s*e*3/i.components*i.byteLength;case gn:return s*e*4/i.components*i.byteLength;case Ka:return s*e*4/i.components*i.byteLength;case Lr:case Nr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oa:case ca:return Math.max(s,16)*Math.max(e,8)/4;case ra:case aa:return Math.max(s,8)*Math.max(e,8)/2;case la:case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ma:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case va:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ya:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case wa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Or:case Ta:case Aa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yu:case Ra:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ca:case Pa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ff(s){switch(s){case ii:case du:return{byteLength:1,components:1};case qs:case fu:case Qs:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Bi:case Wa:case bn:return{byteLength:4,components:1};case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Va}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Va);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Of(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=s.SHORT;else if(l instanceof Uint32Array)h=s.UNSIGNED_INT;else if(l instanceof Int32Array)h=s.INT;else if(l instanceof Int8Array)h=s.BYTE;else if(l instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){const m=d[f],_=d[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){const _=d[h];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ap=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Fp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Op=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,wm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,e0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,t0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,r0=`#define PHONG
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
}`,o0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,a0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,l0=`#define TOON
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
}`,u0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Bf,alphahash_pars_fragment:kf,alphamap_fragment:zf,alphamap_pars_fragment:Hf,alphatest_fragment:Gf,alphatest_pars_fragment:Vf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:jf,beginnormal_vertex:$f,bsdfs:Kf,iridescence_fragment:Jf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:op,common:ap,cube_uv_reflection_fragment:cp,defaultnormal_vertex:lp,displacementmap_pars_vertex:up,displacementmap_vertex:hp,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:_p,envmap_pars_fragment:xp,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Pp,envmap_vertex:yp,fog_vertex:Mp,fog_pars_vertex:wp,fog_fragment:Sp,fog_pars_fragment:bp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Np,lights_physical_fragment:Up,lights_physical_pars_fragment:Fp,lights_fragment_begin:Op,lights_fragment_maps:Bp,lights_fragment_end:kp,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Vp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:jp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Kp,morphcolor_vertex:Jp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Qp,morphtarget_vertex:em,normal_fragment_begin:tm,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:lm,iridescence_pars_fragment:um,opaque_fragment:hm,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:ym,shadowmap_vertex:Mm,shadowmask_pars_fragment:wm,skinbase_vertex:Sm,skinning_pars_vertex:bm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:Dm,uv_pars_fragment:Lm,uv_pars_vertex:Nm,uv_vertex:Um,worldpos_vertex:Fm,background_vert:Om,background_frag:Bm,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Hm,cube_frag:Gm,depth_vert:Vm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:qm,equirect_vert:Ym,equirect_frag:jm,linedashed_vert:$m,linedashed_frag:Km,meshbasic_vert:Jm,meshbasic_frag:Zm,meshlambert_vert:Qm,meshlambert_frag:e0,meshmatcap_vert:t0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:o0,meshphysical_vert:a0,meshphysical_frag:c0,meshtoon_vert:l0,meshtoon_frag:u0,points_vert:h0,points_frag:d0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},Me={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Cn={basic:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Kt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Kt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Kt([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Kt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Kt([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Kt([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Kt([Me.common,Me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Kt([Me.lights,Me.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Cn.physical={uniforms:Kt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Cr={r:0,b:0,g:0},Ri=new Un,_0=new je;function x0(s,e,t,n,i,r,o){const a=new ge(0);let c=r===!0?0:1,l,u,d=null,f=0,h=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function _(M){let y=!1;const T=m(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,y){const T=m(y);T&&(T.isCubeTexture||T.mapping===Zr)?(u===void 0&&(u=new P(new X(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:gs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ri.copy(y.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(Ri)),u.material.toneMapped=it.getTransfer(T.colorSpace)!==gt,(d!==T||f!==T.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new P(new xt(2,2),new Fn({name:"BackgroundMaterial",uniforms:gs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,h=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(Cr,Iu(s)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:g,dispose:S}}function v0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(v,I,U,D,B){let W=!1;const k=d(D,U,I);r!==k&&(r=k,l(r.object)),W=h(v,D,U,B),W&&m(v,D,U,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(v,I,U,D),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function u(v){return s.deleteVertexArray(v)}function d(v,I,U){const D=U.wireframe===!0;let B=n[v.id];B===void 0&&(B={},n[v.id]=B);let W=B[I.id];W===void 0&&(W={},B[I.id]=W);let k=W[D];return k===void 0&&(k=f(c()),W[D]=k),k}function f(v){const I=[],U=[],D=[];for(let B=0;B<t;B++)I[B]=0,U[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:D,object:v,attributes:{},index:null}}function h(v,I,U,D){const B=r.attributes,W=I.attributes;let k=0;const $=U.getAttributes();for(const F in $)if($[F].location>=0){const oe=B[F];let ae=W[F];if(ae===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),oe===void 0||oe.attribute!==ae||ae&&oe.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function m(v,I,U,D){const B={},W=I.attributes;let k=0;const $=U.getAttributes();for(const F in $)if($[F].location>=0){let oe=W[F];oe===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(oe=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(oe=v.instanceColor));const ae={};ae.attribute=oe,oe&&oe.data&&(ae.data=oe.data),B[F]=ae,k++}r.attributes=B,r.attributesNum=k,r.index=D}function _(){const v=r.newAttributes;for(let I=0,U=v.length;I<U;I++)v[I]=0}function g(v){p(v,0)}function p(v,I){const U=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;U[v]=1,D[v]===0&&(s.enableVertexAttribArray(v),D[v]=1),B[v]!==I&&(s.vertexAttribDivisor(v,I),B[v]=I)}function S(){const v=r.newAttributes,I=r.enabledAttributes;for(let U=0,D=I.length;U<D;U++)I[U]!==v[U]&&(s.disableVertexAttribArray(U),I[U]=0)}function M(v,I,U,D,B,W,k){k===!0?s.vertexAttribIPointer(v,I,U,B,W):s.vertexAttribPointer(v,I,U,D,B,W)}function y(v,I,U,D){_();const B=D.attributes,W=U.getAttributes(),k=I.defaultAttributeValues;for(const $ in W){const F=W[$];if(F.location>=0){let Z=B[$];if(Z===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){const oe=Z.normalized,ae=Z.itemSize,Ae=e.get(Z);if(Ae===void 0)continue;const Be=Ae.buffer,Q=Ae.type,O=Ae.bytesPerElement,ee=Q===s.INT||Q===s.UNSIGNED_INT||Z.gpuType===Wa;if(Z.isInterleavedBufferAttribute){const q=Z.data,se=q.stride,fe=Z.offset;if(q.isInstancedInterleavedBuffer){for(let xe=0;xe<F.locationSize;xe++)p(F.location+xe,q.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let xe=0;xe<F.locationSize;xe++)g(F.location+xe);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let xe=0;xe<F.locationSize;xe++)M(F.location+xe,ae/F.locationSize,Q,oe,se*O,(fe+ae/F.locationSize*xe)*O,ee)}else{if(Z.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)p(F.location+q,Z.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let q=0;q<F.locationSize;q++)g(F.location+q);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let q=0;q<F.locationSize;q++)M(F.location+q,ae/F.locationSize,Q,oe,ae*O,ae/F.locationSize*q*O,ee)}}else if(k!==void 0){const oe=k[$];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(F.location,oe);break;case 3:s.vertexAttrib3fv(F.location,oe);break;case 4:s.vertexAttrib4fv(F.location,oe);break;default:s.vertexAttrib1fv(F.location,oe)}}}}S()}function T(){C();for(const v in n){const I=n[v];for(const U in I){const D=I[U];for(const B in D)u(D[B].object),delete D[B];delete I[U]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;const I=n[v.id];for(const U in I){const D=I[U];for(const B in D)u(D[B].object),delete D[B];delete I[U]}delete n[v.id]}function E(v){for(const I in n){const U=n[I];if(U[v.id]===void 0)continue;const D=U[v.id];for(const B in D)u(D[B].object),delete D[B];delete U[v.id]}}function C(){x(),o=!0,r!==i&&(r=i,l(r.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function y0(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let h=0;for(let m=0;m<d;m++)h+=u[m];t.update(h,n,1)}function c(l,u,d,f){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_]*f[_];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function M0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==gn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==bn&&!C)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function w0(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ii,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const S=r?0:n,M=S*4;let y=p.clippingState||null;c.value=y,y=u(m,f,M,h);for(let T=0;T!==M;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=h+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=h;M!==_;++M,y+=4)o.copy(d[M]).applyMatrix4(S,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function S0(s){let e=new WeakMap;function t(o,a){return a===ia?o.mapping=hs:a===sa&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ia||a===sa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Hd(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ss=4,vl=[.125,.215,.35,.446,.526,.582],Ni=20,No=new oc,yl=new ge;let Uo=null,Fo=0,Oo=0,Bo=!1;const Di=(1+Math.sqrt(5))/2,ns=1/Di,Ml=[new N(-Di,ns,0),new N(Di,ns,0),new N(-ns,0,Di),new N(ns,0,Di),new N(0,Di,-ns),new N(0,Di,ns),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class wl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Uo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,Fo,Oo),this._renderer.xr.enabled=Bo,e.scissorTest=!1,Pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Qs,format:gn,colorSpace:tn,depthBuffer:!1},i=Sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=E0(r,e,t)}return i}_compileMaterial(e){const t=new P(this._lodPlanes[0],e);this._renderer.compile(t,No)}_sceneToCubeUV(e,t,n,i){const a=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(yl),u.toneMapping=_i,u.autoClear=!1;const h=new Mt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new P(new X,h);let _=!1;const g=e.background;g?g.isColor&&(h.color.copy(g),e.background=null,_=!0):(h.color.copy(yl),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;Pr(i,S*M,p>2?M:0,M,M),u.setRenderTarget(i),_&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===hs||e.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new P(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Pr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,No)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ml[(i-r-1)%Ml.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new P(this._lodPlanes[i],l),f=l.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Ni-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Ni;g>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ni}`);const p=[];let S=0;for(let E=0;E<Ni;++E){const C=E/_,x=Math.exp(-C*C/2);p.push(x),E===0?S+=x:E<g&&(S+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const y=this._sizeLods[i],T=3*y*(i>M-ss?i-M+ss:0),w=4*(this._cubeSize-y);Pr(t,T,w,3*y,2*y),c.setRenderTarget(t),c.render(d,No)}}function b0(s){const e=[],t=[],n=[];let i=s;const r=s-ss+1+vl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ss?c=vl[o-s+ss-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*h),M=new Float32Array(g*m*h),y=new Float32Array(p*m*h);for(let w=0;w<h;w++){const E=w%3*2/3-1,C=w>2?0:-1,x=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(x,_*m*w),M.set(f,g*m*w);const v=[w,w,w,w,w,w];y.set(v,p*m*w)}const T=new St;T.setAttribute("position",new Lt(S,_)),T.setAttribute("uv",new Lt(M,g)),T.setAttribute("faceIndex",new Lt(y,p)),e.push(T),i>ss&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sl(s,e,t){const n=new ki(s,e,t);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function E0(s,e,t){const n=new Float32Array(Ni),i=new N(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function bl(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function El(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function lc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function T0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ia||c===sa,u=c===hs||c===ds;if(l||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new wl(s)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return l&&h&&h.height>0||u&&h&&i(h)?(t===null&&(t=new wl(s)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function A0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function R0(s,e,t,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const h=r.get(f);h&&(e.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const h in f)e.update(f[h],s.ARRAY_BUFFER)}function l(d){const f=[],h=d.index,m=d.attributes.position;let _=0;if(h!==null){const S=h.array;_=h.version;for(let M=0,y=S.length;M<y;M+=3){const T=S[M+0],w=S[M+1],E=S[M+2];f.push(T,w,w,E,E,T)}}else if(m!==void 0){const S=m.array;_=m.version;for(let M=0,y=S.length/3-1;M<y;M+=3){const T=M+0,w=M+1,E=M+2;f.push(T,w,w,E,E,T)}}else return;const g=new(bu(f)?Pu:Cu)(f,1);g.version=_;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){const f=r.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function C0(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){s.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,m){m!==0&&(s.drawElementsInstanced(n,h,r,f*o,m),t.update(h,n,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,n,1)}function d(f,h,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,h[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,f,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=h[S]*_[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function P0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function I0(s,e,t){const n=new WeakMap,i=new ct;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let v=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var h=v;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;m===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let T=a.attributes.position.count*y,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const E=new Float32Array(T*w*4*d),C=new Tu(E,T,w,d);C.type=bn,C.needsUpdate=!0;const x=y*4;for(let I=0;I<d;I++){const U=p[I],D=S[I],B=M[I],W=T*w*4*I;for(let k=0;k<U.count;k++){const $=k*x;m===!0&&(i.fromBufferAttribute(U,k),E[W+$+0]=i.x,E[W+$+1]=i.y,E[W+$+2]=i.z,E[W+$+3]=0),_===!0&&(i.fromBufferAttribute(D,k),E[W+$+4]=i.x,E[W+$+5]=i.y,E[W+$+6]=i.z,E[W+$+7]=0),g===!0&&(i.fromBufferAttribute(B,k),E[W+$+8]=i.x,E[W+$+9]=i.y,E[W+$+10]=i.z,E[W+$+11]=B.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new Ye(T,w)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function D0(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,d=e.get(c,u);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Wu=new kt,Tl=new Ou(1,1),Xu=new Tu,qu=new Ed,Yu=new Lu,Al=[],Rl=[],Cl=new Float32Array(16),Pl=new Float32Array(9),Il=new Float32Array(4);function As(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Al[i];if(r===void 0&&(r=new Float32Array(i),Al[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function zt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ht(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function no(s,e){let t=Rl[e];t===void 0&&(t=new Int32Array(e),Rl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function L0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function N0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2fv(this.addr,e),Ht(t,e)}}function U0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;s.uniform3fv(this.addr,e),Ht(t,e)}}function F0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4fv(this.addr,e),Ht(t,e)}}function O0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Il.set(n),s.uniformMatrix2fv(this.addr,!1,Il),Ht(t,n)}}function B0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Pl.set(n),s.uniformMatrix3fv(this.addr,!1,Pl),Ht(t,n)}}function k0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(zt(t,n))return;Cl.set(n),s.uniformMatrix4fv(this.addr,!1,Cl),Ht(t,n)}}function z0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function H0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2iv(this.addr,e),Ht(t,e)}}function G0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3iv(this.addr,e),Ht(t,e)}}function V0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4iv(this.addr,e),Ht(t,e)}}function W0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function X0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;s.uniform2uiv(this.addr,e),Ht(t,e)}}function q0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;s.uniform3uiv(this.addr,e),Ht(t,e)}}function Y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;s.uniform4uiv(this.addr,e),Ht(t,e)}}function j0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Tl.compareFunction=Su,r=Tl):r=Wu,t.setTexture2D(e||r,i)}function $0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||qu,i)}function K0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Yu,i)}function J0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xu,i)}function Z0(s){switch(s){case 5126:return L0;case 35664:return N0;case 35665:return U0;case 35666:return F0;case 35674:return O0;case 35675:return B0;case 35676:return k0;case 5124:case 35670:return z0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}function Q0(s,e){s.uniform1fv(this.addr,e)}function eg(s,e){const t=As(e,this.size,2);s.uniform2fv(this.addr,t)}function tg(s,e){const t=As(e,this.size,3);s.uniform3fv(this.addr,t)}function ng(s,e){const t=As(e,this.size,4);s.uniform4fv(this.addr,t)}function ig(s,e){const t=As(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sg(s,e){const t=As(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rg(s,e){const t=As(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function og(s,e){s.uniform1iv(this.addr,e)}function ag(s,e){s.uniform2iv(this.addr,e)}function cg(s,e){s.uniform3iv(this.addr,e)}function lg(s,e){s.uniform4iv(this.addr,e)}function ug(s,e){s.uniform1uiv(this.addr,e)}function hg(s,e){s.uniform2uiv(this.addr,e)}function dg(s,e){s.uniform3uiv(this.addr,e)}function fg(s,e){s.uniform4uiv(this.addr,e)}function pg(s,e,t){const n=this.cache,i=e.length,r=no(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Wu,r[o])}function mg(s,e,t){const n=this.cache,i=e.length,r=no(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||qu,r[o])}function gg(s,e,t){const n=this.cache,i=e.length,r=no(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Yu,r[o])}function _g(s,e,t){const n=this.cache,i=e.length,r=no(t,i);zt(n,r)||(s.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Xu,r[o])}function xg(s){switch(s){case 5126:return Q0;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return ig;case 35675:return sg;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return hg;case 36295:return dg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}class vg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}}class yg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xg(t.type)}}class Mg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function Dl(s,e){s.seq.push(e),s.map[e.id]=e}function wg(s,e,t){const n=s.name,i=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),o=ko.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Dl(t,l===void 0?new vg(a,s,e):new yg(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Mg(a),Dl(t,d)),t=d}}}class Br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);wg(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ll(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Sg=37297;let bg=0;function Eg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Nl=new Ke;function Tg(s){it._getMatrix(Nl,it.workingColorSpace,s);const e=`mat3( ${Nl.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(s)){case Vr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ul(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Eg(s.getShaderSource(e),o)}else return i}function Ag(s,e){const t=Tg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rg(s,e){let t;switch(e){case Nh:t="Linear";break;case Uh:t="Reinhard";break;case Fh:t="Cineon";break;case lu:t="ACESFilmic";break;case Bh:t="AgX";break;case kh:t="Neutral";break;case Oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new N;function Cg(){it.getLuminanceCoefficients(Ir);const s=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Ig(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Hs(s){return s!==""}function Fl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ol(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(s){return s.replace(Lg,Ug)}const Ng=new Map;function Ug(s,e){let t=Ze[e];if(t===void 0){const n=Ng.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fa(t)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(s){return s.replace(Fg,Og)}function Og(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kl(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Bg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===au?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function kg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case hs:case ds:e="ENVMAP_TYPE_CUBE";break;case Zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Hg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case cu:e="ENVMAP_BLENDING_MULTIPLY";break;case Dh:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function Gg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Vg(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Bg(t),l=kg(t),u=zg(t),d=Hg(t),f=Gg(t),h=Pg(t),m=Ig(r),_=i.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(g=[kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ze.tonemapping_pars_fragment:"",t.toneMapping!==_i?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),o=Fa(o),o=Fl(o,t),o=Ol(o,t),a=Fa(a),a=Fl(a,t),a=Ol(a,t),o=Bl(o),a=Bl(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+g+o,y=S+p+a,T=Ll(i,i.VERTEX_SHADER,M),w=Ll(i,i.FRAGMENT_SHADER,y);i.attachShader(_,T),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(I){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(T).trim(),B=i.getShaderInfoLog(w).trim();let W=!0,k=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,w);else{const $=Ul(i,T,"vertex"),F=Ul(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+$+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||B==="")&&(k=!1);k&&(I.diagnostics={runnable:W,programLog:U,vertexShader:{log:D,prefix:g},fragmentShader:{log:B,prefix:p}})}i.deleteShader(T),i.deleteShader(w),C=new Br(i,_),x=Dg(i,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Sg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new qg(e),t.set(e,n)),n}}class qg{constructor(e){this.id=Wg++,this.code=e,this.usedTimes=0}}function Yg(s,e,t,n,i,r,o){const a=new Au,c=new Xg,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let h=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,I,U,D){const B=U.fog,W=D.geometry,k=x.isMeshStandardMaterial?U.environment:null,$=(x.isMeshStandardMaterial?t:e).get(x.envMap||k),F=$&&$.mapping===Zr?$.image.height:null,Z=m[x.type];x.precision!==null&&(h=i.getMaxPrecision(x.precision),h!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=oe!==void 0?oe.length:0;let Ae=0;W.morphAttributes.position!==void 0&&(Ae=1),W.morphAttributes.normal!==void 0&&(Ae=2),W.morphAttributes.color!==void 0&&(Ae=3);let Be,Q,O,ee;if(Z){const ht=Cn[Z];Be=ht.vertexShader,Q=ht.fragmentShader}else Be=x.vertexShader,Q=x.fragmentShader,c.update(x),O=c.getVertexShaderID(x),ee=c.getFragmentShaderID(x);const q=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),fe=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,ue=!!x.map,_e=!!x.matcap,Le=!!$,L=!!x.aoMap,We=!!x.lightMap,ve=!!x.bumpMap,Ne=!!x.normalMap,we=!!x.displacementMap,Ue=!!x.emissiveMap,Y=!!x.metalnessMap,A=!!x.roughnessMap,b=x.anisotropy>0,G=x.clearcoat>0,K=x.dispersion>0,re=x.iridescence>0,te=x.sheen>0,de=x.transmission>0,ne=b&&!!x.anisotropyMap,le=G&&!!x.clearcoatMap,Fe=G&&!!x.clearcoatNormalMap,he=G&&!!x.clearcoatRoughnessMap,Ee=re&&!!x.iridescenceMap,ke=re&&!!x.iridescenceThicknessMap,Ve=te&&!!x.sheenColorMap,Ie=te&&!!x.sheenRoughnessMap,nt=!!x.specularMap,Je=!!x.specularColorMap,yt=!!x.specularIntensityMap,z=de&&!!x.transmissionMap,Se=de&&!!x.thicknessMap,ie=!!x.gradientMap,ce=!!x.alphaMap,Re=x.alphaTest>0,Te=!!x.alphaHash,$e=!!x.extensions;let At=_i;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(At=s.toneMapping);const Xt={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:Q,defines:x.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:fe,instancingColor:fe&&D.instanceColor!==null,instancingMorph:fe&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:tn,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:_e,envMap:Le,envMapMode:Le&&$.mapping,envMapCubeUVHeight:F,aoMap:L,lightMap:We,bumpMap:ve,normalMap:Ne,displacementMap:f&&we,emissiveMap:Ue,normalMapObjectSpace:Ne&&x.normalMapType===Xh,normalMapTangentSpace:Ne&&x.normalMapType===wu,metalnessMap:Y,roughnessMap:A,anisotropy:b,anisotropyMap:ne,clearcoat:G,clearcoatMap:le,clearcoatNormalMap:Fe,clearcoatRoughnessMap:he,dispersion:K,iridescence:re,iridescenceMap:Ee,iridescenceThicknessMap:ke,sheen:te,sheenColorMap:Ve,sheenRoughnessMap:Ie,specularMap:nt,specularColorMap:Je,specularIntensityMap:yt,transmission:de,transmissionMap:z,thicknessMap:Se,gradientMap:ie,opaque:x.transparent===!1&&x.blending===os&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:Re,alphaHash:Te,combine:x.combine,mapUv:ue&&_(x.map.channel),aoMapUv:L&&_(x.aoMap.channel),lightMapUv:We&&_(x.lightMap.channel),bumpMapUv:ve&&_(x.bumpMap.channel),normalMapUv:Ne&&_(x.normalMap.channel),displacementMapUv:we&&_(x.displacementMap.channel),emissiveMapUv:Ue&&_(x.emissiveMap.channel),metalnessMapUv:Y&&_(x.metalnessMap.channel),roughnessMapUv:A&&_(x.roughnessMap.channel),anisotropyMapUv:ne&&_(x.anisotropyMap.channel),clearcoatMapUv:le&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(x.sheenRoughnessMap.channel),specularMapUv:nt&&_(x.specularMap.channel),specularColorMapUv:Je&&_(x.specularColorMap.channel),specularIntensityMapUv:yt&&_(x.specularIntensityMap.channel),transmissionMapUv:z&&_(x.transmissionMap.channel),thicknessMapUv:Se&&_(x.thicknessMap.channel),alphaMapUv:ce&&_(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ne||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(ue||ce),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:se,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ot,flipSided:x.side===Zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function p(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)v.push(I),v.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(S(v,x),M(v,x),v.push(s.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function S(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function M(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){const v=m[x.type];let I;if(v){const U=Cn[v];I=Od.clone(U.uniforms)}else I=x.uniforms;return I}function T(x,v){let I;for(let U=0,D=u.length;U<D;U++){const B=u[U];if(B.cacheKey===v){I=B,++I.usedTimes;break}}return I===void 0&&(I=new Vg(s,v,x,r),u.push(I)),I}function w(x){if(--x.usedTimes===0){const v=u.indexOf(x);u[v]=u[u.length-1],u.pop(),x.destroy()}}function E(x){c.remove(x)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:C}}function jg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function $g(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function zl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Hl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,h,m,_,g){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},s[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),e++,p}function a(d,f,h,m,_,g){const p=o(d,f,h,m,_,g);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function c(d,f,h,m,_,g){const p=o(d,f,h,m,_,g);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||$g),n.length>1&&n.sort(f||zl),i.length>1&&i.sort(f||zl)}function u(){for(let d=e,f=s.length;d<f;d++){const h=s[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Kg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Hl,s.set(n,[o])):i>=r.length?(o=new Hl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Jg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ge};break;case"SpotLight":t={position:new N,direction:new N,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Zg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Qg=0;function e_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function t_(s){const e=new Jg,t=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new je,o=new je;function a(l){let u=0,d=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let h=0,m=0,_=0,g=0,p=0,S=0,M=0,y=0,T=0,w=0,E=0;l.sort(e_);for(let x=0,v=l.length;x<v;x++){const I=l[x],U=I.color,D=I.intensity,B=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*D,d+=U.g*D,f+=U.b*D;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],D);E++}else if(I.isDirectionalLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,F=t.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.directionalShadow[h]=F,n.directionalShadowMap[h]=W,n.directionalShadowMatrix[h]=I.shadow.matrix,S++}n.directional[h]=k,h++}else if(I.isSpotLight){const k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(U).multiplyScalar(D),k.distance=B,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[_]=k;const $=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,$.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,I.castShadow){const F=t.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=W,y++}_++}else if(I.isRectAreaLight){const k=e.get(I);k.color.copy(U).multiplyScalar(D),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=k,g++}else if(I.isPointLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const $=I.shadow,F=t.get(I);F.shadowIntensity=$.intensity,F.shadowBias=$.bias,F.shadowNormalBias=$.normalBias,F.shadowRadius=$.radius,F.shadowMapSize=$.mapSize,F.shadowCameraNear=$.camera.near,F.shadowCameraFar=$.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=k,m++}else if(I.isHemisphereLight){const k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(D),k.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==h||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=h,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=E,n.version=Qg++)}function c(l,u){let d=0,f=0,h=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const M=l[p];if(M.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(M.isSpotLight){const y=n.spot[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),h++}else if(M.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Gl(s){const e=new t_(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function n_(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Gl(s),e.set(i,[a])):r>=o.length?(a=new Gl(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function r_(s,e,t){let n=new tc;const i=new Ye,r=new Ye,o=new ct,a=new sf({depthPacking:Wh}),c=new rf,l={},u=t.maxTextureSize,d={[Nn]:Zt,[Zt]:Nn,[Ot]:Ot},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new St;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new P(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ou;let p=this.type;this.render=function(w,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const x=s.getRenderTarget(),v=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(gi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=p!==Yn&&this.type===Yn,B=p===Yn&&this.type!==Yn;for(let W=0,k=w.length;W<k;W++){const $=w[W],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);const Z=F.getFrameExtents();if(i.multiply(Z),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Z.x),i.x=r.x*Z.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Z.y),i.y=r.y*Z.y,F.mapSize.y=r.y)),F.map===null||D===!0||B===!0){const ae=this.type!==Yn?{minFilter:Qt,magFilter:Qt}:{};F.map!==null&&F.map.dispose(),F.map=new ki(i.x,i.y,ae),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const oe=F.getViewportCount();for(let ae=0;ae<oe;ae++){const Ae=F.getViewport(ae);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),U.viewport(o),F.updateMatrices($,ae),n=F.getFrustum(),y(E,C,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===Yn&&S(F,C),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(x,v,I)};function S(w,E){const C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ki(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,C,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,C,h,_,null)}function M(w,E,C,x){let v=null;const I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)v=I;else if(v=C.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=v.uuid,D=E.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let W=B[D];W===void 0&&(W=v.clone(),B[D]=W,E.addEventListener("dispose",T)),v=W}if(v.visible=E.visible,v.wireframe=E.wireframe,x===Yn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:d[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const U=s.properties.get(v);U.light=C}return v}function y(w,E,C,x,v){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Yn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const D=e.update(w),B=w.material;if(Array.isArray(B)){const W=D.groups;for(let k=0,$=W.length;k<$;k++){const F=W[k],Z=B[F.materialIndex];if(Z&&Z.visible){const oe=M(w,Z,x,v);w.onBeforeShadow(s,w,E,C,D,oe,F),s.renderBufferDirect(C,null,D,oe,w,F),w.onAfterShadow(s,w,E,C,D,oe,F)}}}else if(B.visible){const W=M(w,B,x,v);w.onBeforeShadow(s,w,E,C,D,W,null),s.renderBufferDirect(C,null,D,W,w,null),w.onAfterShadow(s,w,E,C,D,W,null)}}const U=w.children;for(let D=0,B=U.length;D<B;D++)y(U[D],E,C,x,v)}function T(w){w.target.removeEventListener("dispose",T);for(const C in l){const x=l[C],v=w.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const o_={[Ko]:Jo,[Zo]:ta,[Qo]:na,[us]:ea,[Jo]:Ko,[ta]:Zo,[na]:Qo,[ea]:us};function a_(s,e){function t(){let z=!1;const Se=new ct;let ie=null;const ce=new ct(0,0,0,0);return{setMask:function(Re){ie!==Re&&!z&&(s.colorMask(Re,Re,Re,Re),ie=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Te,$e,At,Xt){Xt===!0&&(Re*=At,Te*=At,$e*=At),Se.set(Re,Te,$e,At),ce.equals(Se)===!1&&(s.clearColor(Re,Te,$e,At),ce.copy(Se))},reset:function(){z=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let z=!1,Se=!1,ie=null,ce=null,Re=null;return{setReversed:function(Te){if(Se!==Te){const $e=e.get("EXT_clip_control");Se?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const At=Re;Re=null,this.setClear(At)}Se=Te},getReversed:function(){return Se},setTest:function(Te){Te?q(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(Te){ie!==Te&&!z&&(s.depthMask(Te),ie=Te)},setFunc:function(Te){if(Se&&(Te=o_[Te]),ce!==Te){switch(Te){case Ko:s.depthFunc(s.NEVER);break;case Jo:s.depthFunc(s.ALWAYS);break;case Zo:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case ea:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ce=Te}},setLocked:function(Te){z=Te},setClear:function(Te){Re!==Te&&(Se&&(Te=1-Te),s.clearDepth(Te),Re=Te)},reset:function(){z=!1,ie=null,ce=null,Re=null,Se=!1}}}function i(){let z=!1,Se=null,ie=null,ce=null,Re=null,Te=null,$e=null,At=null,Xt=null;return{setTest:function(ht){z||(ht?q(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(ht){Se!==ht&&!z&&(s.stencilMask(ht),Se=ht)},setFunc:function(ht,_n,zn){(ie!==ht||ce!==_n||Re!==zn)&&(s.stencilFunc(ht,_n,zn),ie=ht,ce=_n,Re=zn)},setOp:function(ht,_n,zn){(Te!==ht||$e!==_n||At!==zn)&&(s.stencilOp(ht,_n,zn),Te=ht,$e=_n,At=zn)},setLocked:function(ht){z=ht},setClear:function(ht){Xt!==ht&&(s.clearStencil(ht),Xt=ht)},reset:function(){z=!1,Se=null,ie=null,ce=null,Re=null,Te=null,$e=null,At=null,Xt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,h=[],m=null,_=!1,g=null,p=null,S=null,M=null,y=null,T=null,w=null,E=new ge(0,0,0),C=0,x=!1,v=null,I=null,U=null,D=null,B=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,$=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=$>=1):F.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=$>=2);let Z=null,oe={};const ae=s.getParameter(s.SCISSOR_BOX),Ae=s.getParameter(s.VIEWPORT),Be=new ct().fromArray(ae),Q=new ct().fromArray(Ae);function O(z,Se,ie,ce){const Re=new Uint8Array(4),Te=s.createTexture();s.bindTexture(z,Te),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<ie;$e++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(Se,0,s.RGBA,1,1,ce,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D(Se+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return Te}const ee={};ee[s.TEXTURE_2D]=O(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=O(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=O(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=O(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(us),ve(!1),Ne(Tc),q(s.CULL_FACE),L(gi);function q(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function se(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function fe(z,Se){return d[z]!==Se?(s.bindFramebuffer(z,Se),d[z]=Se,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Se),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Se),!0):!1}function xe(z,Se){let ie=h,ce=!1;if(z){ie=f.get(Se),ie===void 0&&(ie=[],f.set(Se,ie));const Re=z.textures;if(ie.length!==Re.length||ie[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,$e=Re.length;Te<$e;Te++)ie[Te]=s.COLOR_ATTACHMENT0+Te;ie.length=Re.length,ce=!0}}else ie[0]!==s.BACK&&(ie[0]=s.BACK,ce=!0);ce&&s.drawBuffers(ie)}function ue(z){return m!==z?(s.useProgram(z),m=z,!0):!1}const _e={[Li]:s.FUNC_ADD,[mh]:s.FUNC_SUBTRACT,[gh]:s.FUNC_REVERSE_SUBTRACT};_e[_h]=s.MIN,_e[xh]=s.MAX;const Le={[vh]:s.ZERO,[yh]:s.ONE,[Mh]:s.SRC_COLOR,[jo]:s.SRC_ALPHA,[Ah]:s.SRC_ALPHA_SATURATE,[Eh]:s.DST_COLOR,[Sh]:s.DST_ALPHA,[wh]:s.ONE_MINUS_SRC_COLOR,[$o]:s.ONE_MINUS_SRC_ALPHA,[Th]:s.ONE_MINUS_DST_COLOR,[bh]:s.ONE_MINUS_DST_ALPHA,[Rh]:s.CONSTANT_COLOR,[Ch]:s.ONE_MINUS_CONSTANT_COLOR,[Ph]:s.CONSTANT_ALPHA,[Ih]:s.ONE_MINUS_CONSTANT_ALPHA};function L(z,Se,ie,ce,Re,Te,$e,At,Xt,ht){if(z===gi){_===!0&&(se(s.BLEND),_=!1);return}if(_===!1&&(q(s.BLEND),_=!0),z!==ph){if(z!==g||ht!==x){if((p!==Li||y!==Li)&&(s.blendEquation(s.FUNC_ADD),p=Li,y=Li),ht)switch(z){case os:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ac:s.blendFunc(s.ONE,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case os:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ac:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,M=null,T=null,w=null,E.set(0,0,0),C=0,g=z,x=ht}return}Re=Re||Se,Te=Te||ie,$e=$e||ce,(Se!==p||Re!==y)&&(s.blendEquationSeparate(_e[Se],_e[Re]),p=Se,y=Re),(ie!==S||ce!==M||Te!==T||$e!==w)&&(s.blendFuncSeparate(Le[ie],Le[ce],Le[Te],Le[$e]),S=ie,M=ce,T=Te,w=$e),(At.equals(E)===!1||Xt!==C)&&(s.blendColor(At.r,At.g,At.b,Xt),E.copy(At),C=Xt),g=z,x=!1}function We(z,Se){z.side===Ot?se(s.CULL_FACE):q(s.CULL_FACE);let ie=z.side===Zt;Se&&(ie=!ie),ve(ie),z.blending===os&&z.transparent===!1?L(gi):L(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const ce=z.stencilWrite;a.setTest(ce),ce&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(z){v!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),v=z)}function Ne(z){z!==dh?(q(s.CULL_FACE),z!==I&&(z===Tc?s.cullFace(s.BACK):z===fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),I=z}function we(z){z!==U&&(k&&s.lineWidth(z),U=z)}function Ue(z,Se,ie){z?(q(s.POLYGON_OFFSET_FILL),(D!==Se||B!==ie)&&(s.polygonOffset(Se,ie),D=Se,B=ie)):se(s.POLYGON_OFFSET_FILL)}function Y(z){z?q(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function A(z){z===void 0&&(z=s.TEXTURE0+W-1),Z!==z&&(s.activeTexture(z),Z=z)}function b(z,Se,ie){ie===void 0&&(Z===null?ie=s.TEXTURE0+W-1:ie=Z);let ce=oe[ie];ce===void 0&&(ce={type:void 0,texture:void 0},oe[ie]=ce),(ce.type!==z||ce.texture!==Se)&&(Z!==ie&&(s.activeTexture(ie),Z=ie),s.bindTexture(z,Se||ee[z]),ce.type=z,ce.texture=Se)}function G(){const z=oe[Z];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(z){Be.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Be.copy(z))}function Ie(z){Q.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Q.copy(z))}function nt(z,Se){let ie=l.get(Se);ie===void 0&&(ie=new WeakMap,l.set(Se,ie));let ce=ie.get(z);ce===void 0&&(ce=s.getUniformBlockIndex(Se,z.name),ie.set(z,ce))}function Je(z,Se){const ce=l.get(Se).get(z);c.get(Se)!==ce&&(s.uniformBlockBinding(Se,ce,z.__bindingPointIndex),c.set(Se,ce))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Z=null,oe={},d={},f=new WeakMap,h=[],m=null,_=!1,g=null,p=null,S=null,M=null,y=null,T=null,w=null,E=new ge(0,0,0),C=0,x=!1,v=null,I=null,U=null,D=null,B=null,Be.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:se,bindFramebuffer:fe,drawBuffers:xe,useProgram:ue,setBlending:L,setMaterial:We,setFlipSided:ve,setCullFace:Ne,setLineWidth:we,setPolygonOffset:Ue,setScissorTest:Y,activeTexture:A,bindTexture:b,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:re,texImage2D:Ee,texImage3D:ke,updateUBOMapping:nt,uniformBlockBinding:Je,texStorage2D:Fe,texStorage3D:he,texSubImage2D:te,texSubImage3D:de,compressedTexSubImage2D:ne,compressedTexSubImage3D:le,scissor:Ve,viewport:Ie,reset:yt}}function c_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return h?new OffscreenCanvas(A,b):$s("canvas")}function _(A,b,G){let K=1;const re=Y(A);if((re.width>G||re.height>G)&&(K=G/Math.max(re.width,re.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const te=Math.floor(K*re.width),de=Math.floor(K*re.height);d===void 0&&(d=m(te,de));const ne=b?m(te,de):d;return ne.width=te,ne.height=de,ne.getContext("2d").drawImage(A,0,0,te,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+te+"x"+de+")."),ne}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,b,G,K,re=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te=b;if(b===s.RED&&(G===s.FLOAT&&(te=s.R32F),G===s.HALF_FLOAT&&(te=s.R16F),G===s.UNSIGNED_BYTE&&(te=s.R8)),b===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(te=s.R8UI),G===s.UNSIGNED_SHORT&&(te=s.R16UI),G===s.UNSIGNED_INT&&(te=s.R32UI),G===s.BYTE&&(te=s.R8I),G===s.SHORT&&(te=s.R16I),G===s.INT&&(te=s.R32I)),b===s.RG&&(G===s.FLOAT&&(te=s.RG32F),G===s.HALF_FLOAT&&(te=s.RG16F),G===s.UNSIGNED_BYTE&&(te=s.RG8)),b===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(te=s.RG8UI),G===s.UNSIGNED_SHORT&&(te=s.RG16UI),G===s.UNSIGNED_INT&&(te=s.RG32UI),G===s.BYTE&&(te=s.RG8I),G===s.SHORT&&(te=s.RG16I),G===s.INT&&(te=s.RG32I)),b===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(te=s.RGB8UI),G===s.UNSIGNED_SHORT&&(te=s.RGB16UI),G===s.UNSIGNED_INT&&(te=s.RGB32UI),G===s.BYTE&&(te=s.RGB8I),G===s.SHORT&&(te=s.RGB16I),G===s.INT&&(te=s.RGB32I)),b===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(te=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(te=s.RGBA16UI),G===s.UNSIGNED_INT&&(te=s.RGBA32UI),G===s.BYTE&&(te=s.RGBA8I),G===s.SHORT&&(te=s.RGBA16I),G===s.INT&&(te=s.RGBA32I)),b===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(te=s.RGB9_E5),b===s.RGBA){const de=re?Vr:it.getTransfer(K);G===s.FLOAT&&(te=s.RGBA32F),G===s.HALF_FLOAT&&(te=s.RGBA16F),G===s.UNSIGNED_BYTE&&(te=de===gt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(A,b){let G;return A?b===null||b===Bi||b===fs?G=s.DEPTH24_STENCIL8:b===bn?G=s.DEPTH32F_STENCIL8:b===qs&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bi||b===fs?G=s.DEPTH_COMPONENT24:b===bn?G=s.DEPTH_COMPONENT32F:b===qs&&(G=s.DEPTH_COMPONENT16),G}function T(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){const b=A.target;b.removeEventListener("dispose",w),C(b),b.isVideoTexture&&u.delete(b)}function E(A){const b=A.target;b.removeEventListener("dispose",E),v(b)}function C(A){const b=n.get(A);if(b.__webglInit===void 0)return;const G=A.source,K=f.get(G);if(K){const re=K[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&x(A),Object.keys(K).length===0&&f.delete(G)}n.remove(A)}function x(A){const b=n.get(A);s.deleteTexture(b.__webglTexture);const G=A.source,K=f.get(G);delete K[b.__cacheKey],o.memory.textures--}function v(A){const b=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let re=0;re<b.__webglFramebuffer[K].length;re++)s.deleteFramebuffer(b.__webglFramebuffer[K][re]);else s.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)s.deleteFramebuffer(b.__webglFramebuffer[K]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const G=A.textures;for(let K=0,re=G.length;K<re;K++){const te=n.get(G[K]);te.__webglTexture&&(s.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(A)}let I=0;function U(){I=0}function D(){const A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function B(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function W(A,b){const G=n.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(G,A,b);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+b)}function k(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Q(G,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+b)}function $(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Q(G,A,b);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+b)}function F(A,b){const G=n.get(A);if(A.version>0&&G.__version!==A.version){O(G,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+b)}const Z={[on]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[Gr]:s.MIRRORED_REPEAT},oe={[Qt]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[Dr]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},ae={[qh]:s.NEVER,[Zh]:s.ALWAYS,[Yh]:s.LESS,[Su]:s.LEQUAL,[jh]:s.EQUAL,[Jh]:s.GEQUAL,[$h]:s.GREATER,[Kh]:s.NOTEQUAL};function Ae(A,b){if(b.type===bn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===un||b.magFilter===Dr||b.magFilter===zs||b.magFilter===Zn||b.minFilter===un||b.minFilter===Dr||b.minFilter===zs||b.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Z[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Z[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Z[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,oe[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qt||b.minFilter!==zs&&b.minFilter!==Zn||b.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Be(A,b){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));const K=b.source;let re=f.get(K);re===void 0&&(re={},f.set(K,re));const te=B(b);if(te!==A.__cacheKey){re[te]===void 0&&(re[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),re[te].usedTimes++;const de=re[A.__cacheKey];de!==void 0&&(re[A.__cacheKey].usedTimes--,de.usedTimes===0&&x(b)),A.__cacheKey=te,A.__webglTexture=re[te].texture}return G}function Q(A,b,G){let K=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=s.TEXTURE_3D);const re=Be(A,b),te=b.source;t.bindTexture(K,A.__webglTexture,s.TEXTURE0+G);const de=n.get(te);if(te.version!==de.__version||re===!0){t.activeTexture(s.TEXTURE0+G);const ne=it.getPrimaries(it.workingColorSpace),le=b.colorSpace===Jn?null:it.getPrimaries(b.colorSpace),Fe=b.colorSpace===Jn||ne===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let he=_(b.image,!1,i.maxTextureSize);he=Ue(b,he);const Ee=r.convert(b.format,b.colorSpace),ke=r.convert(b.type);let Ve=M(b.internalFormat,Ee,ke,b.colorSpace,b.isVideoTexture);Ae(K,b);let Ie;const nt=b.mipmaps,Je=b.isVideoTexture!==!0,yt=de.__version===void 0||re===!0,z=te.dataReady,Se=T(b,he);if(b.isDepthTexture)Ve=y(b.format===ps,b.type),yt&&(Je?t.texStorage2D(s.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Ve,he.width,he.height,0,Ee,ke,null));else if(b.isDataTexture)if(nt.length>0){Je&&yt&&t.texStorage2D(s.TEXTURE_2D,Se,Ve,nt[0].width,nt[0].height);for(let ie=0,ce=nt.length;ie<ce;ie++)Ie=nt[ie],Je?z&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,Ee,ke,Ie.data):t.texImage2D(s.TEXTURE_2D,ie,Ve,Ie.width,Ie.height,0,Ee,ke,Ie.data);b.generateMipmaps=!1}else Je?(yt&&t.texStorage2D(s.TEXTURE_2D,Se,Ve,he.width,he.height),z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,Ee,ke,he.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,he.width,he.height,0,Ee,ke,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Je&&yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,Ve,nt[0].width,nt[0].height,he.depth);for(let ie=0,ce=nt.length;ie<ce;ie++)if(Ie=nt[ie],b.format!==gn)if(Ee!==null)if(Je){if(z)if(b.layerUpdates.size>0){const Re=xl(Ie.width,Ie.height,b.format,b.type);for(const Te of b.layerUpdates){const $e=Ie.data.subarray(Te*Re/Ie.data.BYTES_PER_ELEMENT,(Te+1)*Re/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,Te,Ie.width,Ie.height,1,Ee,$e)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,Ie.width,Ie.height,he.depth,Ee,Ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ie,Ve,Ie.width,Ie.height,he.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?z&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ie,0,0,0,Ie.width,Ie.height,he.depth,Ee,ke,Ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ie,Ve,Ie.width,Ie.height,he.depth,0,Ee,ke,Ie.data)}else{Je&&yt&&t.texStorage2D(s.TEXTURE_2D,Se,Ve,nt[0].width,nt[0].height);for(let ie=0,ce=nt.length;ie<ce;ie++)Ie=nt[ie],b.format!==gn?Ee!==null?Je?z&&t.compressedTexSubImage2D(s.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,Ee,Ie.data):t.compressedTexImage2D(s.TEXTURE_2D,ie,Ve,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?z&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,Ee,ke,Ie.data):t.texImage2D(s.TEXTURE_2D,ie,Ve,Ie.width,Ie.height,0,Ee,ke,Ie.data)}else if(b.isDataArrayTexture)if(Je){if(yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,Ve,he.width,he.height,he.depth),z)if(b.layerUpdates.size>0){const ie=xl(he.width,he.height,b.format,b.type);for(const ce of b.layerUpdates){const Re=he.data.subarray(ce*ie/he.data.BYTES_PER_ELEMENT,(ce+1)*ie/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,he.width,he.height,1,Ee,ke,Re)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,ke,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,Ee,ke,he.data);else if(b.isData3DTexture)Je?(yt&&t.texStorage3D(s.TEXTURE_3D,Se,Ve,he.width,he.height,he.depth),z&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,ke,he.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,Ee,ke,he.data);else if(b.isFramebufferTexture){if(yt)if(Je)t.texStorage2D(s.TEXTURE_2D,Se,Ve,he.width,he.height);else{let ie=he.width,ce=he.height;for(let Re=0;Re<Se;Re++)t.texImage2D(s.TEXTURE_2D,Re,Ve,ie,ce,0,Ee,ke,null),ie>>=1,ce>>=1}}else if(nt.length>0){if(Je&&yt){const ie=Y(nt[0]);t.texStorage2D(s.TEXTURE_2D,Se,Ve,ie.width,ie.height)}for(let ie=0,ce=nt.length;ie<ce;ie++)Ie=nt[ie],Je?z&&t.texSubImage2D(s.TEXTURE_2D,ie,0,0,Ee,ke,Ie):t.texImage2D(s.TEXTURE_2D,ie,Ve,Ee,ke,Ie);b.generateMipmaps=!1}else if(Je){if(yt){const ie=Y(he);t.texStorage2D(s.TEXTURE_2D,Se,Ve,ie.width,ie.height)}z&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee,ke,he)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Ee,ke,he);g(b)&&p(K),de.__version=te.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function O(A,b,G){if(b.image.length!==6)return;const K=Be(A,b),re=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+G);const te=n.get(re);if(re.version!==te.__version||K===!0){t.activeTexture(s.TEXTURE0+G);const de=it.getPrimaries(it.workingColorSpace),ne=b.colorSpace===Jn?null:it.getPrimaries(b.colorSpace),le=b.colorSpace===Jn||de===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Fe=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let ce=0;ce<6;ce++)!Fe&&!he?Ee[ce]=_(b.image[ce],!0,i.maxCubemapSize):Ee[ce]=he?b.image[ce].image:b.image[ce],Ee[ce]=Ue(b,Ee[ce]);const ke=Ee[0],Ve=r.convert(b.format,b.colorSpace),Ie=r.convert(b.type),nt=M(b.internalFormat,Ve,Ie,b.colorSpace),Je=b.isVideoTexture!==!0,yt=te.__version===void 0||K===!0,z=re.dataReady;let Se=T(b,ke);Ae(s.TEXTURE_CUBE_MAP,b);let ie;if(Fe){Je&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,nt,ke.width,ke.height);for(let ce=0;ce<6;ce++){ie=Ee[ce].mipmaps;for(let Re=0;Re<ie.length;Re++){const Te=ie[Re];b.format!==gn?Ve!==null?Je?z&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,Te.width,Te.height,Ve,Te.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,nt,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,0,0,Te.width,Te.height,Ve,Ie,Te.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re,nt,Te.width,Te.height,0,Ve,Ie,Te.data)}}}else{if(ie=b.mipmaps,Je&&yt){ie.length>0&&Se++;const ce=Y(Ee[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Se,nt,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(he){Je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ee[ce].width,Ee[ce].height,Ve,Ie,Ee[ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,nt,Ee[ce].width,Ee[ce].height,0,Ve,Ie,Ee[ce].data);for(let Re=0;Re<ie.length;Re++){const $e=ie[Re].image[ce].image;Je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,$e.width,$e.height,Ve,Ie,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,nt,$e.width,$e.height,0,Ve,Ie,$e.data)}}else{Je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ve,Ie,Ee[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,nt,Ve,Ie,Ee[ce]);for(let Re=0;Re<ie.length;Re++){const Te=ie[Re];Je?z&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,0,0,Ve,Ie,Te.image[ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re+1,nt,Ve,Ie,Te.image[ce])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),te.__version=re.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ee(A,b,G,K,re,te){const de=r.convert(G.format,G.colorSpace),ne=r.convert(G.type),le=M(G.internalFormat,de,ne,G.colorSpace),Fe=n.get(b),he=n.get(G);if(he.__renderTarget=b,!Fe.__hasExternalTextures){const Ee=Math.max(1,b.width>>te),ke=Math.max(1,b.height>>te);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,te,le,Ee,ke,b.depth,0,de,ne,null):t.texImage2D(re,te,le,Ee,ke,0,de,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),Ne(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,re,he.__webglTexture,0,ve(b)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,re,he.__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function q(A,b,G){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const K=b.depthTexture,re=K&&K.isDepthTexture?K.type:null,te=y(b.stencilBuffer,re),de=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=ve(b);Ne(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,te,b.width,b.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,te,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,te,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,A)}else{const K=b.textures;for(let re=0;re<K.length;re++){const te=K[re],de=r.convert(te.format,te.colorSpace),ne=r.convert(te.type),le=M(te.internalFormat,de,ne,te.colorSpace),Fe=ve(b);G&&Ne(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,le,b.width,b.height):Ne(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,le,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,le,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const re=K.__webglTexture,te=ve(b);if(b.depthTexture.format===as)Ne(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(b.depthTexture.format===ps)Ne(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,te):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function fe(A){const b=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",re)};K.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=K}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");se(b.__webglFramebuffer,A)}else if(G){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=s.createRenderbuffer(),q(b.__webglDepthbuffer[K],A,!1);else{const re=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,te=b.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,te),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,te)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),q(b.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(A,b,G){const K=n.get(A);b!==void 0&&ee(K.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&fe(A)}function ue(A){const b=A.texture,G=n.get(A),K=n.get(b);A.addEventListener("dispose",E);const re=A.textures,te=A.isWebGLCubeRenderTarget===!0,de=re.length>1;if(de||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=b.version,o.memory.textures++),te){G.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[ne]=[];for(let le=0;le<b.mipmaps.length;le++)G.__webglFramebuffer[ne][le]=s.createFramebuffer()}else G.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)G.__webglFramebuffer[ne]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(de)for(let ne=0,le=re.length;ne<le;ne++){const Fe=n.get(re[ne]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&Ne(A)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ne=0;ne<re.length;ne++){const le=re[ne];G.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ne]);const Fe=r.convert(le.format,le.colorSpace),he=r.convert(le.type),Ee=M(le.internalFormat,Fe,he,le.colorSpace,A.isXRRenderTarget===!0),ke=ve(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,Ee,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,G.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),q(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(te){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ae(s.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps&&b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)ee(G.__webglFramebuffer[ne][le],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,le);else ee(G.__webglFramebuffer[ne],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(b)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ne=0,le=re.length;ne<le;ne++){const Fe=re[ne],he=n.get(Fe);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),Ae(s.TEXTURE_2D,Fe),ee(G.__webglFramebuffer,A,Fe,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,0),g(Fe)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,K.__webglTexture),Ae(ne,b),b.mipmaps&&b.mipmaps.length>0)for(let le=0;le<b.mipmaps.length;le++)ee(G.__webglFramebuffer[le],A,b,s.COLOR_ATTACHMENT0,ne,le);else ee(G.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,ne,0);g(b)&&p(ne),t.unbindTexture()}A.depthBuffer&&fe(A)}function _e(A){const b=A.textures;for(let G=0,K=b.length;G<K;G++){const re=b[G];if(g(re)){const te=S(A),de=n.get(re).__webglTexture;t.bindTexture(te,de),p(te),t.unbindTexture()}}}const Le=[],L=[];function We(A){if(A.samples>0){if(Ne(A)===!1){const b=A.textures,G=A.width,K=A.height;let re=s.COLOR_BUFFER_BIT;const te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=n.get(A),ne=b.length>1;if(ne)for(let le=0;le<b.length;le++)t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let le=0;le<b.length;le++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const Fe=n.get(b[le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,G,K,0,0,G,K,re,s.NEAREST),c===!0&&(Le.length=0,L.length=0,Le.push(s.COLOR_ATTACHMENT0+le),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Le.push(te),L.push(te),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let le=0;le<b.length;le++){t.bindFramebuffer(s.FRAMEBUFFER,de.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,de.__webglColorRenderbuffer[le]);const Fe=n.get(b[le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,de.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ve(A){return Math.min(i.maxSamples,A.samples)}function Ne(A){const b=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function we(A){const b=o.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Ue(A,b){const G=A.colorSpace,K=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==tn&&G!==Jn&&(it.getTransfer(G)===gt?(K!==gn||re!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function Y(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=$,this.setTextureCube=F,this.rebindTextures=xe,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ne}function l_(s,e){function t(n,i=Jn){let r;const o=it.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===Xa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===pu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===du)return s.BYTE;if(n===fu)return s.SHORT;if(n===qs)return s.UNSIGNED_SHORT;if(n===Wa)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===Qs)return s.HALF_FLOAT;if(n===mu)return s.ALPHA;if(n===gu)return s.RGB;if(n===gn)return s.RGBA;if(n===_u)return s.LUMINANCE;if(n===xu)return s.LUMINANCE_ALPHA;if(n===as)return s.DEPTH_COMPONENT;if(n===ps)return s.DEPTH_STENCIL;if(n===Ya)return s.RED;if(n===ja)return s.RED_INTEGER;if(n===vu)return s.RG;if(n===$a)return s.RG_INTEGER;if(n===Ka)return s.RGBA_INTEGER;if(n===Lr||n===Nr||n===Ur||n===Fr)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===oa||n===aa||n===ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ua||n===ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ua)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===wa||n===Sa||n===ba||n===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===da)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ma)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ga)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===va)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ya)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===Ta||n===Aa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Or)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Ra||n===Ca||n===Pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const u_={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;l.inputState.pinching&&f>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d_=`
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

}`;class f_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new kt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:h_,fragmentShader:d_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p_ extends Ss{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,m=null;const _=new f_,g=t.getContextAttributes();let p=null,S=null;const M=[],y=[],T=new Ye;let w=null;const E=new Jt;E.viewport=new ct;const C=new Jt;C.viewport=new ct;const x=[E,C],v=new Tf;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let O=M[Q];return O===void 0&&(O=new zo,M[Q]=O),O.getTargetRaySpace()},this.getControllerGrip=function(Q){let O=M[Q];return O===void 0&&(O=new zo,M[Q]=O),O.getGripSpace()},this.getHand=function(Q){let O=M[Q];return O===void 0&&(O=new zo,M[Q]=O),O.getHandSpace()};function D(Q){const O=y.indexOf(Q.inputSource);if(O===-1)return;const ee=M[O];ee!==void 0&&(ee.update(Q.inputSource,Q.frame,l||o),ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let Q=0;Q<M.length;Q++){const O=y[Q];O!==null&&(y[Q]=null,M[Q].disconnect(O))}I=null,U=null,_.reset(),e.setRenderTarget(p),h=null,f=null,d=null,i=null,S=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,q=null,se=null;g.depth&&(se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?ps:as,q=g.stencil?fs:Bi);const fe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=new XRWebGLBinding(i,t),f=d.createProjectionLayer(fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ki(f.textureWidth,f.textureHeight,{format:gn,type:ii,depthTexture:new Ou(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new ki(h.framebufferWidth,h.framebufferHeight,{format:gn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Q){for(let O=0;O<Q.removed.length;O++){const ee=Q.removed[O],q=y.indexOf(ee);q>=0&&(y[q]=null,M[q].disconnect(ee))}for(let O=0;O<Q.added.length;O++){const ee=Q.added[O];let q=y.indexOf(ee);if(q===-1){for(let fe=0;fe<M.length;fe++)if(fe>=y.length){y.push(ee),q=fe;break}else if(y[fe]===null){y[fe]=ee,q=fe;break}if(q===-1)break}const se=M[q];se&&se.connect(ee)}}const k=new N,$=new N;function F(Q,O,ee){k.setFromMatrixPosition(O.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const q=k.distanceTo($),se=O.projectionMatrix.elements,fe=ee.projectionMatrix.elements,xe=se[14]/(se[10]-1),ue=se[14]/(se[10]+1),_e=(se[9]+1)/se[5],Le=(se[9]-1)/se[5],L=(se[8]-1)/se[0],We=(fe[8]+1)/fe[0],ve=xe*L,Ne=xe*We,we=q/(-L+We),Ue=we*-L;if(O.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ue),Q.translateZ(we),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),se[10]===-1)Q.projectionMatrix.copy(O.projectionMatrix),Q.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const Y=xe+we,A=ue+we,b=ve-Ue,G=Ne+(q-Ue),K=_e*ue/A*Y,re=Le*ue/A*Y;Q.projectionMatrix.makePerspective(b,G,K,re,Y,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Z(Q,O){O===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(O.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let O=Q.near,ee=Q.far;_.texture!==null&&(_.depthNear>0&&(O=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),v.near=C.near=E.near=O,v.far=C.far=E.far=ee,(I!==v.near||U!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),I=v.near,U=v.far),E.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,v.layers.mask=E.layers.mask|C.layers.mask;const q=Q.parent,se=v.cameras;Z(v,q);for(let fe=0;fe<se.length;fe++)Z(se[fe],q);se.length===2?F(v,E,C):v.projectionMatrix.copy(E.projectionMatrix),oe(Q,v,q)};function oe(Q,O,ee){ee===null?Q.matrix.copy(O.matrixWorld):(Q.matrix.copy(ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(O.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(O.projectionMatrix),Q.projectionMatrixInverse.copy(O.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ms*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ae=null;function Ae(Q,O){if(u=O.getViewerPose(l||o),m=O,u!==null){const ee=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let q=!1;ee.length!==v.cameras.length&&(v.cameras.length=0,q=!0);for(let fe=0;fe<ee.length;fe++){const xe=ee[fe];let ue=null;if(h!==null)ue=h.getViewport(xe);else{const Le=d.getViewSubImage(f,xe);ue=Le.viewport,fe===0&&(e.setRenderTargetTextures(S,Le.colorTexture,f.ignoreDepthValues?void 0:Le.depthStencilTexture),e.setRenderTarget(S))}let _e=x[fe];_e===void 0&&(_e=new Jt,_e.layers.enable(fe),_e.viewport=new ct,x[fe]=_e),_e.matrix.fromArray(xe.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(xe.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ue.x,ue.y,ue.width,ue.height),fe===0&&(v.matrix.copy(_e.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),q===!0&&v.cameras.push(_e)}const se=i.enabledFeatures;if(se&&se.includes("depth-sensing")){const fe=d.getDepthInformation(ee[0]);fe&&fe.isValid&&fe.texture&&_.init(e,fe,i.renderState)}}for(let ee=0;ee<M.length;ee++){const q=y[ee],se=M[ee];q!==null&&se!==void 0&&se.update(q,O,l||o)}ae&&ae(Q,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}const Be=new Vu;Be.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){ae=Q},this.dispose=function(){}}}const Ci=new Un,m_=new je;function g_(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Iu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,S,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Zt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Zt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),M=S.envMap,y=S.envMapRotation;M&&(g.envMap.value=M,Ci.copy(y),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),g.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Ci)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function __(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const y=M.program;n.uniformBlockBinding(S,y)}function l(S,M){let y=i[S.id];y===void 0&&(m(S),y=u(S),i[S.id]=y,S.addEventListener("dispose",g));const T=M.program;n.updateUBOMapping(S,T);const w=e.render.frame;r[S.id]!==w&&(f(S),r[S.id]=w)}function u(S){const M=d();S.__bindingPointIndex=M;const y=s.createBuffer(),T=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=i[S.id],y=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,E=y.length;w<E;w++){const C=Array.isArray(y[w])?y[w]:[y[w]];for(let x=0,v=C.length;x<v;x++){const I=C[x];if(h(I,w,x,T)===!0){const U=I.__offset,D=Array.isArray(I.value)?I.value:[I.value];let B=0;for(let W=0;W<D.length;W++){const k=D[W],$=_(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,U+B,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,M,y,T){const w=S.value,E=M+"_"+y;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{const C=T[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function m(S){const M=S.uniforms;let y=0;const T=16;for(let E=0,C=M.length;E<C;E++){const x=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,I=x.length;v<I;v++){const U=x[v],D=Array.isArray(U.value)?U.value:[U.value];for(let B=0,W=D.length;B<W;B++){const k=D[B],$=_(k),F=y%T,Z=F%$.boundary,oe=F+Z;y+=Z,oe!==0&&T-oe<$.storage&&(y+=T-oe),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=$.storage}}}const w=y%T;return w>0&&(y+=T-w),S.__size=y,S.__cache={},this}function _(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){const M=S.target;M.removeEventListener("dispose",g);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class x_{constructor(e={}){const{canvas:t=gd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=_i,this.toneMappingExposure=1;const y=this;let T=!1,w=0,E=0,C=null,x=-1,v=null;const I=new ct,U=new ct;let D=null;const B=new ge(0);let W=0,k=t.width,$=t.height,F=1,Z=null,oe=null;const ae=new ct(0,0,k,$),Ae=new ct(0,0,k,$);let Be=!1;const Q=new tc;let O=!1,ee=!1;this.transmissionResolutionScale=1;const q=new je,se=new je,fe=new N,xe=new ct,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function Le(){return C===null?F:1}let L=n;function We(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Va}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Te,!1),L===null){const H="webgl2";if(L=We(H,R),L===null)throw We(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ve,Ne,we,Ue,Y,A,b,G,K,re,te,de,ne,le,Fe,he,Ee,ke,Ve,Ie,nt,Je,yt,z;function Se(){ve=new A0(L),ve.init(),Je=new l_(L,ve),Ne=new M0(L,ve,e,Je),we=new a_(L,ve),Ne.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Ue=new P0(L),Y=new jg,A=new c_(L,ve,we,Y,Ne,Je,Ue),b=new S0(y),G=new T0(y),K=new Of(L),yt=new v0(L,K),re=new R0(L,K,Ue,yt),te=new D0(L,re,K,Ue),Ve=new I0(L,Ne,A),he=new w0(Y),de=new Yg(y,b,G,ve,Ne,yt,he),ne=new g_(y,Y),le=new Kg,Fe=new n_(ve),ke=new x0(y,b,G,we,te,h,c),Ee=new r_(y,te,Ne),z=new __(L,Ue,Ne,we),Ie=new y0(L,ve,Ue),nt=new C0(L,ve,Ue),Ue.programs=de.programs,y.capabilities=Ne,y.extensions=ve,y.properties=Y,y.renderLists=le,y.shadowMap=Ee,y.state=we,y.info=Ue}Se();const ie=new p_(y,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(k,$,!1))},this.getSize=function(R){return R.set(k,$)},this.setSize=function(R,H,j=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,$=H,t.width=Math.floor(R*F),t.height=Math.floor(H*F),j===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(k*F,$*F).floor()},this.setDrawingBufferSize=function(R,H,j){k=R,$=H,F=j,t.width=Math.floor(R*j),t.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,H,j,J){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,H,j,J),we.viewport(I.copy(ae).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,H,j,J){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,H,j,J),we.scissor(U.copy(Ae).multiplyScalar(F).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(R){we.setScissorTest(Be=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(R=!0,H=!0,j=!0){let J=0;if(R){let V=!1;if(C!==null){const pe=C.texture.format;V=pe===Ka||pe===$a||pe===ja}if(V){const pe=C.texture.type,be=pe===ii||pe===Bi||pe===qs||pe===fs||pe===Xa||pe===qa,Pe=ke.getClearColor(),De=ke.getClearAlpha(),Xe=Pe.r,qe=Pe.g,ze=Pe.b;be?(m[0]=Xe,m[1]=qe,m[2]=ze,m[3]=De,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Xe,_[1]=qe,_[2]=ze,_[3]=De,L.clearBufferiv(L.COLOR,0,_))}else J|=L.COLOR_BUFFER_BIT}H&&(J|=L.DEPTH_BUFFER_BIT),j&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ke.dispose(),le.dispose(),Fe.dispose(),Y.dispose(),b.dispose(),G.dispose(),te.dispose(),yt.dispose(),z.dispose(),de.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",vc),ie.removeEventListener("sessionend",yc),wi.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Ue.autoReset,H=Ee.enabled,j=Ee.autoUpdate,J=Ee.needsUpdate,V=Ee.type;Se(),Ue.autoReset=R,Ee.enabled=H,Ee.autoUpdate=j,Ee.needsUpdate=J,Ee.type=V}function Te(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $e(R){const H=R.target;H.removeEventListener("dispose",$e),At(H)}function At(R){Xt(R),Y.remove(R)}function Xt(R){const H=Y.get(R).programs;H!==void 0&&(H.forEach(function(j){de.releaseProgram(j)}),R.isShaderMaterial&&de.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,J,V,pe){H===null&&(H=ue);const be=V.isMesh&&V.matrixWorld.determinant()<0,Pe=oh(R,H,j,J,V);we.setMaterial(J,be);let De=j.index,Xe=1;if(J.wireframe===!0){if(De=re.getWireframeAttribute(j),De===void 0)return;Xe=2}const qe=j.drawRange,ze=j.attributes.position;let st=qe.start*Xe,lt=(qe.start+qe.count)*Xe;pe!==null&&(st=Math.max(st,pe.start*Xe),lt=Math.min(lt,(pe.start+pe.count)*Xe)),De!==null?(st=Math.max(st,0),lt=Math.min(lt,De.count)):ze!=null&&(st=Math.max(st,0),lt=Math.min(lt,ze.count));const Nt=lt-st;if(Nt<0||Nt===1/0)return;yt.setup(V,J,Pe,j,De);let Rt,ot=Ie;if(De!==null&&(Rt=K.get(De),ot=nt,ot.setIndex(Rt)),V.isMesh)J.wireframe===!0?(we.setLineWidth(J.wireframeLinewidth*Le()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(V.isLine){let He=J.linewidth;He===void 0&&(He=1),we.setLineWidth(He*Le()),V.isLineSegments?ot.setMode(L.LINES):V.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else V.isPoints?ot.setMode(L.POINTS):V.isSprite&&ot.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const He=V._multiDrawStarts,Wt=V._multiDrawCounts,ut=V._multiDrawCount,xn=De?K.get(De).bytesPerElement:1,Hi=Y.get(J).currentProgram.getUniforms();for(let an=0;an<ut;an++)Hi.setValue(L,"_gl_DrawID",an),ot.render(He[an]/xn,Wt[an])}else if(V.isInstancedMesh)ot.renderInstances(st,Nt,V.count);else if(j.isInstancedBufferGeometry){const He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Wt=Math.min(j.instanceCount,He);ot.renderInstances(st,Nt,Wt)}else ot.render(st,Nt)};function ht(R,H,j){R.transparent===!0&&R.side===Ot&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,sr(R,H,j),R.side=Nn,R.needsUpdate=!0,sr(R,H,j),R.side=Ot):sr(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),p=Fe.get(j),p.init(H),M.push(p),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),R!==j&&R.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const J=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pe=V.material;if(pe)if(Array.isArray(pe))for(let be=0;be<pe.length;be++){const Pe=pe[be];ht(Pe,j,V),J.add(Pe)}else ht(pe,j,V),J.add(pe)}),M.pop(),p=null,J},this.compileAsync=function(R,H,j=null){const J=this.compile(R,H,j);return new Promise(V=>{function pe(){if(J.forEach(function(be){Y.get(be).currentProgram.isReady()&&J.delete(be)}),J.size===0){V(R);return}setTimeout(pe,10)}ve.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let _n=null;function zn(R){_n&&_n(R)}function vc(){wi.stop()}function yc(){wi.start()}const wi=new Vu;wi.setAnimationLoop(zn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(R){_n=R,ie.setAnimationLoop(R),R===null?wi.stop():wi.start()},ie.addEventListener("sessionstart",vc),ie.addEventListener("sessionend",yc),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(H),H=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,C),p=Fe.get(R,M.length),p.init(H),M.push(p),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(se),ee=this.localClippingEnabled,O=he.init(this.clippingPlanes,ee),g=le.get(R,S.length),g.init(),S.push(g),ie.enabled===!0&&ie.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&so(pe,H,-1/0,y.sortObjects)}so(R,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Z,oe),_e=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,_e&&ke.addToRenderList(g,R),this.info.render.frame++,O===!0&&he.beginShadows();const j=p.state.shadowsArray;Ee.render(j,R,H),O===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,V=g.transmissive;if(p.setupLights(),H.isArrayCamera){const pe=H.cameras;if(V.length>0)for(let be=0,Pe=pe.length;be<Pe;be++){const De=pe[be];wc(J,V,R,De)}_e&&ke.render(R);for(let be=0,Pe=pe.length;be<Pe;be++){const De=pe[be];Mc(g,R,De,De.viewport)}}else V.length>0&&wc(J,V,R,H),_e&&ke.render(R),Mc(g,R,H);C!==null&&E===0&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(y,R,H),yt.resetDefaultState(),x=-1,v=null,M.pop(),M.length>0?(p=M[M.length-1],O===!0&&he.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function so(R,H,j,J){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Q.intersectsSprite(R)){J&&xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(se);const be=te.update(R),Pe=R.material;Pe.visible&&g.push(R,be,Pe,j,xe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Q.intersectsObject(R))){const be=te.update(R),Pe=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),xe.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),xe.copy(be.boundingSphere.center)),xe.applyMatrix4(R.matrixWorld).applyMatrix4(se)),Array.isArray(Pe)){const De=be.groups;for(let Xe=0,qe=De.length;Xe<qe;Xe++){const ze=De[Xe],st=Pe[ze.materialIndex];st&&st.visible&&g.push(R,be,st,j,xe.z,ze)}}else Pe.visible&&g.push(R,be,Pe,j,xe.z,null)}}const pe=R.children;for(let be=0,Pe=pe.length;be<Pe;be++)so(pe[be],H,j,J)}function Mc(R,H,j,J){const V=R.opaque,pe=R.transmissive,be=R.transparent;p.setupLightsView(j),O===!0&&he.setGlobalState(y.clippingPlanes,j),J&&we.viewport(I.copy(J)),V.length>0&&ir(V,H,j),pe.length>0&&ir(pe,H,j),be.length>0&&ir(be,H,j),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function wc(R,H,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new ki(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Qs:ii,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const pe=p.state.transmissionRenderTarget[J.id],be=J.viewport||I;pe.setSize(be.z*y.transmissionResolutionScale,be.w*y.transmissionResolutionScale);const Pe=y.getRenderTarget();y.setRenderTarget(pe),y.getClearColor(B),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),_e&&ke.render(j);const De=y.toneMapping;y.toneMapping=_i;const Xe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),O===!0&&he.setGlobalState(y.clippingPlanes,J),ir(R,j,J),A.updateMultisampleRenderTarget(pe),A.updateRenderTargetMipmap(pe),ve.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ze=0,st=H.length;ze<st;ze++){const lt=H[ze],Nt=lt.object,Rt=lt.geometry,ot=lt.material,He=lt.group;if(ot.side===Ot&&Nt.layers.test(J.layers)){const Wt=ot.side;ot.side=Zt,ot.needsUpdate=!0,Sc(Nt,j,J,Rt,ot,He),ot.side=Wt,ot.needsUpdate=!0,qe=!0}}qe===!0&&(A.updateMultisampleRenderTarget(pe),A.updateRenderTargetMipmap(pe))}y.setRenderTarget(Pe),y.setClearColor(B,W),Xe!==void 0&&(J.viewport=Xe),y.toneMapping=De}function ir(R,H,j){const J=H.isScene===!0?H.overrideMaterial:null;for(let V=0,pe=R.length;V<pe;V++){const be=R[V],Pe=be.object,De=be.geometry,Xe=J===null?be.material:J,qe=be.group;Pe.layers.test(j.layers)&&Sc(Pe,H,j,De,Xe,qe)}}function Sc(R,H,j,J,V,pe){R.onBeforeRender(y,H,j,J,V,pe),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(y,H,j,J,R,pe),V.transparent===!0&&V.side===Ot&&V.forceSinglePass===!1?(V.side=Zt,V.needsUpdate=!0,y.renderBufferDirect(j,H,J,V,R,pe),V.side=Nn,V.needsUpdate=!0,y.renderBufferDirect(j,H,J,V,R,pe),V.side=Ot):y.renderBufferDirect(j,H,J,V,R,pe),R.onAfterRender(y,H,j,J,V,pe)}function sr(R,H,j){H.isScene!==!0&&(H=ue);const J=Y.get(R),V=p.state.lights,pe=p.state.shadowsArray,be=V.state.version,Pe=de.getParameters(R,V.state,pe,H,j),De=de.getProgramCacheKey(Pe);let Xe=J.programs;J.environment=R.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(R.isMeshStandardMaterial?G:b).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",$e),Xe=new Map,J.programs=Xe);let qe=Xe.get(De);if(qe!==void 0){if(J.currentProgram===qe&&J.lightsStateVersion===be)return Ec(R,Pe),qe}else Pe.uniforms=de.getUniforms(R),R.onBeforeCompile(Pe,y),qe=de.acquireProgram(Pe,De),Xe.set(De,qe),J.uniforms=Pe.uniforms;const ze=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=he.uniform),Ec(R,Pe),J.needsLights=ch(R),J.lightsStateVersion=be,J.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.directionalShadowMap.value=V.state.directionalShadowMap,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotShadowMap.value=V.state.spotShadowMap,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMap.value=V.state.pointShadowMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=qe,J.uniformsList=null,qe}function bc(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Br.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ec(R,H){const j=Y.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function oh(R,H,j,J,V){H.isScene!==!0&&(H=ue),A.resetTextureUnits();const pe=H.fog,be=J.isMeshStandardMaterial?H.environment:null,Pe=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:tn,De=(J.isMeshStandardMaterial?G:b).get(J.envMap||be),Xe=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qe=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,lt=!!j.morphAttributes.color;let Nt=_i;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Nt=y.toneMapping);const Rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ot=Rt!==void 0?Rt.length:0,He=Y.get(J),Wt=p.state.lights;if(O===!0&&(ee===!0||R!==v)){const jt=R===v&&J.id===x;he.setState(J,R,jt)}let ut=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Wt.state.version||He.outputColorSpace!==Pe||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==De||J.fog===!0&&He.fog!==pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==qe||He.morphTargets!==ze||He.morphNormals!==st||He.morphColors!==lt||He.toneMapping!==Nt||He.morphTargetsCount!==ot)&&(ut=!0):(ut=!0,He.__version=J.version);let xn=He.currentProgram;ut===!0&&(xn=sr(J,H,V));let Hi=!1,an=!1,Rs=!1;const bt=xn.getUniforms(),dn=He.uniforms;if(we.useProgram(xn.program)&&(Hi=!0,an=!0,Rs=!0),J.id!==x&&(x=J.id,an=!0),Hi||v!==R){we.buffers.depth.getReversed()?(q.copy(R.projectionMatrix),xd(q),vd(q),bt.setValue(L,"projectionMatrix",q)):bt.setValue(L,"projectionMatrix",R.projectionMatrix),bt.setValue(L,"viewMatrix",R.matrixWorldInverse);const nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(L,fe.setFromMatrixPosition(R.matrixWorld)),Ne.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&bt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,an=!0,Rs=!0)}if(V.isSkinnedMesh){bt.setOptional(L,V,"bindMatrix"),bt.setOptional(L,V,"bindMatrixInverse");const jt=V.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),bt.setValue(L,"boneTexture",jt.boneTexture,A))}V.isBatchedMesh&&(bt.setOptional(L,V,"batchingTexture"),bt.setValue(L,"batchingTexture",V._matricesTexture,A),bt.setOptional(L,V,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",V._indirectTexture,A),bt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",V._colorsTexture,A));const fn=j.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&Ve.update(V,j,xn),(an||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,bt.setValue(L,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(dn.envMap.value=De,dn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(dn.envMapIntensity.value=H.environmentIntensity),an&&(bt.setValue(L,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&ah(dn,Rs),pe&&J.fog===!0&&ne.refreshFogUniforms(dn,pe),ne.refreshMaterialUniforms(dn,J,F,$,p.state.transmissionRenderTarget[R.id]),Br.upload(L,bc(He),dn,A)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Br.upload(L,bc(He),dn,A),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&bt.setValue(L,"center",V.center),bt.setValue(L,"modelViewMatrix",V.modelViewMatrix),bt.setValue(L,"normalMatrix",V.normalMatrix),bt.setValue(L,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const jt=J.uniformsGroups;for(let nn=0,ro=jt.length;nn<ro;nn++){const Si=jt[nn];z.update(Si,xn),z.bind(Si,xn)}}return xn}function ah(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ch(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,H,j){Y.get(R.texture).__webglTexture=H,Y.get(R.depthTexture).__webglTexture=j;const J=Y.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const j=Y.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const lh=L.createFramebuffer();this.setRenderTarget=function(R,H=0,j=0){C=R,w=H,E=j;let J=!0,V=null,pe=!1,be=!1;if(R){const De=Y.get(R);if(De.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(L.FRAMEBUFFER,null),J=!1;else if(De.__webglFramebuffer===void 0)A.setupRenderTarget(R);else if(De.__hasExternalTextures)A.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(De.__boundDepthTexture!==ze){if(ze!==null&&Y.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(R)}}const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(be=!0);const qe=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?V=qe[H][j]:V=qe[H],pe=!0):R.samples>0&&A.useMultisampledRTT(R)===!1?V=Y.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[j]:V=qe,I.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else I.copy(ae).multiplyScalar(F).floor(),U.copy(Ae).multiplyScalar(F).floor(),D=Be;if(j!==0&&(V=lh),we.bindFramebuffer(L.FRAMEBUFFER,V)&&J&&we.drawBuffers(R,V),we.viewport(I),we.scissor(U),we.setScissorTest(D),pe){const De=Y.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,j)}else if(be){const De=Y.get(R.texture),Xe=H;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,j,Xe)}else if(R!==null&&j!==0){const De=Y.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,j)}x=-1},this.readRenderTargetPixels=function(R,H,j,J,V,pe,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){we.bindFramebuffer(L.FRAMEBUFFER,Pe);try{const De=R.texture,Xe=De.format,qe=De.type;if(!Ne.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-J&&j>=0&&j<=R.height-V&&L.readPixels(H,j,J,V,Je.convert(Xe),Je.convert(qe),pe)}finally{const De=C!==null?Y.get(C).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,J,V,pe,be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(Pe=Pe[be]),Pe){const De=R.texture,Xe=De.format,qe=De.type;if(!Ne.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-J&&j>=0&&j<=R.height-V){we.bindFramebuffer(L.FRAMEBUFFER,Pe);const ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,pe.byteLength,L.STREAM_READ),L.readPixels(H,j,J,V,Je.convert(Xe),Je.convert(qe),0);const st=C!==null?Y.get(C).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,st);const lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _d(L,lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pe),L.deleteBuffer(ze),L.deleteSync(lt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,j=0){R.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-j),V=Math.floor(R.image.width*J),pe=Math.floor(R.image.height*J),be=H!==null?H.x:0,Pe=H!==null?H.y:0;A.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,j,0,0,be,Pe,V,pe),we.unbindTexture()};const uh=L.createFramebuffer(),hh=L.createFramebuffer();this.copyTextureToTexture=function(R,H,j=null,J=null,V=0,pe=null){R.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],H=arguments[2],pe=arguments[3]||0,j=null),pe===null&&(V!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=V,V=0):pe=0);let be,Pe,De,Xe,qe,ze,st,lt,Nt;const Rt=R.isCompressedTexture?R.mipmaps[pe]:R.image;if(j!==null)be=j.max.x-j.min.x,Pe=j.max.y-j.min.y,De=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,qe=j.min.y,ze=j.isBox3?j.min.z:0;else{const fn=Math.pow(2,-V);be=Math.floor(Rt.width*fn),Pe=Math.floor(Rt.height*fn),R.isDataArrayTexture?De=Rt.depth:R.isData3DTexture?De=Math.floor(Rt.depth*fn):De=1,Xe=0,qe=0,ze=0}J!==null?(st=J.x,lt=J.y,Nt=J.z):(st=0,lt=0,Nt=0);const ot=Je.convert(H.format),He=Je.convert(H.type);let Wt;H.isData3DTexture?(A.setTexture3D(H,0),Wt=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(A.setTexture2DArray(H,0),Wt=L.TEXTURE_2D_ARRAY):(A.setTexture2D(H,0),Wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const ut=L.getParameter(L.UNPACK_ROW_LENGTH),xn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Hi=L.getParameter(L.UNPACK_SKIP_PIXELS),an=L.getParameter(L.UNPACK_SKIP_ROWS),Rs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze);const bt=R.isDataArrayTexture||R.isData3DTexture,dn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const fn=Y.get(R),jt=Y.get(H),nn=Y.get(fn.__renderTarget),ro=Y.get(jt.__renderTarget);we.bindFramebuffer(L.READ_FRAMEBUFFER,nn.__webglFramebuffer),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let Si=0;Si<De;Si++)bt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,V,ze+Si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Y.get(H).__webglTexture,pe,Nt+Si)),L.blitFramebuffer(Xe,qe,be,Pe,st,lt,be,Pe,L.DEPTH_BUFFER_BIT,L.NEAREST);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||Y.has(R)){const fn=Y.get(R),jt=Y.get(H);we.bindFramebuffer(L.READ_FRAMEBUFFER,uh),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,hh);for(let nn=0;nn<De;nn++)bt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fn.__webglTexture,V,ze+nn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fn.__webglTexture,V),dn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,pe,Nt+nn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,pe),V!==0?L.blitFramebuffer(Xe,qe,be,Pe,st,lt,be,Pe,L.COLOR_BUFFER_BIT,L.NEAREST):dn?L.copyTexSubImage3D(Wt,pe,st,lt,Nt+nn,Xe,qe,be,Pe):L.copyTexSubImage2D(Wt,pe,st,lt,Xe,qe,be,Pe);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else dn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Wt,pe,st,lt,Nt,be,Pe,De,ot,He,Rt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Wt,pe,st,lt,Nt,be,Pe,De,ot,Rt.data):L.texSubImage3D(Wt,pe,st,lt,Nt,be,Pe,De,ot,He,Rt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pe,st,lt,be,Pe,ot,He,Rt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pe,st,lt,Rt.width,Rt.height,ot,Rt.data):L.texSubImage2D(L.TEXTURE_2D,pe,st,lt,be,Pe,ot,He,Rt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Hi),L.pixelStorei(L.UNPACK_SKIP_ROWS,an),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rs),pe===0&&H.generateMipmaps&&L.generateMipmap(Wt),we.unbindTexture()},this.copyTextureToTexture3D=function(R,H,j=null,J=null,V=0){return R.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,R=arguments[2],H=arguments[3],V=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,j,J,V)},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&A.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,we.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const _t={size:1200,seaLevel:0,footpathWidth:2.2,templePlinthY:3.4,spawnPos:{x:0,z:38}},Ct=[{id:"dwarkadhish",name:"Dwarkadhish Temple",gu:"દ્વારકાધીશ મંદિર",x:0,z:0,radius:22,type:"temple",desc:"Jagat Mandir — 5-storey sacred shrine on raised stone plinth."},{id:"gomti_ghat",name:"Gomti Ghat",gu:"ગોમતી ઘાટ",x:-12,z:54,radius:16,type:"ghat",desc:"56 stone steps descending from Swarg Dwar to sacred Gomti Creek."},{id:"sudama_setu",name:"Sudama Setu",gu:"સુદામા સેતુ",x:34,z:68,radius:20,type:"bridge",desc:"Pedestrian suspension bridge across Gomti Creek."},{id:"panchkui",name:"Panchkui Tirth",gu:"પંચકૂઈ તીર્થ",x:-48,z:88,radius:18,type:"shrine",desc:"Five ancient coastal freshwater wells linked to the Pandavas."},{id:"sharada_peeth",name:"Sharada Peeth",gu:"શારદા પીઠ",x:40,z:-4,radius:18,type:"temple",desc:"Historic Advaita matha courtyard beside Jagat Mandir."},{id:"samudra_narayan",name:"Samudra Narayan",gu:"સમુદ્ર નારાયણ",x:-64,z:54,radius:18,type:"temple",desc:"Coastal shrine at the Sangam where Gomti meets the Arabian Sea."},{id:"dwarka_beach",name:"Dwarka Beach",gu:"દ્વારકા બીચ",x:-120,z:-18,radius:30,type:"beach",desc:"Golden Arabian Sea shoreline with fishing boats and peacocks."},{id:"gayatri",name:"Gayatri Shaktipeeth",gu:"ગાયત્રી શક્તિપીઠ",x:-96,z:-96,radius:18,type:"temple",desc:"Peaceful coastal Shaktipeeth along the north-west sea road."},{id:"lighthouse",name:"Dwarka Lighthouse",gu:"દ્વારકા દીવાદાંડી",x:-136,z:-146,radius:20,type:"landmark",desc:"Iconic black-and-white striped coastal tower with rotating beam."},{id:"bhadkeshwar",name:"Bhadkeshwar Mahadev",gu:"ભડકેશ્વર મહાદેવ",x:-162,z:-206,radius:22,type:"temple",desc:"Enterable sea-rock Shiva temple surrounded by Arabian Sea waves."},{id:"iskcon",name:"ISKCON Temple",gu:"ઇસ્કોન મંદિર",x:118,z:122,radius:24,type:"temple",desc:"Serene marble-domed complex south of Gomti Creek."},{id:"rukmini",name:"Rukmini Devi Temple",gu:"રુક્મિણી મંદિર",x:158,z:-152,radius:24,type:"temple",desc:"Carved 12th-century sandstone shrine north-east of the town."},{id:"shivrajpur",name:"Shivrajpur Beach",gu:"શિવરાજપુર બીચ",x:-58,z:-272,radius:34,type:"beach",desc:"Clean turquoise coast along the Okha coastal highway."},{id:"nageshwar",name:"Nageshwar Jyotirlinga",gu:"નાગેશ્વર જ્યોતિર્લિંગ",x:245,z:-268,radius:32,type:"temple",desc:"Sacred Jyotirlinga with monumental seated Shiva statue."},{id:"gopi_talav",name:"Gopi Talav",gu:"ગોપી તળાવ",x:186,z:-242,radius:24,type:"lake",desc:"Sacred ochre-clay lake connected to Lord Krishna and the Gopis."},{id:"sudarshan_setu",name:"Sudarshan Setu",gu:"સુદર્શન સેતુ",x:-240,z:-292,radius:36,type:"bridge",desc:"Drivable cable-stayed signature sea bridge to Bet Dwarka."},{id:"bet_dwarka",name:"Bet Dwarka",gu:"બેટ દ્વારકા",x:-348,z:-348,radius:42,type:"temple",desc:"Sacred island across Sudarshan Setu with enterable temple."},{id:"hanuman_dandi",name:"Hanuman Dandi",gu:"હનુમાન દાંડી",x:-305,z:-395,radius:22,type:"temple",desc:"Island shrine honoring Hanumanji and Makardhwaja."}],Os={teenBatti:{x:42,z:-98},railwayStation:{x:196,z:-26},garage:{x:96,z:-64}},ys=[{id:"temple_rd",x1:0,z1:-30,x2:0,z2:-98,width:9},{id:"bazaar_ew",x1:-88,z1:-42,x2:112,z2:-42,width:8.5},{id:"teenbatti_ew",x1:-98,z1:-98,x2:162,z2:-98,width:9.5},{id:"station_rd",x1:112,z1:-42,x2:196,z2:-42,width:8.5},{id:"station_ns",x1:112,z1:-42,x2:112,z2:-98,width:8.5},{id:"west_town_ns",x1:-56,z1:-42,x2:-56,z2:-98,width:8},{id:"east_town_ns",x1:68,z1:-42,x2:68,z2:-98,width:8},{id:"coast_south",x1:-88,z1:30,x2:-88,z2:-42,width:8.5},{id:"coast_nw1",x1:-88,z1:-42,x2:-98,z2:-98,width:8.5},{id:"coast_nw2",x1:-98,z1:-98,x2:-136,z2:-146,width:8},{id:"coast_nw3",x1:-136,z1:-146,x2:-162,z2:-200,width:7.5},{id:"plaza_west",x1:-88,z1:30,x2:-10,z2:30,width:8},{id:"plaza_east",x1:10,z1:30,x2:88,z2:30,width:8},{id:"gomti_bridge_road",x1:88,z1:30,x2:112,z2:-42,width:8.5},{id:"south_bridge",x1:88,z1:30,x2:88,z2:110,width:8.5,bridge:!0},{id:"iskcon_ew",x1:-50,z1:110,x2:132,z2:110,width:8.5},{id:"okha_hwy1",x1:42,z1:-98,x2:42,z2:-210,width:10},{id:"okha_hwy2",x1:42,z1:-210,x2:-58,z2:-258,width:9.5},{id:"setu_approach",x1:-58,z1:-258,x2:-175,z2:-268,width:9.5},{id:"sudarshan_setu",x1:-175,z1:-268,x2:-315,z2:-332,width:10.5,bridge:!0,cableStayed:!0},{id:"bet_road1",x1:-315,z1:-332,x2:-348,z2:-348,width:8},{id:"bet_road2",x1:-348,z1:-348,x2:-305,z2:-395,width:7.5},{id:"rukmini_rd",x1:112,z1:-98,x2:158,z2:-152,width:8.5},{id:"gopi_rd",x1:158,z1:-152,x2:186,z2:-242,width:8.5},{id:"nageshwar_rd",x1:186,z1:-242,x2:245,z2:-258,width:8.5},{id:"north_cross",x1:42,z1:-210,x2:186,z2:-242,width:8.5}];function Fi(s,e){let t=1/0,n=null,i=1/0;for(let r=0;r<ys.length;r++){const o=ys[r],a=o.x2-o.x1,c=o.z2-o.z1,l=a*a+c*c;let u=((s-o.x1)*a+(e-o.z1)*c)/(l||1);u=Math.max(0,Math.min(1,u));const d=o.x1+u*a,f=o.z1+u*c,h=Math.hypot(s-d,e-f),m=h-o.width*.5;h<t&&(t=h,n=o),m<i&&(i=m)}return{centerDist:t,edgeDist:i,seg:n}}function pt(s,e){const t=Math.hypot((s+335)*.92,(e+365)*.95);if(t<92){const i=Math.max(0,1-t/92),r=-2+Math.pow(i,.55)*5.2;return Math.max(r,Ho(s,e))}const n=Math.hypot(s+162,e+206);if(n<26){const i=Math.max(0,1-n/26),r=-1.6+Math.pow(i,.5)*4.4;return Math.max(r,Ho(s,e))}return Ho(s,e)}function Ho(s,e){let t=-102;e<0?t=-102-Math.min(42,Math.abs(e)*.22)+Math.max(0,(-e-190)*.48):t=-102-Math.sin(e*.015)*14,t+=Math.sin(e*.04)*5.5+Math.cos(e*.018)*7;const n=s-t,i=-295+Math.sin(s*.012)*14,r=e-i;let o=2;if(n<0?o=Math.max(-4.5,1.8+n*.14):n<18&&(o=1.6+n/18*.6),r<0){const _=Math.max(-4.5,2+r*.13);o=Math.min(o,_)}const a=68+Math.sin(s*.025)*4.5+Math.max(0,(s-40)*.08),c=s<-40?22:s<60?15:12,l=Math.abs(e-a);if(l<c+14&&s>t-30){const _=Math.max(0,1-Math.max(0,l-c*.65)/14);o=o*(1-_)+-2.4*_}const u=Math.hypot(s,e>14?(e-14)*2.2+14:e);if(u<34){const _=Math.max(0,1-Math.max(0,u-18)/16),g=_*_*(3-2*_);o=Math.max(o,1.85+g*(_t.templePlinthY-1.95))}if(!(s>-75&&s<130&&e>-120&&e<40)&&o>1.2&&(o+=Math.sin(s*.018)*Math.cos(e*.016)*.45),o>.2){const _=Fi(s,e);if(_.seg&&!_.seg.bridge&&_.centerDist<_.seg.width*.72){const g=Math.abs(s)<28&&Math.abs(e)<28?_t.templePlinthY:2.15,p=Math.max(0,1-Math.max(0,_.centerDist-_.seg.width*.48)/(_.seg.width*.24));_.seg.id==="temple_rd"&&e>-34||(o=o*(1-p)+g*p)}}const f=Fi(s,e);if(f.seg&&(f.seg.id==="coast_nw2"||f.seg.id==="coast_nw3"||f.seg.id==="coast_south"||f.seg.id==="coast_nw1"||f.seg.id==="setu_approach")&&f.centerDist<f.seg.width*.9){const _=1-f.centerDist/(f.seg.width*.9);o=Math.max(o,1.9*_+o*(1-_))}const h=Math.hypot(s+136,e+146);if(h<22){const _=Math.max(0,1-Math.max(0,h-10)/12);o=Math.max(o,2.2*_+o*(1-_))}const m=Math.hypot(s+175,e+268);if(m<22){const _=Math.max(0,1-Math.max(0,m-10)/12);o=Math.max(o,2.4*_+o*(1-_))}return o}function sn(s,e){let t=pt(s,e);const n=ys.find(r=>r.id==="sudarshan_setu");if(n){const r=n.x2-n.x1,o=n.z2-n.z1,a=((s-n.x1)*r+(e-n.z1)*o)/(r*r+o*o);if(a>=-.02&&a<=1.02){const c=Math.max(0,Math.min(1,a)),l=n.x1+c*r,u=n.z1+c*o;if(Math.hypot(s-l,e-u)<=n.width*.56){const f=2.4+Math.sin(c*Math.PI)*9.5;t=Math.max(t,f)}}}const i=ys.find(r=>r.id==="south_bridge");if(i&&Math.abs(s-i.x1)<=i.width*.58&&e>=i.z1&&e<=i.z2){const o=(e-i.z1)/(i.z2-i.z1),a=2.2+Math.sin(o*Math.PI)*2.8;t=Math.max(t,a)}if(Math.abs(s-34)<=2.4&&e>=42&&e<=94){const r=(e-42)/52,o=2.2+Math.sin(r*Math.PI)*4.4;t=Math.max(t,o)}if(Math.abs(s)<=7.5&&e>=18&&e<=42){const r=Math.max(0,Math.min(1,(e-18)/24)),o=_t.templePlinthY*(1-r)+.55*r;t=Math.max(t,o)}if(Math.abs(s)<=6.5&&e>=-30&&e<=-18){const r=Math.max(0,Math.min(1,(e+30)/12)),o=2.15*(1-r)+_t.templePlinthY*r;t=Math.max(t,o)}return Math.abs(s)<=20&&Math.abs(e)<=20&&(t=Math.max(t,_t.templePlinthY+.08)),t}const Go=[{wall:"#dfd5c3",trim:"#b8a88e",accent:"#7c5338"},{wall:"#d6c1a2",trim:"#a99171",accent:"#6d442b"},{wall:"#d8cbb8",trim:"#9f9482",accent:"#48606d"},{wall:"#c9b7a6",trim:"#8e7c6c",accent:"#7f4438"},{wall:"#c7cfc8",trim:"#8e9790",accent:"#3d5849"},{wall:"#c2ccd0",trim:"#86939a",accent:"#365066"},{wall:"#d4b89c",trim:"#9f7f64",accent:"#623a27"}],rs=["#e0e0da","#2d475e","#7e332c","#455c47","#c28d38","#33363b","#877d6f"],Vl=["asphalt","sandstone","plaster_cream","plaster_damaged","marble","sand","paving","wood","rock","concrete","earth","grass"],et={pbr:{},signboards:[],palmFrond:null,neemCluster:null,marigold:null,rangoli:null,zebra:null,roadDash:null,plateGJ:null,windowLit:null,windowDark:null,contactShadow:null};function ju(s,e,t=1,n=1){return s.wrapS=on,s.wrapT=on,s.repeat.set(t,n),s.anisotropy=4,s.colorSpace=e?mt:Jn,s}async function v_(s){const e=new Hu;let t=0;const n=Vl.length*3,i=(r,o)=>new Promise(a=>{e.load(r,c=>{ju(c,o),t++,s&&s(t/n),a(c)},void 0,()=>{t++,s&&s(t/n),a(null)})});return await Promise.all(Vl.map(async r=>{const[o,a,c]=await Promise.all([i(`./textures/${r}_diff.jpg`,!0),i(`./textures/${r}_nor.jpg`,!1),i(`./textures/${r}_rough.jpg`,!1)]);et.pbr[r]={diff:o,nor:a,rough:c}})),et.palmFrond=y_(),et.neemCluster=M_(),et.rangoli=T_(),et.zebra=S_(),et.roadDash=b_(),et.plateGJ=E_("GJ 37 B 4108"),et.contactShadow=w_(),et.signboards=A_(),et.facadeOverlay=R_(),et}function at(s,e={}){const t=et.pbr[s]||{},n=e.repX??1,i=e.repY??1,r=(o,a)=>{if(!o)return null;const c=o.clone();return c.needsUpdate=!0,ju(c,a,n,i),c};return new me({color:e.color??16777215,map:r(t.diff,!0),normalMap:r(t.nor,!1),normalScale:new Ye(e.normalScale??.8,e.normalScale??.8),roughnessMap:r(t.rough,!1),roughness:e.roughness??.9,metalness:e.metalness??.02,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??0,side:e.side??Nn})}function y_(){const s=document.createElement("canvas");s.width=256,s.height=512;const e=s.getContext("2d");e.clearRect(0,0,256,512),e.strokeStyle="#5c5a32",e.lineWidth=6,e.beginPath(),e.moveTo(128,510),e.quadraticCurveTo(126,260,128,22),e.stroke();const t=28;for(let i=0;i<t;i++){const r=i/(t-1),o=490-r*455,a=Math.sin(r*Math.PI*.92+.1)*116,c=(1-r)*28+14,l=52+Math.floor(Math.sin(i*1.7)*14+r*18),u=78+Math.floor(Math.cos(i*1.3)*16+r*22),d=`rgb(${l}, ${u}, 36)`;for(const f of[-1,1])e.fillStyle=d,e.beginPath(),e.moveTo(128,o),e.quadraticCurveTo(128+f*a*.52,o-c*.35,128+f*a,o+c),e.quadraticCurveTo(128+f*a*.48,o+6,128,o+5),e.closePath(),e.fill()}const n=new ri(s);return n.colorSpace=mt,n.needsUpdate=!0,n}function M_(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256),e.strokeStyle="#4f4030",e.lineWidth=4;for(let r=0;r<6;r++){const o=r/6*Math.PI*2+.3;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(o)*90,128+Math.sin(o)*90),e.stroke()}let t=1337;const n=()=>(t=t*16807%2147483647,(t-1)/2147483646);for(let r=0;r<150;r++){const o=Math.pow(n(),.65)*108,a=n()*Math.PI*2,c=128+Math.cos(a)*o,l=128+Math.sin(a)*o,u=a+(n()-.5)*1.4,d=7+n()*6,f=15+n()*14,h=52+Math.floor(n()*28),m=74+Math.floor(n()*34),_=34+Math.floor(n()*18);e.save(),e.translate(c,l),e.rotate(u),e.fillStyle=`rgb(${h},${m},${_})`,e.beginPath(),e.ellipse(0,0,f*.5,d*.5,0,0,Math.PI*2),e.fill(),e.restore()}const i=new ri(s);return i.colorSpace=mt,i.needsUpdate=!0,i}function w_(){const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,6,64,64,60);t.addColorStop(0,"rgba(10, 8, 6, 0.34)"),t.addColorStop(.55,"rgba(10, 8, 6, 0.16)"),t.addColorStop(1,"rgba(10, 8, 6, 0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new ri(s);return n.needsUpdate=!0,n}function S_(){const s=document.createElement("canvas");s.width=256,s.height=128;const e=s.getContext("2d");e.clearRect(0,0,256,128),e.fillStyle="rgba(232, 226, 212, 0.82)";for(let n=0;n<6;n++)e.fillRect(10+n*41,14,24,100);const t=new ri(s);return t.colorSpace=mt,t.needsUpdate=!0,t}function b_(){const s=document.createElement("canvas");s.width=128,s.height=32;const e=s.getContext("2d");e.clearRect(0,0,128,32),e.fillStyle="rgba(228, 218, 196, 0.72)",e.fillRect(8,10,56,12);const t=new ri(s);return t.wrapS=on,t.wrapT=In,t.colorSpace=mt,t}function E_(s){const e=document.createElement("canvas");e.width=256,e.height=64;const t=e.getContext("2d");t.fillStyle="#e8c448",t.fillRect(0,0,256,64),t.strokeStyle="#1b1b1b",t.lineWidth=4,t.strokeRect(3,3,250,58),t.fillStyle="#141414",t.font="bold 30px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,128,34);const n=new ri(e);return n.colorSpace=mt,n}function T_(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);const t=["#c44d39","#e3a63e","#f2e8d2","#4c7a57","#9e4770"];for(let i=4;i>=1;i--){const r=i*26;e.fillStyle=t[i%t.length],e.beginPath(),e.arc(128,128,r,0,Math.PI*2),e.fill();const o=i*4+4;e.fillStyle=t[(i+1)%t.length];for(let a=0;a<o;a++){const c=a/o*Math.PI*2;e.beginPath(),e.arc(128+Math.cos(c)*r*.85,128+Math.sin(c)*r*.85,10,0,Math.PI*2),e.fill()}}const n=new ri(s);return n.colorSpace=mt,n}function A_(){return[{bg:"#703425",fg:"#f3dfb6",main:"શ્રી દ્વારકાધીશ પ્રસાદ",sub:"PRASAD & CHAPPAN BHOG"},{bg:"#2c4658",fg:"#efe4cb",main:"ગોમતી ધર્મશાળા",sub:"GOMTI DHARAMSHALA · AC ROOMS"},{bg:"#485b3a",fg:"#f2e5c6",main:"કાઠિયાવાડી ભોજનાલય",sub:"PURE VEG THALI & CHAI"},{bg:"#5a3a26",fg:"#f0cf88",main:"પટેલ કિરાણા સ્ટોર",sub:"KIRANA & GENERAL STORE"},{bg:"#3e334a",fg:"#f2dec0",main:"દ્વારકા સુવેનિયર હાઉસ",sub:"SHANKH · TULSI MALA · IDOLS"},{bg:"#6e4724",fg:"#f5e6c8",main:"જય મુરલીધર ટી સ્ટોલ",sub:"MASALA CHAI · FAVDA · GATHIYA"},{bg:"#2f4b48",fg:"#ebdcb8",main:"હોટેલ સમુદ્ર દર્શન",sub:"HOTEL SAMUDRA DARSHAN"},{bg:"#7b3e2e",fg:"#f3dfc0",main:"દ્વારકા બાંધણી સેન્ટર",sub:"KUTCHI & BANDHANI SAREES"}].map(e=>{const t=document.createElement("canvas");t.width=512,t.height=128;const n=t.getContext("2d");n.fillStyle=e.bg,n.fillRect(0,0,512,128),n.strokeStyle=e.fg,n.lineWidth=4,n.strokeRect(6,6,500,116),n.strokeStyle="rgba(0,0,0,0.28)",n.lineWidth=2,n.strokeRect(12,12,488,104),n.fillStyle=e.fg,n.textAlign="center",n.textBaseline="middle",n.font='bold 38px "Noto Sans Gujarati", system-ui, sans-serif',n.fillText(e.main,256,50),n.font="600 18px system-ui, sans-serif",n.fillStyle="rgba(245, 234, 210, 0.85)",n.fillText(e.sub,256,94);const i=n.createLinearGradient(0,90,0,128);i.addColorStop(0,"rgba(30,22,16,0)"),i.addColorStop(1,"rgba(30,22,16,0.32)"),n.fillStyle=i,n.fillRect(0,90,512,38);const r=new ri(t);return r.colorSpace=mt,r.anisotropy=4,r})}function R_(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#d7cbb7",e.fillRect(0,0,256,256);for(let n=0;n<40;n++){const i=n*29%256,r=30+n*17%90,o=e.createLinearGradient(0,0,0,r);o.addColorStop(0,"rgba(62, 52, 42, 0.25)"),o.addColorStop(1,"rgba(62, 52, 42, 0)"),e.fillStyle=o,e.fillRect(i,0,4+n%5,r)}const t=new ri(s);return t.colorSpace=mt,t}function C_(s){var I,U,D,B,W;const t=_t.size,n=new xt(t,t,170,170);n.rotateX(-Math.PI/2);const i=n.attributes.position,r=new Float32Array(i.count*3),o=new ge("#aa987d"),a=new ge("#dfd0b3"),c=new ge("#c2b294"),l=new ge("#979b76"),u=new ge("#8c8578"),d=new ge("#c9beab"),f=new ge("#d4b97e"),h=new ge("#5a6b65"),m=new ge;for(let k=0;k<i.count;k++){const $=i.getX(k),F=i.getZ(k),Z=pt($,F);i.setY(k,Z);const oe=(Math.sin($*.031+F*.017)*.5+.5)*.14+(Math.cos($*.07-F*.05)*.5+.5)*.06;if(Z<-.25)m.copy(h);else if(Z<.85){const ae=Math.max(0,(Z+.25)/1.1);m.copy(o).lerp(a,ae)}else if(Math.hypot($+162,F+206)<28)m.copy(u).offsetHSL(0,0,oe*.35-.04);else if(Math.hypot($-186,F+242)<34)m.copy(f).offsetHSL(0,0,oe*.25-.02);else{const ae=$>-78&&$<126&&F>-115&&F<36,Ae=Fi($,F);if(ae)m.copy(d).lerp(c,Ae.centerDist<12?.15:.45);else if(Z<1.95)m.copy(a).lerp(c,Math.min(1,(Z-.85)/1.1));else{const Be=Math.max(0,Math.min(1,Math.sin($*.019)*Math.cos(F*.022)*.5+.5));m.copy(c).lerp(l,Be*.62)}m.offsetHSL(0,0,oe*.22-.04)}r[k*3]=m.r,r[k*3+1]=m.g,r[k*3+2]=m.b}n.setAttribute("color",new Lt(r,3)),n.computeVertexNormals();const _=(I=et.pbr.sand)!=null&&I.diff?et.pbr.sand.diff.clone():null,g=(U=et.pbr.sand)!=null&&U.nor?et.pbr.sand.nor.clone():null,p=(D=et.pbr.sand)!=null&&D.rough?et.pbr.sand.rough.clone():null;for(const k of[_,g,p])k&&(k.needsUpdate=!0,k.wrapS=on,k.wrapT=on,k.repeat.set(68,68));_&&(_.colorSpace=mt);const S=new me({color:"#e8e0cf",vertexColors:!0,map:_,normalMap:g,normalScale:new Ye(.32,.32),roughnessMap:p,roughness:.94,metalness:0}),M=new P(n,S);M.receiveShadow=!0,M.name="dwarka_terrain",s.add(M);const y=new sc(t*.49,t*1.9,64);y.rotateX(-Math.PI/2);const T=new me({color:"#9b917c",roughness:.95,metalness:0}),w=new P(y,T);w.position.y=-.35,s.add(w);const E=new P(new eo(18,36),new me({color:"#5a6e59",roughness:.16,metalness:.25,transparent:!0,opacity:.88}));E.rotation.x=-Math.PI/2,E.position.set(186,1.55,-242),s.add(E);const C=(B=et.pbr.paving)!=null&&B.diff?et.pbr.paving.diff.clone():null,x=(W=et.pbr.paving)!=null&&W.nor?et.pbr.paving.nor.clone():null;for(const k of[C,x])k&&(k.needsUpdate=!0,k.wrapS=on,k.wrapT=on,k.repeat.set(14,14));C&&(C.colorSpace=mt);const v=new P(new X(44,.35,42),new me({color:"#dcd2c0",map:C,normalMap:x,normalScale:new Ye(.55,.55),roughness:.82}));return v.position.set(0,_t.templePlinthY-.14,0),v.receiveShadow=!0,s.add(v),{mesh:M,gopiWater:E,mat:S}}function P_(s){const e=new rt(1800,32,20),t=new Fn({side:Zt,depthWrite:!1,uniforms:{uSunDir:{value:new N(-.6,.32,-.4).normalize()},uTime:{value:0},uTopColor:{value:new ge("#3d6a99")},uHorizonColor:{value:new ge("#dfd5c3")},uSunColor:{value:new ge("#ffcf86")},uNightFactor:{value:0},uCloudOpacity:{value:.48}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      uniform float uCloudOpacity;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.06;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 sky = mix(uHorizonColor, uTopColor, pow(h, 0.58));

        // Sun glow & disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        sky += uSunColor * pow(sunDot, 10.0) * 0.38 * (1.0 - uNightFactor * 0.85);
        sky += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 1.15 * (1.0 - uNightFactor);

        // Soft drifting coastal clouds above horizon
        if (dir.y > 0.02) {
          vec2 uv = dir.xz / (dir.y + 0.24) * 1.1 + vec2(uTime * 0.008, uTime * 0.004);
          float cl = fbm(uv * 1.6);
          float cloudMask = smoothstep(0.46, 0.78, cl) * smoothstep(0.02, 0.18, dir.y);
          vec3 cloudCol = mix(vec3(0.95, 0.93, 0.89), uSunColor * 1.05, 0.28 + 0.42 * pow(sunDot, 3.0));
          cloudCol = mix(cloudCol, vec3(0.18, 0.21, 0.28), uNightFactor * 0.85);
          sky = mix(sky, cloudCol, cloudMask * uCloudOpacity);
        }

        // Subtle crisp pinpoint stars & crescent moon at night
        if (uNightFactor > 0.05 && dir.y > 0.08) {
          vec3 sc = floor(dir * 195.0);
          float s = hash(sc.xz + sc.y * 57.1);
          float star = smoothstep(0.996, 0.9998, s) * uNightFactor * smoothstep(0.08, 0.32, dir.y);
          sky += vec3(0.92, 0.94, 1.0) * star * 0.95;
          vec3 moonDir = normalize(vec3(0.42, 0.46, -0.55));
          float m = max(dot(dir, moonDir), 0.0);
          sky += vec3(0.88, 0.9, 0.98) * smoothstep(0.997, 0.9988, m) * uNightFactor * 0.95;
          sky += vec3(0.4, 0.48, 0.62) * pow(m, 36.0) * uNightFactor * 0.32;
        }

        // Ground bounce below horizon so nothing turns harsh black
        if (dir.y < 0.0) {
          sky = mix(uHorizonColor, uHorizonColor * 0.72, clamp(-dir.y * 3.0, 0.0, 1.0));
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),n=new P(e,t);s.add(n);const i=new xt(3e3,3e3,96,96);i.rotateX(-Math.PI/2);const r=new Fn({transparent:!0,uniforms:{uTime:{value:0},uSunDir:{value:new N(-.6,.32,-.4).normalize()},uSunColor:{value:new ge("#ffcb7d")},uDeepColor:{value:new ge("#193f4c")},uShallowColor:{value:new ge("#34686d")},uSkyColor:{value:new ge("#b6cad4")},uFogColor:{value:new ge("#dfd5c3")},uFogDensity:{value:.0014},uNightFactor:{value:0},uOpacity:{value:.93}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vNormalEst;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.075 + uTime * 1.15) * 0.14;
        float w2 = cos(p.z * 0.092 + uTime * 0.92 + p.x * 0.03) * 0.10;
        float w3 = sin((p.x - p.z) * 0.14 + uTime * 1.55) * 0.05;
        p.y += w1 + w2 + w3;

        float dx = cos(p.x * 0.075 + uTime * 1.15) * 0.075 * 0.14
                 - sin(p.z * 0.092 + uTime * 0.92 + p.x * 0.03) * 0.03 * 0.10
                 + cos((p.x - p.z) * 0.14 + uTime * 1.55) * 0.14 * 0.05;
        float dz = -sin(p.z * 0.092 + uTime * 0.92 + p.x * 0.03) * 0.092 * 0.10
                 - cos((p.x - p.z) * 0.14 + uTime * 1.55) * 0.14 * 0.05;
        vNormalEst = normalize(vec3(-dx, 1.0, -dz));
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uNightFactor;
      uniform float uOpacity;
      varying vec3 vWorldPos;
      varying vec3 vNormalEst;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i+vec2(1.,0.)), f.x), mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), f.x), f.y);
      }

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        // Fine micro-ripples for realistic Arabian Sea shimmer (no zebra stripes!)
        vec2 wp = vWorldPos.xz;
        float r1 = vnoise(wp * 0.18 + vec2(uTime * 0.22, uTime * 0.11));
        float r2 = vnoise(wp * 0.42 - vec2(uTime * 0.17, uTime * 0.26));
        float r3 = vnoise(wp * 0.9 + vec2(uTime * 0.35, -uTime * 0.19));
        vec3 ripple = vec3((r1 - 0.5) * 0.14 + (r2 - 0.5) * 0.11 + (r3 - 0.5) * 0.06, 0.0,
                           (r2 - 0.5) * 0.14 + (r1 - 0.5) * 0.09);
        vec3 N = normalize(vNormalEst + ripple);

        // Fresnel sky reflection
        float fresnel = pow(1.0 - max(dot(viewDir, N), 0.0), 3.6);
        fresnel = clamp(fresnel * 0.85 + 0.06, 0.0, 0.92);

        // Slight turquoise variation for Gomti / shallow coast
        float shallowMask = smoothstep(-280.0, -75.0, vWorldPos.x) * 0.72 + (r1 * 0.18);
        vec3 baseWater = mix(uDeepColor, uShallowColor, clamp(shallowMask, 0.0, 1.0));
        vec3 col = mix(baseWater, uSkyColor, fresnel);

        // Smooth golden sun reflection lane
        vec3 halfV = normalize(normalize(uSunDir) + viewDir);
        float specBroad = pow(max(dot(N, halfV), 0.0), 48.0) * 0.65;
        float specTight = pow(max(dot(N, halfV), 0.0), 220.0) * 1.45;
        col += uSunColor * (specBroad + specTight) * (1.0 - uNightFactor * 0.85);

        // Gentle soft organic sea crest glints (very subtle, zero harsh stripes!)
        float foam = smoothstep(0.76, 0.92, r1 * 0.55 + r2 * 0.45) * 0.14 * (1.0 - uNightFactor * 0.6);
        col = mix(col, vec3(0.84, 0.86, 0.84), foam);

        // Atmospheric distance fog
        float dist = length(cameraPosition - vWorldPos);
        float fogAmt = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 1.0));

        gl_FragColor = vec4(col, uOpacity);
      }
    `}),o=new P(i,r);o.position.y=_t.seaLevel,o.renderOrder=1,s.add(o);const a=new Gu("#ffe4b8",2.4);a.position.set(-140,95,-90),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=10,a.shadow.camera.far=480;const c=135;a.shadow.camera.left=-c,a.shadow.camera.right=c,a.shadow.camera.top=c,a.shadow.camera.bottom=-c,a.shadow.bias=-5e-4,s.add(a),s.add(a.target);const l=new vf("#c8dff2","#8f7d65",.85);s.add(l);const u=new bf("#f2e6d4",.25);s.add(u);const d=new Za("#dfd5c3",.0014);s.fog=d;const f={nightFactor:0,sunElevation:.5,isEvening:!1};function h(m,_,g,p){const S=(m-6)/12.75*Math.PI,M=Math.sin(S),y=Math.cos(S),T=new N(y*.88,Math.max(-.25,M),-.36).normalize(),w=Math.max(0,Math.min(1,(-M+.14)/.34)),E=Math.max(0,1-Math.abs(M-.14)/.26)*(1-w*.5),C=_==="rain"?1:0,x=_==="fog"?1:0;f.nightFactor=w,f.sunElevation=M,f.isEvening=m>=17.5||m<=6.2;const v=new ge("#2d6da8"),I=new ge("#5a6085"),U=new ge("#131b29"),D=v.clone().lerp(I,E*.72).lerp(U,w),B=new ge("#e8decb"),W=new ge("#efad6e"),k=new ge("#252d3c"),$=B.clone().lerp(W,E*.85).lerp(k,w);C&&(D.lerp(new ge("#4a535c"),.65),$.lerp(new ge("#7c8287"),.65));const F=new ge("#fff3d6").lerp(new ge("#ffad5c"),E);t.uniforms.uSunDir.value.copy(T),t.uniforms.uTime.value=g,t.uniforms.uTopColor.value.copy(D),t.uniforms.uHorizonColor.value.copy($),t.uniforms.uSunColor.value.copy(F),t.uniforms.uNightFactor.value=w,t.uniforms.uCloudOpacity.value=C?.82:x?.65:.34,r.uniforms.uTime.value=g,r.uniforms.uSunDir.value.copy(T),r.uniforms.uSunColor.value.copy(F),r.uniforms.uSkyColor.value.copy($).lerp(D,.42),r.uniforms.uDeepColor.value.copy(new ge("#193f4c").lerp(new ge("#11202c"),w)),r.uniforms.uShallowColor.value.copy(new ge("#34686d").lerp(new ge("#1d333c"),w)),r.uniforms.uFogColor.value.copy($),r.uniforms.uNightFactor.value=w;const Z=x?.0046:C?.0028:.00125;d.color.copy($),d.density=Z,r.uniforms.uFogDensity.value=Z,p&&(a.target.position.set(p.x,2,p.z),a.position.set(p.x+T.x*160,Math.max(24,T.y*160),p.z+T.z*160),n.position.set(p.x,0,p.z)),a.color.copy(F),a.intensity=(C?.85:2.35)*(1-w*.82)+w*.48,w>.7&&a.color.lerp(new ge("#9cb4d6"),(w-.7)/.3),l.color.copy(new ge("#c8dff2").lerp(new ge("#4a5b78"),w)),l.groundColor.copy(new ge("#8f7d65").lerp(new ge("#3e352c"),w)),l.intensity=.88-w*.36,u.intensity=.24+w*.16}return{sky:n,sea:o,seaMat:r,skyMat:t,sunLight:a,hemiLight:l,fog:d,state:f,update:h}}function I_(s){const e=[],t=[],n=[],i=at("concrete",{color:"#bab2a4",roughness:.9,repX:4,repY:1}),r=at("paving",{color:"#c8bfb0",roughness:.88,repX:6,repY:1}),o=new me({color:"#474540",roughness:.72,metalness:.45}),a=new zi({color:"#24221f",transparent:!0,opacity:.7}),c=new me({color:"#ffe8b5",emissive:"#ffbc5e",emissiveIntensity:.1,roughness:.25});for(const h of ys){const m=h.x2-h.x1,_=h.z2-h.z1,g=Math.hypot(m,_),p=Math.atan2(m,_),S=(h.x1+h.x2)*.5,M=(h.z1+h.z2)*.5;if(h.cableStayed){D_(s,h,e,c);continue}if(h.id==="south_bridge"){L_(s,h,e,c);continue}const y=at("asphalt",{color:"#66635e",roughness:.88,normalScale:.7,repX:Math.max(1,h.width/4),repY:Math.max(2,g/4.2)});n.push(y);const T=Math.max(6,Math.ceil(g/8)),w=new xt(h.width,g+2.2,2,T);w.rotateX(-Math.PI/2),w.rotateY(p);const E=w.attributes.position;for(let Z=0;Z<E.count;Z++){const oe=E.getX(Z)+S,ae=E.getZ(Z)+M,Ae=pt(oe,ae);E.setY(Z,Math.max(Ae,1.88)+.08)}w.computeVertexNormals();const C=new P(w,y);C.position.set(S,0,M),C.receiveShadow=!0,s.add(C);const x=et.roadDash.clone();x.needsUpdate=!0,x.wrapS=on,x.wrapT=In,x.repeat.set(Math.max(2,Math.floor(g/5.5)),1);const v=new Mt({map:x,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),I=new xt(g-4,.32,Math.max(4,T),1);I.rotateX(-Math.PI/2),I.rotateY(p-Math.PI/2);const U=I.attributes.position;for(let Z=0;Z<U.count;Z++){const oe=U.getX(Z)+S,ae=U.getZ(Z)+M;U.setY(Z,Math.max(pt(oe,ae),1.88)+.11)}const D=new P(I,v);D.position.set(S,0,M),s.add(D);const B=h.id.includes("temple")||h.id.includes("bazaar")||h.id.includes("teenbatti")||h.id.includes("town")||h.id.includes("station")||h.id.includes("plaza");if(B){const Z=Math.cos(p),oe=-Math.sin(p);for(const ae of[-1,1]){const Ae=ae*(h.width*.5+_t.footpathWidth*.5),Be=new X(_t.footpathWidth,.22,g),Q=new P(Be,r),O=Math.max(pt(S+Z*Ae,M+oe*Ae),1.9);Q.position.set(S+Z*Ae,O+.08,M+oe*Ae),Q.rotation.y=p,Q.receiveShadow=!0,s.add(Q);const ee=ae*(h.width*.5+.1),q=new P(new X(.22,.24,g),i);q.position.set(S+Z*ee,O+.09,M+oe*ee),q.rotation.y=p,s.add(q)}for(const ae of[.12,.88]){const Ae=h.x1+m*ae,Be=h.z1+_*ae,Q=Math.max(pt(Ae,Be),1.9)+.12,O=new P(new xt(h.width-.6,2.4),new Mt({map:et.zebra,transparent:!0,depthWrite:!1}));O.rotation.x=-Math.PI/2,O.rotation.z=p,O.position.set(Ae,Q,Be),s.add(O)}}const W=Math.max(2,Math.floor(g/28)),k=Math.cos(p),$=-Math.sin(p),F=[];for(let Z=0;Z<=W;Z++){const oe=Z/W,ae=h.x1+m*oe+k*(h.width*.5+1.45),Ae=h.z1+_*oe+$*(h.width*.5+1.45),Be=Math.max(pt(ae,Ae),1.9);if(Math.abs(ae)<12&&Math.abs(Ae)<34){F.length=0;continue}const Q=B?6.6:7.4,O=new P(new Ce(.08,.13,Q,6),o);O.position.set(ae,Be+Q*.5,Ae),O.castShadow=B,s.add(O);const ee=new P(new X(1.5,.09,.09),o);ee.position.set(ae-k*.72,Be+Q-.15,Ae-$*.72),ee.rotation.y=p,s.add(ee);const q=new P(new X(.45,.12,.24),c);if(q.position.set(ae-k*1.32,Be+Q-.24,Ae-$*1.32),q.rotation.y=p,s.add(q),e.push(q),B&&Z%2===1&&t.length<2){const xe=new Ws("#ffbd6b",0,32,1.5);xe.position.set(ae-k*1.32,Be+Q-.6,Ae-$*1.32),s.add(xe),t.push(xe)}const se=new N(ae,Be+Q-.9,Ae),fe=new P(new X(1.1,.08,.08),o);if(fe.position.copy(se),fe.rotation.y=p,s.add(fe),F.length===1&&se.distanceTo(F[0])<36){const xe=F[0];for(const ue of[-.42,.42]){const _e=xe.clone().add(new N(k*ue,0,$*ue)),Le=se.clone().add(new N(k*ue,0,$*ue)),L=_e.clone().lerp(Le,.5);L.y-=1.05;const We=new nf(_e,L,Le),ve=new si(new St().setFromPoints(We.getPoints(8)),a);s.add(ve)}}F[0]=se}}const l=at("asphalt",{color:"#8d8980",roughness:.88,repX:2,repY:2});n.push(l);const u=[[0,-42,6.2],[42,-98,11.2],[-56,-42,5.8],[68,-42,5.8],[112,-42,6.2],[112,-98,6.2],[-88,-42,6],[-98,-98,6.2]];for(const[h,m,_]of u){const g=new P(new Ce(_,_,.14,18),l);g.position.set(h,Math.max(pt(h,m),1.88)+.04,m),g.receiveShadow=!0,s.add(g)}N_(s,e,c);const d=U_(s);function f(h,m,_){c.emissiveIntensity=.08+m*2.2;for(const p of t)p.intensity=m*16;const g=_==="rain"?.34:.88;for(const p of n)p.roughness=g,p.metalness=_==="rain"?.25:.02;if(d){const p=h*6.5%420-210;d.position.z=p}}return{update:f,lampLights:t,lampBulbs:e}}function D_(s,e,t,n){const i=e.x2-e.x1,r=e.z2-e.z1,o=Math.hypot(i,r),a=Math.atan2(i,r),c=28,l=at("asphalt",{color:"#787670",roughness:.85,repX:2,repY:2}),u=at("concrete",{color:"#e6e1d7",roughness:.65,emissive:"#22201d",emissiveIntensity:.12,repX:2,repY:2}),d=new zi({color:"#e6e2da"}),f=new me({color:"#d4a652",roughness:.35,metalness:.45});for(let _=0;_<c;_++){const g=_/c,p=(_+1)/c,S=(g+p)*.5,M=2.4+Math.sin(g*Math.PI)*9.5,y=2.4+Math.sin(p*Math.PI)*9.5,T=(M+y)*.5,w=o/c+.55,E=e.x1+i*S,C=e.z1+r*S,x=Math.atan2(y-M,o/c),v=new Oe;v.position.set(E,T,C),v.rotation.order="YXZ",v.rotation.y=a,v.rotation.x=-x;const I=new P(new X(e.width,.9,w),u);I.castShadow=!0,I.receiveShadow=!0,v.add(I);const U=new P(new X(e.width-1.2,.14,w),l);U.position.y=.46,v.add(U);for(const D of[-1,1]){const B=new P(new X(.28,1.1,w),u);B.position.set(D*(e.width*.5-.16),.95,0),v.add(B)}if(_%4===0){const D=new P(new X(.35,.16,.25),n);D.position.set(e.width*.42,4.2,0);const B=new P(new Ce(.06,.08,3.6,5),u);B.position.set(e.width*.46,2.3,0),v.add(B,D),t.push(D)}if(s.add(v),_%7===0&&_>0){const D=new P(new Ce(1.1,1.45,T+4,8),u);D.position.set(E,(T-4)*.5,C),s.add(D)}}const h=Math.cos(a),m=-Math.sin(a);for(const _ of[.28,.72]){const g=e.x1+i*_,p=e.z1+r*_,S=2.4+Math.sin(_*Math.PI)*9.5,M=38,y=new Oe;y.position.set(g,S-6,p),y.rotation.y=a;for(const x of[-1,1]){const v=new P(new X(1.8,M,2.4),u);v.position.set(x*3.8,M*.48,0),v.rotation.z=x*.075,v.castShadow=!0,y.add(v)}const T=new P(new X(10.5,1.8,2.2),u);T.position.y=19;const w=new P(new X(6.8,2.1,2.5),f);w.position.y=33;const E=new P(new It(1.4,8,6),f);E.position.y=M+2,y.add(T,w,E),s.add(y);const C=S+26;for(let x=-5;x<=5;x++){if(x===0)continue;const v=Math.max(.03,Math.min(.97,_+x*.038)),I=e.x1+i*v,U=e.z1+r*v,D=2.4+Math.sin(v*Math.PI)*9.5+.8;for(const B of[-1,1]){const W=new N(g+h*B*2.2,C-Math.abs(x)*1.4,p+m*B*2.2),k=new N(I+h*B*(e.width*.48),D,U+m*B*(e.width*.48));s.add(new si(new St().setFromPoints([W,k]),d))}}}}function L_(s,e,t,n){const i=at("concrete",{color:"#ccc4b5",roughness:.78}),r=at("asphalt",{color:"#615e59",roughness:.88}),o=e.z2-e.z1,a=12;for(let c=0;c<a;c++){const l=c/a,u=(c+1)/a,d=(l+u)*.5,f=2.2+Math.sin(l*Math.PI)*2.8,h=2.2+Math.sin(u*Math.PI)*2.8,m=(f+h)*.5,_=e.z1+o*d,g=new P(new X(e.width,.7,o/a+.3),i);g.position.set(e.x1,m-.35,_),g.rotation.x=-Math.atan2(h-f,o/a),g.receiveShadow=!0,s.add(g);const p=new P(new X(e.width-1,.1,o/a+.3),r);p.position.set(e.x1,m+.04,_),p.rotation.x=g.rotation.x,s.add(p);for(const S of[-1,1]){const M=new P(new X(.25,1,o/a+.2),i);M.position.set(e.x1+S*(e.width*.5-.15),m+.5,_),s.add(M)}if(c%4===2){const S=new P(new Ce(.7,.9,m+3.5,8),i);S.position.set(e.x1,(m-3.5)*.5,_),s.add(S);const M=new P(new X(.3,.14,.2),n);M.position.set(e.x1+e.width*.45,m+3.2,_),t.push(M),s.add(M)}}}function N_(s,e,t){const a=new me({color:"#dcd9d2",roughness:.45,metalness:.45}),c=at("wood",{color:"#9c8364",roughness:.85,repX:1,repY:8}),l=new zi({color:"#b5b2ac"});for(const d of[47,89]){for(const _ of[-1,1]){const g=new P(new X(.65,14,.65),a);g.position.set(34+_*2.1,9,d),g.castShadow=!0,s.add(g)}const h=new P(new X(5,.7,.6),a);h.position.set(34,2+13.5,d);const m=new P(new X(4.4,.45,.5),a);m.position.set(34,2+10.5,d),s.add(h,m)}const u=16;for(let d=0;d<u;d++){const f=(d+.5)/u,h=42+52*f,m=2.2+Math.sin(f*Math.PI)*4.4,_=new P(new X(3.8,.28,52/u+.2),c);_.position.set(34,m,h),_.receiveShadow=!0,s.add(_);for(const g of[-1,1]){const p=new P(new X(.08,1.05,52/u+.1),a);p.position.set(34+g*1.85,m+.62,h),s.add(p)}if(d%4===1){const g=new P(new rt(.14,6,6),t);g.position.set(34+1.85,m+1.4,h),e.push(g),s.add(g)}}for(const d of[-1,1]){const f=[];for(let h=0;h<=20;h++){const m=h/20,_=47+m*42,p=6.9+Math.pow(m-.5,2)*4*8.4;f.push(new N(34+d*2,p,_))}s.add(new si(new St().setFromPoints(f),l));for(let h=2;h<19;h+=2){const m=f[h],_=(m.z-42)/52,g=2.2+Math.sin(_*Math.PI)*4.4+.2;s.add(new si(new St().setFromPoints([m,new N(m.x,g,m.z)]),l))}}}function U_(s){const t=new me({color:"#585450",metalness:.65,roughness:.4}),n=at("rock",{color:"#78726a",roughness:.95,repX:1,repY:40}),i=new P(new X(5.2,.24,440),n);i.position.set(205,2.02,0),i.receiveShadow=!0,s.add(i);for(const f of[-.82,.82]){const h=new P(new X(.14,.16,440),t);h.position.set(205+f,2.18,0),s.add(h)}const r=new Oe;r.position.set(205,2.28,-40);const o=new me({color:"#3b5878",roughness:.45,metalness:.25}),a=new me({color:"#e2d7be",roughness:.5}),c=new me({color:"#456078",roughness:.48,metalness:.2}),l=new me({color:"#242b33",roughness:.15,metalness:.6}),u=new P(new X(2.9,3.6,13),o);u.position.set(0,2.1,0),u.castShadow=!0,r.add(u);const d=new P(new X(2.96,.55,13.06),a);d.position.set(0,1.85,0),r.add(d);for(let f=1;f<=4;f++){const h=-f*14.5,m=new P(new X(2.8,3.2,13.2),c);m.position.set(0,1.9,h),m.castShadow=!0,r.add(m);const _=new P(new X(2.85,.4,13.24),a);_.position.set(0,2,h),r.add(_);for(let g=-4;g<=4;g+=2){const p=new P(new X(2.88,.72,1.1),l);p.position.set(0,2.45,h+g),r.add(p)}}return s.add(r),r}function F_(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new St;let l=0;for(let u=0;u<s.length;++u){const d=s[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0;const d=[];for(let f=0;f<s.length;++f){const h=s[f].index;for(let m=0;m<h.count;++m)d.push(h.getX(m)+u);u+=s[f].attributes.position.count}c.setIndex(d)}for(const u in r){const d=Wl(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][f]);const m=Wl(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Wl(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Lt(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let f=0,h=u.count;f<h;f++)for(let m=0;m<t;m++){const _=u.getComponent(f,m);a.setComponent(f+d,m,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Xl(s,e){if(e===Gh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ia||e===Mu){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Ia)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Pn(s,e,t={}){const n=new Set(t.skip||[]);e.updateMatrixWorld(!0);const i=t.localSpace?e.matrixWorld.clone().invert():null,r=new Map,o=[];if(e.traverse(c=>{var h;if(!c.isMesh||c.isInstancedMesh||t.onlyVisible&&!c.visible)return;let l=c;for(;l;){if(n.has(l)||t.onlyVisible&&!l.visible)return;l=l.parent}const u=c.material;if(!u||Array.isArray(u)||u.transparent&&!t.includeTransparent||!c.geometry||!((h=c.geometry.attributes)!=null&&h.position))return;let d=c.geometry.clone();d.index&&(d=d.toNonIndexed());for(const m of Object.keys(d.attributes))m!=="position"&&m!=="normal"&&m!=="uv"&&d.deleteAttribute(m);if(d.attributes.normal||d.computeVertexNormals(),!d.attributes.uv){const m=d.attributes.position.count;d.setAttribute("uv",new Lt(new Float32Array(m*2),2))}if(i){const m=new je().multiplyMatrices(i,c.matrixWorld);d.applyMatrix4(m)}else d.applyMatrix4(c.matrixWorld);const f=u.uuid+(c.castShadow?"_cs":"")+(c.receiveShadow?"_rs":"");r.has(f)||r.set(f,{mat:u,geos:[],castShadow:!!c.castShadow,receiveShadow:!!c.receiveShadow}),r.get(f).geos.push(d),o.push(c)}),o.length<2)return 0;const a=t.localSpace?e:new Oe;t.localSpace||(a.name=(e.name||"static")+"_merged");for(const c of o)c.parent&&c.parent.remove(c);for(const c of r.values()){const l=F_(c.geos,!1);if(!l)continue;for(const d of c.geos)d.dispose();const u=new P(l,c.mat);u.castShadow=c.castShadow,u.receiveShadow=c.receiveShadow,a.add(u)}return t.localSpace||s.add(a),o.length}function O_(s){const e=new Oe,t=_t.templePlinthY;e.position.set(0,t,0);const n=at("sandstone",{color:"#dccab0",roughness:.82,normalScale:.9,repX:3,repY:2}),i=at("sandstone",{color:"#c4ab8a",roughness:.78,normalScale:1,repX:4,repY:1}),r=at("sandstone",{color:"#9e8669",roughness:.86,normalScale:.95,repX:2,repY:2}),o=at("marble",{color:"#eae3d6",roughness:.24,metalness:.05,repX:6,repY:6}),a=new me({color:"#d4a348",roughness:.28,metalness:.78}),c=new me({color:"#cfd3d6",roughness:.22,metalness:.85}),l=new me({color:"#c2923d",roughness:.32,metalness:.72}),u=new me({color:"#27292e",roughness:.34,metalness:.12}),d=new me({color:"#ffcc55",emissive:"#ff8a18",emissiveIntensity:3.2,roughness:.15}),f=new P(new X(28,.22,26),o);f.position.set(0,.1,0),f.receiveShadow=!0,e.add(f);const h=new P(new xt(3.4,3.4),new Mt({map:et.rangoli,transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(0,.23,12.2),e.add(h);const m=3.2;for(const Y of[-12.5,12.5]){const A=new P(new X(11,m,1.1),n);A.position.set(Y,m*.5,18.5),A.castShadow=!0,A.receiveShadow=!0,e.add(A);const b=new P(new X(11.4,.35,1.45),i);b.position.set(Y,m+.16,18.5),e.add(b)}for(const Y of[-12.5,12.5]){const A=new P(new X(11,m,1.1),n);A.position.set(Y,m*.5,-18.5),A.castShadow=!0,A.receiveShadow=!0,e.add(A);const b=new P(new X(11.4,.35,1.45),i);b.position.set(Y,m+.16,-18.5),e.add(b)}for(const Y of[-18.5,18.5]){const A=new P(new X(1.1,m,38),n);A.position.set(Y,m*.5,0),A.castShadow=!0,e.add(A);const b=new P(new X(1.45,.35,38.4),i);b.position.set(Y,m+.16,0),e.add(b)}Yl(e,0,18.5,n,i,a),Yl(e,0,-18.5,n,i,a);const _=.2,g=new P(new X(15.5,.32,18),i);g.position.set(0,.16,1),g.receiveShadow=!0,e.add(g);for(const Y of[-6.2,-3.1,3.1,6.2])for(const A of[8.2,4.2,.2,-3.6]){if(Math.abs(Y)<4&&A<1)continue;const b=ql(5.8,n,r);b.position.set(Y,_,A),e.add(b)}const p=new P(new X(15.8,.9,12.2),i);p.position.set(0,6.2,3.6),p.castShadow=!0,e.add(p);for(let Y=0;Y<5;Y++){const A=14.5-Y*2.1,b=1.25,G=7+Y*1.18,K=new P(new X(A,b,A*.84),Y%2===0?n:i);if(K.position.set(0,G,3.6),K.castShadow=!0,K.receiveShadow=!0,e.add(K),Y<4)for(const re of[-1,1]){const te=new P(new It(.65,1,8),r);te.position.set(re*(A*.45),G+b*.65,3.6+A*.34),e.add(te)}}const S=new P(new rt(.58,12,10),a);S.position.set(0,13.4,3.6),e.add(S);const M=new P(new X(11,.42,9.2),o);M.position.set(0,.21,-6),M.receiveShadow=!0,e.add(M);const y=7.8,T=new P(new X(11.4,y,1.1),n);T.position.set(0,y*.5,-10.6),T.castShadow=!0,e.add(T);for(const Y of[-5.4,5.4]){const A=new P(new X(1.1,y,9.4),n);A.position.set(Y,y*.5,-6),A.castShadow=!0,e.add(A)}const w=new P(new X(11.6,2.2,1.2),i);w.position.set(0,6.7,-1.6),e.add(w);for(const Y of[-3.9,3.9]){const A=new P(new X(3.4,5.6,1.15),n);A.position.set(Y,2.8,-1.6),e.add(A)}for(const Y of[-1,1]){const A=new P(new X(1.45,4.7,.16),c);A.position.set(Y*2.15,2.55,-1.1),A.rotation.y=Y*-1.08,e.add(A)}const E=new Oe;E.position.set(0,7.6,-6);const C=12;for(let Y=0;Y<C;Y++){const A=Y/(C-1),b=6.2*Math.pow(1-A*.72,.82),G=2.05,K=Y*1.9,re=Y%3===0?i:Y%2===0?n:r,te=new P(new X(b*1.85,G,b*1.85),re);te.position.y=K,te.castShadow=!0,te.receiveShadow=!0,E.add(te);for(const de of[0,Math.PI/2,Math.PI,-Math.PI/2]){const ne=new P(new X(b*.85,G*.94,b*2.08),re);ne.position.y=K,ne.rotation.y=de,E.add(ne)}if(Y>0&&Y<8&&Y%2===1)for(const de of[-1,1])for(const ne of[-1,1]){const le=new P(new It(b*.24,3.2-A*1.2,8),i);le.position.set(de*b*.76,K+1.2,ne*b*.76),E.add(le)}}const x=C*1.9,v=new P(new Ce(2.15,2.15,1.05,16),i);v.position.y=x+.5;const I=new P(new rt(.95,14,10),a);I.position.y=x+1.85;const U=new P(new It(.48,2.2,10),a);U.position.y=x+3.4,E.add(v,I,U);const D=new P(new Ce(.08,.12,9.5,6),a);D.position.set(.6,x+6.5,0),E.add(D);const B=new xt(7.8,2.8,12,4);B.translate(3.9,0,0);const W=new me({color:"#d97228",emissive:"#6e2806",emissiveIntensity:.22,roughness:.75,side:Ot}),k=new P(B,W);k.position.set(.6,x+9.4,0),E.add(k),e.add(E);const $=B_(u,a,d,l);$.position.set(0,.42,-7.6),e.add($);const F=new Ws("#ffbd68",22,18,1.5);F.position.set(0,3.8,-5.2),e.add(F);const Z=new Ws("#ffcf86",10,20,1.6);Z.position.set(0,4.4,3.4),e.add(Z);const oe=[];for(const Y of[-1.75,1.75]){const A=new P(new Ce(.025,.025,2.3,6),l);A.position.set(Y,4.65,5.2);const b=new Oe;b.position.set(Y,3.55,5.2);const G=new P(new Ce(.16,.34,.56,12),l);G.position.y=-.28;const K=new P(new rt(.07,8,8),a);K.position.y=-.52,b.add(G,K),e.add(A,b),oe.push({pivot:b,amp:0,phase:0,worldPos:new N(Y,t+2.8,5.2)})}const ae=new Oe,Ae=new P(new Ce(.26,.22,.04,14),l),Be=new P(new It(.07,.19,8),d);Be.position.y=.12;const Q=new Ws("#ffaa38",5,6,1.6);Q.position.y=.2,ae.add(Ae,Be,Q),ae.position.set(1.4,2.1,-5),e.add(ae);const O=new Oe,ee=28;for(let Y=0;Y<ee;Y++){const A=Y/(ee-1),b=(t+.12)*(1-A)+.62*A,G=19.2+A*23,K=new P(new X(12.6,b+.8,1.15),Y%2===0?n:i);K.position.set(0,(b-.8)*.5+.36,G),K.receiveShadow=!0,O.add(K)}for(const Y of[-6.5,6.5]){const A=new P(new X(.82,1.45,24.4),i);A.position.set(Y,t*.52+.72,30.7),A.rotation.x=Math.atan2(t-.62,23),O.add(A)}for(let Y=0;Y<10;Y++){const A=Y/9,b=t*(1-A)+2.1*A,G=-19.2-A*10.5,K=new P(new X(10.5,b,1.25),n);K.position.set(0,b*.5,G),K.receiveShadow=!0,O.add(K)}const q=new P(new X(64,1.2,16),i);q.position.set(-10,.25,48),q.receiveShadow=!0,O.add(q);for(const Y of[-26,-14,10]){const A=new Oe;A.position.set(Y,.85,51);const b=new P(new X(3.8,.32,3.8),r);b.position.y=.16,A.add(b);for(const ne of[-1.4,1.4])for(const le of[-1.4,1.4]){const Fe=ql(3.1,n,r,.16);Fe.position.set(ne,.22,le),A.add(Fe)}const G=new P(new X(4.35,.22,4.35),r);G.position.y=3.25;const K=new P(new Ce(1.75,1.9,.55,12),n);K.position.y=3.55;const re=new P(new rt(1.95,14,10,0,Math.PI*2,0,Math.PI*.56),i);re.position.y=3.72;const te=new P(new Ce(.32,.48,.22,10),a);te.position.y=5.65;const de=new P(new It(.22,.95,8),a);de.position.y=6.18,A.add(G,K,re,te,de),O.add(A)}const se=[],fe=[];for(let Y=0;Y<28;Y++){const A=-42+Y*2.9+Math.sin(Y*1.7)*2.5,b=59+Math.cos(Y*2.1)*7.5,G=new Oe,K=new P(new Ce(.18,.11,.08,8),r),re=new P(new It(.06,.16,6),d);re.position.y=.1,G.add(K,re),G.position.set(A,.08,b),O.add(G),fe.push(G),se.push({x:A,z:b,phase:Y*.9})}const xe=120,ue=new xt(.14,.14),_e=new Mt({color:"#e88a24",side:Ot}),Le=new Fu(ue,_e,xe);Le.instanceMatrix.setUsage(Qh);const L=[],We=new wt;for(let Y=0;Y<xe;Y++)L.push({x:0,y:-50,z:0,vx:0,vy:0,vz:0,life:0}),We.position.set(0,-50,0),We.updateMatrix(),Le.setMatrixAt(Y,We.matrix);s.add(Le),Pn(null,e,{localSpace:!0,skip:[k,ae,...oe.map(Y=>Y.pivot)]}),Pn(null,O,{localSpace:!0,skip:[...fe]}),s.add(e),s.add(O);function ve(Y){for(let A=0;A<xe;A++)L[A]={x:Y.x+(Math.random()-.5)*6,y:Y.y+3.5+Math.random()*2.5,z:Y.z+(Math.random()-.5)*6,vx:(Math.random()-.5)*1.4,vy:-.9-Math.random()*1.2,vz:(Math.random()-.5)*1.4,life:3.5+Math.random()*2}}function Ne(){for(const Y of oe)Y.amp=.45}const we=B.attributes.position.array.slice();function Ue(Y,A,b,G){const K=B.attributes.position;for(let de=0;de<K.count;de++){const ne=we[de*3],le=we[de*3+1],Fe=ne/7.8,he=Math.sin(Y*3.8-ne*.9)*.58*Fe,Ee=-Fe*Fe*.45;K.setZ(de,he),K.setY(de,le+Ee+Math.sin(Y*2.3+ne)*.1*Fe)}K.needsUpdate=!0,ae.position.set(1.3+Math.sin(Y*1.6)*.42,2.15+Math.cos(Y*1.6)*.46,-5);for(const de of oe)de.amp>.005?(de.phase+=A*7.5,de.amp*=Math.pow(.28,A),de.pivot.rotation.z=Math.sin(de.phase)*de.amp):de.pivot.rotation.z=0;F.intensity=18+b*18,Z.intensity=8+b*14,d.emissiveIntensity=1.4+b*2+Math.sin(Y*8)*.25;const re=b>.15||G;for(let de=0;de<fe.length;de++){const ne=fe[de];if(ne.visible=re,re){const le=se[de];ne.position.y=.08+Math.sin(Y*1.5+le.phase)*.06,ne.position.x=le.x+Math.sin(Y*.3+le.phase)*.4}}let te=!1;for(let de=0;de<xe;de++){const ne=L[de];ne.life>0&&(te=!0,ne.life-=A,ne.x+=(ne.vx+Math.sin(Y*3+de)*.5)*A,ne.y+=ne.vy*A,ne.z+=(ne.vz+Math.cos(Y*2.5+de)*.4)*A,We.position.set(ne.x,ne.y,ne.z),We.rotation.set(Y*2+de,Y*1.5,de),We.scale.setScalar(1),We.updateMatrix(),Le.setMatrixAt(de,We.matrix))}te&&(Le.instanceMatrix.needsUpdate=!0)}return{group:e,bells:oe,update:Ue,triggerPetals:ve,ringNearestBell:Ne}}function ql(s,e,t,n=.28){const i=new Oe,r=new P(new X(n*2.9,.55,n*2.9),t);r.position.y=.275;const o=new P(new Ce(n*.85,n,s-1.25,8),e);o.position.y=.55+(s-1.25)*.5,o.castShadow=!0;const a=new P(new Ce(n*1.12,n*1.12,.32,8),t);a.position.y=s*.56;const c=new P(new X(n*3.1,.7,n*3.1),t);return c.position.y=s-.35,i.add(r,o,a,c),i}function Yl(s,e,t,n,i,r){const o=new Oe;o.position.set(e,0,t);for(const d of[-1,1]){const f=new P(new X(2.2,6.2,2.4),n);f.position.set(d*5.2,3.1,0),f.castShadow=!0,o.add(f)}const a=new P(new X(13.6,1.8,2.8),i);a.position.y=6.8,a.castShadow=!0,o.add(a);const c=new P(new X(9.6,1.4,2.2),n);c.position.y=8.4;const l=new P(new rt(1.7,14,10,0,Math.PI*2,0,Math.PI*.5),i);l.position.y=9.1;const u=new P(new It(.32,1.2,8),r);u.position.y=11.2,o.add(c,l,u),s.add(o)}function B_(s,e,t,n){const i=new Oe,r=new P(new X(4.2,1.15,2.3),new me({color:"#c4b8a6",roughness:.35}));r.position.y=.575;const o=new P(new X(3.4,.32,1.8),e);o.position.y=1.28,i.add(r,o);const a=new P(new xi(1.85,.16,10,28,Math.PI),e);a.position.set(0,2.85,-.45),i.add(a);for(const x of[-1.85,1.85]){const v=new P(new Ce(.11,.14,1.65,8),e);v.position.set(x,2.05,-.45),i.add(v)}const c=new P(new rt(.24,10,10),e);c.position.set(0,4.78,-.45),i.add(c);const l=new Oe;l.position.y=1.44;const u=new P(new Ce(.55,.62,.18,12),e);u.position.y=.09,l.add(u);const d=new me({color:"#e2aa32",roughness:.45,metalness:.15}),f=new P(new Ce(.32,.38,1.05,12),d);f.position.y=.68,l.add(f);const h=new P(new Ce(.34,.25,.85,12),s);h.position.y=1.52,l.add(h);const m=new me({color:"#e87f1e",roughness:.72}),_=new P(new xi(.32,.085,8,18),m);_.position.set(0,1.52,.2),_.rotation.x=.22,_.scale.set(.95,1.5,.6),l.add(_);const g=new P(new rt(.27,14,12),s);g.position.y=2.18,l.add(g);const p=new P(new X(.035,.11,.02),e);p.position.set(0,2.24,.255),l.add(p);const S=new P(new Ce(.14,.26,.56,12),e);S.position.y=2.58,l.add(S);const M=new P(new Ce(.015,.015,.52,6),e);M.position.set(.16,2.88,.04),M.rotation.z=-.3;const y=new P(new rt(.11,10,8),new me({color:"#1b6d6e",emissive:"#0c3b3d",emissiveIntensity:.5,roughness:.3}));y.position.set(.26,3.12,.06),y.scale.set(.85,1.2,.35),l.add(M,y);const T=(x,v,I,U=0)=>{const D=new P(new Ce(.075,.085,.72,8),s);return D.position.set(x,v,.05),D.rotation.z=I,D.rotation.x=U,D};l.add(T(-.46,1.88,.55)),l.add(T(.46,1.88,-.55)),l.add(T(-.36,1.48,.32,.7)),l.add(T(.36,1.48,-.32,.7));const w=new P(new It(.11,.28,10),new me({color:"#f2eee4",roughness:.3}));w.position.set(-.74,2.18,.14),w.rotation.z=.5,l.add(w);const E=new P(new xi(.17,.035,8,16),e);E.position.set(.76,2.22,.14),l.add(E);const C=new P(new Ce(.024,.024,.92,8),e);C.rotation.z=Math.PI/2-.12,C.position.set(.05,1.62,.38),l.add(C),i.add(l);for(const x of[-1.65,-1,1,1.65]){const v=new Oe,I=new P(new Ce(.06,.18,.9,8),n);I.position.y=.45;const U=new P(new Ce(.2,.12,.08,10),n);U.position.y=.92;const D=new P(new It(.06,.18,8),t);D.position.y=1.05,v.add(I,U,D),v.position.set(x,0,1.15),i.add(v)}return i}function k_(s){const e=[],t=[];let n=null;const i=Go.map((O,ee)=>at(ee%2===0?"plaster_cream":"plaster_damaged",{color:O.wall,roughness:.9,normalScale:.65,repX:2,repY:2})),r=Go.map(O=>new me({color:O.trim,roughness:.85})),o=Go.map(O=>new me({color:O.accent,roughness:.72})),a=new me({color:"#252b33",roughness:.18,metalness:.45,emissive:"#ffbc6b",emissiveIntensity:0}),c=new me({color:"#262729",roughness:.55}),l=new me({color:"#dcd8cf",roughness:.65}),u=new me({color:"#1f2e42",roughness:.22,metalness:.65}),d=new me({color:"#c8c4bc",roughness:.6}),f=at("concrete",{color:"#9c9589",roughness:.92,repX:2,repY:2}),h=at("sandstone",{color:"#d8c2a2",roughness:.82,normalScale:.85,repX:2,repY:2}),m=at("sandstone",{color:"#a89070",roughness:.86,repX:2,repY:2}),_=at("marble",{color:"#ece7dd",roughness:.26,repX:3,repY:3}),g=new me({color:"#d4a348",roughness:.3,metalness:.75});let p=4201;const S=()=>(p=p*16807%2147483647,(p-1)/2147483646);function M(O,ee,q,se,fe,xe,ue=!0,_e=!0){const Le=Fi(O,ee),L=Math.min(q,se)*.5+2.3;if(Le.edgeDist<L||Math.abs(O)<28&&ee>-36&&ee<58||Math.hypot(O-Os.teenBatti.x,ee-Os.teenBatti.z)<16)return!1;const We=pt(O,ee);if(We<1.35)return!1;const ve=3.15,Ne=fe*ve,we=Math.floor(S()*i.length),Ue=new Oe;Ue.position.set(O,We,ee),Ue.rotation.y=xe;const Y=new P(new X(q,Ne,se),i[we]);Y.position.y=Ne*.5,Y.castShadow=!0,Y.receiveShadow=!0,Ue.add(Y);const A=new P(new X(q+.3,.25,se+.3),f);A.position.y=Ne+.08,Ue.add(A);const b=.85,G=.22;for(const ne of[-1,1]){const le=new P(new X(q+.25,b,G),r[we]);le.position.set(0,Ne+b*.5,ne*(se*.5-.05)),Ue.add(le)}for(const ne of[-1,1]){const le=new P(new X(G,b,se+.25),r[we]);le.position.set(ne*(q*.5-.05),Ne+b*.5,0),Ue.add(le)}for(let ne=1;ne<fe;ne++){const le=new P(new X(q+.5,.2,se+.5),r[we]);le.position.y=ne*ve,Ue.add(le)}const K=Math.max(2,Math.floor(q/2.6));for(let ne=0;ne<fe;ne++)if(ne===0&&ue){const le=new P(new X(q*.72,2.3,.14),o[we]);le.position.set(0,1.15,se*.5+.02),Ue.add(le);const Fe=new P(new X(q*.88,.1,1.1),o[(we+2)%o.length]);if(Fe.position.set(0,2.55,se*.5+.52),Fe.rotation.x=.22,Ue.add(Fe),et.signboards.length>0){const he=et.signboards[Math.floor(S()*et.signboards.length)],Ee=new P(new xt(Math.min(q*.82,4.8),1.05),new me({map:he,roughness:.72}));Ee.position.set(0,3.12,se*.5+.18),Ue.add(Ee)}}else{for(let le=0;le<K;le++){const Fe=-q*.34+(K===1?0:le/(K-1)*q*.68),he=ne*ve+1.65,Ee=new P(new X(.95,1.25,.1),a);Ee.position.set(Fe,he,se*.5+.04),Ue.add(Ee);const ke=new P(new X(1.15,.12,.32),r[we]);if(ke.position.set(Fe,he+.68,se*.5+.12),Ue.add(ke),S()>.62){const Ve=new P(new X(.62,.42,.28),d);Ve.position.set(Fe+.78,he-.35,se*.5+.16),Ue.add(Ve)}}if(ne===1&&S()>.45){const le=new P(new X(q*.55,.14,.95),r[we]);le.position.set(0,ne*ve+.12,se*.5+.46);const Fe=new P(new X(q*.55,.78,.07),o[we]);Fe.position.set(0,ne*ve+.55,se*.5+.9),Ue.add(le,Fe)}}for(let ne=1;ne<fe;ne++)for(let le=0;le<Math.min(K,3);le++){const Fe=-q*.3+le*(q*.3),he=new P(new X(.85,1.1,.1),a);he.position.set(Fe,ne*ve+1.65,-se*.5-.04),Ue.add(he)}const re=new P(new X(2.3,2.1,2.3),i[we]);re.position.set(-q*.26,Ne+1.1,-se*.22),Ue.add(re);const te=new P(new Ce(.55,.55,1.15,10),S()>.4?c:l);if(te.position.set(q*.24,Ne+.72,-se*.2),Ue.add(te),S()>.42){const ne=new P(new X(2.4,.08,1.35),u);ne.position.set(q*.18,Ne+.62,se*.2),ne.rotation.x=.38,Ue.add(ne)}if(S()>.55){new Mt({color:"#c8b8a4",side:Ot});const ne=new P(new xt(1.1,.7),new Mt({color:S()>.5?"#b35c47":"#5e7e8f",side:Ot}));ne.position.set(-q*.08,Ne+1.25,se*.18),Ue.add(ne);const le=new P(new Ce(.03,.03,1.4,4),d);le.position.set(-q*.08-.7,Ne+.85,se*.18);const Fe=le.clone();Fe.position.x=-q*.08+.7,Ue.add(le,Fe)}const de=new P(new xt(q*1.18,se*1.18),new Mt({map:et.contactShadow,transparent:!0,depthWrite:!1}));if(de.rotation.x=-Math.PI/2,de.position.y=.05,Ue.add(de),s.add(Ue),_e){const ne=Math.abs(Math.cos(xe))*(q*.5)+Math.abs(Math.sin(xe))*(se*.5),le=Math.abs(Math.sin(xe))*(q*.5)+Math.abs(Math.cos(xe))*(se*.5);e.push({x:O,z:ee,hw:ne,hd:le})}return!0}const y=[{xs:[-76,-68,-42,-32,-22,-13,13,22,32,42,52,82,92],z:-55,rot:0,w:8.6,d:10.5},{xs:[-76,-68,-42,-32,-22,-13,13,22,32,42,52,82,92],z:-85,rot:Math.PI,w:8.6,d:10},{xs:[-30,-21,21,30],z:-70,rot:0,w:8.2,d:11},{xs:[126,136,146,156,166],z:-56,rot:0,w:8.6,d:10.5},{xs:[126,136,146,156],z:-84,rot:Math.PI,w:8.6,d:10},{xs:[-72,-62,-52,-42,52,62,72],z:-27,rot:Math.PI,w:8.5,d:10.5},{xs:[-70,-58,-46,52,64,76],z:14,rot:0,w:9,d:9.5},{xs:[-74,-62,-48,-34,-20,-6,8,22,60,74,88],z:-115,rot:0,w:10.2,d:11.5},{xs:[-74,-60,128,142],z:-130,rot:0,w:9.5,d:10}];for(const O of y)for(const ee of O.xs){const q=2+Math.floor(S()*3);M(ee,O.z,O.w+(S()-.5)*1.1,O.d,q,O.rot,!0)}t.push(Vo(s,-16,-31,Math.PI,"Prasad Shop","#7c3a29",[{id:"prasad_box",name:"Dwarkadhish Prasad",price:25,punya:15},{id:"tulsi_mala",name:"Tulsi Mala",price:40,punya:20},{id:"peacock_feather",name:"Morpankh",price:30,punya:10}],et.signboards[0])),t.push(Vo(s,18,-31,Math.PI,"Chai & Nashta Stall","#485b3a",[{id:"masala_chai",name:"Masala Chai",price:15,punya:2},{id:"fafda_gathiya",name:"Fafda Gathiya",price:30,punya:5},{id:"kathiyawadi_thali",name:"Kathiyawadi Thali",price:80,punya:12}],et.signboards[2])),t.push(Vo(s,-34,-54,0,"Dwarka Souvenirs","#3e334a",[{id:"mini_shankh",name:"Brass Shankh",price:110,punya:35},{id:"bandhani",name:"Bandhani Dupatta",price:160,punya:20},{id:"diya_set",name:"Brass Diya Set",price:75,punya:25}],et.signboards[4]));const T=Os.teenBatti,w=pt(T.x,T.z),E=new Oe;E.position.set(T.x,w,T.z);const C=new P(new Ce(5.6,5.8,.35,24),h);C.position.y=.17;const x=new P(new Ce(1.1,1.5,2.2,8),m);x.position.y=1.4;const v=new P(new Ce(.18,.28,6.2,8),new me({color:"#33322e",metalness:.6}));v.position.y=5.2,E.add(C,x,v);const I=new me({color:"#fff0c4",emissive:"#ffbe61",emissiveIntensity:1});for(let O=0;O<3;O++){const ee=O/3*Math.PI*2,q=new P(new X(1.6,.12,.12),v.material);q.position.set(Math.cos(ee)*.75,8,Math.sin(ee)*.75),q.rotation.y=-ee;const se=new P(new rt(.32,10,10),I);se.position.set(Math.cos(ee)*1.45,8.15,Math.sin(ee)*1.45),E.add(q,se)}s.add(E),e.push({x:T.x,z:T.z,hw:5.5,hd:5.5});const U=Os.railwayStation,D=pt(U.x,U.z),B=new Oe;B.position.set(U.x,D,U.z);const W=new P(new X(11,6.2,34),at("plaster_cream",{color:"#d8be8e",roughness:.85}));W.position.set(0,3.1,0),W.castShadow=!0;const k=new P(new X(6.5,.85,62),at("concrete",{color:"#a8a296"}));k.position.set(7.5,.42,0);const $=new P(new X(6.5,.25,42),new me({color:"#5c3b2f",roughness:.75}));$.position.set(7.5,4.4,0);const F=new P(new X(.25,1.8,7.5),new me({color:"#e6b83e",roughness:.6}));F.position.set(5.6,5.2,0),B.add(W,k,$,F),s.add(B);const Z=Os.garage,oe=pt(Z.x,Z.z),ae=new Oe;ae.position.set(Z.x,oe,Z.z);const Ae=new P(new X(10,4.2,7.5),at("concrete",{color:"#8f897e"}));Ae.position.y=2.1,Ae.castShadow=!0;const Be=new P(new X(8,.9,.2),new me({color:"#33526e",roughness:.6}));Be.position.set(0,4.6,3.8),ae.add(Ae,Be),s.add(ae),di(s,Ct.find(O=>O.id==="rukmini"),h,m,g,1.25,!0),di(s,Ct.find(O=>O.id==="sharada_peeth"),h,m,g,.92,!1),di(s,Ct.find(O=>O.id==="samudra_narayan"),h,m,g,.85,!1),di(s,Ct.find(O=>O.id==="gayatri"),at("plaster_cream",{color:"#e6d8be"}),m,g,.9,!1),di(s,Ct.find(O=>O.id==="bhadkeshwar"),h,m,g,1,!0),di(s,Ct.find(O=>O.id==="bet_dwarka"),at("sandstone",{color:"#e2d2b5"}),m,g,1.35,!0),di(s,Ct.find(O=>O.id==="hanuman_dandi"),at("plaster_cream",{color:"#d9b58e"}),m,g,.88,!1);{const O=Ct.find(xe=>xe.id==="iskcon"),ee=pt(O.x,O.z),q=new Oe;q.position.set(O.x,ee,O.z);const se=new P(new X(20,1.2,16),_);se.position.y=.6;const fe=new P(new X(15,6.2,12),_);fe.position.y=4.2,fe.castShadow=!0,q.add(se,fe);for(const[xe,ue]of[[0,3.8],[-5.2,2.2],[5.2,2.2]]){const _e=new P(new rt(ue,16,12,0,Math.PI*2,0,Math.PI*.56),_);_e.position.set(xe,7.2,0);const Le=new P(new It(ue*.14,ue*.55,8),g);Le.position.set(xe,7.2+ue+ue*.2,0),q.add(_e,Le)}s.add(q)}{const O=Ct.find(ve=>ve.id==="nageshwar");di(s,{...O,x:O.x+12,z:O.z},h,m,g,1.15,!0);const ee=pt(O.x-10,O.z),q=new me({color:"#c9a68b",roughness:.78}),se=new Oe;se.position.set(O.x-10,ee,O.z);const fe=new P(new Ce(7.2,8.2,3.2,16),m);fe.position.y=1.6;const xe=new P(new X(9.6,3,6.2),q);xe.position.y=4.7;const ue=new P(new Ce(2.6,2.2,7.2,12),q);ue.position.y=9.4,ue.castShadow=!0;const _e=new P(new rt(3.2,14,10),q);_e.scale.set(1.3,.58,.72),_e.position.y=12.2;const Le=new P(new rt(1.75,14,12),q);Le.position.y=15;const L=new P(new rt(.9,10,8),q);L.position.set(0,16.9,-.35);const We=new P(new Ce(.14,.14,16,6),g);We.position.set(4.6,11.2,.8),se.add(fe,xe,ue,_e,Le,L,We),s.add(se)}{const O=Ct.find(ve=>ve.id==="lighthouse"),ee=pt(O.x,O.z),q=new Oe;q.position.set(O.x,ee,O.z);const se=new me({color:"#e6e2d8",roughness:.72}),fe=new me({color:"#26282c",roughness:.74}),xe=7;for(let ve=0;ve<xe;ve++){const Ne=3.2-ve*.22,we=3.2-(ve+1)*.22,Ue=new P(new Ce(we,Ne,4.2,14),ve%2===0?se:fe);Ue.position.y=2.1+ve*4.2,Ue.castShadow=!0,q.add(Ue)}const ue=xe*4.2,_e=new P(new Ce(2.3,2.1,2.4,12),new me({color:"#fff3c4",emissive:"#ffcf72",emissiveIntensity:1.8}));_e.position.y=ue+1.2;const Le=new P(new It(2.4,2,12),fe);Le.position.y=ue+3.2,q.add(_e,Le),n=new Oe,n.position.set(O.x,ee+ue+1.2,O.z);const L=new Mt({color:"#ffe5a8",transparent:!0,opacity:.055,depthWrite:!1,side:Ot}),We=new P(new It(12,85,16,1,!0),L);We.rotation.z=Math.PI/2,We.position.x=42.5,n.add(We),s.add(q,n)}{const O=Ct.find(q=>q.id==="panchkui"),ee=pt(O.x,O.z);for(let q=0;q<5;q++){const se=O.x+(q-2)*5.2,fe=O.z+Math.sin(q)*2.4,xe=new P(new xi(1.3,.35,8,16),h);xe.rotation.x=Math.PI/2,xe.position.set(se,ee+.55,fe);const ue=new P(new eo(1.15,12),new me({color:"#2b4f52",roughness:.2}));ue.rotation.x=-Math.PI/2,ue.position.set(se,ee+.42,fe),s.add(xe,ue)}}{const O=Ct.find(fe=>fe.id==="gopi_talav"),ee=pt(O.x+20,O.z),q=new P(new X(6.5,4.2,6.5),h);q.position.set(O.x+20,ee+2.1,O.z);const se=new P(new rt(2.6,12,10,0,Math.PI*2,0,Math.PI*.5),g);se.position.set(O.x+20,ee+4.2,O.z),s.add(q,se)}for(const O of[Ct.find(ee=>ee.id==="dwarka_beach"),Ct.find(ee=>ee.id==="shivrajpur")])for(let ee=0;ee<3;ee++){const q=O.x+8+ee*7,se=O.z-8+ee*6,fe=pt(q,se);if(fe<.4)continue;const xe=new P(new Ce(.06,.06,2.8,6),at("wood"));xe.position.set(q,fe+1.4,se);const ue=new P(new It(2.1,.9,8),new me({color:ee%2===0?"#a89270":"#4a6675",roughness:.92}));ue.position.set(q,fe+2.75,se),s.add(xe,ue)}function Q(O,ee){a.emissiveIntensity=ee*1.4,n&&(n.rotation.y=O*.55,n.visible=ee>.12)}return{colliders:e,shops:t,update:Q}}function Vo(s,e,t,n,i,r,o,a){const c=pt(e,t),l=new Oe;l.position.set(e,c,t),l.rotation.y=n;const u=at("plaster_cream",{color:"#dfd3be",roughness:.88}),d=new P(new X(7.2,3.6,.4),u);d.position.set(0,1.8,-3);const f=new P(new X(.4,3.6,6),u);f.position.set(-3.4,1.8,0);const h=new P(new X(.4,3.6,6),u);h.position.set(3.4,1.8,0);const m=new P(new X(7.8,.4,6.6),at("concrete",{color:"#a89f90"}));m.position.set(0,3.7,0);const _=at("wood",{color:"#6b4c32"}),g=new P(new X(5.6,1,.9),_);g.position.set(0,.5,1.4);const p=new P(new X(5.6,2.2,.5),at("wood",{color:"#5c3f28"}));p.position.set(0,1.4,-2.5);for(const w of[-3.1,3.1]){const E=new P(new Ce(.11,.13,3.5,8),_);E.position.set(w,1.75,2.95),l.add(E)}const S=["#d98a2b","#b84b36","#c8a648","#4c7356","#e6dfd2"];for(let w=0;w<8;w++){const E=new P(new X(.45,.36+w%2*.12,.34),new me({color:S[w%S.length],roughness:.72}));E.position.set(-2.2+w*.62,1.7+Math.floor(w/4)*.55-(w<4?0:.4),-2.42),l.add(E)}const M=new me({color:"#c49644",metalness:.72,roughness:.28});for(const w of[-1.8,.4,1.9]){const E=new P(new Ce(.14,.18,.32,10),M);E.position.set(w,1.16,1.38),l.add(E)}const y=new P(new X(7.4,.14,1.6),new me({color:r,roughness:.8}));if(y.position.set(0,3.25,3.6),y.rotation.x=.25,a){const w=new P(new xt(5.2,1.1),new me({map:a}));w.position.set(0,4.15,3.25),l.add(w)}const T=new P(new X(2.6,.08,.18),new Mt({color:"#ffe5a8"}));return T.position.set(0,3.38,.5),l.add(d,f,h,m,g,p,y,T),s.add(l),{name:i,x:e,z:t+2.8,items:o}}function di(s,e,t,n,i,r=1,o=!1){const a=pt(e.x,e.z),c=new Oe;c.position.set(e.x,a,e.z),c.scale.setScalar(r);const l=new P(new X(11,1.2,13),n);if(l.position.y=.6,l.receiveShadow=!0,c.add(l),o){const m=new P(new X(8,5.2,.9),t);m.position.set(0,3.8,-3.5);const _=new P(new X(.9,5.2,7),t);_.position.set(-3.6,3.8,-.2);const g=_.clone();g.position.x=3.6;const p=new P(new X(9.2,.8,8.2),n);p.position.set(0,6.4,-.2);const S=new P(new Ce(.5,.7,2.2,10),new me({color:"#2b2d30",roughness:.35}));S.position.set(0,2.3,-2.4);const M=new P(new rt(.28,8,8),new Mt({color:"#ffcf72"}));M.position.set(0,3.6,-1.6),c.add(m,_,g,p,S,M)}else{const m=new P(new X(7.8,5.2,7.8),t);m.position.y=3.8,m.castShadow=!0,c.add(m)}for(let m=0;m<6;m++){const _=6.2-m*.88,g=new P(new X(_,1.35,_),m%2===0?t:n);g.position.set(0,7.1+m*1.25,-.6),g.castShadow=!0,c.add(g)}const u=new P(new rt(.55,10,8),i);u.position.set(0,14.8,-.6);const d=new P(new It(.24,1.2,8),i);d.position.set(0,15.6,-.6);const f=new P(new Ce(.05,.07,4.2,5),i);f.position.set(.25,17.2,-.6);const h=new P(new xt(2.6,1.1),new me({color:"#d6742b",side:Ot}));h.position.set(1.55,18.6,-.6),c.add(u,d,f,h),s.add(c)}function z_(s){const e=[],t=[],n=[],i=[],r=[],o=new me({color:"#6b5844",roughness:.94}),a=new me({map:et.palmFrond,alphaTest:.35,side:Ot,roughness:.78}),c=new me({map:et.neemCluster,alphaTest:.32,side:Ot,roughness:.85}),l=at("rock",{color:"#6c665d",roughness:.92,repX:2,repY:2});function u(y,T,w=1){const E=pt(y,T);if(E<.7)return;const C=new Oe;C.position.set(y,E,T);const x=.08+Math.sin(y*.3+T*.2)*.09,v=8.5*w,I=5;let U=0,D=0;for(let W=0;W<I;W++){const k=v/I,$=(.34-W*.04)*w,F=(.3-W*.04)*w,Z=new P(new Ce(F,$,k+.15,7),o);Z.position.set(U+Math.sin(x)*k*.5,D+k*.5,0),Z.rotation.z=-x*(.6+W*.15),Z.castShadow=!0,C.add(Z),U+=Math.sin(x*(.6+W*.15))*k,D+=k*.98}const B=new Oe;B.position.set(U,D,0);for(let W=0;W<9;W++){const k=W/9*Math.PI*2+y%3*.4,$=new Oe;$.rotation.y=k;const F=new xt(2.2*w,5*w,1,5);F.translate(0,2.35*w,0);const Z=F.attributes.position;for(let ae=0;ae<Z.count;ae++){const Be=Z.getY(ae)/(5*w);Z.setZ(ae,Be*Be*2.35*w)}F.computeVertexNormals();const oe=new P(F,a);oe.rotation.x=1.05+W%3*.24,$.add(oe),B.add($)}C.add(B),s.add(C)}function d(y,T,w=1){const E=pt(y,T);if(E<1.3)return;const C=new Oe;C.position.set(y,E,T);const x=new P(new Ce(.28*w,.44*w,3.8*w,7),o);x.position.y=1.9*w,x.castShadow=!0,C.add(x);const v=4.6*w;for(let I=0;I<4;I++){const U=I/4*Math.PI*2+.5,D=new P(new Ce(.1*w,.18*w,2.6*w,5),o);D.position.set(Math.cos(U)*.9*w,3.6*w,Math.sin(U)*.9*w),D.rotation.z=-Math.cos(U)*.65,D.rotation.x=Math.sin(U)*.65,C.add(D)}for(let I=0;I<8;I++){const U=I/8*Math.PI*2,D=(I<3?.5:1.55)*w,B=new P(new xt(4.4*w,4*w),c);B.position.set(Math.cos(U)*D,v+(I%3-1)*.7*w,Math.sin(U)*D),B.rotation.y=U+I*.7,B.rotation.x=I%2===0?.25:-.35,B.castShadow=!1,C.add(B)}s.add(C)}let f=8821;const h=()=>(f=f*16807%2147483647,(f-1)/2147483646);for(let y=0;y<65;y++){const T=-112+(h()-.5)*44,w=-280+h()*410;Fi(T,w).edgeDist<4.5||u(T,w,.85+h()*.45)}for(let y=0;y<18;y++){const T=-340+(h()-.5)*110,w=-360+(h()-.5)*100;Fi(T,w).edgeDist<4.5||u(T,w,.9+h()*.35)}for(let y=0;y<42;y++){const T=-40+h()*290,w=-270+h()*400;Fi(T,w).edgeDist<5.5||Math.abs(T)<30&&Math.abs(w)<36||T>-80&&T<105&&w>-108&&w<-34||d(T,w,.9+h()*.5)}for(let y=0;y<36;y++){const T=y<16?-162+(h()-.5)*42:-128+(h()-.5)*32,w=y<16?-206+(h()-.5)*42:-220+h()*280,E=pt(T,w);if(E<-1||E>2.2)continue;const C=new P(new nc(1.2+h()*2.2,1),l);C.scale.set(1.3,.65,1.1),C.position.set(T,E+.1,w),C.rotation.set(h(),h(),h()),C.castShadow=!0,C.receiveShadow=!0,s.add(C)}const m=[[-22,34],[24,34],[-42,-34],[-108,-14],[148,-142],[110,118]];for(const[y,T]of m){const w=H_(y,T);s.add(w.group),e.push(w)}for(const[y,T]of[[-105,-30],[166,-158],[192,-234],[-335,-340]]){const w=G_(y,T);s.add(w.group),t.push(w)}const _=new Mt({color:"#e6e2da",side:Ot});for(let y=0;y<16;y++){const T=new Oe,w=new P(new xt(.95,.25),_);w.position.x=-.45;const E=new P(new xt(.95,.25),_);E.position.x=.45,T.add(w,E);const C=25+h()*90,x=y%2===0?{x:-115,z:-20}:{x:0,z:55};n.push({group:T,lw:w,rw:E,center:x,r:C,y:18+h()*20,speed:.22+h()*.25,phase:h()*6.28}),s.add(T)}const g=new me({color:"#fff6e0",emissive:"#e6b85a",emissiveIntensity:.85,roughness:.22});[...Ct.map(y=>({x:y.x+6,z:y.z+6,poi:y.name})),{x:42,z:-90,poi:"Teen Batti Chowk"},{x:10,z:-64,poi:"Main Bazaar"},{x:188,z:-30,poi:"Railway Station"},{x:-12,z:48,poi:"Gomti Steps"},{x:-130,z:-132,poi:"Lighthouse Road"},{x:96,z:-56,poi:"Auto Garage"}].slice(0,24).forEach((y,T)=>{const w=Math.max(1.2,pt(y.x,y.z))+1.05,E=new P(new It(.28,.72,10),g);E.rotation.z=Math.PI*.35,E.position.set(y.x,w,y.z),s.add(E),i.push({id:T,mesh:E,x:y.x,y:w,z:y.z,collected:!1,poi:y.poi})});const S=at("sandstone",{color:"#6b7268",roughness:.9});for(let y=0;y<12;y++){const T=-195-y%4*14,w=-40+Math.floor(y/4)*16,E=new P(new Ce(.9,1.1,3.2+y%3,8),S);if(E.position.set(T,-1.9,w),s.add(E),y<5){const C=new P(new X(.9,.65,.65),new me({color:"#c89e48",metalness:.6,roughness:.3}));C.position.set(T+2,-2.5,w),s.add(C),r.push({x:T+2,z:w,mesh:C,found:!1})}}function M(y){for(const T of n){const w=y*T.speed+T.phase;T.group.position.set(T.center.x+Math.cos(w)*T.r,T.y+Math.sin(y*1.1+T.phase)*1.4,T.center.z+Math.sin(w)*T.r),T.group.rotation.y=-w;const E=Math.sin(y*7.5+T.phase)*.45;T.lw.rotation.z=E,T.rw.rotation.z=-E}for(const T of e)T.head.rotation.x=Math.sin(y*.9+T.phase)*.14;for(const T of t)T.tail.rotation.y=Math.sin(y*1.2+T.phase)*.18;for(const T of i)T.collected?T.mesh.visible=!1:(T.mesh.visible=!0,T.mesh.rotation.y=y*1.6+T.id,T.mesh.position.y=T.y+Math.sin(y*2.2+T.id)*.22)}return{cows:e,peacocks:t,shankhs:i,underwaterTreasures:r,update:M}}function H_(s,e){const t=pt(s,e),n=new Oe;n.position.set(s,t,e),n.rotation.y=Math.sin(s)*2.4;const i=new me({color:"#ddd5c5",roughness:.92}),r=new me({color:"#8f7d6a",roughness:.92}),o=new P(new X(.75,.78,1.55),i);o.position.y=1.05,o.castShadow=!0;const a=new P(new rt(.28,8,8),r);a.position.set(0,1.48,.35);const c=new P(new X(.38,.42,.56),i);c.position.set(0,1.24,.95);for(const[u,d]of[[-.25,.55],[.25,.55],[-.25,-.55],[.25,-.55]]){const f=new P(new Ce(.08,.06,.85,6),i);f.position.set(u,.42,d),n.add(f)}const l=new me({color:"#453b31",roughness:.6});for(const u of[-.14,.14]){const d=new P(new It(.04,.22,6),l);d.position.set(u,.26,-.05),d.rotation.z=u*-2,c.add(d)}return n.add(o,a,c),{group:n,head:c,x:s,z:e,fed:!1,phase:s*.5}}function G_(s,e){const t=pt(s,e),n=new Oe;n.position.set(s,t,e);const i=new me({color:"#1b4f6e",roughness:.42,metalness:.25}),r=new me({color:"#2b6a4f",roughness:.55}),o=new P(new rt(.26,8,8),i);o.scale.set(.85,.8,1.4),o.position.y=.58;const a=new P(new Ce(.06,.09,.55,6),i);a.position.set(0,.9,.28);const c=new P(new xt(.95,1.45),r);return c.position.set(0,.55,-.82),c.rotation.x=-1.25,n.add(o,a,c),{group:n,tail:c,phase:e*.3}}class V_ extends Ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new j_(t)}),this.register(function(t){return new $_(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new J_(t)}),this.register(function(t){return new Z_(t)}),this.register(function(t){return new Q_(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new Y_(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new K_(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new X_(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new cx(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Xs.extractUrlBase(e);o=Xs.resolveURL(l,this.path)}else o=Xs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$u){try{o[tt.KHR_BINARY_GLTF]=new lx(e)}catch(d){i&&i(d);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new wx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case tt.KHR_MATERIALS_UNLIT:o[d]=new q_;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[d]=new ux(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[d]=new hx;break;case tt.KHR_MESH_QUANTIZATION:o[d]=new dx;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function W_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class X_{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],tn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gu(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ws(u),l.distance=d;break;case"spot":l=new Mf(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class q_{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){const i=[];e.color=new ge(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}}class Y_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class j_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(a,a)}return Promise.all(r)}}class $_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class K_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class J_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Z_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Q_{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}}class ex{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class tx{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(r)}}class nx{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class ix{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class sx{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class rx{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ox{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ax{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,d=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){const h=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(h),u,d,f,i.mode,i.filter),h})})}else return null}}class cx{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==mn.TRIANGLES&&l.mode!==mn.TRIANGLE_STRIP&&l.mode!==mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),d=u.isGroup?u.children:[u],f=l[0].count,h=[];for(const m of d){const _=new je,g=new N,p=new Mi,S=new N(1,1,1),M=new Fu(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,_.compose(g,p,S));for(const y in c)if(y==="_COLOR_0"){const T=c[y];M.instanceColor=new La(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);wt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),h.push(M)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}}const $u="glTF",Bs=12,jl={JSON:1313821514,BIN:5130562};class lx{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Bs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$u)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Bs,r=new DataView(e,Bs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===jl.JSON){const l=new Uint8Array(e,Bs+o,a);this.content=n.decode(l)}else if(c===jl.BIN){const l=Bs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ux{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const d=Oa[u]||u.toLowerCase();a[d]=o[u]}for(const u in e.attributes){const d=Oa[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],h=ls[f.componentType];l[d]=h.name,c[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){i.decodeDracoFile(u,function(h){for(const m in h.attributes){const _=h.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}d(h)},a,l,tn,f)})})}}class hx{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class dx{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class Ku extends er{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,d=(n-t)/u,f=d*d,h=f*d,m=e*l,_=m-l,g=-2*h+3*f,p=h-f,S=1-g,M=p-f+d;for(let y=0;y!==a;y++){const T=o[_+y+a],w=o[_+y+c]*u,E=o[m+y+a],C=o[m+y]*u;r[y]=S*T+M*w+g*E+p*C}return r}}const fx=new Mi;class px extends Ku{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return fx.fromArray(r).normalize().toArray(r),r}}const mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$l={9728:Qt,9729:un,9984:hu,9985:Dr,9986:zs,9987:Zn},Kl={33071:In,33648:Gr,10497:on},Wo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mx={CUBICSPLINE:void 0,LINEAR:js,STEP:Ys},Xo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new me({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),s.DefaultMaterial}function Pi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _x(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(f)}if(i){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],d=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function xx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vx(s){let e;const t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qo(t.attributes):e=s.indices+":"+qo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+qo(s.targets[n]);return e}function qo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ba(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Mx=new je;class wx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Hu(this.options.manager):this.textureLoader=new Ef(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Pi(r,a,i),jn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Xs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Wo[i.type],a=ls[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Lt(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Wo[i.type],l=ls[i.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,f=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(h&&h!==d){const p=Math.floor(f/h),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=t.cache.get(S);M||(_=new l(a,p*h,i.count*h/u),M=new Vd(_,h/u),t.cache.add(S,M)),g=new Qa(M,c,f%h/u,m)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),g=new Lt(_,c,m);if(i.sparse!==void 0){const p=Wo.SCALAR,S=ls[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new S(o[1],M,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,C=T.length;E<C;E++){const x=T[E];if(g.setX(x,w[E*c]),c>=2&&g.setY(x,w[E*c+1]),c>=3&&g.setZ(x,w[E*c+2]),c>=4&&g.setW(x,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=$l[f.magFilter]||un,u.minFilter=$l[f.minFilter]||Zn,u.wrapS=Kl[f.wrapS]||on,u.wrapT=Kl[f.wrapT]||on,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==un,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;const f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(d){return new Promise(function(f,h){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){const g=new kt(_);g.needsUpdate=!0,f(g)}),t.load(Xs.resolveURL(d,r.path),m,void 0,h)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),jn(d,o),d.userData.mimeType=o.mimeType||yx(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Yr,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new zi,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return me}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){const d=i[tt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new ge(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],tn),a.opacity=f[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,mt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);const u=r.alphaMode||Xo.OPAQUE;if(u===Xo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Xo.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Mt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mt){const d=r.emissiveFactor;a.emissive=new ge().setRGB(d[0],d[1],d[2],tn)}return r.emissiveTexture!==void 0&&o!==Mt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),jn(d,r),t.associations.set(d,{materials:e}),r.extensions&&Pi(i,d,r),d})}createUniqueName(e){const t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Jl(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=vx(l),d=i[u];if(d)o.push(d.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Jl(new St,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?gx(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let h=0,m=u.length;h<m;h++){const _=u[h],g=o[h];let p;const S=l[h];if(g.mode===mn.TRIANGLES||g.mode===mn.TRIANGLE_STRIP||g.mode===mn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Xd(_,S):new P(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===mn.TRIANGLE_STRIP?p.geometry=Xl(p.geometry,Mu):g.mode===mn.TRIANGLE_FAN&&(p.geometry=Xl(p.geometry,Ia));else if(g.mode===mn.LINES)p=new Kd(_,S);else if(g.mode===mn.LINE_STRIP)p=new si(_,S);else if(g.mode===mn.LINE_LOOP)p=new Jd(_,S);else if(g.mode===mn.POINTS)p=new Ua(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&xx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),jn(p,r),g.extensions&&Pi(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let h=0,m=d.length;h<m;h++)t.associations.set(d[h],{meshes:e,primitives:h});if(d.length===1)return r.extensions&&Pi(i,d[0],r),d[0];const f=new Oe;r.extensions&&Pi(i,f,r),t.associations.set(f,{meshes:e});for(let h=0,m=d.length;h<m;h++)f.add(d[h]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(Ui.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new oc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const d=o[l];if(d){a.push(d);const f=new je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ec(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,f=i.channels.length;d<f;d++){const h=i.channels[d],m=i.samplers[h.sampler],_=h.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,S=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){const f=d[0],h=d[1],m=d[2],_=d[3],g=d[4],p=[];for(let S=0,M=f.length;S<M;S++){const y=f[S],T=h[S],w=m[S],E=_[S],C=g[S];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const x=n._createAnimationTracks(y,T,w,E,C);if(x)for(let v=0;v<x.length;v++)p.push(x[v])}return new df(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],d=l[1],f=l[2];f!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(f,Mx)});for(let h=0,m=d.length;h<m;h++)u.add(d[h]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Nu:l.length>1?u=new Oe:l.length===1?u=l[0]:u=new wt,u!==l[0])for(let d=0,f=l.length;d<f;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),jn(u,r),r.extensions&&Pi(n,u,r),r.matrix!==void 0){const d=new je;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Oe;n.name&&(r.name=i.createUniqueName(n.name)),jn(r,n),n.extensions&&Pi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);const l=u=>{const d=new Map;for(const[f,h]of i.associations)(f instanceof Dn||f instanceof kt)&&d.set(f,h);return u.traverse(f=>{const h=i.associations.get(f);h!=null&&d.set(f,h)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];fi[r.path]===fi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(fi[r.path]){case fi.weights:l=_s;break;case fi.rotation:l=xs;break;case fi.position:case fi.scale:l=vs;break;default:switch(n.itemSize){case 1:l=_s;break;case 2:case 3:default:l=vs;break}break}const u=i.interpolation!==void 0?mx[i.interpolation]:js,d=this._getArrayFromAccessor(n);for(let f=0,h=c.length;f<h;f++){const m=new l(c[f]+"."+fi[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ba(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof xs?px:Ku;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Sx(s,e,t){const n=e.attributes,i=new An;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){const u=Ba(ls[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new N,c=new N;for(let l=0,u=r.length;l<u;l++){const d=r[l];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],h=f.min,m=f.max;if(h!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(m[2]))),f.normalized){const _=Ba(ls[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new On;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Jl(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Oa[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return it.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),jn(s,e),Sx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_x(s,e.targets,t):s})}const bx=[{key:"diya",url:"./models/brass_diya_lantern/brass_diya_lantern_1k.gltf"},{key:"pot",url:"./models/brass_pot_01/brass_pot_01_1k.gltf"},{key:"elephant",url:"./models/carved_wooden_elephant/carved_wooden_elephant_1k.gltf"},{key:"bench",url:"./models/painted_wooden_bench/painted_wooden_bench_1k.gltf"}];async function Ex(s){const e=new V_,t={},n=new Oe;n.name="cc0_models",await Promise.all(bx.map(o=>new Promise(a=>{e.load(o.url,c=>{t[o.key]=c.scene,a()},void 0,()=>a())})));const i=(o,a,c,l,u,d=0)=>{const f=t[o];if(!f)return null;const h=f.clone(!0),m=new An().setFromObject(f),_=new N;m.getSize(_);const g=u/Math.max(.01,_.y);h.scale.setScalar(g),h.updateMatrixWorld(!0);const p=new An().setFromObject(h);return h.position.set(a,c-p.min.y,l),h.rotation.y=d,h.traverse(S=>{S.isMesh&&(S.castShadow=!0,S.receiveShadow=!0)}),n.add(h),h},r=_t.templePlinthY;return i("diya",-2.6,r+.34,-.4,.72,.25),i("diya",2.6,r+.34,-.4,.72,-.25),i("diya",-2.8,r+.32,6.2,.68,.4),i("diya",2.8,r+.32,6.2,.68,-.4),i("pot",-2.35,r+.42,-6.2,.52,0),i("pot",2.35,r+.42,-6.2,.52,.8),i("pot",-4.2,r+.22,11.4,.48,.5),i("pot",4.2,r+.22,11.4,.48,-.5),i("elephant",-4.2,r+.16,15.8,1.35,Math.PI*.12),i("elephant",4.2,r+.16,15.8,1.35,-Math.PI*.12),i("elephant",-32.2,pt(-32.2,-50.2),-50.2,.75,Math.PI),i("bench",-18,.85,48.2,.82,Math.PI),i("bench",-8,.85,48.2,.82,Math.PI),i("bench",14,.85,48.2,.82,Math.PI),i("bench",-102,Math.max(1.2,pt(-102,-8)),-8,.82,-Math.PI/2),i("bench",-102,Math.max(1.2,pt(-102,-26)),-26,.82,-Math.PI/2),s.add(n),{count:n.children.length,group:n}}function ka(s={}){const e=s.gender||"male",t=s.outfit||(e==="female"?"saree":"kurta"),n=s.scale??1,i=s.skin||"#b9855f",r=s.topColor||"#d89b42",o=s.bottomColor||(t==="saree"?"#8c3b3b":"#ddd6c7"),a=s.hairColor||"#1e1916",c=!!s.beard,l=!!s.tilak,u=!!s.isChild,d=!!s.turban,f=s.shawlColor||null,h=new Oe;h.scale.setScalar(u?.72:n);const m=new me({color:i,roughness:.72}),_=new me({color:r,roughness:.85}),g=new me({color:o,roughness:.88}),p=new me({color:a,roughness:.86}),S=new me({color:"#3b2f26",roughness:.75}),M=new me({color:"#8f5249",roughness:.65}),y=new me({color:"#ebe6dc",roughness:.25}),T=new me({color:"#2b1e16",roughness:.2}),w=new P(new xt(.86,.86),new Mt({map:et.contactShadow,transparent:!0,depthWrite:!1}));w.rotation.x=-Math.PI/2,w.position.y=.02,h.add(w);const E=new Oe;E.position.y=.88,h.add(E);const C=e==="female",x=C?.165:.15,v=C?.125:.138,I=C?.155:.18,U=new P(new Ce(v*1.02,x,.22,14),t==="shirt"?g:_);U.scale.set(1.12,1,.72),U.castShadow=!0,E.add(U);const D=new Oe;D.position.y=.08,E.add(D);const B=new P(new Ce(I,v*1.03,.46,16),_);B.scale.set(1.12,1,.7),B.position.y=.22,B.castShadow=!0,D.add(B);const W=new P(new rt(I*1.15,16,12),_);W.scale.set(1.18,.48,.74),W.position.y=.43,W.castShadow=!0,D.add(W);const k=new P(new xi(.064,.013,6,14),_);if(k.rotation.x=Math.PI/2,k.position.y=.46,D.add(k),t==="kurta"){const ue=new P(new Ce(v*1.12,x*1.44,.44,16),_);ue.scale.set(1.16,1,.86),ue.position.y=-.06,ue.castShadow=!0,E.add(ue)}if(t==="saree"){const ue=new P(new Ce(x*1.02,x*1.38,.78,16),g);ue.scale.set(1.06,1,.8),ue.position.y=-.44,ue.castShadow=!0,E.add(ue);const _e=new P(new Ce(x*1.36,x*1.39,.07,16),new me({color:"#c89b44",roughness:.42}));_e.scale.set(1.06,1,.8),_e.position.y=-.8,E.add(_e);const Le=new P(new X(.28,.56,.04),g);Le.position.set(.03,.22,.095),Le.rotation.z=.56,D.add(Le)}if(f){const ue=new me({color:f,roughness:.82}),_e=new P(new X(.22,.44,.025),ue);_e.position.set(-.02,.24,.115),_e.rotation.z=-.44,D.add(_e)}const $=new P(new Ce(.05,.06,.11,10),m);$.position.y=.48,D.add($);const F=new Oe;F.position.y=.63,D.add(F);const Z=new P(new rt(.108,16,14),m);Z.scale.set(.92,1.09,.98),Z.castShadow=!0,F.add(Z);const oe=new P(new rt(.08,12,10),m);oe.scale.set(.92,.86,.92),oe.position.set(0,-.04,.022),F.add(oe);for(const ue of[-1,1]){const _e=new P(new rt(.024,8,8),m);_e.scale.set(.45,1.15,.72),_e.position.set(ue*.1,0,-.008),F.add(_e)}const ae=new P(new It(.015,.05,6),m);ae.rotation.x=Math.PI*.42,ae.position.set(0,-.008,.106),F.add(ae);const Ae=new me({color:i,roughness:.78});for(const ue of[-1,1]){const _e=new P(new rt(.013,8,8),y);_e.scale.set(1.15,.62,.55),_e.position.set(ue*.036,.022,.086);const Le=new P(new rt(.007,8,8),T);Le.position.set(ue*.036,.022,.092);const L=new P(new X(.032,.006,.012),Ae);L.position.set(ue*.036,.03,.09);const We=new P(new X(.036,.007,.013),p);We.position.set(ue*.036,.043,.09),We.rotation.z=ue*-.08,F.add(_e,Le,L,We)}const Be=new P(new X(.038,.011,.014),M);if(Be.position.set(0,-.046,.09),F.add(Be),l){const ue=new P(new X(.01,.028,.007),new Mt({color:"#c44028"}));ue.position.set(0,.052,.096),F.add(ue)}else if(C){const ue=new P(new rt(.0055,6,6),new Mt({color:"#9c2420"}));ue.position.set(0,.046,.097),F.add(ue)}if(d){const ue=new P(new xi(.095,.048,10,16),new me({color:s.turbanColor||"#d49a3a",roughness:.85}));ue.rotation.x=Math.PI/2-.16,ue.position.y=.078,F.add(ue)}else{const ue=new P(new rt(.112,14,12,0,Math.PI*2,0,Math.PI*.56),p);if(ue.scale.set(.95,1.04,1),ue.position.set(0,.016,-.012),F.add(ue),C){const _e=new P(new rt(.064,10,10),p);_e.position.set(0,-.01,-.11),F.add(_e)}}if(c){const ue=new P(new rt(.086,12,10,0,Math.PI*2,Math.PI*.45,Math.PI*.55),p);ue.scale.set(.92,.92,.95),ue.position.set(0,-.036,.018),F.add(ue)}function Q(ue){const _e=new Oe;_e.position.set(ue*(I*1.12),.37,0);const Le=new P(new Ce(.048,.041,.3,10),_);Le.position.y=-.12,Le.castShadow=!0;const L=new Oe;L.position.y=-.25;const We=t==="shirt"||t==="saree"?m:_,ve=new P(new Ce(.04,.032,.27,10),We);ve.position.y=-.11;const Ne=new Oe;Ne.position.y=-.24;const we=new P(new X(.054,.072,.028),m),Ue=new P(new X(.052,.046,.018),m);Ue.position.y=-.05;const Y=new P(new X(.016,.036,.018),m);return Y.position.set(-ue*.032,-.01,.008),Ne.add(we,Ue,Y),L.add(ve,Ne),_e.add(Le,L),D.add(_e),{shoulder:_e,elbow:L,hand:Ne}}const O=Q(-1),ee=Q(1);function q(ue){const _e=new Oe;_e.position.set(ue*.088,-.04,0);const Le=new P(new Ce(.072,.06,.44,12),g);Le.position.y=-.19,Le.castShadow=!0;const L=new Oe;L.position.y=-.39;const We=new P(new Ce(.059,.049,.43,12),g);We.position.y=-.18,We.castShadow=!0;const ve=new P(new X(.09,.068,.22),S);return ve.position.set(0,-.4,.048),L.add(We,ve),_e.add(Le,L),E.add(_e),{hip:_e,knee:L}}const se=q(-1),fe=q(1);Pn(null,F,{localSpace:!0}),Pn(null,D,{localSpace:!0,skip:[F,O.shoulder,ee.shoulder]}),Pn(null,O.hand,{localSpace:!0}),Pn(null,ee.hand,{localSpace:!0}),Pn(null,se.knee,{localSpace:!0}),Pn(null,fe.knee,{localSpace:!0});const xe={root:h,hips:E,torsoPivot:D,headGroup:F,armL:O,armR:ee,legL:se,legR:fe,gaitPhase:0};return xe.animate=function(ue,_e,Le,L=null,We=!1){if(L==="namaste"){O.shoulder.rotation.set(-1.15,0,-.35),O.elbow.rotation.set(-.95,0,0),ee.shoulder.rotation.set(-1.15,0,.35),ee.elbow.rotation.set(-.95,0,0),F.rotation.x=.22,D.rotation.x=.14,se.hip.rotation.x=0,fe.hip.rotation.x=0,se.knee.rotation.x=0,fe.knee.rotation.x=0,E.position.y=.88;return}if(L==="wave"){ee.shoulder.rotation.set(-2.45,0,-.35),ee.elbow.rotation.set(0,0,Math.sin(Le*9)*.45),O.shoulder.rotation.set(.08,0,-.06),O.elbow.rotation.set(-.15,0,0),F.rotation.x=-.04,D.rotation.x=0,E.position.y=.88;return}if(L==="garba"){const ve=Le*4.2;E.position.y=.84+Math.abs(Math.sin(ve))*.08,D.rotation.y=Math.sin(ve*.5)*.35,O.shoulder.rotation.set(-1.2+Math.sin(ve)*.4,0,-.4),ee.shoulder.rotation.set(-1.2-Math.sin(ve)*.4,0,.4),O.elbow.rotation.set(-.7,0,0),ee.elbow.rotation.set(-.7,0,0),se.hip.rotation.x=Math.sin(ve)*.35,fe.hip.rotation.x=-Math.sin(ve)*.35;return}if(L==="sit"){E.position.y=.5,se.hip.rotation.x=-1.42,fe.hip.rotation.x=-1.42,se.knee.rotation.x=1.42,fe.knee.rotation.x=1.42,O.shoulder.rotation.set(-.55,0,-.1),ee.shoulder.rotation.set(-.55,0,.1),D.rotation.x=.08;return}if(D.rotation.set(0,0,0),F.rotation.set(0,0,0),We){se.hip.rotation.x=-.35,se.knee.rotation.x=.55,fe.hip.rotation.x=.25,fe.knee.rotation.x=.25,O.shoulder.rotation.set(-.7,0,-.18),ee.shoulder.rotation.set(-.7,0,.18),E.position.y=.9;return}if(_e>.25){xe.gaitPhase+=ue*(_e*2.15);const ve=Math.min(1,_e/5.5),Ne=Math.sin(xe.gaitPhase)*.58*ve,we=Math.abs(Math.cos(xe.gaitPhase))*.042*ve;E.position.y=.88-(1-Math.abs(Math.cos(xe.gaitPhase)))*.025+we*.4,D.rotation.x=.05*ve,D.rotation.y=Math.sin(xe.gaitPhase)*.08*ve,se.hip.rotation.x=Ne,fe.hip.rotation.x=-Ne,se.knee.rotation.x=Math.max(0,-Math.sin(xe.gaitPhase+.55)*.65*ve),fe.knee.rotation.x=Math.max(0,Math.sin(xe.gaitPhase+.55)*.65*ve),O.shoulder.rotation.set(-Ne*.78,0,-.06),ee.shoulder.rotation.set(Ne*.78,0,.06),O.elbow.rotation.set(-.22*ve-Math.max(0,-Ne*.35),0,0),ee.elbow.rotation.set(-.22*ve-Math.max(0,Ne*.35),0,0)}else{const ve=Math.sin(Le*2.1)*.014;E.position.y=.88+ve,se.hip.rotation.x*=.82,fe.hip.rotation.x*=.82,se.knee.rotation.x*=.82,fe.knee.rotation.x*=.82,O.shoulder.rotation.set(.03+ve,0,-.06),ee.shoulder.rotation.set(.03+ve,0,.06),O.elbow.rotation.set(-.12,0,0),ee.elbow.rotation.set(-.12,0,0),F.rotation.y=Math.sin(Le*.7)*.08}},xe}const Zl=["Normal","Close OTS","Far","First-Person","Cinematic"];function Tx(s,e,t){let n=ka({gender:e.gender||"male",outfit:e.outfit||(e.gender==="female"?"saree":"kurta"),topColor:e.color||"#d89b42",bottomColor:e.outfit==="saree"?e.color:e.outfit==="shirt"?"#364352":"#e4dccd",tilak:!0});s.add(n.root);const i={rig:n,pos:new N(_t.spawnPos.x,sn(_t.spawnPos.x,_t.spawnPos.z),_t.spawnPos.z),vel:new N,yaw:Math.PI,camYaw:0,camPitch:.12,camMode:0,grounded:!0,emote:null,emoteTimer:0,speed:0,energy:100,vehicle:null,mods:{fly:!1,speedMult:1,superJump:!1,ghost:!1,unlimitedEnergy:!1},stepAccum:0};function r(h){s.remove(i.rig.root),i.rig=ka({gender:h.gender||"male",outfit:h.outfit||(h.gender==="female"?"saree":"kurta"),topColor:h.color||"#d89b42",bottomColor:h.outfit==="saree"?h.color:h.outfit==="shirt"?"#364352":"#e4dccd",tilak:!0}),i.rig.root.position.copy(i.pos),i.rig.root.rotation.y=i.yaw,s.add(i.rig.root)}function o(h){i.emote=h,i.emoteTimer=h==="sit"?999:h==="garba"?6:3.2}function a(){return i.camMode=(i.camMode+1)%Zl.length,Zl[i.camMode]}function c(h,m,_){i.pos.set(h,_??sn(h,m)+.15,m),i.vel.set(0,0,0),i.vehicle&&i.vehicle.group.position.set(h,sn(h,m),m)}function l(h,m){if(i.mods.ghost||i.mods.fly)return{x:h,z:m};let _=h,g=m;const p=.42;for(let S=0;S<t.length;S++){const M=t[S];if(Math.abs(_-M.x)<M.hw+p&&Math.abs(g-M.z)<M.hd+p){const y=M.hw+p-Math.abs(_-M.x),T=M.hd+p-Math.abs(g-M.z);y<T?_+=_<M.x?-y:y:g+=g<M.z?-T:T}}return _=Math.max(-440,Math.min(340,_)),g=Math.max(-450,Math.min(260,g)),{x:_,z:g}}const u=new N,d=new N;function f(h,m,_,g,p){if(i.vehicle){i.rig.root.visible=!1,i.pos.copy(i.vehicle.group.position),i.yaw=i.vehicle.heading,i.speed=Math.abs(i.vehicle.speed);return}i.rig.root.visible=i.camMode!==3;let S=_.moveX,M=_.moveY;if(Math.hypot(S,M)>1){const oe=Math.hypot(S,M);S/=oe,M/=oe}const y=Math.hypot(S,M)>.08;y&&i.emote==="sit"&&(i.emote=null,i.emoteTimer=0);const T=_.sprint&&(i.energy>5||i.mods.unlimitedEnergy),E=y?(T?7.6:4.1)*i.mods.speedMult:0;y&&T&&!i.mods.unlimitedEnergy?i.energy=Math.max(0,i.energy-h*16):i.energy=Math.min(100,i.energy+h*20);const C=-Math.sin(i.camYaw),x=-Math.cos(i.camYaw),v=Math.cos(i.camYaw),I=-Math.sin(i.camYaw),U=C*M+v*S,D=x*M+I*S,B=11;if(i.vel.x=Ui.lerp(i.vel.x,U*E,Math.min(1,h*B)),i.vel.z=Ui.lerp(i.vel.z,D*E,Math.min(1,h*B)),y){let ae=Math.atan2(U,D)-i.yaw;for(;ae>Math.PI;)ae-=Math.PI*2;for(;ae<-Math.PI;)ae+=Math.PI*2;i.yaw+=ae*Math.min(1,h*10),i.emote&&i.emote!=="garba"&&(i.emote=null)}if(i.mods.fly){const oe=(_.jump?1:0)*14-(_.descend?1:0)*14;i.vel.y=oe,i.pos.y=Math.max(1,Math.min(160,i.pos.y+oe*h)),i.grounded=!1}else{_.jump&&i.grounded&&(i.vel.y=i.mods.superJump?18:7.8,i.grounded=!1),i.vel.y-=20*h,i.pos.y+=i.vel.y*h;const oe=sn(i.pos.x,i.pos.z),ae=Math.max(oe,_t.seaLevel-.55);i.pos.y<=ae&&(i.pos.y=ae,i.vel.y=0,i.grounded=!0)}const W=l(i.pos.x+i.vel.x*h,i.pos.z+i.vel.z*h);if(i.pos.x=W.x,i.pos.z=W.z,i.speed=Math.hypot(i.vel.x,i.vel.z),i.emoteTimer>0&&i.emote!=="sit"&&(i.emoteTimer-=h,i.emoteTimer<=0&&(i.emote=null)),i.rig.root.position.copy(i.pos),i.rig.root.rotation.y=i.yaw,i.rig.animate(h,i.speed,m,i.emote,!i.grounded&&!i.mods.fly),i.grounded&&i.speed>.6&&p&&(i.stepAccum+=h*(i.speed*.42),i.stepAccum>=1)){i.stepAccum=0;const oe=Math.abs(i.pos.x)<22&&Math.abs(i.pos.z)<22?"marble":i.pos.x<-98?"sand":"asphalt";p.playFootstep(oe)}let k=5.8,$=2.4,F=0,Z=56;if(i.camMode===1?(k=2.9,$=1.72,F=.62,Z=54):i.camMode===2?(k=10.5,$=4.2,Z=58):i.camMode===3?(k=0,$=1.62,Z=66):i.camMode===4&&(k=7.8,$=3.1,Z=52,i.camYaw+=h*.22),g.fov=Ui.lerp(g.fov,Z+Math.min(14,i.speed*.9),h*6),g.updateProjectionMatrix(),i.camMode===3)g.position.set(i.pos.x,i.pos.y+1.6,i.pos.z),u.set(i.pos.x-Math.sin(i.camYaw)*10,i.pos.y+1.6-Math.sin(i.camPitch)*6,i.pos.z-Math.cos(i.camYaw)*10),g.lookAt(u);else{const oe=Math.max(-.22,Math.min(.95,i.camPitch));d.set(i.pos.x+Math.sin(i.camYaw)*Math.cos(oe)*k+Math.cos(i.camYaw)*F,Math.max(sn(i.pos.x,i.pos.z)+.6,i.pos.y+$+Math.sin(oe)*k*.65),i.pos.z+Math.cos(i.camYaw)*Math.cos(oe)*k-Math.sin(i.camYaw)*F),g.position.lerp(d,Math.min(1,h*10)),u.set(i.pos.x+Math.cos(i.camYaw)*F*.6,i.pos.y+1.38,i.pos.z-Math.sin(i.camYaw)*F*.6),g.lookAt(u)}}return{player:i,rebuildAppearance:r,triggerEmote:o,cycleCamera:a,teleport:c,update:f}}const Ql=[{id:"priest",role:"Temple Priest",gender:"male",outfit:"kurta",topColor:"#d98a2b",bottomColor:"#efe6d6",shawlColor:"#c95c26",tilak:!0,beard:!1,lines:["Jay Dwarkadhish! Aajni aarti ma bhaag levo che?","Jay Dwarkadhish! Bhagwan Dwarkadhish tamne sukhi rakhe."],question:!0,yesAction:"bless",yesRewardText:"Jay Dwarkadhish! Aashirvad malyo — +20 Punya!",noText:"Jay Dwarkadhish! Koi vandho nathi, shubh yatra."},{id:"sadhu",role:"Sadhu Maharaj",gender:"male",outfit:"kurta",topColor:"#b85a2a",bottomColor:"#b85a2a",beard:!0,tilak:!0,lines:["Jay Dwarkadhish! Gomti kinare shanti anubhav thai che?"],question:!0,yesAction:"punya",yesRewardText:"Jay Dwarkadhish! Tamaro man shant rahe — +15 Punya.",noText:"Jay Dwarkadhish! Hari bol beta."},{id:"shopkeeper",role:"Prasad Shopkeeper",gender:"male",outfit:"kurta",topColor:"#dfd6c2",bottomColor:"#c9beaa",beard:!1,lines:["Jay Dwarkadhish! Tajo prasad ane tulsi mala joiae che?"],question:!0,yesAction:"shop",yesRewardText:"Jay Dwarkadhish! Dukaan ma svagat che!",noText:"Jay Dwarkadhish! Pachi aavjo."},{id:"boatman",role:"Gomti Boatman",gender:"male",outfit:"shirt",topColor:"#4c6d82",bottomColor:"#3a4248",turban:!0,turbanColor:"#c9a66b",lines:["Jay Dwarkadhish! Gomti ane samudra ni naav safar karvi che?"],question:!0,yesAction:"boat_tour",yesRewardText:"Jay Dwarkadhish! Chalo, naav taiyar che! +30 Coins job!",noText:"Jay Dwarkadhish! Pachi naav ma besjo."},{id:"rickshaw_driver",role:"Auto Rickshaw Driver",gender:"male",outfit:"shirt",topColor:"#7a8a92",bottomColor:"#2d343a",lines:["Jay Dwarkadhish! Bet Dwarka ke Rukmini Mandire javu che?"],question:!0,yesAction:"gps_rukmini",yesRewardText:"Jay Dwarkadhish! GPS ma Rukmini Mandir muki didhu!",noText:"Jay Dwarkadhish! Savari joiye to bolavjo."},{id:"saree_woman",role:"Devotee",gender:"female",outfit:"saree",topColor:"#8c3b3b",bottomColor:"#9e4742",lines:["Jay Dwarkadhish! Dhwaja chadhti joi ke? Bahu sundar lage che!"],question:!1},{id:"elder",role:"Elder Dada",gender:"male",outfit:"kurta",topColor:"#e6dfd0",bottomColor:"#e6dfd0",beard:!0,hairColor:"#b5b2ab",turban:!0,turbanColor:"#e6dfd0",lines:["Jay Dwarkadhish! Pehla pan Dwarka aavya hata ke?"],question:!0,yesAction:"gps_nageshwar",yesRewardText:"Jay Dwarkadhish! Nageshwar Jyotirlinga no rasto GPS ma aapyo!",noText:"Jay Dwarkadhish! Dwarka ma tamaru svagat che."},{id:"child",role:"Local Child",gender:"male",outfit:"shirt",topColor:"#5c8266",bottomColor:"#3a4248",isChild:!0,lines:["Jay Dwarkadhish! Hu beach par patang chagavu chu!"],question:!1},{id:"tourist",role:"Yatri Tourist",gender:"female",outfit:"saree",topColor:"#486c7a",bottomColor:"#385c6b",lines:["Jay Dwarkadhish! Aa bazaar no photo khinchi aapso?"],question:!0,yesAction:"photo_job",yesRewardText:"Jay Dwarkadhish! Aabhar! +40 Coins ane +10 Punya!",noText:"Jay Dwarkadhish! Koi baat nathi."},{id:"fisherman",role:"Fisherman",gender:"male",outfit:"shirt",topColor:"#6d5e4c",bottomColor:"#3b3c3e",lines:["Jay Dwarkadhish! Samudra ma aaj pawan saaro che."],question:!1},{id:"police",role:"Temple Guide",gender:"male",outfit:"shirt",topColor:"#9c8b68",bottomColor:"#6b5f46",lines:["Jay Dwarkadhish! Sudarshan Setu thi seedhu Bet Dwarka jai shakay che."],question:!0,yesAction:"gps_bet",yesRewardText:"Jay Dwarkadhish! Bet Dwarka GPS chalu karyu!",noText:"Jay Dwarkadhish! Savdhani thi farjo."},{id:"flower_seller",role:"Flower Seller",gender:"female",outfit:"saree",topColor:"#b87638",bottomColor:"#9e5c2c",lines:["Jay Dwarkadhish! Galgota ni maala laai jao, taza che!"],question:!0,yesAction:"prasad_gift",yesRewardText:"Jay Dwarkadhish! Aa lo ek maala gift — +12 Punya!",noText:"Jay Dwarkadhish! Khush raho!"}],Ax=[{id:"ramesh",name:"Pandit Rameshji",role:"Dwarkadhish Priest",family:"Wife Geeta, Son Dev",x:3.5,z:2.5,y:_t.templePlinthY+.15},{id:"kiran",name:"Kiranben Patel",role:"Bandhani Artisan",family:"Husband Harish, Daughter Diya",x:-12,z:-48},{id:"mahesh",name:"Maheshbhai Koli",role:"Gomti Boatman",family:"Wife Radha, 2 Sons",x:-16,z:48},{id:"suresh",name:"Sureshbhai Joshi",role:"Auto Driver",family:"Mother Shanta, Wife Meena",x:26,z:-38}];function Rx(s){const e=[],t=[{arch:"priest",name:"Pandit Rameshji",x:2.2,z:-3.2,y:_t.templePlinthY+.25,schedule:"temple",mission:!0},{arch:"saree_woman",name:"Meenaben",x:-2.8,z:3.5,y:_t.templePlinthY+.2,schedule:"temple"},{arch:"elder",name:"Bapubhai Dada",x:3.2,z:6.2,y:_t.templePlinthY+.2,schedule:"temple"},{arch:"saree_woman",name:"Kavita",x:-1.6,z:12,y:_t.templePlinthY+.12,schedule:"temple"},{arch:"sadhu",name:"Swami Haridas",x:-12,z:47,schedule:"ghat"},{arch:"boatman",name:"Maheshbhai Koli",x:-22,z:50,schedule:"ghat",mission:!0},{arch:"elder",name:"Karsan Dada",x:6,z:48,schedule:"ghat"},{arch:"fisherman",name:"Jitu Bhai",x:-34,z:49,schedule:"ghat"},{arch:"shopkeeper",name:"Prakashbhai",x:-16,z:-30,schedule:"shop"},{arch:"flower_seller",name:"Laxmiben",x:10,z:-32,schedule:"shop",mission:!0},{arch:"rickshaw_driver",name:"Sureshbhai Joshi",x:18,z:-36,schedule:"bazaar",mission:!0},{arch:"tourist",name:"Ananya",x:-4,z:-50,schedule:"bazaar",mission:!0},{arch:"saree_woman",name:"Kiranben Patel",x:-26,z:-50,schedule:"bazaar"},{arch:"child",name:"Chintu",x:8,z:-48,schedule:"bazaar"},{arch:"police",name:"Guide Jayesh",x:36,z:-90,schedule:"bazaar"},{arch:"child",name:"Raju",x:-108,z:-12,schedule:"beach"},{arch:"fisherman",name:"Dinesh",x:-116,z:-26,schedule:"beach"},{arch:"tourist",name:"Priya",x:150,z:-146,schedule:"poi"},{arch:"priest",name:"Acharya Mohanji",x:-342,z:-342,schedule:"poi"},{arch:"sadhu",name:"Mahant Shivram",x:248,z:-258,schedule:"poi"},{arch:"shopkeeper",name:"Station Master Rao",x:192,z:-32,schedule:"poi"},{arch:"rickshaw_driver",name:"Bhavesh",x:88,z:-60,schedule:"bazaar"}],n=new Mt({color:"#f0b842"});t.forEach((o,a)=>{const c=Ql.find(f=>f.id===o.arch)||Ql[0],l=ka({gender:c.gender,outfit:c.outfit,topColor:c.topColor,bottomColor:c.bottomColor,shawlColor:c.shawlColor,beard:c.beard,tilak:c.tilak,hairColor:c.hairColor||(a%5===0?"#3a3430":"#1b1613"),turban:c.turban,turbanColor:c.turbanColor,isChild:c.isChild,skin:a%3===0?"#b17b54":a%3===1?"#c2906a":"#9e6a46"}),u=o.y??sn(o.x,o.z);l.root.position.set(o.x,u,o.z),l.root.rotation.y=a*1.1%(Math.PI*2),s.add(l.root);let d=null;o.mission&&(d=new P(new ic(.24,0),n),d.position.y=2.35,l.root.add(d)),e.push({id:`${o.arch}_${a}`,name:o.name,arch:c,rig:l,homeX:o.x,homeZ:o.z,homeY:u,x:o.x,z:o.z,yaw:l.root.rotation.y,schedule:o.schedule,lastSpoken:-999,wanderPhase:a*1.37,beacon:d})});let i=-999;function r(o,a,c,l,u){let d=null,f=1/0;for(const m of e){if(m.schedule==="bazaar"||m.schedule==="beach"){const g=Math.sin(a*.22+m.wanderPhase)*2.2,p=Math.cos(a*.18+m.wanderPhase)*1.6,S=m.homeX+g,M=m.homeZ+p,y=Math.hypot(c.x-m.x,c.z-m.z);if(y<4.2){const T=Math.atan2(c.x-m.x,c.z-m.z);m.yaw=T,m.rig.root.rotation.y=m.yaw,m.rig.animate(o,0,a,y<3.4?"namaste":null)}else{const T=S-m.x,w=M-m.z,E=Math.hypot(T,w)*.9;E>.15&&(m.x+=T*o*.8,m.z+=w*o*.8,m.yaw=Math.atan2(T,w),m.rig.root.rotation.y=m.yaw,m.rig.root.position.set(m.x,sn(m.x,m.z),m.z)),m.rig.animate(o,E,a)}}else{Math.hypot(c.x-m.x,c.z-m.z)<4.5&&(m.rig.root.rotation.y=Math.atan2(c.x-m.x,c.z-m.z));const p=m.arch.id==="priest"&&u>=18&&u<=20?"wave":null;m.rig.animate(o,0,a,p)}m.beacon&&(m.beacon.rotation.y=a*2.2,m.beacon.position.y=2.28+Math.sin(a*3)*.14);const _=Math.hypot(c.x-m.x,c.z-m.z);m.rig.root.visible=_<85,_<f&&(f=_,d=m)}let h=null;return d&&f<=3.5&&a-i>=6&&a-d.lastSpoken>=30&&(i=a,d.lastSpoken=a,h=d),{nearest:d,nearestDist:f,speakTrigger:h}}return{npcs:e,update:r}}function Ju(s,e="male",t=!1,n=.85){try{if(typeof window<"u"&&window.DwarkaNativeTTS&&typeof window.DwarkaNativeTTS.speak=="function"){window.DwarkaNativeTTS.speak(String(s),String(e),!!t,Number(n));return}if(typeof window>"u"||!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const i=new SpeechSynthesisUtterance(s),r=window.speechSynthesis.getVoices(),o=r.find(a=>a.lang.toLowerCase().startsWith("gu"))||r.find(a=>a.lang.toLowerCase().startsWith("hi"))||r.find(a=>a.lang.toLowerCase().includes("in"));o&&(i.voice=o),i.lang=o?o.lang:"gu-IN",i.volume=Math.max(0,Math.min(1,n)),i.rate=t?.86:.96,i.pitch=e==="female"?1.18:t?.82:.96,window.speechSynthesis.speak(i)}catch{}}function Cx(s){const e=[],t=[];[{type:"rickshaw",name:"Auto Rickshaw",x:-18,z:30,heading:Math.PI/2,color:"#2b5e3c"},{type:"car",name:"Sedan Car",x:22,z:30,heading:-Math.PI/2,color:"#2e4a63"},{type:"scooter",name:"Scooter",x:-4,z:-38,heading:0,color:"#c4c2bc"},{type:"cycle",name:"Bicycle",x:10,z:-38,heading:Math.PI/2,color:"#7a3b34"},{type:"bus",name:"GSRTC Bus",x:42,z:-106,heading:Math.PI,color:"#c84b36"},{type:"rickshaw",name:"Auto Rickshaw",x:184,z:-42,heading:-Math.PI/2,color:"#2b5e3c"},{type:"car",name:"Sedan Car",x:-120,z:-140,heading:.6,color:"#807568"},{type:"boat",name:"Gomti Boat",x:-18,z:66,heading:Math.PI/2,color:"#6b4d32"},{type:"boat",name:"Sea Boat",x:-126,z:12,heading:0,color:"#5c422c"}].forEach((c,l)=>{const u=Yo(c.type,c.name,c.color),d=c.type==="boat"?_t.seaLevel+.08:sn(c.x,c.z);u.group.position.set(c.x,d,c.z),u.group.rotation.y=c.heading,u.heading=c.heading,u.id=`${c.type}_${l}`,s.add(u.group),e.push(u)}),[{type:"rickshaw",x1:-80,z1:-42,x2:106,z2:-42,dir:1,speed:6.2},{type:"car",x1:-80,z1:-42,x2:106,z2:-42,dir:-1,speed:7.4},{type:"rickshaw",x1:-92,z1:-98,x2:152,z2:-98,dir:1,speed:6.8},{type:"car",x1:-92,z1:-98,x2:152,z2:-98,dir:-1,speed:8.2},{type:"bus",x1:42,z1:-102,x2:42,z2:-206,dir:1,speed:6.4}].forEach((c,l)=>{const u=Yo(c.type,"Traffic",rs[l*2%rs.length]);u.isTraffic=!0,s.add(u.group),t.push({v:u,...c,t:l*.21})});function r(c,l,u,d=0){const h=Yo(c,{rickshaw:"Auto Rickshaw",car:"Sedan Car",scooter:"Scooter",cycle:"Bicycle",bus:"GSRTC Bus",boat:"Wooden Boat"}[c]||"Vehicle",c==="rickshaw"?"#2b5e3c":rs[Math.floor(Math.random()*rs.length)]),m=c==="boat"?_t.seaLevel+.08:sn(l,u);return h.group.position.set(l,m,u),h.heading=d,h.group.rotation.y=d,h.id=`spawn_${Date.now()}`,s.add(h.group),e.push(h),h}function o(c,l,u,d,f,h){const m=c.type==="boat",_=c.type==="bus"?18:c.type==="cycle"?11:c.type==="rickshaw"?20:m?14:26,g=(u.boost?24:13)*(c.turbo?1.55:1),p=u.moveY,S=-u.moveX;p>.05&&(c.fuel>0||c.type==="cycle"||h.mods.unlimitedEnergy)?(c.speed+=p*g*l,c.type!=="cycle"&&!h.mods.unlimitedEnergy&&(c.fuel=Math.max(0,c.fuel-l*.85))):p<-.05?c.speed+=p*18*l:c.speed*=Math.pow(.28,l),u.brake&&(c.speed*=Math.pow(.06,l)),c.speed=Math.max(-8,Math.min(_*(u.boost?1.3:1),c.speed));const M=Math.min(1,Math.abs(c.speed)/3.2),y=c.speed>=0?1:-1;c.heading+=S*1.95*M*y*l;const T=c.group.position.x+Math.sin(c.heading)*c.speed*l,w=c.group.position.z+Math.cos(c.heading)*c.speed*l,E=Math.abs(T-34)<3&&w>40&&w<96,C=sn(T,w);m?C<.35?c.group.position.set(T,_t.seaLevel+.08,w):c.speed*=-.3:!E&&C>.35?c.group.position.set(Math.max(-430,Math.min(330,T)),C,Math.max(-440,Math.min(250,w))):c.speed*=-.25,c.group.rotation.y=c.heading;for(const W of c.wheels)W.rotation.x+=c.speed*l*2.4;c.brakeMat&&(c.brakeMat.emissiveIntensity=u.brake||p<-.1?2.8:.45),f&&Math.abs(c.speed)>.6&&c.type!=="cycle"&&f.updateEngine(Math.abs(c.speed)/_);const x=c.group.position;let v=7.4,I=3.1,U=3.5,D=c.heading+Math.PI;h.camMode===1?(v=11.2,I=4.6):h.camMode===2?(v=-.9,I=1.65,U=14):h.camMode===3?(v=.2,I=1.55,U=12):h.camMode===4&&(v=9,I=3.8,D=h.camYaw),u.lookBack&&(D+=Math.PI);const B=new N(x.x-Math.sin(c.heading)*v,x.y+I,x.z-Math.cos(c.heading)*v);h.camMode===4&&B.set(x.x+Math.sin(D)*v,x.y+I,x.z+Math.cos(D)*v),d.position.lerp(B,Math.min(1,l*8.5)),d.fov=Ui.lerp(d.fov,58+Math.abs(c.speed)*.52,l*5),d.updateProjectionMatrix(),d.lookAt(x.x+Math.sin(c.heading)*U,x.y+1.35,x.z+Math.cos(c.heading)*U)}function a(c,l,u,d){for(const f of t){const h=Math.hypot(f.x2-f.x1,f.z2-f.z1),m=f.x2-f.x1,_=f.z2-f.z1,g=f.dir*1.9,p=Math.atan2(m*f.dir,_*f.dir),S=Math.cos(Math.atan2(m,_)),M=-Math.sin(Math.atan2(m,_)),y=f.x1+m*f.t+S*g,T=f.z1+_*f.t+M*g,E=Math.hypot(u.x-y,u.z-T)<6.5;E||(f.t+=f.speed*f.dir/h*c,f.t>1&&(f.t=0),f.t<0&&(f.t=1));const C=f.x1+m*f.t+S*g,x=f.z1+_*f.t+M*g;if(f.v.group.position.set(C,sn(C,x)+.08,x),f.v.group.rotation.y=p,!E)for(const v of f.v.wheels)v.rotation.x+=f.speed*c*2.1;f.v.brakeMat&&(f.v.brakeMat.emissiveIntensity=E?2.6:.4),f.v.headMat&&(f.v.headMat.emissiveIntensity=.25+d*2.5)}for(const f of e)f.type==="boat"&&(f.group.position.y=_t.seaLevel+.06+Math.sin(l*1.8+f.heading)*.08,f.group.rotation.z=Math.sin(l*1.2+f.heading)*.035),f.headMat&&(f.headMat.emissiveIntensity=.2+d*2.4)}return{vehicles:e,ambientTraffic:t,spawnVehicleAt:r,updateDriven:o,updateAmbient:a}}function Yo(s,e,t){const n=new Oe,i=[],r=new me({color:"#1b1b1d",roughness:.9}),o=new me({color:"#d0d2d4",metalness:.85,roughness:.2}),a=new me({color:"#334857",metalness:.72,roughness:.14,transparent:!0,opacity:.76}),c=new me({color:"#fff4d4",emissive:"#ffdf9a",emissiveIntensity:.3}),l=new me({color:"#8f251e",emissive:"#e03526",emissiveIntensity:.45}),u=new me({color:t,roughness:.38,metalness:.28}),d=new Mt({map:et.plateGJ}),f=(h,m,_,g=.34,p=.22)=>{const S=new Oe,M=new P(new Ce(g,g,p,14),r);M.rotation.z=Math.PI/2;const y=new P(new Ce(g*.56,g*.56,p+.02,10),o);y.rotation.z=Math.PI/2,S.add(M,y),S.position.set(h,m,_),n.add(S),i.push(S)};if(s==="rickshaw"){const h=new me({color:"#205936",roughness:.36,metalness:.28}),m=new me({color:"#dfb034",roughness:.35,metalness:.2}),_=new me({color:"#1f201e",roughness:.88}),g=new me({color:"#3b2e26",roughness:.85}),p=new P(new X(1.42,.34,2.55),h);p.position.y=.48,p.castShadow=!0;const S=new P(new X(1.44,.18,2.48),m);S.position.y=.36;const M=new P(new X(1.32,.88,.56),m);M.position.set(0,.8,1.06),M.rotation.x=-.18;const y=new P(new X(1.24,.58,.08),a);y.position.set(0,1.48,.96),y.rotation.x=-.22;const T=new P(new X(1.32,.08,.14),h);T.position.set(0,1.76,.88);const w=new P(new X(1.42,.12,2.26),_);w.position.set(0,1.82,-.14);const E=new P(new X(1.26,.1,2.16),_);E.position.set(0,1.9,-.14),n.add(w,E);const C=new P(new X(1.42,.06,2.26),m);C.position.set(0,1.77,-.14);const x=new P(new X(.55,.14,.45),g);x.position.set(0,.74,.38);const v=new P(new X(1.26,.16,.55),g);v.position.set(0,.78,-.78);const I=new P(new X(1.26,.52,.14),g);I.position.set(0,1.08,-1.04);const U=new P(new X(1.38,.78,.14),h);U.position.set(0,1.04,-1.18);for(const[oe,ae]of[[-.65,.84],[.65,.84],[-.65,-1.08],[.65,-1.08]]){const Ae=new P(new Ce(.024,.024,1.15,6),o);Ae.position.set(oe,1.24,ae),n.add(Ae)}for(const oe of[-.74,.74]){const ae=new P(new X(.14,.1,.04),o);ae.position.set(oe,1.38,1.02),n.add(ae)}const D=new P(new Ce(.17,.17,.12,12),o);D.rotation.x=Math.PI/2,D.position.set(0,.78,1.36);const B=new P(new Ce(.13,.13,.13,12),c);B.rotation.x=Math.PI/2,B.position.set(0,.78,1.37);const W=new P(new Ce(.32,.32,.24,10,1,!1,0,Math.PI),m);W.rotation.z=Math.PI/2,W.position.set(0,.34,1.12);const k=new P(new X(1.36,.08,.12),o);k.position.set(0,.36,1.4);const $=new P(new xt(.56,.14),d);$.position.set(0,.44,1.42);const F=new P(new X(.18,.12,.08),l);F.position.set(-.48,.65,-1.28);const Z=F.clone();Z.position.x=.48,f(0,.29,1.12,.29,.18),f(-.69,.29,-.82,.29,.18),f(.69,.29,-.82,.29,.18),n.add(p,S,M,y,T,C,x,v,I,U,D,B,W,k,$,F,Z)}else if(s==="car"){const h=new P(new X(1.88,.62,4.35),u);h.position.y=.64,h.castShadow=!0;const m=new P(new X(1.66,.56,2.25),u);m.position.set(0,1.22,-.22),m.castShadow=!0;const _=new P(new X(1.56,.52,.08),a);_.position.set(0,1.2,.92),_.rotation.x=-.35;const g=new P(new X(1.54,.5,.08),a);g.position.set(0,1.2,-1.36),g.rotation.x=.35;const p=new P(new X(1.68,.42,1.8),a);p.position.set(0,1.24,-.22);const S=new P(new X(.95,.22,.08),o);S.position.set(0,.58,2.18);for(const y of[-.66,.66]){const T=new P(new X(.32,.16,.08),c);T.position.set(y,.66,2.18);const w=new P(new X(.34,.16,.08),l);w.position.set(y,.68,-2.18),n.add(T,w)}const M=new P(new xt(.56,.14),d);M.position.set(0,.4,2.19);for(const[y,T]of[[-.92,1.32],[.92,1.32],[-.92,-1.32],[.92,-1.32]])f(y,.35,T,.35,.22);n.add(h,m,_,g,p,S,M)}else if(s==="bus"){const h=new P(new X(2.55,2.65,8.8),u);h.position.y=1.72,h.castShadow=!0;const m=new P(new X(2.59,.35,8.84),new me({color:"#e6dcc5"}));m.position.y=1.5;const _=new P(new X(2.59,.85,7.6),a);_.position.y=2.25;for(const[g,p]of[[-1.22,2.75],[1.22,2.75],[-1.22,-2.6],[1.22,-2.6]])f(g,.48,p,.48,.3);n.add(h,m,_)}else if(s==="scooter"){const h=new P(new X(.52,.16,1.55),u);h.position.y=.32;const m=new P(new X(.42,.85,.24),u);m.position.set(0,.72,.56),m.rotation.x=-.18;const _=new P(new X(.38,.26,.72),r);_.position.set(0,.68,-.22);const g=new P(new X(.68,.06,.06),o);g.position.set(0,1.12,.48),f(0,.24,.66,.24,.12),f(0,.24,-.62,.24,.12),n.add(h,m,_,g)}else if(s==="cycle"){const h=new P(new X(.08,.52,1.2),u);h.position.y=.62;const m=new P(new X(.58,.05,.05),o);m.position.set(0,.98,.46),f(0,.34,.58,.34,.06),f(0,.34,-.58,.34,.06),n.add(h,m)}else if(s==="boat"){const h=new me({color:t,roughness:.88}),m=new P(new X(2.2,.75,5.4),h);m.position.y=.32;const _=new P(new It(1.18,1.6,4),h);_.rotation.x=Math.PI/2,_.rotation.y=Math.PI/4,_.scale.set(1.3,1,.48),_.position.set(0,.34,3.35);const g=new P(new Ce(.06,.08,3.2,6),h);g.position.set(0,1.85,.3);const p=new P(new xt(1.1,.5),new me({color:"#d4742a",side:Ot}));p.position.set(.55,3.1,.3),n.add(m,_,g,p)}if(s!=="boat"){const h=new P(new xt(s==="bus"?3.8:s==="car"?2.6:1.9,s==="bus"?9.6:s==="car"?5.2:3.2),new Mt({map:et.contactShadow,transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.04,n.add(h)}return Pn(null,n,{localSpace:!0,skip:i}),{group:n,wheels:i,bodyMat:u,brakeMat:l,headMat:c,type:s,name:e,heading:0,speed:0,fuel:100,turbo:!1,isTraffic:!1}}const eu="dwarka_audio_prefs_v1";function Px(){let s=null,e=!1,t=null,n=null,i=null,r=null,o=null;const a=Object.assign({master:.75,music:.45,ambience:.55,voice:.85,sfx:.75,muted:!1},(()=>{try{return JSON.parse(localStorage.getItem(eu)||"{}")}catch{return{}}})());function c(){try{localStorage.setItem(eu,JSON.stringify(a))}catch{}o&&s&&o.gain.setTargetAtTime(a.muted?0:a.master,s.currentTime,.08),n&&s&&n.gain.setTargetAtTime(a.ambience*.14,s.currentTime,.1)}function l(){if(e){s&&s.state==="suspended"&&s.resume();return}try{const M=window.AudioContext||window.webkitAudioContext;s=new M,o=s.createGain(),o.gain.value=a.muted?0:a.master,o.connect(s.destination);const y=s.createBuffer(1,s.sampleRate*3,s.sampleRate),T=y.getChannelData(0);let w=0,E=0;for(let D=0;D<T.length;D++){const B=Math.random()*2-1;w=.99*w+B*.04,E=.96*E+B*.08,T[D]=(w+E)*1.4}const C=s.createBufferSource();C.buffer=y,C.loop=!0;const x=s.createBiquadFilter();x.type="lowpass",x.frequency.value=340,n=s.createGain(),n.gain.value=a.ambience*.12,C.connect(x),x.connect(n),n.connect(o),C.start();for(const D of[130.81,196]){const B=s.createOscillator(),W=s.createGain();B.type="triangle",B.frequency.value=D,W.gain.value=.014*a.music,B.connect(W),W.connect(o),B.start()}i=s.createOscillator(),i.type="sawtooth",i.frequency.value=55;const v=s.createBiquadFilter();v.type="lowpass",v.frequency.value=260,r=s.createGain(),r.gain.value=0,i.connect(v),v.connect(r),r.connect(o),i.start();const I=[261.63,293.66,329.63,392,440,523.25,493.88,392];let U=0;t=setInterval(()=>{if(!s||a.muted||a.music<.05)return;const D=s.currentTime;if(Math.random()>.3){const B=I[Math.floor(Math.random()*I.length)],W=s.createOscillator(),k=s.createGain();W.type="sine",W.frequency.setValueAtTime(B,D),k.gain.setValueAtTime(1e-4,D),k.gain.linearRampToValueAtTime(.032*a.music,D+.18),k.gain.exponentialRampToValueAtTime(1e-4,D+1.05),W.connect(k),k.connect(o),W.start(D),W.stop(D+1.1)}if(U%2===0){const B=s.createOscillator(),W=s.createGain();B.type="sine",B.frequency.setValueAtTime(U%4===0?105:155,D),B.frequency.exponentialRampToValueAtTime(58,D+.14),W.gain.setValueAtTime(.03*a.music,D),W.gain.exponentialRampToValueAtTime(1e-4,D+.18),B.connect(W),W.connect(o),B.start(D),B.stop(D+.2)}U++},650),e=!0}catch{}}function u(M,y,T="sine",w=.12){if(!s||a.muted)return;const E=s.currentTime,C=s.createOscillator(),x=s.createGain();C.type=T,C.frequency.setValueAtTime(M,E),x.gain.setValueAtTime(w*a.sfx,E),x.gain.exponentialRampToValueAtTime(1e-4,E+y),C.connect(x),x.connect(o),C.start(E),C.stop(E+y+.02)}function d(){u(587.3,1.8,"sine",.18),u(1174.6,1.1,"sine",.09),u(1762,.7,"triangle",.05)}function f(){u(880,.16,"triangle",.12),setTimeout(()=>u(1318,.26,"sine",.1),70)}function h(){[523.25,659.25,783.99,1046.5].forEach((M,y)=>{setTimeout(()=>u(M,.35,"triangle",.1),y*85)})}function m(M=!1){M?(u(1480,.2,"sine",.12),setTimeout(()=>u(1480,.25,"sine",.1),120)):(u(410,.28,"sawtooth",.08),u(515,.28,"sawtooth",.07))}function _(){u(900,.06,"square",.06)}function g(M="asphalt"){u((M==="marble"?280:M==="sand"?120:190)+Math.random()*40,.05,"triangle",.032)}function p(M){!i||!r||!s||(i.frequency.setTargetAtTime(58+M*115,s.currentTime,.08),r.gain.setTargetAtTime(Math.min(.06,M*.06)*a.sfx,s.currentTime,.08))}function S(){r&&s&&r.gain.setTargetAtTime(0,s.currentTime,.1)}return{prefs:a,savePrefs:c,start:l,playTempleBell:d,playCoin:f,playQuest:h,playHorn:m,playShutter:_,playFootstep:g,updateEngine:p,stopEngine:S}}const uc="dwarka_save_slot_",Oi=[{ch:1,title:"Ch 1: Station Arrival",desc:"Visit Dwarkadhish Temple (Jagat Mandir)",poi:"dwarkadhish",rewardCoins:50,rewardPunya:25},{ch:2,title:"Ch 2: First Darshan",desc:"Enter sanctum & receive blessing at Gomti Ghat",poi:"gomti_ghat",rewardCoins:60,rewardPunya:40},{ch:3,title:"Ch 3: Sudama Setu",desc:"Walk across Sudama Setu pedestrian bridge",poi:"sudama_setu",rewardCoins:75,rewardPunya:40},{ch:4,title:"Ch 4: Bet Dwarka",desc:"Cross Sudarshan Setu to sacred Bet Dwarka",poi:"bet_dwarka",rewardCoins:120,rewardPunya:60},{ch:5,title:"Ch 5: Nageshwar",desc:"Darshan at Nageshwar Jyotirlinga (NE)",poi:"nageshwar",rewardCoins:120,rewardPunya:70},{ch:6,title:"Ch 6: Final Aarti",desc:"Return to Dwarkadhish Temple for evening aarti!",poi:"dwarkadhish",rewardCoins:200,rewardPunya:120}],Ix=[{id:"prasad_delivery",title:"Prasad Delivery",desc:"Deliver temple prasad to Teen Batti Chowk.",targetPoi:"sharada_peeth",coins:60,punya:25,done:!1},{id:"sudama_letter",title:"Sudama Letter",desc:"Carry greeting letter across Sudama Setu.",targetPoi:"sudama_setu",coins:70,punya:30,done:!1},{id:"boat_seva",title:"Gomti Boat Seva",desc:"Inspect boats near Samudra Narayan Sangam.",targetPoi:"samudra_narayan",coins:65,punya:25,done:!1},{id:"lighthouse_photo",title:"Lighthouse Photo",desc:"Visit Dwarka Lighthouse & snap a postcard.",targetPoi:"lighthouse",coins:80,punya:20,done:!1},{id:"rukmini_darshan",title:"Rukmini Seva",desc:"Pay respects at Rukmini Devi Temple.",targetPoi:"rukmini",coins:90,punya:40,done:!1}],tu=[{id:"rickshaw_fare",title:"Auto Rickshaw Fare",desc:"Drive a pilgrim to Dwarka Beach",coins:55,punya:5},{id:"boat_tour",title:"Boat Coastal Tour",desc:"Take devotees past Samudra Narayan",coins:65,punya:8},{id:"photo_tourist",title:"Tourist Photo Guide",desc:"Help pilgrims frame Jagat Mandir",coins:45,punya:10}],hc=()=>({name:"Rahul",gender:"male",outfit:"kurta",color:"#d89b42",coins:150,punya:0,discoveredPois:["dwarkadhish"],collectedShankhs:[],storyIndex:0,completedMissions:[],friendships:{ramesh:20,kiran:10,mahesh:15,suresh:15},inventory:[],achievements:[],lastDaily:"",timeOfDay:16.4,weather:"clear",festival:"none",modUsed:!1,quality:"high"});function Zu(s){try{const e=localStorage.getItem(uc+s);return e?Object.assign(hc(),JSON.parse(e)):null}catch{return null}}function Dx(s,e){try{localStorage.setItem(uc+s,JSON.stringify(e))}catch{}}function Lx(s){try{return!!localStorage.getItem(uc+s)}catch{return!1}}function nu(s,e){const t=[{id:"first_darshan",label:"First Darshan",cond:()=>s.punya>=20},{id:"explorer_5",label:"Dwarka Explorer (5 POIs)",cond:()=>s.discoveredPois.length>=5},{id:"explorer_18",label:"Purna Yatra (18 POIs)",cond:()=>s.discoveredPois.length>=18},{id:"shankh_10",label:"Shankh Collector (10)",cond:()=>s.collectedShankhs.length>=10},{id:"rich_yatri",label:"Bazaar Patron (500₹)",cond:()=>s.coins>=500},{id:"yatra_complete",label:"Dwarka Yatra Complete!",cond:()=>s.storyIndex>=Oi.length}];for(const n of t)!s.achievements.includes(n.id)&&n.cond()&&(s.achievements.push(n.id),e&&e(`Achievement: ${n.label}`))}function Nx(s){const t=new St,n=new Float32Array(600*3);for(let M=0;M<600;M++)n[M*3]=(Math.random()-.5)*60,n[M*3+1]=Math.random()*28,n[M*3+2]=(Math.random()-.5)*60;t.setAttribute("position",new Lt(n,3));const i=new Ua(t,new Yr({color:"#c8d6df",size:.16,transparent:!0,opacity:.55}));i.visible=!1,s.add(i);const r=new Oe,o=new P(new rt(.65,12,10),new me({color:"#a8522f",roughness:.75}));o.position.set(0,8.2,-38);const a=new zi({color:"#d8a648"}),c=new si(new St().setFromPoints([new N(-12,9.8,-38),new N(0,8.5,-38),new N(12,9.8,-38)]),a);r.add(o,c),r.visible=!1,s.add(r);const l=new Oe;for(const[M,y]of[[0,26],[10,-40],[-10,-40],[42,-92]]){const T=new P(new xt(3.8,3.8),new Mt({map:et.rangoli,transparent:!0,depthWrite:!1}));T.rotation.x=-Math.PI/2,T.position.set(M,M===0?_t.templePlinthY-.8:2.3,y),l.add(T)}l.visible=!1,s.add(l);const u=180,d=new St,f=new Float32Array(u*3),h=new Float32Array(u*3),m=[];for(let M=0;M<u;M++)f[M*3+1]=-99,m.push({x:0,y:0,z:0,life:0});d.setAttribute("position",new Lt(f,3)),d.setAttribute("color",new Lt(h,3));const _=new Ua(d,new Yr({size:.72,vertexColors:!0,transparent:!0,opacity:.92,depthWrite:!1}));s.add(_);function g(M){const y=[new ge("#ffcf5e"),new ge("#ff7945"),new ge("#7ec8e3"),new ge("#e899dc")],T=y[Math.floor(Math.random()*y.length)];for(let w=0;w<u;w++){const E=Math.random()*Math.PI*2,C=(Math.random()-.35)*Math.PI,x=6+Math.random()*14;f[w*3]=M.x,f[w*3+1]=M.y+18,f[w*3+2]=M.z,h[w*3]=T.r,h[w*3+1]=T.g,h[w*3+2]=T.b,m[w]={x:Math.cos(E)*Math.cos(C)*x,y:Math.sin(C)*x+4,z:Math.sin(E)*Math.cos(C)*x,life:1.6+Math.random()*1.1}}d.attributes.position.needsUpdate=!0,d.attributes.color.needsUpdate=!0}let p=0;function S(M,y,T,w,E){if(i.visible=w==="rain",i.visible){i.position.set(T.x,T.y-4,T.z);const x=t.attributes.position;for(let v=0;v<600;v++){let I=x.getY(v)-M*26;I<-2&&(I=26),x.setY(v,I)}x.needsUpdate=!0}r.visible=E==="janmashtami",l.visible=E==="diwali",E==="diwali"&&(p-=M,p<=0&&(p=2.8,g({x:T.x+(Math.random()-.5)*40,y:T.y+12,z:T.z-25})));let C=!1;for(let x=0;x<u;x++){const v=m[x];v.life>0&&(C=!0,v.life-=M,v.y-=9.5*M,f[x*3]+=v.x*M,f[x*3+1]+=v.y*M,f[x*3+2]+=v.z*M)}C&&(d.attributes.position.needsUpdate=!0)}return{update:S,launchFirework:g}}function Ux(s){let e=null;const t=new zi({color:"#f0b842",linewidth:2,transparent:!0,opacity:.9}),n=new St().setFromPoints([new N,new N]),i=new si(n,t);i.visible=!1,s.add(i);const r=new P(new It(1.1,2.8,6),new Mt({color:"#f0b842",transparent:!0,opacity:.85}));r.rotation.x=Math.PI,r.visible=!1,s.add(r);const o=document.getElementById("minimap"),a=o?o.getContext("2d"):null,c=document.getElementById("compass-markers"),l=document.getElementById("hud-gps-dist");function u(f){return e=Ct.find(h=>h.id===f)||null,e||(i.visible=!1,r.visible=!1,l&&(l.style.display="none")),e}function d(f,h,m,_){if(e){const g=Math.hypot(e.x-h.x,e.z-h.z);if(g<e.radius*.7)u(null);else{const p=[];for(let S=0;S<=14;S++){const M=S/14,y=Ui.lerp(h.x,e.x,M),T=Ui.lerp(h.z,e.z,M);p.push(new N(y,Math.max(.5,sn(y,T))+.22,T))}i.geometry.setFromPoints(p),i.visible=!0,r.visible=!0,r.position.set(e.x,sn(e.x,e.z)+12+Math.sin(f*3)*1.4,e.z),l&&(l.style.display="inline",l.textContent=` · GPS ${Math.round(g)}m`)}}if(a&&o){const g=o.width,p=o.height,S=.28;a.fillStyle="#223842",a.fillRect(0,0,g,p);const M=(v,I)=>[g*.5+(v-h.x)*S,p*.5+(I-h.z)*S];a.fillStyle="#5f5b4d";const[y,T]=M(-105,-260);a.fillRect(y,T,450*S,520*S);const[w,E]=M(-335,-365);a.beginPath(),a.arc(w,E,72*S,0,Math.PI*2),a.fill(),a.fillStyle="#223842";const[C,x]=M(-130,56);a.fillRect(C,x,290*S,26*S),a.strokeStyle="#999284",a.lineWidth=2.4;for(const v of ys){const[I,U]=M(v.x1,v.z1),[D,B]=M(v.x2,v.z2);a.beginPath(),a.moveTo(I,U),a.lineTo(D,B),a.stroke()}for(const v of Ct){const[I,U]=M(v.x,v.z);I<-6||I>g+6||U<-6||U>p+6||(a.fillStyle=e&&e.id===v.id?"#ffdd66":_.includes(v.id)?"#d8ae6a":"#d2d0c8",a.beginPath(),a.arc(I,U,e&&e.id===v.id?4.2:2.7,0,Math.PI*2),a.fill())}if(e){const[v,I]=M(e.x,e.z);a.strokeStyle="#f0c554",a.lineWidth=1.6,a.setLineDash([4,3]),a.beginPath(),a.moveTo(g*.5,p*.5),a.lineTo(v,I),a.stroke(),a.setLineDash([])}a.save(),a.translate(g*.5,p*.5),a.rotate(-m),a.fillStyle="#fff",a.beginPath(),a.moveTo(0,-6),a.lineTo(4.5,5),a.lineTo(-4.5,5),a.closePath(),a.fill(),a.restore()}if(c){const g=[{lbl:"N",ang:0},{lbl:"E",ang:Math.PI/2},{lbl:"S",ang:Math.PI},{lbl:"W",ang:-Math.PI/2}];let p="";const S=-m,M=(y,T,w="")=>{let E=T-S;for(;E>Math.PI;)E-=Math.PI*2;for(;E<-Math.PI;)E+=Math.PI*2;if(Math.abs(E)>1.35)return;const C=50+E/1.35*48;p+=`<span class="${w}" style="left:${C.toFixed(1)}%">${y}</span>`};for(const y of g)M(y.lbl,y.ang);if(e){const y=Math.atan2(e.x-h.x,-(e.z-h.z));M("★",y,"c-poi")}c.innerHTML=p}}return{setTarget:u,getTarget:()=>e,update:d}}function Fx(s,e){const t=document.getElementById("minigame-modal"),n=document.getElementById("mg-title"),i=document.getElementById("mg-content");if(!t||!i)return;t.classList.add("active");let r=()=>{};const o=document.getElementById("mg-close"),a=()=>{r(),t.classList.remove("active")};if(o.onclick=a,s==="garba"){n.textContent="Garba Rhythm";let c=0,l=0,u=!0;i.innerHTML=`
      <div class="phone-row-col" style="text-align:center">
        <div>Tap CLAP right when the golden beat ring hits the center!</div>
        <div style="font-size:28px;font-weight:800;color:#f0ca82;margin:10px 0" id="gb-ring">○</div>
        <div>Score: <b id="gb-score">0</b> / 8</div>
        <button id="gb-tap" class="btn-primary" style="margin-top:8px">CLAP!</button>
      </div>`;const d=i.querySelector("#gb-ring"),f=i.querySelector("#gb-score"),h=setInterval(()=>{l=(l+1)%4,d.textContent=l===0?"◉":l===2?"◎":"○",d.style.color=l===0?"#f0ca82":"#8a8275"},480);i.querySelector("#gb-tap").onclick=()=>{u&&(l===0||l===3)&&(c++,f.textContent=c,c>=8&&(u=!1,clearInterval(h),e(60,25,"Garba champion! +60₹ +25 Punya"),a()))},r=()=>{u=!1,clearInterval(h)}}else if(s==="kite"){n.textContent="Patang Kite Battle";let c=50,l=100,u=!0;i.innerHTML=`
      <div class="phone-row-col" style="text-align:center">
        <div>Keep thread tension balanced and tug to cut the rival kite!</div>
        <div>Rival Kite: <b id="kt-foe">100%</b> · Tension: <b id="kt-ten">50%</b></div>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:10px">
          <button id="kt-pull" class="btn-primary btn-sm">Kheench! (Pull)</button>
          <button id="kt-loose" class="btn-secondary btn-sm">Dheel (Ease)</button>
        </div>
      </div>`;const d=i.querySelector("#kt-foe"),f=i.querySelector("#kt-ten"),h=()=>{d.textContent=`${l}%`,f.textContent=`${c}%`};i.querySelector("#kt-pull").onclick=()=>{u&&(l=Math.max(0,l-16),c=Math.min(100,c+12),l<=0?(u=!1,e(55,15,"Kaypo Chhe! +55₹ +15 Punya"),a()):c>=100&&(u=!1,e(10,5,"Your string snapped! +10₹ consolation"),a()),h())},i.querySelector("#kt-loose").onclick=()=>{c=Math.max(20,c-18),h()},r=()=>{u=!1}}else if(s==="cricket"){n.textContent="Dwarka Beach Cricket";let c=0,l=6;i.innerHTML=`
      <div class="phone-row-col" style="text-align:center">
        <div>6-ball over on Dwarka Beach! Swing for a Six!</div>
        <div style="font-size:20px;color:#f0ca82" id="ck-msg">Ready...</div>
        <div>Runs: <b id="ck-runs">0</b> · Balls left: <b id="ck-balls">6</b></div>
        <button id="ck-hit" class="btn-primary" style="margin-top:8px">SWING BAT</button>
      </div>`,i.querySelector("#ck-hit").onclick=()=>{if(l<=0)return;l--;const u=[0,1,2,4,6,4],d=u[Math.floor(Math.random()*u.length)];c+=d,i.querySelector("#ck-msg").textContent=d===6?"MASSIVE SIX!":d===4?"FOUR!":`${d} run(s)`,i.querySelector("#ck-runs").textContent=c,i.querySelector("#ck-balls").textContent=l,l===0&&(e(c*4,10,`Beach Cricket: ${c} runs! +${c*4}₹`),setTimeout(a,900))}}else if(s==="fishing"){n.textContent="Gomti & Sea Fishing";let c=!1,l=!0;i.innerHTML=`
      <div class="phone-row-col" style="text-align:center">
        <div id="fs-status" style="font-size:16px;margin:8px 0">Waiting for a bite in the Arabian Sea...</div>
        <button id="fs-reel" class="btn-primary">REEL IN</button>
      </div>`;const u=i.querySelector("#fs-status"),d=setTimeout(()=>{l&&(c=!0,u.textContent="BITE! PULL NOW!",u.style.color="#f0ca82")},1500+Math.random()*1800);i.querySelector("#fs-reel").onclick=()=>{l&&(l=!1,clearTimeout(d),c?e(48,12,"Fresh Pomfret catch! +48₹ +12 Punya"):e(5,0,"Pulled too early!"),a())},r=()=>{l=!1,clearTimeout(d)}}else if(s==="shankh_race"){n.textContent="Shankh Coastal Race";let c=0;i.innerHTML=`
      <div class="phone-row-col" style="text-align:center">
        <div>Tap FAST to sprint to the conch finish line!</div>
        <div style="height:12px;background:#333;border-radius:6px;overflow:hidden;margin:8px 0"><div id="sr-bar" style="height:100%;width:0%;background:#d8ae6a"></div></div>
        <button id="sr-go" class="btn-primary">SPRINT!</button>
      </div>`,i.querySelector("#sr-go").onclick=()=>{c=Math.min(100,c+10),i.querySelector("#sr-bar").style.width=c+"%",c>=100&&(e(70,20,"Won Shankh Race! +70₹ +20 Punya"),a())}}else if(s==="dive"){n.textContent="Ancient Dwarka Treasure Dive";let c=0;i.innerHTML=`
      <div class="phone-row-col" style="text-align:center">
        <div>Tap the golden relics glowing among submerged Dwarka stone pillars!</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0" id="dv-grid">
          <button class="phone-btn alt">Ruins</button>
          <button class="phone-btn">Coin</button>
          <button class="phone-btn alt">Coral</button>
          <button class="phone-btn">Relic</button>
          <button class="phone-btn">Mudra</button>
        </div>
        <div>Found: <b id="dv-f">0</b> / 3</div>
      </div>`,i.querySelectorAll("#dv-grid button").forEach(l=>{l.onclick=()=>{l.disabled||(l.disabled=!0,l.textContent==="Coin"||l.textContent==="Relic"||l.textContent==="Mudra"?(c++,l.textContent="✓ "+l.textContent,i.querySelector("#dv-f").textContent=c,c>=3&&(e(110,45,"Ancient Dwarka treasures recovered! +110₹ +45 Punya"),a())):l.textContent="Sand")}})}}function Ox(s){const{state:e,playerApi:t,vehiclesApi:n,gps:i,audio:r,festivals:o,temple:a,toast:c,saveNow:l,updateHUD:u,openDialogue:d}=s,f=document.getElementById("phone-modal"),h=document.getElementById("phone-body"),m=document.getElementById("phone-close"),_=document.getElementById("shop-modal"),g=document.getElementById("photo-overlay");function p(w="home"){f.classList.add("active"),M(w)}function S(){f.classList.remove("active")}m.onclick=S;function M(w){if(document.getElementById("phone-time").textContent=Ks(e.timeOfDay),w==="home"){const x=[["mod","⚡","Mod Menu"],["map","🗺","Map / GPS"],["passport","📕","Passport"],["story","📜","Yatra Story"],["missions","❗","Missions"],["jobs","💼","Kaam-Kaaj"],["friends","👥","Dosto"],["call","🛺","Call Ride"],["messages","💬","Messages"],["weather","🌤","Time/Sky"],["festival","🪔","Tyohar"],["games","🎯","Mini-Games"],["music","🎵","Audio"],["photo","📷","Photo Mode"],["settings","⚙","Settings"]];h.innerHTML=`<div class="app-grid">${x.map(([v,I,U])=>`<button class="app-tile" data-app="${v}"><span class="app-icon">${I}</span>${U}</button>`).join("")}</div>
      <div class="phone-row-col" style="margin-top:8px">
        <div class="phone-sub">Yatri: ${e.name} · ₹${e.coins} · ${e.punya} Punya</div>
        <button class="phone-btn alt" id="ph-daily">Claim Daily Blessing (+50₹)</button>
      </div>`,h.querySelectorAll(".app-tile").forEach(v=>v.onclick=()=>M(v.dataset.app)),h.querySelector("#ph-daily").onclick=()=>{const v=new Date().toISOString().slice(0,10);if(e.lastDaily===v){c("Already claimed today!");return}e.lastDaily=v,e.coins+=50,e.punya+=15,r.playCoin(),l(),u(),c("Daily blessing: +50₹ +15 Punya!")};return}const E='<button class="phone-btn alt" id="ph-back" style="align-self:flex-start;margin-bottom:4px">← Apps</button>',C=()=>{const x=h.querySelector("#ph-back");x&&(x.onclick=()=>M("home"))};if(w==="mod"){const x=t.player;h.innerHTML=`${E}
        <div class="phone-row"><span>Fly Mode (Space/Shift)</span><button class="phone-btn ${x.mods.fly?"":"alt"}" id="m-fly">${x.mods.fly?"ON":"OFF"}</button></div>
        <div class="phone-row"><span>Ghost / No-Clip</span><button class="phone-btn ${x.mods.ghost?"":"alt"}" id="m-ghost">${x.mods.ghost?"ON":"OFF"}</button></div>
        <div class="phone-row"><span>Super Jump</span><button class="phone-btn ${x.mods.superJump?"":"alt"}" id="m-jump">${x.mods.superJump?"ON":"OFF"}</button></div>
        <div class="phone-row"><span>Unlimited Energy/Fuel</span><button class="phone-btn ${x.mods.unlimitedEnergy?"":"alt"}" id="m-en">${x.mods.unlimitedEnergy?"ON":"OFF"}</button></div>
        <div class="phone-row-col"><span>Speed Multiplier: <b>${x.mods.speedMult}x</b></span><input id="m-spd" type="range" min="1" max="5" step="1" value="${x.mods.speedMult}" class="phone-range" /></div>
        <div class="phone-row"><span>Currency &amp; Punya</span><div style="display:flex;gap:4px"><button class="phone-btn" id="m-coin">+500₹</button><button class="phone-btn" id="m-punya">+100 P</button></div></div>
        <div class="phone-row"><span>Unlock All POIs</span><button class="phone-btn" id="m-unlock">Unlock 18</button></div>
        <div class="phone-row-col"><span>Spawn Vehicle</span><div style="display:flex;flex-wrap:wrap;gap:4px">
          <button class="phone-btn alt" data-sp="rickshaw">Rickshaw</button>
          <button class="phone-btn alt" data-sp="car">Car</button>
          <button class="phone-btn alt" data-sp="scooter">Scooter</button>
          <button class="phone-btn alt" data-sp="bus">Bus</button>
          <button class="phone-btn alt" data-sp="boat">Boat</button>
        </div></div>
        <div class="phone-row"><span>Paint / Turbo Active Veh</span><div style="display:flex;gap:4px"><button class="phone-btn alt" id="m-col">Color</button><button class="phone-btn alt" id="m-turbo">Turbo</button></div></div>
        <div class="phone-row"><span>Celebration FX</span><div style="display:flex;gap:4px"><button class="phone-btn" id="m-fw">Fireworks</button><button class="phone-btn" id="m-conf">Marigold</button></div></div>
        <div class="phone-row"><span>Quick Teleport</span><div style="display:flex;gap:4px"><button class="phone-btn alt" id="tp-t">Temple</button><button class="phone-btn alt" id="tp-l">Lighthouse</button><button class="phone-btn alt" id="tp-b">Bet</button></div></div>
        <button class="phone-btn danger" id="m-reset">Reset Mods</button>`,C();const v=()=>{e.modUsed=!0,u()};h.querySelector("#m-fly").onclick=()=>{x.mods.fly=!x.mods.fly,v(),M("mod")},h.querySelector("#m-ghost").onclick=()=>{x.mods.ghost=!x.mods.ghost,v(),M("mod")},h.querySelector("#m-jump").onclick=()=>{x.mods.superJump=!x.mods.superJump,v(),M("mod")},h.querySelector("#m-en").onclick=()=>{x.mods.unlimitedEnergy=!x.mods.unlimitedEnergy,v(),M("mod")},h.querySelector("#m-spd").oninput=I=>{x.mods.speedMult=Number(I.target.value),v(),M("mod")},h.querySelector("#m-coin").onclick=()=>{e.coins+=500,v(),r.playCoin(),l(),c("+500₹ added")},h.querySelector("#m-punya").onclick=()=>{e.punya+=100,v(),r.playQuest(),l(),c("+100 Punya added")},h.querySelector("#m-unlock").onclick=()=>{e.discoveredPois=Ct.map(I=>I.id),v(),l(),c("All 18 POIs unlocked!")},h.querySelectorAll("[data-sp]").forEach(I=>I.onclick=()=>{const U=x.pos.x+Math.sin(x.yaw)*4.5,D=x.pos.z+Math.cos(x.yaw)*4.5;n.spawnVehicleAt(I.dataset.sp,U,D,x.yaw),v(),S(),c(`Spawned ${I.dataset.sp}!`)}),h.querySelector("#m-col").onclick=()=>{x.vehicle&&x.vehicle.bodyMat?x.vehicle.bodyMat.color.set(rs[Math.floor(Math.random()*rs.length)]):c("Enter a vehicle first")},h.querySelector("#m-turbo").onclick=()=>{x.vehicle?(x.vehicle.turbo=!x.vehicle.turbo,v(),c(`Turbo ${x.vehicle.turbo?"ON":"OFF"}`)):c("Enter a vehicle first")},h.querySelector("#m-fw").onclick=()=>{o.launchFirework(x.pos),v(),S()},h.querySelector("#m-conf").onclick=()=>{a.triggerPetals(x.pos),v(),S()},h.querySelector("#tp-t").onclick=()=>{t.teleport(0,14),v(),S()},h.querySelector("#tp-l").onclick=()=>{t.teleport(-126,-142),v(),S()},h.querySelector("#tp-b").onclick=()=>{t.teleport(-342,-338),v(),S()},h.querySelector("#m-reset").onclick=()=>{confirm("Reset all active mods?")&&(x.mods={fly:!1,speedMult:1,superJump:!1,ghost:!1,unlimitedEnergy:!1},e.modUsed=!1,u(),M("mod"))}}else if(w==="map")h.innerHTML=`${E}`+Ct.map(x=>{const v=e.discoveredPois.includes(x.id);return`<div class="phone-row">
          <div><b>${x.name}</b><div class="phone-sub">${x.gu} · ${v?"Discovered":"Undiscovered"}</div></div>
          <div style="display:flex;gap:4px">
            <button class="phone-btn alt" data-gps="${x.id}">GPS</button>
            ${v?`<button class="phone-btn" data-tp="${x.id}">Go</button>`:""}
          </div>
        </div>`}).join(""),C(),h.querySelectorAll("[data-gps]").forEach(x=>x.onclick=()=>{const v=i.setTarget(x.dataset.gps);c(`GPS route set to ${v.name}`),S()}),h.querySelectorAll("[data-tp]").forEach(x=>x.onclick=()=>{const v=Ct.find(I=>I.id===x.dataset.tp);v&&(t.teleport(v.x+6,v.z+10),S(),c(`Fast-traveled to ${v.name}`))});else if(w==="passport")h.innerHTML=`${E}
        <div class="phone-row-col"><b>Yatra Passport · ${e.name}</b>
        <div class="phone-sub">POIs: ${e.discoveredPois.length}/18 · Shankhs: ${e.collectedShankhs.length}/24 · Achievements: ${e.achievements.length}</div></div>`+Ct.map(x=>`<div class="phone-row"><span>${x.name}</span><span style="color:${e.discoveredPois.includes(x.id)?"#f0ca82":"#666"}">${e.discoveredPois.includes(x.id)?"STAMPED":"—"}</span></div>`).join(""),C();else if(w==="story")h.innerHTML=`${E}`+Oi.map((x,v)=>`
        <div class="phone-row">
          <div><b>${x.title}</b><div class="phone-sub">${x.desc}</div></div>
          <span style="color:${v<e.storyIndex?"#6a9a76":v===e.storyIndex?"#f0ca82":"#666"}">${v<e.storyIndex?"DONE":v===e.storyIndex?"ACTIVE":"LOCK"}</span>
        </div>`).join(""),C();else if(w==="missions")h.innerHTML=`${E}`+Ix.map(x=>{const v=e.completedMissions.includes(x.id);return`<div class="phone-row">
          <div><b>${x.title}</b><div class="phone-sub">${x.desc} (+${x.coins}₹, +${x.punya}P)</div></div>
          ${v?'<span style="color:#6a9a76">DONE</span>':`<button class="phone-btn" data-mgps="${x.targetPoi}">Track</button>`}
        </div>`}).join(""),C(),h.querySelectorAll("[data-mgps]").forEach(x=>x.onclick=()=>{i.setTarget(x.dataset.mgps),S(),c("Mission waypoint set on GPS!")});else if(w==="jobs")h.innerHTML=`${E}`+tu.map(x=>`
        <div class="phone-row">
          <div><b>${x.title}</b><div class="phone-sub">${x.desc}</div></div>
          <button class="phone-btn" data-job="${x.id}">Start</button>
        </div>`).join(""),C(),h.querySelectorAll("[data-job]").forEach(x=>x.onclick=()=>{const v=tu.find(I=>I.id===x.dataset.job);e.coins+=v.coins,e.punya+=v.punya,r.playCoin(),l(),u(),S(),c(`${v.title} complete! +${v.coins}₹ +${v.punya} Punya`)});else if(w==="friends")h.innerHTML=`${E}`+Ax.map(x=>{const v=e.friendships[x.id]||0;return`<div class="phone-row">
          <div><b>${x.name}</b> (${x.role})<div class="phone-sub">Family: ${x.family} · Bond: ${v}/100</div></div>
          <button class="phone-btn" data-gift="${x.id}">Gift 20₹</button>
        </div>`}).join(""),C(),h.querySelectorAll("[data-gift]").forEach(x=>x.onclick=()=>{if(e.coins<20){c("Need 20₹ for gift");return}e.coins-=20,e.punya+=8,e.friendships[x.dataset.gift]=Math.min(100,(e.friendships[x.dataset.gift]||0)+15),r.playCoin(),l(),M("friends"),c("Jay Dwarkadhish! Gift shared (+15 Bond)")});else if(w==="call")h.innerHTML=`${E}
        <div class="phone-row"><span>Summon Auto Rickshaw</span><button class="phone-btn" data-call="rickshaw">Call</button></div>
        <div class="phone-row"><span>Summon Sedan Car</span><button class="phone-btn" data-call="car">Call</button></div>
        <div class="phone-row"><span>Summon Scooter</span><button class="phone-btn" data-call="scooter">Call</button></div>
        <div class="phone-row"><span>Summon GSRTC Bus</span><button class="phone-btn" data-call="bus">Call</button></div>
        <div class="phone-row"><span>Gomti Boat Pick-up</span><button class="phone-btn" id="call-boat">Go to Boat</button></div>`,C(),h.querySelectorAll("[data-call]").forEach(x=>x.onclick=()=>{const v=t.player;n.spawnVehicleAt(x.dataset.call,v.pos.x+3.8,v.pos.z+2.5,v.yaw),S(),c(`Your ${x.dataset.call} arrived nearby!`)}),h.querySelector("#call-boat").onclick=()=>{t.teleport(-18,52),S(),c("At Gomti Ghat boats!")};else if(w==="messages")h.innerHTML=`${E}
        <div class="phone-row-col"><b>Pandit Rameshji</b><div class="phone-sub">Jay Dwarkadhish! Sanje 7 vage aarti ma jarur aavjo.</div></div>
        <div class="phone-row-col"><b>Maheshbhai Boatman</b><div class="phone-sub">Jay Dwarkadhish! Samudra shant che, boat safar mate aavjo.</div></div>
        <div class="phone-row-col"><b>Sureshbhai Driver</b><div class="phone-sub">Jay Dwarkadhish! Sudarshan Setu par thi Bet Dwarka bahu sundar lage che!</div></div>`,C();else if(w==="weather")h.innerHTML=`${E}
        <div class="phone-row-col"><span>Time of Day: <b>${Ks(e.timeOfDay)}</b></span><input id="w-time" type="range" min="0" max="24" step="0.25" value="${e.timeOfDay}" class="phone-range" /></div>
        <div class="phone-row"><span>Presets</span><div style="display:flex;gap:4px">
          <button class="phone-btn alt" data-t="6.5">Dawn</button>
          <button class="phone-btn alt" data-t="12.5">Noon</button>
          <button class="phone-btn alt" data-t="17.8">Sunset</button>
          <button class="phone-btn alt" data-t="21.5">Night</button>
        </div></div>
        <div class="phone-row"><span>Weather</span><div style="display:flex;gap:4px">
          <button class="phone-btn ${e.weather==="clear"?"":"alt"}" data-w="clear">Clear</button>
          <button class="phone-btn ${e.weather==="rain"?"":"alt"}" data-w="rain">Rain</button>
          <button class="phone-btn ${e.weather==="fog"?"":"alt"}" data-w="fog">Fog</button>
        </div></div>`,C(),h.querySelector("#w-time").oninput=x=>{e.timeOfDay=Number(x.target.value),u()},h.querySelectorAll("[data-t]").forEach(x=>x.onclick=()=>{e.timeOfDay=Number(x.dataset.t),M("weather")}),h.querySelectorAll("[data-w]").forEach(x=>x.onclick=()=>{e.weather=x.dataset.w,M("weather")});else if(w==="festival")h.innerHTML=`${E}
        <div class="phone-row"><span>Normal Day</span><button class="phone-btn ${e.festival==="none"?"":"alt"}" data-f="none">Select</button></div>
        <div class="phone-row"><span>Janmashtami (Matki Phod)</span><button class="phone-btn ${e.festival==="janmashtami"?"":"alt"}" data-f="janmashtami">Celebrate</button></div>
        <div class="phone-row"><span>Diwali (Rangoli + Fireworks)</span><button class="phone-btn ${e.festival==="diwali"?"":"alt"}" data-f="diwali">Celebrate</button></div>`,C(),h.querySelectorAll("[data-f]").forEach(x=>x.onclick=()=>{e.festival=x.dataset.f,e.festival==="diwali"&&o.launchFirework(t.player.pos),e.festival==="janmashtami"&&a.triggerPetals(t.player.pos),l(),M("festival"),c(`Festival mode: ${e.festival}`)});else if(w==="games")h.innerHTML=`${E}
        <div class="phone-row"><span>Garba Rhythm</span><button class="phone-btn" data-g="garba">Play</button></div>
        <div class="phone-row"><span>Patang Kite Battle</span><button class="phone-btn" data-g="kite">Play</button></div>
        <div class="phone-row"><span>Beach Cricket</span><button class="phone-btn" data-g="cricket">Play</button></div>
        <div class="phone-row"><span>Gomti Fishing</span><button class="phone-btn" data-g="fishing">Play</button></div>
        <div class="phone-row"><span>Shankh Race</span><button class="phone-btn" data-g="shankh_race">Play</button></div>
        <div class="phone-row"><span>Underwater Dwarka Dive</span><button class="phone-btn" data-g="dive">Play</button></div>`,C(),h.querySelectorAll("[data-g]").forEach(x=>x.onclick=()=>{S(),Fx(x.dataset.g,(v,I,U)=>{e.coins+=v,e.punya+=I,r.playQuest(),l(),u(),c(U)})});else if(w==="music"){const x=r.prefs;h.innerHTML=`${E}
        <div class="phone-row-col"><span>Master</span><input data-a="master" type="range" min="0" max="1" step="0.05" value="${x.master}" class="phone-range" /></div>
        <div class="phone-row-col"><span>Music (Bansuri + Tabla)</span><input data-a="music" type="range" min="0" max="1" step="0.05" value="${x.music}" class="phone-range" /></div>
        <div class="phone-row-col"><span>Ambience (Sea/Wind)</span><input data-a="ambience" type="range" min="0" max="1" step="0.05" value="${x.ambience}" class="phone-range" /></div>
        <div class="phone-row-col"><span>Gujarati Voice</span><input data-a="voice" type="range" min="0" max="1" step="0.05" value="${x.voice}" class="phone-range" /></div>
        <div class="phone-row-col"><span>SFX (Bells/Horn/Steps)</span><input data-a="sfx" type="range" min="0" max="1" step="0.05" value="${x.sfx}" class="phone-range" /></div>
        <button class="phone-btn alt" id="a-mute">${x.muted?"Unmute All":"Mute All"}</button>`,C(),h.querySelectorAll("[data-a]").forEach(v=>v.oninput=I=>{x[v.dataset.a]=Number(I.target.value),r.savePrefs()}),h.querySelector("#a-mute").onclick=()=>{x.muted=!x.muted,r.savePrefs(),M("music")}}else if(w==="photo")S(),T();else if(w==="settings"){h.innerHTML=`${E}
        <div class="phone-row"><span>Graphics Tier</span><select id="s-q" class="photo-sel"><option value="high">High</option><option value="med">Medium</option><option value="low">Low</option></select></div>
        <div class="phone-row"><span>Save Game Now</span><button class="phone-btn" id="s-save">Save</button></div>
        <div class="phone-row-col"><b>Credits &amp; Licences</b><div class="phone-sub">All 12 PBR texture sets (Diffuse/Normal/Roughness) from Poly Haven under CC0 1.0 Public Domain. Three.js (MIT). Zero paid/copyrighted assets.</div></div>`,C();const x=h.querySelector("#s-q");x.value=e.quality,x.onchange=()=>{e.quality=x.value,l(),c(`Quality: ${e.quality} (applies immediately)`)},h.querySelector("#s-save").onclick=()=>{l(),c("Game saved!")}}}function y(w){document.getElementById("shop-title").textContent=w.name;const E=document.getElementById("shop-items");E.innerHTML=w.items.map(C=>`
      <div class="phone-row">
        <div><b>${C.name}</b><div class="phone-sub">+${C.punya} Punya</div></div>
        <button class="phone-btn" data-buy="${C.id}">Buy ₹${C.price}</button>
      </div>`).join(""),_.classList.add("active"),document.getElementById("shop-close").onclick=()=>_.classList.remove("active"),E.querySelectorAll("[data-buy]").forEach(C=>C.onclick=()=>{const x=w.items.find(v=>v.id===C.dataset.buy);if(e.coins<x.price){c("Not enough coins!");return}e.coins-=x.price,e.punya+=x.punya,e.inventory.push(x.name),r.playCoin(),l(),u(),c(`Bought ${x.name}! +${x.punya} Punya`)})}function T(){g.style.display="flex";const w=document.getElementById("game-canvas"),E=document.getElementById("photo-filter"),C=document.getElementById("photo-border"),x=document.getElementById("photo-frame"),v=document.getElementById("photo-caption");E.onchange=()=>{w.style.filter=E.value},C.onchange=()=>{x.className=C.value,v.textContent=C.value==="pf-none"?"":"JAY DWARKADHISH · DWARKA, GUJARAT"},document.getElementById("photo-snap").onclick=()=>{r.playShutter(),c("Postcard saved! +15 Punya"),e.punya+=15,l(),u()},document.getElementById("photo-exit").onclick=()=>{g.style.display="none",w.style.filter="none"}}return{openPhone:p,closePhone:S,openShop:y,openPhotoMode:T,isPhoneOpen:()=>f.classList.contains("active")}}function Ks(s){const e=Math.floor((s%24+24)%24),t=Math.floor((s-Math.floor(s))*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}const Qu=document.getElementById("game-canvas"),en=new x_({canvas:Qu,antialias:!0,powerPreference:"high-performance"});en.setPixelRatio(Math.min(window.devicePixelRatio||1,2));en.setSize(window.innerWidth,window.innerHeight);en.shadowMap.enabled=!0;en.shadowMap.type=au;en.toneMapping=lu;en.toneMappingExposure=1.04;en.outputColorSpace=mt;const Dt=new Gd,Bt=new Jt(56,window.innerWidth/window.innerHeight,.2,2600);Bt.position.set(-3,7,36);Bt.lookAt(0,8,-4);window.addEventListener("resize",()=>{Bt.aspect=window.innerWidth/window.innerHeight,Bt.updateProjectionMatrix(),en.setSize(window.innerWidth,window.innerHeight)});let Js=0,ye=Zu(0)||hc(),yi=!1;const Bx=document.getElementById("title-screen"),iu=document.getElementById("loading-overlay"),kx=document.getElementById("hud"),eh=document.getElementById("btn-continue");function nr(){document.getElementById("cs-name").value=ye.name||"Rahul",document.querySelectorAll("[data-gender]").forEach(e=>e.classList.toggle("active",e.dataset.gender===ye.gender));const s=document.querySelector('[data-outfit="saree"]');s&&(s.style.display=ye.gender==="female"?"":"none"),document.querySelectorAll("[data-outfit]").forEach(e=>e.classList.toggle("active",e.dataset.outfit===ye.outfit)),document.querySelectorAll("#cs-colors .swatch").forEach(e=>e.classList.toggle("active",e.dataset.color===ye.color)),document.querySelectorAll("#cs-slots .cs-btn").forEach(e=>e.classList.toggle("active",Number(e.dataset.slot)===Js)),eh.style.display=Lx(Js)?"":"none"}document.querySelectorAll("[data-gender]").forEach(s=>s.onclick=()=>{ye.gender=s.dataset.gender,ye.outfit=ye.gender==="female"?"saree":"kurta",nr()});document.querySelectorAll("[data-outfit]").forEach(s=>s.onclick=()=>{ye.outfit=s.dataset.outfit,nr()});document.querySelectorAll("#cs-colors .swatch").forEach(s=>s.onclick=()=>{ye.color=s.dataset.color,nr()});document.querySelectorAll("#cs-slots .cs-btn").forEach(s=>s.onclick=()=>{Js=Number(s.dataset.slot),ye=Zu(Js)||hc(),nr()});nr();let Vt,dc,En,Ms,ei,Ge,za,mi,Et,ni,jr,hn,fc=!1,Kn=null;function ks(){Vt.update(ye.timeOfDay,ye.weather,Tt,Bt.position),dc.update(Tt,Vt.state.nightFactor,ye.weather),En.update(Tt,.016,Vt.state.nightFactor,ye.festival!=="none"),Ms.update(Tt,Vt.state.nightFactor),ei.update(Tt),mi.updateAmbient(.016,Tt,Ge.player.pos,Vt.state.nightFactor),jr.update(.016,Tt,Ge.player.pos,ye.weather,ye.festival),ni.update(Tt,Ge.player.pos,Ge.player.camYaw,ye.discoveredPois),document.getElementById("hud-time").textContent=Ks(ye.timeOfDay),en.render(Dt,Bt)}async function zx(){var r,o,a,c;iu.classList.add("active"),await v_(l=>{const u=document.getElementById("loading-text");u&&(u.textContent=`Loading CC0 PBR textures... ${Math.round(l*100)}%`)}),Vt=P_(Dt),C_(Dt),dc=I_(Dt),En=O_(Dt),Ms=k_(Dt),ei=z_(Dt),Ge=Tx(Dt,ye,Ms.colliders),za=Rx(Dt),mi=Cx(Dt),Et=Px(),ni=Ux(Dt),jr=Nx(Dt),hn=Ox({state:ye,playerApi:Ge,vehiclesApi:mi,gps:ni,audio:Et,festivals:jr,temple:En,toast:rn,saveNow:Ln,updateHUD:vi,openDialogue:Zs});const s=[Vt.sky,Vt.sea,Ge.player.rig.root,...za.npcs.map(l=>l.rig.root),...mi.vehicles.map(l=>l.group),...mi.ambientTraffic.map(l=>l.v.group),...En.bells.map(l=>l.pivot),...ei.cows.map(l=>l.group),...ei.peacocks.map(l=>l.group),...ei.shankhs.map(l=>l.mesh)],e=Dt.children.filter(l=>l.visible!==!1&&l!==Vt.sky&&l!==Vt.sea&&l!==Ge.player.rig.root&&!s.includes(l)&&!l.isLight&&!l.isLine&&!l.isPoints&&!l.isInstancedMesh&&l.name!=="dwarka_terrain"),t=new Oe,n=e.filter(l=>{var u,d;return!(l===En.group||l.children.length>0&&l.children.some(f=>{var h;return f.isMesh&&((h=f.material)==null?void 0:h.opacity)<.3})||((u=l.geometry)==null?void 0:u.type)==="ConeGeometry"&&((d=l.material)!=null&&d.transparent))});for(const l of n)l.children.length===2&&((r=l.children[0].geometry)==null?void 0:r.type)==="PlaneGeometry"&&((o=l.children[1].geometry)==null?void 0:o.type)==="PlaneGeometry"||l.position.x===205&&Math.abs(l.position.z+40)<2||l.children.length===1&&((a=l.children[0].geometry)==null?void 0:a.type)==="ConeGeometry"||l.children.some(u=>{var d,f;return((d=u.material)==null?void 0:d.emissiveIntensity)>1&&((f=u.geometry)==null?void 0:f.type)==="SphereGeometry"})||(Dt.remove(l),t.add(l));const i=Pn(Dt,t,{skip:s});for(;t.children.length>0;)Dt.add(t.children[0]);console.log(`Batched ${i} static meshes into merged draw calls!`);try{const l=await Promise.race([Ex(Dt),new Promise(u=>setTimeout(()=>u({count:0,timedOut:!0}),8e3))]);console.log(`Placed ${l.count} CC0 GLTF props${l.timedOut?" (timeout)":""}!`)}catch(l){console.warn("CC0 model load skipped:",l)}window.addEventListener("pagehide",()=>{yi&&Ln()}),document.addEventListener("visibilitychange",()=>{document.hidden&&yi&&Ln()}),Vt.update(ye.timeOfDay,ye.weather,0,{x:0,z:0}),ni.setTarget(((c=Oi[ye.storyIndex])==null?void 0:c.poi)||"gomti_ghat"),fc=!0,iu.classList.remove("active"),window.__DWARKA__={ready:!0,scene:Dt,camera:Bt,renderer:en,getState:()=>ye,pauseLoop:l=>{},renderOnce:()=>ks(),setTime:l=>{ye.timeOfDay=l,ks()},setWeather:l=>{ye.weather=l,ks()},setFestival:l=>{ye.festival=l,ks()},startGame:()=>pc(!1),teleport:(l,u,d=Math.PI,f=0)=>{Kn=null,Ge.player.vehicle=null,Ge.teleport(l,u),Ge.player.yaw=d,Ge.player.camYaw=f,Ge.player.rig.root.position.copy(Ge.player.pos),Ge.player.rig.root.rotation.y=d},setCameraShot:(l,u,d,f,h,m)=>{Kn={pos:new N(l,u,d),look:new N(f,h,m)},Bt.position.set(l,u,d),Bt.lookAt(f,h,m),Bt.updateMatrixWorld(),ks()},clearCameraShot:()=>{Kn=null},openPhone:l=>hn.openPhone(l||"home"),closePhone:()=>hn.closePhone(),walkSample:(l=4.2)=>{Ge.player.speed=l,Ge.player.rig.animate(.18,l,1.2)},getStats:()=>({calls:en.info.render.calls,triangles:en.info.render.triangles,pois:ye.discoveredPois.length,playerPos:Ge.player.pos.toArray()})}}function Ln(){Dx(Js,ye)}let su=null;function rn(s){const e=document.getElementById("toast");e&&(e.textContent=s,e.style.display="block",clearTimeout(su),su=setTimeout(()=>{e.style.display="none"},3100))}function vi(){document.getElementById("hud-coins").textContent=ye.coins,document.getElementById("hud-punya").textContent=ye.punya,document.getElementById("hud-shankhs").textContent=`${ye.collectedShankhs.length}/24`,document.getElementById("hud-time").textContent=Ks(ye.timeOfDay),document.getElementById("mod-badge").style.display=ye.modUsed?"block":"none";const s=Oi[ye.storyIndex];document.getElementById("quest-title").textContent=s?s.title:"Yatra Complete!",document.getElementById("quest-desc").textContent=s?s.desc:"Explore Dwarka freely!"}let Pt=null,$r=null;function Zs(s,e=null){const t=document.getElementById("dialogue-box"),n=document.getElementById("dlg-speaker"),i=document.getElementById("dlg-text"),r=document.getElementById("dlg-actions");if(!t)return;const o=e||s.arch.lines[Math.floor(Math.random()*s.arch.lines.length)];if(Pt={npc:s,awaitingYN:!!s.arch.question&&!e},n.textContent=`${s.name} · ${s.arch.role}`,i.textContent=o,r.innerHTML="",Ju(o,s.arch.gender,s.arch.id==="elder"||s.arch.id==="sadhu",(Et==null?void 0:Et.prefs.voice)??.85),Pt.awaitingYN){const a=document.createElement("button");a.className="dlg-btn yes",a.textContent="HAAN (Y)",a.onclick=()=>Kr(!0);const c=document.createElement("button");c.className="dlg-btn no",c.textContent="NA (N)",c.onclick=()=>Kr(!1),r.append(a,c)}else["Jay Dwarkadhish! Tamaro aabhar.","Mandir no darshan time su che?","Aavjo, shubh din!"].forEach((c,l)=>{const u=document.createElement("button");u.className="dlg-btn",u.textContent=`${l+1}. ${c}`,u.onclick=()=>kr(l),r.append(u)});t.style.display="block",clearTimeout($r),$r=setTimeout(()=>io(),Pt.awaitingYN?14e3:8500)}function Kr(s){if(!Pt)return;const{npc:e}=Pt;if(Pt.awaitingYN=!1,s){const t=e.arch.yesAction;if(t==="bless"||t==="punya"||t==="prasad_gift")ye.punya+=t==="bless"?20:15,En.triggerPetals(Ge.player.pos),Et.playTempleBell();else if(t==="boat_tour"||t==="photo_job")ye.coins+=t==="boat_tour"?30:40,ye.punya+=10,Et.playCoin();else if(t==="shop"){io(),hn.openShop(Ms.shops[0]);return}else t==="gps_rukmini"?ni.setTarget("rukmini"):t==="gps_nageshwar"?ni.setTarget("nageshwar"):t==="gps_bet"&&ni.setTarget("bet_dwarka");Ln(),vi(),Zs(e,e.arch.yesRewardText)}else Zs(e,e.arch.noText)}function kr(s){if(!Pt)return;const e=["Jay Dwarkadhish! Tamaro saath sari rite rahe!","Jay Dwarkadhish! Mangla 6:30 AM, Shringar, ane Sandhya Aarti 7:00 PM.","Jay Dwarkadhish! Fari darshan mate aavjo!"],t=e[s]||e[0];Ju(t,Pt.npc.arch.gender,!1,(Et==null?void 0:Et.prefs.voice)??.85),document.getElementById("dlg-text").textContent=t,document.getElementById("dlg-actions").innerHTML="",clearTimeout($r),$r=setTimeout(io,4200)}function io(){document.getElementById("dialogue-box").style.display="none",Pt=null}function pc(s=!1){fc&&(s||(ye.name=(document.getElementById("cs-name").value||"Rahul").trim(),Ln()),Ge.rebuildAppearance(ye),Bx.classList.remove("active"),kx.style.display="block",Et.start(),yi=!0,vi(),rn(`Jay Dwarkadhish, ${ye.name}!`))}document.getElementById("btn-start").onclick=()=>pc(!1);eh.onclick=()=>pc(!0);const Ft={},Rn={moveX:0,moveY:0,sprint:!1,jump:!1,descend:!1,boost:!1,brake:!1,lookBack:!1};window.addEventListener("keydown",s=>{if(Ft[s.code]=!0,!!yi){if(s.code==="KeyV"){const e=Ge.cycleCamera();rn(`Camera: ${e}`)}s.code==="KeyP"&&(hn.isPhoneOpen()?hn.closePhone():hn.openPhone("home")),s.code==="KeyE"&&sh(),s.code==="KeyH"&&Ge.player.vehicle&&Et.playHorn(Ge.player.vehicle.type==="cycle"),s.code==="KeyY"&&(Pt!=null&&Pt.awaitingYN)&&Kr(!0),s.code==="KeyN"&&(Pt!=null&&Pt.awaitingYN)&&Kr(!1),s.code==="Digit1"&&Pt&&!Pt.awaitingYN&&kr(0),s.code==="Digit2"&&Pt&&!Pt.awaitingYN&&kr(1),s.code==="Digit3"&&Pt&&!Pt.awaitingYN&&kr(2),s.code==="Escape"&&(hn.closePhone(),io())}});window.addEventListener("keyup",s=>{Ft[s.code]=!1});let mc=!1,Ha=0,Ga=0;Qu.addEventListener("pointerdown",s=>{yi&&(Et.start(),mc=!0,Ha=s.clientX,Ga=s.clientY)});window.addEventListener("pointermove",s=>{if(!mc||!yi)return;const e=s.clientX-Ha,t=s.clientY-Ga;Ha=s.clientX,Ga=s.clientY,Ge.player.camYaw-=e*.006,Ge.player.camPitch=Math.max(-.2,Math.min(.95,Ge.player.camPitch+t*.005))});window.addEventListener("pointerup",()=>{mc=!1});const ws=document.getElementById("joystick-base"),th=document.getElementById("joystick-stick");let gc=null,_c=0,xc=0;ws.addEventListener("pointerdown",s=>{s.stopPropagation(),gc=s.pointerId,ws.setPointerCapture(s.pointerId),ih(s)});ws.addEventListener("pointermove",s=>{s.pointerId===gc&&ih(s)});const nh=()=>{gc=null,_c=0,xc=0,th.style.transform="translate(-50%, -50%)"};ws.addEventListener("pointerup",nh);ws.addEventListener("pointercancel",nh);function ih(s){const e=ws.getBoundingClientRect(),t=e.left+e.width*.5,n=e.top+e.height*.5,i=e.width*.36;let r=s.clientX-t,o=s.clientY-n;const a=Math.hypot(r,o);a>i&&(r=r/a*i,o=o/a*i),_c=r/i,xc=-o/i,th.style.transform=`translate(calc(-50% + ${r}px), calc(-50% + ${o}px))`}document.getElementById("btn-cam").onclick=()=>{rn(`Camera: ${Ge.cycleCamera()}`)};document.getElementById("btn-phone").onclick=()=>{hn.isPhoneOpen()?hn.closePhone():hn.openPhone("home")};document.getElementById("btn-photo").onclick=()=>hn.openPhotoMode();document.getElementById("btn-fs").onclick=()=>{var s,e,t;document.fullscreenElement?(t=document.exitFullscreen)==null||t.call(document):(e=(s=document.documentElement).requestFullscreen)==null||e.call(s).catch(()=>{})};document.getElementById("btn-interact").onclick=()=>sh();document.getElementById("btn-jump").onclick=()=>{Ft.Space=!0,setTimeout(()=>{Ft.Space=!1},160)};let zr=!1;document.getElementById("btn-sprint").onclick=s=>{zr=!zr,s.target.style.background=zr?"rgba(216,174,106,0.55)":""};document.getElementById("btn-horn").onclick=()=>{Ge.player.vehicle&&Et.playHorn(Ge.player.vehicle.type==="cycle")};let Hr=!1;document.getElementById("btn-boost").onclick=()=>{Hr=!Hr,setTimeout(()=>{Hr=!1},1200)};const Jr=document.getElementById("emote-popup");document.getElementById("btn-emote").onclick=()=>{Jr.style.display=Jr.style.display==="flex"?"none":"flex"};Jr.querySelectorAll("button").forEach(s=>s.onclick=()=>{Ge.triggerEmote(s.dataset.emote),Jr.style.display="none"});let $n=null;function sh(){const s=Ge.player;if(s.vehicle){s.pos.set(s.vehicle.group.position.x+2.2,sn(s.vehicle.group.position.x+2.2,s.vehicle.group.position.z),s.vehicle.group.position.z),s.vehicle=null,Et.stopEngine(),rn("Exited vehicle");return}$n&&$n()}function Hx(s,e){const t=document.getElementById("interact-prompt"),n=Ge.player;$n=null;let i="";if(n.vehicle){t.style.display="none";return}if(Math.abs(n.pos.x)<4.5&&n.pos.z>-6.5&&n.pos.z<-.5)i="E — Jay Dwarkadhish Darshan & Aarti Blessing",$n=()=>{ye.punya+=25,Et.playTempleBell(),En.ringNearestBell(),En.triggerPetals(new N(0,_t.templePlinthY+1,-4)),Ln(),vi(),rn("Jay Dwarkadhish! Blessed with +25 Punya!")};else if(Math.abs(n.pos.x)<3.6&&n.pos.z>3.2&&n.pos.z<7.2)i="E — Ring Brass Temple Bell",$n=()=>{En.ringNearestBell(),Et.playTempleBell(),ye.punya+=5,vi()};else{let r=null,o=4.2;for(const a of mi.vehicles){const c=Math.hypot(a.group.position.x-n.pos.x,a.group.position.z-n.pos.z);c<o&&(o=c,r=a)}if(r)i=`E — Ride ${r.name}`,$n=()=>{n.vehicle=r,Et.start(),rn(`Driving ${r.name} · H Horn · E Exit`)};else{const a=Ms.shops.find(c=>Math.hypot(c.x-n.pos.x,c.z-n.pos.z)<4.6);if(a)i=`E — Browse ${a.name}`,$n=()=>hn.openShop(a);else{const c=ei.cows.find(l=>Math.hypot(l.x-n.pos.x,l.z-n.pos.z)<3.8);c?(i="E — Feed Cow (+10 Punya)",$n=()=>{if(c.fed){rn("Cow is happy & full!");return}c.fed=!0,ye.punya+=10,Et.playCoin(),Ln(),vi(),rn("Gau Seva! +10 Punya")}):s&&e<3.8&&(i=`E — Talk to ${s.name}`,$n=()=>Zs(s))}}}i?(t.textContent=i,t.style.display="block"):t.style.display="none"}let ru=performance.now(),Tt=0;function rh(s){requestAnimationFrame(rh);const e=Math.min(.05,(s-ru)*.001);if(ru=s,Tt+=e,!fc){en.render(Dt,Bt);return}if(!yi&&!Kn){const r=Tt*.14;Bt.position.set(Math.sin(r)*34-4,15+Math.sin(r*.7)*2.5,Math.cos(r)*36+14),Bt.lookAt(0,10.5,-2),Vt.update(ye.timeOfDay,ye.weather,Tt,{x:0,z:0}),En.update(Tt,e,Vt.state.nightFactor,ye.festival!=="none"),ei.update(Tt),en.render(Dt,Bt);return}Rn.moveX=_c+(Ft.KeyD||Ft.ArrowRight?1:0)-(Ft.KeyA||Ft.ArrowLeft?1:0),Rn.moveY=xc+(Ft.KeyW||Ft.ArrowUp?1:0)-(Ft.KeyS||Ft.ArrowDown?1:0),Rn.sprint=!!(Ft.ShiftLeft||Ft.ShiftRight||zr),Rn.jump=!!Ft.Space,Rn.descend=!!(Ft.ControlLeft||Ft.KeyC),Rn.boost=!!(Ft.ShiftLeft||Hr),Rn.brake=!!Ft.Space,Rn.lookBack=!!Ft.KeyB,Kn||(ye.timeOfDay=(ye.timeOfDay+e*.022)%24),Ge.player.vehicle?(mi.updateDriven(Ge.player.vehicle,e,Rn,Bt,Et,Ge.player),document.getElementById("speedo").style.display="block",document.getElementById("btn-horn").style.display="",document.getElementById("btn-boost").style.display="",document.getElementById("speedo-val").textContent=Math.round(Math.abs(Ge.player.vehicle.speed)*3.6),document.getElementById("speedo-veh").textContent=Ge.player.vehicle.name,document.getElementById("fuel-fill").style.width=`${Math.round(Ge.player.vehicle.fuel)}%`):(document.getElementById("speedo").style.display="none",document.getElementById("btn-horn").style.display="none",document.getElementById("btn-boost").style.display="none",Ge.update(e,Tt,Rn,Bt,Et)),Kn&&(Bt.position.copy(Kn.pos),Bt.lookAt(Kn.look)),document.getElementById("fps-dot").style.display=Ge.player.camMode===3?"block":"none",Vt.update(ye.timeOfDay,ye.weather,Tt,Ge.player.pos),dc.update(Tt,Vt.state.nightFactor,ye.weather),En.update(Tt,e,Vt.state.nightFactor,ye.festival!=="none"),Ms.update(Tt,Vt.state.nightFactor),ei.update(Tt),mi.updateAmbient(e,Tt,Ge.player.pos,Vt.state.nightFactor),jr.update(e,Tt,Ge.player.pos,ye.weather,ye.festival);const t=za.update(e,Tt,Ge.player.pos,Ge.player.speed>.3,ye.timeOfDay);t.speakTrigger&&!Pt&&yi&&!Kn&&Zs(t.speakTrigger),Hx(t.nearest,t.nearestDist);let n="Dwarka Town",i=1/0;for(const r of Ct){const o=Math.hypot(Ge.player.pos.x-r.x,Ge.player.pos.z-r.z);if(o<i&&(i=o,n=r.name),o<r.radius){ye.discoveredPois.includes(r.id)||(ye.discoveredPois.push(r.id),ye.punya+=15,ye.coins+=25,Et.playQuest(),rn(`Discovered ${r.name}! +25₹ +15 Punya`),Ln());const a=Oi[ye.storyIndex];if(a&&a.poi===r.id&&(a.ch!==1||ye.storyIndex===0)){if(a.ch===1&&ye.punya<15)continue;ye.storyIndex++,ye.coins+=a.rewardCoins,ye.punya+=a.rewardPunya,Et.playQuest(),rn(`${a.title} complete! +${a.rewardCoins}₹`),Oi[ye.storyIndex]&&ni.setTarget(Oi[ye.storyIndex].poi),nu(ye,rn),Ln(),vi()}}}document.getElementById("hud-poi").textContent=i<75?n:"Dwarka Coast";for(const r of ei.shankhs)r.collected||Math.hypot(Ge.player.pos.x-r.x,Ge.player.pos.z-r.z)<2.2&&(r.collected=!0,ye.collectedShankhs.push(r.id),ye.coins+=30,ye.punya+=20,Et.playCoin(),rn(`Found Shankh (${ye.collectedShankhs.length}/24)! +30₹ +20 Punya`),nu(ye,rn),Ln(),vi());ni.update(Tt,Ge.player.pos,Ge.player.camYaw,ye.discoveredPois),document.getElementById("hud-time").textContent=Ks(ye.timeOfDay),en.render(Dt,Bt)}zx();requestAnimationFrame(rh);
