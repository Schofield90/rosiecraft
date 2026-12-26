var sl=Object.defineProperty;var rl=(i,t,e)=>t in i?sl(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var U=(i,t,e)=>rl(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Co="170",ol=0,Jo=1,al=2,fc=1,cl=2,fn=3,In=0,Ne=1,pn=2,Cn=0,gi=1,Qo=2,ta=3,ea=4,ll=5,Hn=100,hl=101,dl=102,ul=103,fl=104,pl=200,ml=201,gl=202,_l=203,Fr=204,zr=205,El=206,Sl=207,vl=208,xl=209,yl=210,Ml=211,Al=212,Tl=213,bl=214,Gr=0,kr=1,Hr=2,Si=3,Wr=4,Vr=5,Xr=6,Kr=7,Lo=0,Rl=1,Cl=2,Ln=0,Ll=1,wl=2,Il=3,Ol=4,Pl=5,Dl=6,Nl=7,pc=300,vi=301,xi=302,Yr=303,qr=304,qs=306,$r=1e3,Vn=1001,Zr=1002,Ie=1003,Ul=1004,Qi=1005,sn=1006,er=1007,Xn=1008,En=1009,mc=1010,gc=1011,Xi=1012,wo=1013,Kn=1014,mn=1015,Yi=1016,Io=1017,Oo=1018,yi=1020,_c=35902,Ec=1021,Sc=1022,Je=1023,vc=1024,xc=1025,_i=1026,Mi=1027,yc=1028,Po=1029,Mc=1030,Do=1031,No=1033,ws=33776,Is=33777,Os=33778,Ps=33779,jr=35840,Jr=35841,Qr=35842,to=35843,eo=36196,no=37492,io=37496,so=37808,ro=37809,oo=37810,ao=37811,co=37812,lo=37813,ho=37814,uo=37815,fo=37816,po=37817,mo=37818,go=37819,_o=37820,Eo=37821,Ds=36492,So=36494,vo=36495,Ac=36283,xo=36284,yo=36285,Mo=36286,Bl=3200,Fl=3201,Tc=0,zl=1,Rn="",ye="srgb",bi="srgb-linear",$s="linear",se="srgb",Zn=7680,na=519,Gl=512,kl=513,Hl=514,bc=515,Wl=516,Vl=517,Xl=518,Kl=519,Ao=35044,ia="300 es",gn=2e3,ks=2001;class Ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ns=Math.PI/180,To=180/Math.PI;function wn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[i&255]+Te[i>>8&255]+Te[i>>16&255]+Te[i>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function Yl(i,t){return(i%t+t)%t}function nr(i,t,e){return(1-e)*i+e*t}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Wt{constructor(t=0,e=0){Wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,o,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],p=n[7],f=n[2],m=n[5],E=n[8],g=s[0],h=s[3],u=s[6],v=s[1],y=s[4],x=s[7],O=s[2],L=s[5],R=s[8];return r[0]=o*g+a*v+c*O,r[3]=o*h+a*y+c*L,r[6]=o*u+a*x+c*R,r[1]=l*g+d*v+p*O,r[4]=l*h+d*y+p*L,r[7]=l*u+d*x+p*R,r[2]=f*g+m*v+E*O,r[5]=f*h+m*y+E*L,r[8]=f*u+m*x+E*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],p=d*o-a*l,f=a*c-d*r,m=l*r-o*c,E=e*p+n*f+s*m;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/E;return t[0]=p*g,t[1]=(s*l-d*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(d*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=m*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ir.makeScale(t,e)),this}rotate(t){return this.premultiply(ir.makeRotation(-t)),this}translate(t,e){return this.premultiply(ir.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ir=new Ht;function Rc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ql(){const i=Hs("canvas");return i.style.display="block",i}const sa={};function Gi(i){i in sa||(sa[i]=!0,console.warn(i))}function $l(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zl(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jl(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?$s:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ra=[.64,.33,.3,.6,.15,.06],oa=[.2126,.7152,.0722],aa=[.3127,.329],ca=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),la=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[bi]:{primaries:ra,whitePoint:aa,transfer:$s,toXYZ:ca,fromXYZ:la,luminanceCoefficients:oa,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:ra,whitePoint:aa,transfer:se,toXYZ:ca,fromXYZ:la,luminanceCoefficients:oa,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}});let jn;class Jl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{jn===void 0&&(jn=Hs("canvas")),jn.width=t.width,jn.height=t.height;const n=jn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=jn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_n(e[n]/255)*255):e[n]=_n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ql=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sr(s[o].image)):r.push(sr(s[o]))}else r=sr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let th=0;class Oe extends Ri{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Vn,s=Vn,r=sn,o=Xn,a=Je,c=En,l=Oe.DEFAULT_ANISOTROPY,d=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=wn(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=pc;Oe.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],d=c[4],p=c[8],f=c[1],m=c[5],E=c[9],g=c[2],h=c[6],u=c[10];if(Math.abs(d-f)<.01&&Math.abs(p-g)<.01&&Math.abs(E-h)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+g)<.1&&Math.abs(E+h)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,x=(m+1)/2,O=(u+1)/2,L=(d+f)/4,R=(p+g)/4,I=(E+h)/4;return y>x&&y>O?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=L/n,r=R/n):x>O?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=L/s,r=I/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=R/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((h-E)*(h-E)+(p-g)*(p-g)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(h-E)/v,this.y=(p-g)/v,this.z=(f-d)/v,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eh extends Ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lc extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nh extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],p=n[s+3];const f=r[o+0],m=r[o+1],E=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=p;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=E,t[e+3]=g;return}if(p!==g||c!==f||l!==m||d!==E){let h=1-a;const u=c*f+l*m+d*E+p*g,v=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){const O=Math.sqrt(y),L=Math.atan2(O,u*v);h=Math.sin(h*L)/O,a=Math.sin(a*L)/O}const x=a*v;if(c=c*h+f*x,l=l*h+m*x,d=d*h+E*x,p=p*h+g*x,h===1-a){const O=1/Math.sqrt(c*c+l*l+d*d+p*p);c*=O,l*=O,d*=O,p*=O}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],p=r[o],f=r[o+1],m=r[o+2],E=r[o+3];return t[e]=a*E+d*p+c*m-l*f,t[e+1]=c*E+d*f+l*p-a*m,t[e+2]=l*E+d*m+a*f-c*p,t[e+3]=d*E-a*p-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),p=a(r/2),f=c(n/2),m=c(s/2),E=c(r/2);switch(o){case"XYZ":this._x=f*d*p+l*m*E,this._y=l*m*p-f*d*E,this._z=l*d*E+f*m*p,this._w=l*d*p-f*m*E;break;case"YXZ":this._x=f*d*p+l*m*E,this._y=l*m*p-f*d*E,this._z=l*d*E-f*m*p,this._w=l*d*p+f*m*E;break;case"ZXY":this._x=f*d*p-l*m*E,this._y=l*m*p+f*d*E,this._z=l*d*E+f*m*p,this._w=l*d*p-f*m*E;break;case"ZYX":this._x=f*d*p-l*m*E,this._y=l*m*p+f*d*E,this._z=l*d*E-f*m*p,this._w=l*d*p+f*m*E;break;case"YZX":this._x=f*d*p+l*m*E,this._y=l*m*p+f*d*E,this._z=l*d*E-f*m*p,this._w=l*d*p-f*m*E;break;case"XZY":this._x=f*d*p-l*m*E,this._y=l*m*p-f*d*E,this._z=l*d*E+f*m*p,this._w=l*d*p+f*m*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],p=e[10],f=n+a+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>p){const m=2*Math.sqrt(1+n-a-p);this._w=(d-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>p){const m=2*Math.sqrt(1+a-n-p);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+p-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),p=Math.sin((1-e)*d)/l,f=Math.sin(e*d)/l;return this._w=o*p+this._w*f,this._x=n*p+this._x*f,this._y=s*p+this._y*f,this._z=r*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ha.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ha.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+c*l+o*p-a*d,this.y=n+c*d+a*l-r*p,this.z=s+c*p+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rr.copy(this).projectOnVector(t),this.sub(rr)}reflect(t){return this.sub(rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rr=new P,ha=new qi;class $i{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$e):$e.fromBufferAttribute(r,o),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ts.copy(n.boundingBox)),ts.applyMatrix4(t.matrixWorld),this.union(ts)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ii),es.subVectors(this.max,Ii),Jn.subVectors(t.a,Ii),Qn.subVectors(t.b,Ii),ti.subVectors(t.c,Ii),xn.subVectors(Qn,Jn),yn.subVectors(ti,Qn),Dn.subVectors(Jn,ti);let e=[0,-xn.z,xn.y,0,-yn.z,yn.y,0,-Dn.z,Dn.y,xn.z,0,-xn.x,yn.z,0,-yn.x,Dn.z,0,-Dn.x,-xn.y,xn.x,0,-yn.y,yn.x,0,-Dn.y,Dn.x,0];return!or(e,Jn,Qn,ti,es)||(e=[1,0,0,0,1,0,0,0,1],!or(e,Jn,Qn,ti,es))?!1:(ns.crossVectors(xn,yn),e=[ns.x,ns.y,ns.z],or(e,Jn,Qn,ti,es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const cn=[new P,new P,new P,new P,new P,new P,new P,new P],$e=new P,ts=new $i,Jn=new P,Qn=new P,ti=new P,xn=new P,yn=new P,Dn=new P,Ii=new P,es=new P,ns=new P,Nn=new P;function or(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Nn.fromArray(i,r);const a=s.x*Math.abs(Nn.x)+s.y*Math.abs(Nn.y)+s.z*Math.abs(Nn.z),c=t.dot(Nn),l=e.dot(Nn),d=n.dot(Nn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const ih=new $i,Oi=new P,ar=new P;class Zs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ih.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oi.subVectors(t,this.center);const e=Oi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ar.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oi.copy(t.center).add(ar)),this.expandByPoint(Oi.copy(t.center).sub(ar))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new P,cr=new P,is=new P,Mn=new P,lr=new P,ss=new P,hr=new P;class wc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cr.copy(t).add(e).multiplyScalar(.5),is.copy(e).sub(t).normalize(),Mn.copy(this.origin).sub(cr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(is),a=Mn.dot(this.direction),c=-Mn.dot(is),l=Mn.lengthSq(),d=Math.abs(1-o*o);let p,f,m,E;if(d>0)if(p=o*c-a,f=o*a-c,E=r*d,p>=0)if(f>=-E)if(f<=E){const g=1/d;p*=g,f*=g,m=p*(p+o*f+2*a)+f*(o*p+f+2*c)+l}else f=r,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*c)+l;else f=-r,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*c)+l;else f<=-E?(p=Math.max(0,-(-o*r+a)),f=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+f*(f+2*c)+l):f<=E?(p=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(p=Math.max(0,-(o*r+a)),f=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+f*(f+2*c)+l);else f=o>0?-r:r,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(cr).addScaledVector(is,f),m}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),s=ln.dot(ln)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-f.z)*p,c=(t.max.z-f.z)*p):(a=(t.max.z-f.z)*p,c=(t.min.z-f.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,s,r){lr.subVectors(e,t),ss.subVectors(n,t),hr.crossVectors(lr,ss);let o=this.direction.dot(hr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mn.subVectors(this.origin,t);const c=a*this.direction.dot(ss.crossVectors(Mn,ss));if(c<0)return null;const l=a*this.direction.dot(lr.cross(Mn));if(l<0||c+l>o)return null;const d=-a*Mn.dot(hr);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,s,r,o,a,c,l,d,p,f,m,E,g,h){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,p,f,m,E,g,h)}set(t,e,n,s,r,o,a,c,l,d,p,f,m,E,g,h){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=d,u[10]=p,u[14]=f,u[3]=m,u[7]=E,u[11]=g,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ei.setFromMatrixColumn(t,0).length(),r=1/ei.setFromMatrixColumn(t,1).length(),o=1/ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){const f=o*d,m=o*p,E=a*d,g=a*p;e[0]=c*d,e[4]=-c*p,e[8]=l,e[1]=m+E*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=E+m*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*d,m=c*p,E=l*d,g=l*p;e[0]=f+g*a,e[4]=E*a-m,e[8]=o*l,e[1]=o*p,e[5]=o*d,e[9]=-a,e[2]=m*a-E,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*d,m=c*p,E=l*d,g=l*p;e[0]=f-g*a,e[4]=-o*p,e[8]=E+m*a,e[1]=m+E*a,e[5]=o*d,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*d,m=o*p,E=a*d,g=a*p;e[0]=c*d,e[4]=E*l-m,e[8]=f*l+g,e[1]=c*p,e[5]=g*l+f,e[9]=m*l-E,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*l,E=a*c,g=a*l;e[0]=c*d,e[4]=g-f*p,e[8]=E*p+m,e[1]=p,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=m*p+E,e[10]=f-g*p}else if(t.order==="XZY"){const f=o*c,m=o*l,E=a*c,g=a*l;e[0]=c*d,e[4]=-p,e[8]=l*d,e[1]=f*p+g,e[5]=o*d,e[9]=m*p-E,e[2]=E*p-m,e[6]=a*d,e[10]=g*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sh,t,rh)}lookAt(t,e,n){const s=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),An.crossVectors(n,Fe),An.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),An.crossVectors(n,Fe)),An.normalize(),rs.crossVectors(Fe,An),s[0]=An.x,s[4]=rs.x,s[8]=Fe.x,s[1]=An.y,s[5]=rs.y,s[9]=Fe.y,s[2]=An.z,s[6]=rs.z,s[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],p=n[5],f=n[9],m=n[13],E=n[2],g=n[6],h=n[10],u=n[14],v=n[3],y=n[7],x=n[11],O=n[15],L=s[0],R=s[4],I=s[8],T=s[12],M=s[1],w=s[5],X=s[9],H=s[13],J=s[2],Z=s[6],K=s[10],Q=s[14],V=s[3],ct=s[7],ht=s[11],vt=s[15];return r[0]=o*L+a*M+c*J+l*V,r[4]=o*R+a*w+c*Z+l*ct,r[8]=o*I+a*X+c*K+l*ht,r[12]=o*T+a*H+c*Q+l*vt,r[1]=d*L+p*M+f*J+m*V,r[5]=d*R+p*w+f*Z+m*ct,r[9]=d*I+p*X+f*K+m*ht,r[13]=d*T+p*H+f*Q+m*vt,r[2]=E*L+g*M+h*J+u*V,r[6]=E*R+g*w+h*Z+u*ct,r[10]=E*I+g*X+h*K+u*ht,r[14]=E*T+g*H+h*Q+u*vt,r[3]=v*L+y*M+x*J+O*V,r[7]=v*R+y*w+x*Z+O*ct,r[11]=v*I+y*X+x*K+O*ht,r[15]=v*T+y*H+x*Q+O*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],p=t[6],f=t[10],m=t[14],E=t[3],g=t[7],h=t[11],u=t[15];return E*(+r*c*p-s*l*p-r*a*f+n*l*f+s*a*m-n*c*m)+g*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*d-r*c*d)+h*(+e*l*p-e*a*m-r*o*p+n*o*m+r*a*d-n*l*d)+u*(-s*a*d-e*c*p+e*a*f+s*o*p-n*o*f+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],p=t[9],f=t[10],m=t[11],E=t[12],g=t[13],h=t[14],u=t[15],v=p*h*l-g*f*l+g*c*m-a*h*m-p*c*u+a*f*u,y=E*f*l-d*h*l-E*c*m+o*h*m+d*c*u-o*f*u,x=d*g*l-E*p*l+E*a*m-o*g*m-d*a*u+o*p*u,O=E*p*c-d*g*c-E*a*f+o*g*f+d*a*h-o*p*h,L=e*v+n*y+s*x+r*O;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/L;return t[0]=v*R,t[1]=(g*f*r-p*h*r-g*s*m+n*h*m+p*s*u-n*f*u)*R,t[2]=(a*h*r-g*c*r+g*s*l-n*h*l-a*s*u+n*c*u)*R,t[3]=(p*c*r-a*f*r-p*s*l+n*f*l+a*s*m-n*c*m)*R,t[4]=y*R,t[5]=(d*h*r-E*f*r+E*s*m-e*h*m-d*s*u+e*f*u)*R,t[6]=(E*c*r-o*h*r-E*s*l+e*h*l+o*s*u-e*c*u)*R,t[7]=(o*f*r-d*c*r+d*s*l-e*f*l-o*s*m+e*c*m)*R,t[8]=x*R,t[9]=(E*p*r-d*g*r-E*n*m+e*g*m+d*n*u-e*p*u)*R,t[10]=(o*g*r-E*a*r+E*n*l-e*g*l-o*n*u+e*a*u)*R,t[11]=(d*a*r-o*p*r-d*n*l+e*p*l+o*n*m-e*a*m)*R,t[12]=O*R,t[13]=(d*g*s-E*p*s+E*n*f-e*g*f-d*n*h+e*p*h)*R,t[14]=(E*a*s-o*g*s-E*n*c+e*g*c+o*n*h-e*a*h)*R,t[15]=(o*p*s-d*a*s+d*n*c-e*p*c-o*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,p=a+a,f=r*l,m=r*d,E=r*p,g=o*d,h=o*p,u=a*p,v=c*l,y=c*d,x=c*p,O=n.x,L=n.y,R=n.z;return s[0]=(1-(g+u))*O,s[1]=(m+x)*O,s[2]=(E-y)*O,s[3]=0,s[4]=(m-x)*L,s[5]=(1-(f+u))*L,s[6]=(h+v)*L,s[7]=0,s[8]=(E+y)*R,s[9]=(h-v)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ei.set(s[0],s[1],s[2]).length();const o=ei.set(s[4],s[5],s[6]).length(),a=ei.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ze.copy(this);const l=1/r,d=1/o,p=1/a;return Ze.elements[0]*=l,Ze.elements[1]*=l,Ze.elements[2]*=l,Ze.elements[4]*=d,Ze.elements[5]*=d,Ze.elements[6]*=d,Ze.elements[8]*=p,Ze.elements[9]*=p,Ze.elements[10]*=p,e.setFromRotationMatrix(Ze),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gn){const c=this.elements,l=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s);let m,E;if(a===gn)m=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===ks)m=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gn){const c=this.elements,l=1/(e-t),d=1/(n-s),p=1/(o-r),f=(e+t)*l,m=(n+s)*d;let E,g;if(a===gn)E=(o+r)*p,g=-2*p;else if(a===ks)E=r*p,g=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ei=new P,Ze=new de,sh=new P(0,0,0),rh=new P(1,1,1),An=new P,rs=new P,Fe=new P,da=new de,ua=new qi;class rn{constructor(t=0,e=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-De(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-De(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(De(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return da.makeRotationFromQuaternion(t),this.setFromRotationMatrix(da,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ua.setFromEuler(this),this.setFromQuaternion(ua,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let oh=0;const fa=new P,ni=new qi,hn=new de,os=new P,Pi=new P,ah=new P,ch=new qi,pa=new P(1,0,0),ma=new P(0,1,0),ga=new P(0,0,1),_a={type:"added"},lh={type:"removed"},ii={type:"childadded",child:null},dr={type:"childremoved",child:null};class Me extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new P,e=new rn,n=new qi,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Ht}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.multiply(ni),this}rotateOnWorldAxis(t,e){return ni.setFromAxisAngle(t,e),this.quaternion.premultiply(ni),this}rotateX(t){return this.rotateOnAxis(pa,t)}rotateY(t){return this.rotateOnAxis(ma,t)}rotateZ(t){return this.rotateOnAxis(ga,t)}translateOnAxis(t,e){return fa.copy(t).applyQuaternion(this.quaternion),this.position.add(fa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pa,t)}translateY(t){return this.translateOnAxis(ma,t)}translateZ(t){return this.translateOnAxis(ga,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?os.copy(t):os.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(Pi,os,this.up):hn.lookAt(os,Pi,this.up),this.quaternion.setFromRotationMatrix(hn),s&&(hn.extractRotation(s.matrixWorld),ni.setFromRotationMatrix(hn),this.quaternion.premultiply(ni.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_a),ii.child=t,this.dispatchEvent(ii),ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lh),dr.child=t,this.dispatchEvent(dr),dr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_a),ii.child=t,this.dispatchEvent(ii),ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,t,ah),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,ch,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const p=c[l];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),p=o(t.shapes),f=o(t.skeletons),m=o(t.animations),E=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),E.length>0&&(n.nodes=E)}return n.object=s,n;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new P(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new P,dn=new P,ur=new P,un=new P,si=new P,ri=new P,Ea=new P,fr=new P,pr=new P,mr=new P,gr=new me,_r=new me,Er=new me;class ke{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),je.subVectors(t,e),s.cross(je);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){je.subVectors(s,e),dn.subVectors(n,e),ur.subVectors(t,e);const o=je.dot(je),a=je.dot(dn),c=je.dot(ur),l=dn.dot(dn),d=dn.dot(ur),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;const f=1/p,m=(l*c-a*d)*f,E=(o*d-a*c)*f;return r.set(1-m-E,E,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,un.x),c.addScaledVector(o,un.y),c.addScaledVector(a,un.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return gr.setScalar(0),_r.setScalar(0),Er.setScalar(0),gr.fromBufferAttribute(t,e),_r.fromBufferAttribute(t,n),Er.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gr,r.x),o.addScaledVector(_r,r.y),o.addScaledVector(Er,r.z),o}static isFrontFacing(t,e,n,s){return je.subVectors(n,e),dn.subVectors(t,e),je.cross(dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),je.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ke.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;si.subVectors(s,n),ri.subVectors(r,n),fr.subVectors(t,n);const c=si.dot(fr),l=ri.dot(fr);if(c<=0&&l<=0)return e.copy(n);pr.subVectors(t,s);const d=si.dot(pr),p=ri.dot(pr);if(d>=0&&p<=d)return e.copy(s);const f=c*p-d*l;if(f<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(si,o);mr.subVectors(t,r);const m=si.dot(mr),E=ri.dot(mr);if(E>=0&&m<=E)return e.copy(r);const g=m*l-c*E;if(g<=0&&l>=0&&E<=0)return a=l/(l-E),e.copy(n).addScaledVector(ri,a);const h=d*E-m*p;if(h<=0&&p-d>=0&&m-E>=0)return Ea.subVectors(r,s),a=(p-d)/(p-d+(m-E)),e.copy(s).addScaledVector(Ea,a);const u=1/(h+g+f);return o=g*u,a=f*u,e.copy(n).addScaledVector(si,o).addScaledVector(ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Sr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Yl(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Sr(o,r,t+1/3),this.g=Sr(o,r,t),this.b=Sr(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){const n=Oc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return Zt.fromWorkingColorSpace(be.copy(this),t),Math.round(De(be.r*255,0,255))*65536+Math.round(De(be.g*255,0,255))*256+Math.round(De(be.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,s=be.g,r=be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const p=o-a;switch(l=d<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=ye){Zt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,s=be.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(as);const n=nr(Tn.h,as.h,e),s=nr(Tn.s,as.s,e),r=nr(Tn.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new Yt;Yt.NAMES=Oc;let hh=0;class qn extends Ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=wn(),this.name="",this.blending=gi,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fr,this.blendDst=zr,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=na,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fr&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==na&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ce extends qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new P,cs=new Wt;class Qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ao&&(t.usage=this.usage),t}}class Pc extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dc extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dh=0;const Ve=new de,vr=new Me,oi=new P,ze=new $i,Di=new $i,xe=new P;class Ue extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rc(t)?Dc:Pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ve.makeRotationFromQuaternion(t),this.applyMatrix4(Ve),this}rotateX(t){return Ve.makeRotationX(t),this.applyMatrix4(Ve),this}rotateY(t){return Ve.makeRotationY(t),this.applyMatrix4(Ve),this}rotateZ(t){return Ve.makeRotationZ(t),this.applyMatrix4(Ve),this}translate(t,e,n){return Ve.makeTranslation(t,e,n),this.applyMatrix4(Ve),this}scale(t,e,n){return Ve.makeScale(t,e,n),this.applyMatrix4(Ve),this}lookAt(t){return vr.lookAt(t),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Di.setFromBufferAttribute(a),this.morphTargetsRelative?(xe.addVectors(ze.min,Di.min),ze.expandByPoint(xe),xe.addVectors(ze.max,Di.max),ze.expandByPoint(xe)):(ze.expandByPoint(Di.min),ze.expandByPoint(Di.max))}ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)xe.fromBufferAttribute(a,l),c&&(oi.fromBufferAttribute(t,l),xe.add(oi)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new P,c[I]=new P;const l=new P,d=new P,p=new P,f=new Wt,m=new Wt,E=new Wt,g=new P,h=new P;function u(I,T,M){l.fromBufferAttribute(n,I),d.fromBufferAttribute(n,T),p.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,T),E.fromBufferAttribute(r,M),d.sub(l),p.sub(l),m.sub(f),E.sub(f);const w=1/(m.x*E.y-E.x*m.y);isFinite(w)&&(g.copy(d).multiplyScalar(E.y).addScaledVector(p,-m.y).multiplyScalar(w),h.copy(p).multiplyScalar(m.x).addScaledVector(d,-E.x).multiplyScalar(w),a[I].add(g),a[T].add(g),a[M].add(g),c[I].add(h),c[T].add(h),c[M].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,T=v.length;I<T;++I){const M=v[I],w=M.start,X=M.count;for(let H=w,J=w+X;H<J;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new P,x=new P,O=new P,L=new P;function R(I){O.fromBufferAttribute(s,I),L.copy(O);const T=a[I];y.copy(T),y.sub(O.multiplyScalar(O.dot(T))).normalize(),x.crossVectors(L,T);const w=x.dot(c[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,w)}for(let I=0,T=v.length;I<T;++I){const M=v[I],w=M.start,X=M.count;for(let H=w,J=w+X;H<J;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,d=new P,p=new P;if(t)for(let f=0,m=t.count;f<m;f+=3){const E=t.getX(f+0),g=t.getX(f+1),h=t.getX(f+2);s.fromBufferAttribute(e,E),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,h),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),a.fromBufferAttribute(n,E),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,h),a.add(d),c.add(d),l.add(d),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,p=a.normalized,f=new l.constructor(c.length*d);let m=0,E=0;for(let g=0,h=c.length;g<h;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*d;for(let u=0;u<d;u++)f[E++]=l[m++]}return new Qe(f,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,p=l.length;d<p;d++){const f=l[d],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let p=0,f=l.length;p<f;p++){const m=l[p];d.push(m.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const r=t.morphAttributes;for(const l in r){const d=[],p=r[l];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,d=o.length;l<d;l++){const p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new de,Un=new wc,ls=new Zs,va=new P,hs=new P,ds=new P,us=new P,xr=new P,fs=new P,xa=new P,ps=new P;class Y extends Me{constructor(t=new Ue,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],p=r[c];d!==0&&(xr.fromBufferAttribute(p,t),o?fs.addScaledVector(xr,d):fs.addScaledVector(xr.sub(e),d))}e.add(fs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(ls.containsPoint(Un.origin)===!1&&(Un.intersectSphere(ls,va)===null||Un.origin.distanceToSquared(va)>(t.far-t.near)**2))&&(Sa.copy(r).invert(),Un.copy(t.ray).applyMatrix4(Sa),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let E=0,g=f.length;E<g;E++){const h=f[E],u=o[h.materialIndex],v=Math.max(h.start,m.start),y=Math.min(a.count,Math.min(h.start+h.count,m.start+m.count));for(let x=v,O=y;x<O;x+=3){const L=a.getX(x),R=a.getX(x+1),I=a.getX(x+2);s=ms(this,u,t,n,l,d,p,L,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{const E=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let h=E,u=g;h<u;h+=3){const v=a.getX(h),y=a.getX(h+1),x=a.getX(h+2);s=ms(this,o,t,n,l,d,p,v,y,x),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let E=0,g=f.length;E<g;E++){const h=f[E],u=o[h.materialIndex],v=Math.max(h.start,m.start),y=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let x=v,O=y;x<O;x+=3){const L=x,R=x+1,I=x+2;s=ms(this,u,t,n,l,d,p,L,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=h.materialIndex,e.push(s))}}else{const E=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let h=E,u=g;h<u;h+=3){const v=h,y=h+1,x=h+2;s=ms(this,o,t,n,l,d,p,v,y,x),s&&(s.faceIndex=Math.floor(h/3),e.push(s))}}}}function uh(i,t,e,n,s,r,o,a){let c;if(t.side===Ne?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===In,a),c===null)return null;ps.copy(a),ps.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ps);return l<e.near||l>e.far?null:{distance:l,point:ps.clone(),object:i}}function ms(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,hs),i.getVertexPosition(c,ds),i.getVertexPosition(l,us);const d=uh(i,t,e,n,hs,ds,us,xa);if(d){const p=new P;ke.getBarycoord(xa,hs,ds,us,p),s&&(d.uv=ke.getInterpolatedAttribute(s,a,c,l,p,new Wt)),r&&(d.uv1=ke.getInterpolatedAttribute(r,a,c,l,p,new Wt)),o&&(d.normal=ke.getInterpolatedAttribute(o,a,c,l,p,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new P,materialIndex:0};ke.getNormal(hs,ds,us,f.normal),d.face=f,d.barycoord=p}return d}class $ extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],p=[];let f=0,m=0;E("z","y","x",-1,-1,n,e,t,o,r,0),E("z","y","x",1,-1,n,e,-t,o,r,1),E("x","z","y",1,1,t,n,e,s,o,2),E("x","z","y",1,-1,t,n,-e,s,o,3),E("x","y","z",1,-1,t,e,n,s,r,4),E("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(p,2));function E(g,h,u,v,y,x,O,L,R,I,T){const M=x/R,w=O/I,X=x/2,H=O/2,J=L/2,Z=R+1,K=I+1;let Q=0,V=0;const ct=new P;for(let ht=0;ht<K;ht++){const vt=ht*w-H;for(let Dt=0;Dt<Z;Dt++){const jt=Dt*M-X;ct[g]=jt*v,ct[h]=vt*y,ct[u]=J,l.push(ct.x,ct.y,ct.z),ct[g]=0,ct[h]=0,ct[u]=L>0?1:-1,d.push(ct.x,ct.y,ct.z),p.push(Dt/R),p.push(1-ht/I),Q+=1}}for(let ht=0;ht<I;ht++)for(let vt=0;vt<R;vt++){const Dt=f+vt+Z*ht,jt=f+vt+Z*(ht+1),j=f+(vt+1)+Z*(ht+1),rt=f+(vt+1)+Z*ht;c.push(Dt,jt,rt),c.push(jt,j,rt),V+=6}a.addGroup(m,V,T),m+=V,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ai(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){const t={};for(let e=0;e<i.length;e++){const n=Ai(i[e]);for(const s in n)t[s]=n[s]}return t}function fh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const ph={clone:Ai,merge:Le};var mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mh,this.fragmentShader=gh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ai(t.uniforms),this.uniformsGroups=fh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uc extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bn=new P,ya=new Wt,Ma=new Wt;class Ge extends Uc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bn.x,bn.y).multiplyScalar(-t/bn.z),bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bn.x,bn.y).multiplyScalar(-t/bn.z)}getViewSize(t,e){return this.getViewBounds(t,ya,Ma),e.subVectors(Ma,ya)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ai=-90,ci=1;class _h extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ge(ai,ci,t,e);s.layers=this.layers,this.add(s);const r=new Ge(ai,ci,t,e);r.layers=this.layers,this.add(r);const o=new Ge(ai,ci,t,e);o.layers=this.layers,this.add(o);const a=new Ge(ai,ci,t,e);a.layers=this.layers,this.add(a);const c=new Ge(ai,ci,t,e);c.layers=this.layers,this.add(c);const l=new Ge(ai,ci,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(p,f,m),t.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class Bc extends Oe{constructor(t,e,n,s,r,o,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:vi,super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Eh extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Cn});r.uniforms.tEquirect.value=e;const o=new Y(s,r),a=e.minFilter;return e.minFilter===Xn&&(e.minFilter=sn),new _h(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const yr=new P,Sh=new P,vh=new Ht;class Gn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=yr.subVectors(n,e).cross(Sh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vh.getNormalMatrix(t),s=this.coplanarPoint(yr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new Zs,gs=new P;class Uo{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,o=new Gn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],d=s[5],p=s[6],f=s[7],m=s[8],E=s[9],g=s[10],h=s[11],u=s[12],v=s[13],y=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,h-m,x-u).normalize(),n[1].setComponents(c+r,f+l,h+m,x+u).normalize(),n[2].setComponents(c+o,f+d,h+E,x+v).normalize(),n[3].setComponents(c-o,f-d,h-E,x-v).normalize(),n[4].setComponents(c-a,f-p,h-g,x-y).normalize(),e===gn)n[5].setComponents(c+a,f+p,h+g,x+y).normalize();else if(e===ks)n[5].setComponents(a,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(gs.x=s.normal.x>0?t.max.x:t.min.x,gs.y=s.normal.y>0?t.max.y:t.min.y,gs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xh(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,p=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,d),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){const d=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,d);else{p.sort((m,E)=>m.start-E.start);let f=0;for(let m=1;m<p.length;m++){const E=p[f],g=p[m];g.start<=E.start+E.count+1?E.count=Math.max(E.count,g.start+g.count-E.start):(++f,p[f]=g)}p.length=f+1;for(let m=0,E=p.length;m<E;m++){const g=p[m];i.bufferSubData(l,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class js extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,p=t/a,f=e/c,m=[],E=[],g=[],h=[];for(let u=0;u<d;u++){const v=u*f-o;for(let y=0;y<l;y++){const x=y*p-r;E.push(x,-v,0),g.push(0,0,1),h.push(y/a),h.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){const y=v+l*u,x=v+l*(u+1),O=v+1+l*(u+1),L=v+1+l*u;m.push(y,x,L),m.push(x,O,L)}this.setIndex(m),this.setAttribute("position",new pe(E,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.width,t.height,t.widthSegments,t.heightSegments)}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mh=`#ifdef USE_ALPHAHASH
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
#endif`,Ah=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ch=`#ifdef USE_AOMAP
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
#endif`,Lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wh=`#ifdef USE_BATCHING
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
#endif`,Ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ph=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Uh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xh=`#define PI 3.141592653589793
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
} // validated`,Kh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,qh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ld=`#ifdef USE_GRADIENTMAP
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
}`,hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fd=`uniform bool receiveShadow;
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
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sd=`PhysicalMaterial material;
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
#endif`,vd=`struct PhysicalMaterial {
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
}`,xd=`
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vd=`#ifdef USE_NORMALMAP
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
#endif`,Xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$d=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ru=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ou=`float getShadowMask() {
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
}`,au=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cu=`#ifdef USE_SKINNING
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
#endif`,lu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hu=`#ifdef USE_SKINNING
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
#endif`,du=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mu=`#ifdef USE_TRANSMISSION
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
#endif`,gu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yu=`uniform sampler2D t2D;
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
}`,Mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Au=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`#include <common>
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
}`,Cu=`#if DEPTH_PACKING == 3200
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
}`,Lu=`#define DISTANCE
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
}`,wu=`#define DISTANCE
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
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ou=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pu=`uniform float scale;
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
}`,Du=`uniform vec3 diffuse;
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
}`,Nu=`#include <common>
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
}`,Uu=`uniform vec3 diffuse;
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
}`,Bu=`#define LAMBERT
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
}`,Fu=`#define LAMBERT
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
}`,zu=`#define MATCAP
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
}`,Gu=`#define MATCAP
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
}`,ku=`#define NORMAL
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
}`,Hu=`#define NORMAL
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
}`,Wu=`#define PHONG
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
}`,Vu=`#define PHONG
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
}`,Xu=`#define STANDARD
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
}`,Ku=`#define STANDARD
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
}`,Yu=`#define TOON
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
}`,qu=`#define TOON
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
}`,$u=`uniform float size;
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
}`,Zu=`uniform vec3 diffuse;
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
}`,ju=`#include <common>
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
}`,Ju=`uniform vec3 color;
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
}`,Qu=`uniform float rotation;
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
}`,tf=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:yh,alphahash_pars_fragment:Mh,alphamap_fragment:Ah,alphamap_pars_fragment:Th,alphatest_fragment:bh,alphatest_pars_fragment:Rh,aomap_fragment:Ch,aomap_pars_fragment:Lh,batching_pars_vertex:wh,batching_vertex:Ih,begin_vertex:Oh,beginnormal_vertex:Ph,bsdfs:Dh,iridescence_fragment:Nh,bumpmap_pars_fragment:Uh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:Fh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Gh,color_fragment:kh,color_pars_fragment:Hh,color_pars_vertex:Wh,color_vertex:Vh,common:Xh,cube_uv_reflection_fragment:Kh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:qh,displacementmap_vertex:$h,emissivemap_fragment:Zh,emissivemap_pars_fragment:jh,colorspace_fragment:Jh,colorspace_pars_fragment:Qh,envmap_fragment:td,envmap_common_pars_fragment:ed,envmap_pars_fragment:nd,envmap_pars_vertex:id,envmap_physical_pars_fragment:pd,envmap_vertex:sd,fog_vertex:rd,fog_pars_vertex:od,fog_fragment:ad,fog_pars_fragment:cd,gradientmap_pars_fragment:ld,lightmap_pars_fragment:hd,lights_lambert_fragment:dd,lights_lambert_pars_fragment:ud,lights_pars_begin:fd,lights_toon_fragment:md,lights_toon_pars_fragment:gd,lights_phong_fragment:_d,lights_phong_pars_fragment:Ed,lights_physical_fragment:Sd,lights_physical_pars_fragment:vd,lights_fragment_begin:xd,lights_fragment_maps:yd,lights_fragment_end:Md,logdepthbuf_fragment:Ad,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:bd,logdepthbuf_vertex:Rd,map_fragment:Cd,map_pars_fragment:Ld,map_particle_fragment:wd,map_particle_pars_fragment:Id,metalnessmap_fragment:Od,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Dd,morphcolor_vertex:Nd,morphnormal_vertex:Ud,morphtarget_pars_vertex:Bd,morphtarget_vertex:Fd,normal_fragment_begin:zd,normal_fragment_maps:Gd,normal_pars_fragment:kd,normal_pars_vertex:Hd,normal_vertex:Wd,normalmap_pars_fragment:Vd,clearcoat_normal_fragment_begin:Xd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:Yd,iridescence_pars_fragment:qd,opaque_fragment:$d,packing:Zd,premultiplied_alpha_fragment:jd,project_vertex:Jd,dithering_fragment:Qd,dithering_pars_fragment:tu,roughnessmap_fragment:eu,roughnessmap_pars_fragment:nu,shadowmap_pars_fragment:iu,shadowmap_pars_vertex:su,shadowmap_vertex:ru,shadowmask_pars_fragment:ou,skinbase_vertex:au,skinning_pars_vertex:cu,skinning_vertex:lu,skinnormal_vertex:hu,specularmap_fragment:du,specularmap_pars_fragment:uu,tonemapping_fragment:fu,tonemapping_pars_fragment:pu,transmission_fragment:mu,transmission_pars_fragment:gu,uv_pars_fragment:_u,uv_pars_vertex:Eu,uv_vertex:Su,worldpos_vertex:vu,background_vert:xu,background_frag:yu,backgroundCube_vert:Mu,backgroundCube_frag:Au,cube_vert:Tu,cube_frag:bu,depth_vert:Ru,depth_frag:Cu,distanceRGBA_vert:Lu,distanceRGBA_frag:wu,equirect_vert:Iu,equirect_frag:Ou,linedashed_vert:Pu,linedashed_frag:Du,meshbasic_vert:Nu,meshbasic_frag:Uu,meshlambert_vert:Bu,meshlambert_frag:Fu,meshmatcap_vert:zu,meshmatcap_frag:Gu,meshnormal_vert:ku,meshnormal_frag:Hu,meshphong_vert:Wu,meshphong_frag:Vu,meshphysical_vert:Xu,meshphysical_frag:Ku,meshtoon_vert:Yu,meshtoon_frag:qu,points_vert:$u,points_frag:Zu,shadow_vert:ju,shadow_frag:Ju,sprite_vert:Qu,sprite_frag:tf},lt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},en={basic:{uniforms:Le([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Le([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Le([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Le([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Le([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Le([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Le([lt.points,lt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Le([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Le([lt.common,lt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Le([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Le([lt.sprite,lt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Le([lt.common,lt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Le([lt.lights,lt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};en.physical={uniforms:Le([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const _s={r:0,b:0,g:0},Fn=new rn,ef=new de;function nf(i,t,e,n,s,r,o){const a=new Yt(0);let c=r===!0?0:1,l,d,p=null,f=0,m=null;function E(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1;const x=E(v);x===null?u(a,c):x&&x.isColor&&(u(x,1),y=!0);const O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(v,y){const x=E(y);x&&(x.isCubeTexture||x.mapping===qs)?(d===void 0&&(d=new Y(new $(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ai(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(O,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Fn.copy(y.backgroundRotation),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ef.makeRotationFromEuler(Fn)),d.material.toneMapped=Zt.getTransfer(x.colorSpace)!==se,(p!==x||f!==x.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,p=x,f=x.version,m=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Y(new js(2,2),new On({name:"BackgroundMaterial",uniforms:Ai(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(p!==x||f!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,p=x,f=x.version,m=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function u(v,y){v.getRGB(_s,Nc(i)),n.buffers.color.setClear(_s.r,_s.g,_s.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,u(a,c)},render:g,addToRenderList:h}}function sf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,w,X,H,J){let Z=!1;const K=p(H,X,w);r!==K&&(r=K,l(r.object)),Z=m(M,H,X,J),Z&&E(M,H,X,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(M,w,X,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function p(M,w,X){const H=X.wireframe===!0;let J=n[M.id];J===void 0&&(J={},n[M.id]=J);let Z=J[w.id];Z===void 0&&(Z={},J[w.id]=Z);let K=Z[H];return K===void 0&&(K=f(c()),Z[H]=K),K}function f(M){const w=[],X=[],H=[];for(let J=0;J<e;J++)w[J]=0,X[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:X,attributeDivisors:H,object:M,attributes:{},index:null}}function m(M,w,X,H){const J=r.attributes,Z=w.attributes;let K=0;const Q=X.getAttributes();for(const V in Q)if(Q[V].location>=0){const ht=J[V];let vt=Z[V];if(vt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;K++}return r.attributesNum!==K||r.index!==H}function E(M,w,X,H){const J={},Z=w.attributes;let K=0;const Q=X.getAttributes();for(const V in Q)if(Q[V].location>=0){let ht=Z[V];ht===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));const vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),J[V]=vt,K++}r.attributes=J,r.attributesNum=K,r.index=H}function g(){const M=r.newAttributes;for(let w=0,X=M.length;w<X;w++)M[w]=0}function h(M){u(M,0)}function u(M,w){const X=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;X[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),J[M]!==w&&(i.vertexAttribDivisor(M,w),J[M]=w)}function v(){const M=r.newAttributes,w=r.enabledAttributes;for(let X=0,H=w.length;X<H;X++)w[X]!==M[X]&&(i.disableVertexAttribArray(X),w[X]=0)}function y(M,w,X,H,J,Z,K){K===!0?i.vertexAttribIPointer(M,w,X,J,Z):i.vertexAttribPointer(M,w,X,H,J,Z)}function x(M,w,X,H){g();const J=H.attributes,Z=X.getAttributes(),K=w.defaultAttributeValues;for(const Q in Z){const V=Z[Q];if(V.location>=0){let ct=J[Q];if(ct===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor)),ct!==void 0){const ht=ct.normalized,vt=ct.itemSize,Dt=t.get(ct);if(Dt===void 0)continue;const jt=Dt.buffer,j=Dt.type,rt=Dt.bytesPerElement,gt=j===i.INT||j===i.UNSIGNED_INT||ct.gpuType===wo;if(ct.isInterleavedBufferAttribute){const st=ct.data,At=st.stride,It=ct.offset;if(st.isInstancedInterleavedBuffer){for(let Rt=0;Rt<V.locationSize;Rt++)u(V.location+Rt,st.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Rt=0;Rt<V.locationSize;Rt++)h(V.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Rt=0;Rt<V.locationSize;Rt++)y(V.location+Rt,vt/V.locationSize,j,ht,At*rt,(It+vt/V.locationSize*Rt)*rt,gt)}else{if(ct.isInstancedBufferAttribute){for(let st=0;st<V.locationSize;st++)u(V.location+st,ct.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let st=0;st<V.locationSize;st++)h(V.location+st);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let st=0;st<V.locationSize;st++)y(V.location+st,vt/V.locationSize,j,ht,vt*rt,vt/V.locationSize*st*rt,gt)}}else if(K!==void 0){const ht=K[Q];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(V.location,ht);break;case 3:i.vertexAttrib3fv(V.location,ht);break;case 4:i.vertexAttrib4fv(V.location,ht);break;default:i.vertexAttrib1fv(V.location,ht)}}}}v()}function O(){I();for(const M in n){const w=n[M];for(const X in w){const H=w[X];for(const J in H)d(H[J].object),delete H[J];delete w[X]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const w=n[M.id];for(const X in w){const H=w[X];for(const J in H)d(H[J].object),delete H[J];delete w[X]}delete n[M.id]}function R(M){for(const w in n){const X=n[w];if(X[M.id]===void 0)continue;const H=X[M.id];for(const J in H)d(H[J].object),delete H[J];delete X[M.id]}}function I(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:h,disableUnusedAttributes:v}}function rf(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,p){p!==0&&(i.drawArraysInstanced(n,l,d,p),e.update(d,n,p))}function a(l,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,p);let m=0;for(let E=0;E<p;E++)m+=d[E];e.update(m,n,1)}function c(l,d,p,f){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let E=0;E<l.length;E++)o(l[E],d[E],f[E]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,f,0,p);let E=0;for(let g=0;g<p;g++)E+=d[g]*f[g];e.update(E,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function of(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Je&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==En&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mn&&!I)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const p=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=E>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:E,maxTextureSize:g,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:O,maxSamples:L}}function af(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Gn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=d(p,f,0)},this.setState=function(p,f,m){const E=p.clippingPlanes,g=p.clipIntersection,h=p.clipShadows,u=i.get(p);if(!s||E===null||E.length===0||r&&!h)r?d(null):l();else{const v=r?0:n,y=v*4;let x=u.clippingState||null;c.value=x,x=d(E,f,y,m);for(let O=0;O!==y;++O)x[O]=e[O];u.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,f,m,E){const g=p!==null?p.length:0;let h=null;if(g!==0){if(h=c.value,E!==!0||h===null){const u=m+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let y=0,x=m;y!==g;++y,x+=4)o.copy(p[y]).applyMatrix4(v,a),o.normal.toArray(h,x),h[x+3]=o.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,h}}function cf(i){let t=new WeakMap;function e(o,a){return a===Yr?o.mapping=vi:a===qr&&(o.mapping=xi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yr||a===qr)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Eh(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class zc extends Uc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const mi=4,Aa=[.125,.215,.35,.446,.526,.582],Wn=20,Mr=new zc,Ta=new Yt;let Ar=null,Tr=0,br=0,Rr=!1;const kn=(1+Math.sqrt(5))/2,li=1/kn,ba=[new P(-kn,li,0),new P(kn,li,0),new P(-li,0,kn),new P(li,0,kn),new P(0,kn,-li),new P(0,kn,li),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Ra{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ar=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=La(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ar,Tr,br),this._renderer.xr.enabled=Rr,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vi||t.mapping===xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ar=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),br=this._renderer.getActiveMipmapLevel(),Rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Yi,format:Je,colorSpace:bi,depthBuffer:!1},s=Ca(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ca(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lf(r)),this._blurMaterial=hf(r,t,e)}return s}_compileMaterial(t){const e=new Y(this._lodPlanes[0],t);this._renderer.compile(e,Mr)}_sceneToCubeUV(t,e,n,s){const a=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Ta),d.toneMapping=Ln,d.autoClear=!1;const m=new ce({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),E=new Y(new $,m);let g=!1;const h=t.background;h?h.isColor&&(m.color.copy(h),t.background=null,g=!0):(m.color.copy(Ta),g=!0);for(let u=0;u<6;u++){const v=u%3;v===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):v===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));const y=this._cubeSize;Es(s,v*y,u>2?y:0,y,y),d.setRenderTarget(s),g&&d.render(E,a),d.render(t,a)}E.geometry.dispose(),E.material.dispose(),d.toneMapping=f,d.autoClear=p,t.background=h}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===vi||t.mapping===xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wa()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=La());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Y(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Es(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Mr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ba[(s-r-1)%ba.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,p=new Y(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Wn-1),g=r/E,h=isFinite(r)?1+Math.floor(d*g):Wn;h>Wn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Wn}`);const u=[];let v=0;for(let R=0;R<Wn;++R){const I=R/g,T=Math.exp(-I*I/2);u.push(T),R===0?v+=T:R<h&&(v+=2*T)}for(let R=0;R<u.length;R++)u[R]=u[R]/v;f.envMap.value=t.texture,f.samples.value=h,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=E,f.mipInt.value=y-n;const x=this._sizeLods[s],O=3*x*(s>y-mi?s-y+mi:0),L=4*(this._cubeSize-x);Es(e,O,L,3*x,2*x),c.setRenderTarget(e),c.render(p,Mr)}}function lf(i){const t=[],e=[],n=[];let s=i;const r=i-mi+1+Aa.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-mi?c=Aa[o-i+mi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,p=1+l,f=[d,d,p,d,p,p,d,d,p,p,d,p],m=6,E=6,g=3,h=2,u=1,v=new Float32Array(g*E*m),y=new Float32Array(h*E*m),x=new Float32Array(u*E*m);for(let L=0;L<m;L++){const R=L%3*2/3-1,I=L>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];v.set(T,g*E*L),y.set(f,h*E*L);const M=[L,L,L,L,L,L];x.set(M,u*E*L)}const O=new Ue;O.setAttribute("position",new Qe(v,g)),O.setAttribute("uv",new Qe(y,h)),O.setAttribute("faceIndex",new Qe(x,u)),t.push(O),s>mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ca(i,t,e){const n=new Yn(i,t,e);return n.texture.mapping=qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hf(i,t,e){const n=new Float32Array(Wn),s=new P(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Wn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function La(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function wa(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function df(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Yr||c===qr,d=c===vi||c===xi;if(l||d){let p=t.get(a);const f=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ra(i)),p=l?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{const m=a.image;return l&&m&&m.height>0||d&&m&&s(m)?(e===null&&(e=new Ra(i)),p=l?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",r),p.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function uf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ff(i,t,e,n){const s={},r=new WeakMap;function o(p){const f=p.target;f.index!==null&&t.remove(f.index);for(const E in f.attributes)t.remove(f.attributes[E]);for(const E in f.morphAttributes){const g=f.morphAttributes[E];for(let h=0,u=g.length;h<u;h++)t.remove(g[h])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(p,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(p){const f=p.attributes;for(const E in f)t.update(f[E],i.ARRAY_BUFFER);const m=p.morphAttributes;for(const E in m){const g=m[E];for(let h=0,u=g.length;h<u;h++)t.update(g[h],i.ARRAY_BUFFER)}}function l(p){const f=[],m=p.index,E=p.attributes.position;let g=0;if(m!==null){const v=m.array;g=m.version;for(let y=0,x=v.length;y<x;y+=3){const O=v[y+0],L=v[y+1],R=v[y+2];f.push(O,L,L,R,R,O)}}else if(E!==void 0){const v=E.array;g=E.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const O=y+0,L=y+1,R=y+2;f.push(O,L,L,R,R,O)}}else return;const h=new(Rc(f)?Dc:Pc)(f,1);h.version=g;const u=r.get(p);u&&t.remove(u),r.set(p,h)}function d(p){const f=r.get(p);if(f){const m=p.index;m!==null&&f.version<m.version&&l(p)}else l(p);return r.get(p)}return{get:a,update:c,getWireframeAttribute:d}}function pf(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function l(f,m,E){E!==0&&(i.drawElementsInstanced(n,m,r,f*o,E),e.update(m,n,E))}function d(f,m,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,E);let h=0;for(let u=0;u<E;u++)h+=m[u];e.update(h,n,1)}function p(f,m,E,g){if(E===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<f.length;u++)l(f[u]/o,m[u],g[u]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,g,0,E);let u=0;for(let v=0;v<E;v++)u+=m[v]*g[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function mf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gf(i,t,e){const n=new WeakMap,s=new me;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==p){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const E=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;E===!0&&(x=1),g===!0&&(x=2),h===!0&&(x=3);let O=a.attributes.position.count*x,L=1;O>t.maxTextureSize&&(L=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const R=new Float32Array(O*L*4*p),I=new Lc(R,O,L,p);I.type=mn,I.needsUpdate=!0;const T=x*4;for(let w=0;w<p;w++){const X=u[w],H=v[w],J=y[w],Z=O*L*4*w;for(let K=0;K<X.count;K++){const Q=K*T;E===!0&&(s.fromBufferAttribute(X,K),R[Z+Q+0]=s.x,R[Z+Q+1]=s.y,R[Z+Q+2]=s.z,R[Z+Q+3]=0),g===!0&&(s.fromBufferAttribute(H,K),R[Z+Q+4]=s.x,R[Z+Q+5]=s.y,R[Z+Q+6]=s.z,R[Z+Q+7]=0),h===!0&&(s.fromBufferAttribute(J,K),R[Z+Q+8]=s.x,R[Z+Q+9]=s.y,R[Z+Q+10]=s.z,R[Z+Q+11]=J.itemSize===4?s.w:1)}}f={count:p,texture:I,size:new Wt(O,L)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let E=0;for(let h=0;h<l.length;h++)E+=l[h];const g=a.morphTargetsRelative?1:1-E;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _f(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,p=t.get(c,d);if(s.get(p)!==l&&(t.update(p),s.set(p,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return p}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Gc extends Oe{constructor(t,e,n,s,r,o,a,c,l,d=_i){if(d!==_i&&d!==Mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===_i&&(n=Kn),n===void 0&&d===Mi&&(n=yi),super(null,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ie,this.minFilter=c!==void 0?c:Ie,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const kc=new Oe,Ia=new Gc(1,1),Hc=new Lc,Wc=new nh,Vc=new Bc,Oa=[],Pa=[],Da=new Float32Array(16),Na=new Float32Array(9),Ua=new Float32Array(4);function Ci(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Oa[s];if(r===void 0&&(r=new Float32Array(s),Oa[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Js(i,t){let e=Pa[t];e===void 0&&(e=new Int32Array(t),Pa[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ef(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function vf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function xf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function yf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(Se(e,n))return;Ua.set(n),i.uniformMatrix2fv(this.addr,!1,Ua),ve(e,n)}}function Mf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(Se(e,n))return;Na.set(n),i.uniformMatrix3fv(this.addr,!1,Na),ve(e,n)}}function Af(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(Se(e,n))return;Da.set(n),i.uniformMatrix4fv(this.addr,!1,Da),ve(e,n)}}function Tf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function Rf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Cf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function Lf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function If(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Of(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Pf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ia.compareFunction=bc,r=Ia):r=kc,e.setTexture2D(t||r,s)}function Df(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wc,s)}function Nf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vc,s)}function Uf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hc,s)}function Bf(i){switch(i){case 5126:return Ef;case 35664:return Sf;case 35665:return vf;case 35666:return xf;case 35674:return yf;case 35675:return Mf;case 35676:return Af;case 5124:case 35670:return Tf;case 35667:case 35671:return bf;case 35668:case 35672:return Rf;case 35669:case 35673:return Cf;case 5125:return Lf;case 36294:return wf;case 36295:return If;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return Uf}}function Ff(i,t){i.uniform1fv(this.addr,t)}function zf(i,t){const e=Ci(t,this.size,2);i.uniform2fv(this.addr,e)}function Gf(i,t){const e=Ci(t,this.size,3);i.uniform3fv(this.addr,e)}function kf(i,t){const e=Ci(t,this.size,4);i.uniform4fv(this.addr,e)}function Hf(i,t){const e=Ci(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wf(i,t){const e=Ci(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vf(i,t){const e=Ci(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xf(i,t){i.uniform1iv(this.addr,t)}function Kf(i,t){i.uniform2iv(this.addr,t)}function Yf(i,t){i.uniform3iv(this.addr,t)}function qf(i,t){i.uniform4iv(this.addr,t)}function $f(i,t){i.uniform1uiv(this.addr,t)}function Zf(i,t){i.uniform2uiv(this.addr,t)}function jf(i,t){i.uniform3uiv(this.addr,t)}function Jf(i,t){i.uniform4uiv(this.addr,t)}function Qf(i,t,e){const n=this.cache,s=t.length,r=Js(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kc,r[o])}function tp(i,t,e){const n=this.cache,s=t.length,r=Js(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wc,r[o])}function ep(i,t,e){const n=this.cache,s=t.length,r=Js(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vc,r[o])}function np(i,t,e){const n=this.cache,s=t.length,r=Js(e,s);Se(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hc,r[o])}function ip(i){switch(i){case 5126:return Ff;case 35664:return zf;case 35665:return Gf;case 35666:return kf;case 35674:return Hf;case 35675:return Wf;case 35676:return Vf;case 5124:case 35670:return Xf;case 35667:case 35671:return Kf;case 35668:case 35672:return Yf;case 35669:case 35673:return qf;case 5125:return $f;case 36294:return Zf;case 36295:return jf;case 36296:return Jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return ep;case 36289:case 36303:case 36311:case 36292:return np}}class sp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bf(e.type)}}class rp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ip(e.type)}}class op{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function Ba(i,t){i.seq.push(t),i.map[t.id]=t}function ap(i,t,e){const n=i.name,s=n.length;for(Cr.lastIndex=0;;){const r=Cr.exec(n),o=Cr.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ba(e,l===void 0?new sp(a,i,t):new rp(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new op(a),Ba(e,p)),e=p}}}class Us{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ap(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Fa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cp=37297;let lp=0;function hp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const za=new Ht;function dp(i){Zt._getMatrix(za,Zt.workingColorSpace,i);const t=`mat3( ${za.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ga(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+hp(i.getShaderSource(t),o)}else return s}function up(i,t){const e=dp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fp(i,t){let e;switch(t){case Ll:e="Linear";break;case wl:e="Reinhard";break;case Il:e="Cineon";break;case Ol:e="ACESFilmic";break;case Dl:e="AgX";break;case Nl:e="Neutral";break;case Pl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ss=new P;function pp(){Zt.getLuminanceCoefficients(Ss);const i=Ss.x.toFixed(4),t=Ss.y.toFixed(4),e=Ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function gp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _p(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ki(i){return i!==""}function ka(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ha(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ep=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(i){return i.replace(Ep,vp)}const Sp=new Map;function vp(i,t){let e=Kt[t];if(e===void 0){const n=Sp.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bo(e)}const xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wa(i){return i.replace(xp,yp)}function yp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Va(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ap(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vi:case xi:t="ENVMAP_TYPE_CUBE";break;case qs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xi:t="ENVMAP_MODE_REFRACTION";break}return t}function bp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:t="ENVMAP_BLENDING_MULTIPLY";break;case Rl:t="ENVMAP_BLENDING_MIX";break;case Cl:t="ENVMAP_BLENDING_ADD";break}return t}function Rp(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cp(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Mp(e),l=Ap(e),d=Tp(e),p=bp(e),f=Rp(e),m=mp(e),E=gp(r),g=s.createProgram();let h,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(ki).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(ki).join(`
`),u.length>0&&(u+=`
`)):(h=[Va(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),u=[Va(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?fp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,up("linearToOutputTexel",e.outputColorSpace),pp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),o=bo(o),o=ka(o,e),o=Ha(o,e),a=bo(a),a=ka(a,e),a=Ha(a,e),o=Wa(o),a=Wa(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",e.glslVersion===ia?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ia?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=v+h+o,x=v+u+a,O=Fa(s,s.VERTEX_SHADER,y),L=Fa(s,s.FRAGMENT_SHADER,x);s.attachShader(g,O),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(w){if(i.debug.checkShaderErrors){const X=s.getProgramInfoLog(g).trim(),H=s.getShaderInfoLog(O).trim(),J=s.getShaderInfoLog(L).trim();let Z=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,O,L);else{const Q=Ga(s,O,"vertex"),V=Ga(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+X+`
`+Q+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||J==="")&&(K=!1);K&&(w.diagnostics={runnable:Z,programLog:X,vertexShader:{log:H,prefix:h},fragmentShader:{log:J,prefix:u}})}s.deleteShader(O),s.deleteShader(L),I=new Us(s,g),T=_p(s,g)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,cp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=O,this.fragmentShader=L,this}let Lp=0;class wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ip(t),e.set(t,n)),n}}class Ip{constructor(t){this.id=Lp++,this.code=t,this.usedTimes=0}}function Op(i,t,e,n,s,r,o){const a=new Ic,c=new wp,l=new Set,d=[],p=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function h(T,M,w,X,H){const J=X.fog,Z=H.geometry,K=T.isMeshStandardMaterial?X.environment:null,Q=(T.isMeshStandardMaterial?e:t).get(T.envMap||K),V=Q&&Q.mapping===qs?Q.image.height:null,ct=E[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));const ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=ht!==void 0?ht.length:0;let Dt=0;Z.morphAttributes.position!==void 0&&(Dt=1),Z.morphAttributes.normal!==void 0&&(Dt=2),Z.morphAttributes.color!==void 0&&(Dt=3);let jt,j,rt,gt;if(ct){const ee=en[ct];jt=ee.vertexShader,j=ee.fragmentShader}else jt=T.vertexShader,j=T.fragmentShader,c.update(T),rt=c.getVertexShaderID(T),gt=c.getFragmentShaderID(T);const st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),It=H.isInstancedMesh===!0,Rt=H.isBatchedMesh===!0,ne=!!T.map,wt=!!T.matcap,Ft=!!Q,D=!!T.aoMap,ge=!!T.lightMap,zt=!!T.bumpMap,Vt=!!T.normalMap,Ct=!!T.displacementMap,ie=!!T.emissiveMap,Lt=!!T.metalnessMap,C=!!T.roughnessMap,A=T.anisotropy>0,G=T.clearcoat>0,et=T.dispersion>0,it=T.iridescence>0,tt=T.sheen>0,Tt=T.transmission>0,ut=A&&!!T.anisotropyMap,_t=G&&!!T.clearcoatMap,$t=G&&!!T.clearcoatNormalMap,ot=G&&!!T.clearcoatRoughnessMap,Et=it&&!!T.iridescenceMap,Ot=it&&!!T.iridescenceThicknessMap,Nt=tt&&!!T.sheenColorMap,St=tt&&!!T.sheenRoughnessMap,qt=!!T.specularMap,Xt=!!T.specularColorMap,oe=!!T.specularIntensityMap,N=Tt&&!!T.transmissionMap,dt=Tt&&!!T.thicknessMap,q=!!T.gradientMap,nt=!!T.alphaMap,mt=T.alphaTest>0,ft=!!T.alphaHash,Gt=!!T.extensions;let fe=Ln;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=i.toneMapping);const Ae={shaderID:ct,shaderType:T.type,shaderName:T.name,vertexShader:jt,fragmentShader:j,defines:T.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Rt,batchingColor:Rt&&H._colorsTexture!==null,instancing:It,instancingColor:It&&H.instanceColor!==null,instancingMorph:It&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:bi,alphaToCoverage:!!T.alphaToCoverage,map:ne,matcap:wt,envMap:Ft,envMapMode:Ft&&Q.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:ge,bumpMap:zt,normalMap:Vt,displacementMap:f&&Ct,emissiveMap:ie,normalMapObjectSpace:Vt&&T.normalMapType===zl,normalMapTangentSpace:Vt&&T.normalMapType===Tc,metalnessMap:Lt,roughnessMap:C,anisotropy:A,anisotropyMap:ut,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:$t,clearcoatRoughnessMap:ot,dispersion:et,iridescence:it,iridescenceMap:Et,iridescenceThicknessMap:Ot,sheen:tt,sheenColorMap:Nt,sheenRoughnessMap:St,specularMap:qt,specularColorMap:Xt,specularIntensityMap:oe,transmission:Tt,transmissionMap:N,thicknessMap:dt,gradientMap:q,opaque:T.transparent===!1&&T.blending===gi&&T.alphaToCoverage===!1,alphaMap:nt,alphaTest:mt,alphaHash:ft,combine:T.combine,mapUv:ne&&g(T.map.channel),aoMapUv:D&&g(T.aoMap.channel),lightMapUv:ge&&g(T.lightMap.channel),bumpMapUv:zt&&g(T.bumpMap.channel),normalMapUv:Vt&&g(T.normalMap.channel),displacementMapUv:Ct&&g(T.displacementMap.channel),emissiveMapUv:ie&&g(T.emissiveMap.channel),metalnessMapUv:Lt&&g(T.metalnessMap.channel),roughnessMapUv:C&&g(T.roughnessMap.channel),anisotropyMapUv:ut&&g(T.anisotropyMap.channel),clearcoatMapUv:_t&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:$t&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:St&&g(T.sheenRoughnessMap.channel),specularMapUv:qt&&g(T.specularMap.channel),specularColorMapUv:Xt&&g(T.specularColorMap.channel),specularIntensityMapUv:oe&&g(T.specularIntensityMap.channel),transmissionMapUv:N&&g(T.transmissionMap.channel),thicknessMapUv:dt&&g(T.thicknessMap.channel),alphaMapUv:nt&&g(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Vt||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(ne||nt),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:p,reverseDepthBuffer:At,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:ne&&T.map.isVideoTexture===!0&&Zt.getTransfer(T.map.colorSpace)===se,decodeVideoTextureEmissive:ie&&T.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(T.emissiveMap.colorSpace)===se,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pn,flipSided:T.side===Ne,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Gt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&T.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function u(T){const M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(const w in T.defines)M.push(w),M.push(T.defines[w]);return T.isRawShaderMaterial===!1&&(v(M,T),y(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function v(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function y(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const M=E[T.type];let w;if(M){const X=en[M];w=ph.clone(X.uniforms)}else w=T.uniforms;return w}function O(T,M){let w;for(let X=0,H=d.length;X<H;X++){const J=d[X];if(J.cacheKey===M){w=J,++w.usedTimes;break}}return w===void 0&&(w=new Cp(i,M,T,r),d.push(w)),w}function L(T){if(--T.usedTimes===0){const M=d.indexOf(T);d[M]=d[d.length-1],d.pop(),T.destroy()}}function R(T){c.remove(T)}function I(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:x,acquireProgram:O,releaseProgram:L,releaseShaderCache:R,programs:d,dispose:I}}function Pp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xa(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ka(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p,f,m,E,g,h){let u=i[t];return u===void 0?(u={id:p.id,object:p,geometry:f,material:m,groupOrder:E,renderOrder:p.renderOrder,z:g,group:h},i[t]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=m,u.groupOrder=E,u.renderOrder=p.renderOrder,u.z=g,u.group=h),t++,u}function a(p,f,m,E,g,h){const u=o(p,f,m,E,g,h);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(p,f,m,E,g,h){const u=o(p,f,m,E,g,h);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(p,f){e.length>1&&e.sort(p||Dp),n.length>1&&n.sort(f||Xa),s.length>1&&s.sort(f||Xa)}function d(){for(let p=t,f=i.length;p<f;p++){const m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function Np(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ka,i.set(n,[o])):s>=r.length?(o=new Ka,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Up(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Yt};break;case"SpotLight":e={position:new P,direction:new P,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Bp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fp=0;function zp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gp(i){const t=new Up,e=Bp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new de,o=new de;function a(l){let d=0,p=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,E=0,g=0,h=0,u=0,v=0,y=0,x=0,O=0,L=0,R=0;l.sort(zp);for(let T=0,M=l.length;T<M;T++){const w=l[T],X=w.color,H=w.intensity,J=w.distance,Z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=X.r*H,p+=X.g*H,f+=X.b*H;else if(w.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(w.sh.coefficients[K],H);R++}else if(w.isDirectionalLight){const K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const Q=w.shadow,V=e.get(w);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=w.shadow.matrix,v++}n.directional[m]=K,m++}else if(w.isSpotLight){const K=t.get(w);K.position.setFromMatrixPosition(w.matrixWorld),K.color.copy(X).multiplyScalar(H),K.distance=J,K.coneCos=Math.cos(w.angle),K.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),K.decay=w.decay,n.spot[g]=K;const Q=w.shadow;if(w.map&&(n.spotLightMap[O]=w.map,O++,Q.updateMatrices(w),w.castShadow&&L++),n.spotLightMatrix[g]=Q.matrix,w.castShadow){const V=e.get(w);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=Z,x++}g++}else if(w.isRectAreaLight){const K=t.get(w);K.color.copy(X).multiplyScalar(H),K.halfWidth.set(w.width*.5,0,0),K.halfHeight.set(0,w.height*.5,0),n.rectArea[h]=K,h++}else if(w.isPointLight){const K=t.get(w);if(K.color.copy(w.color).multiplyScalar(w.intensity),K.distance=w.distance,K.decay=w.decay,w.castShadow){const Q=w.shadow,V=e.get(w);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[E]=V,n.pointShadowMap[E]=Z,n.pointShadowMatrix[E]=w.shadow.matrix,y++}n.point[E]=K,E++}else if(w.isHemisphereLight){const K=t.get(w);K.skyColor.copy(w.color).multiplyScalar(H),K.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[u]=K,u++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==m||I.pointLength!==E||I.spotLength!==g||I.rectAreaLength!==h||I.hemiLength!==u||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==O||I.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=h,n.point.length=E,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+O-L,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,I.directionalLength=m,I.pointLength=E,I.spotLength=g,I.rectAreaLength=h,I.hemiLength=u,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=O,I.numLightProbes=R,n.version=Fp++)}function c(l,d){let p=0,f=0,m=0,E=0,g=0;const h=d.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){const y=l[u];if(y.isDirectionalLight){const x=n.directional[p];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(h),p++}else if(y.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(h),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(h),m++}else if(y.isRectAreaLight){const x=n.rectArea[E];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(h),o.identity(),r.copy(y.matrixWorld),r.premultiply(h),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),E++}else if(y.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(h),f++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(h),g++}}}return{setup:a,setupView:c,state:n}}function Ya(i){const t=new Gp(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function kp(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ya(i),t.set(s,[a])):r>=o.length?(a=new Ya(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Hp extends qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Bl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wp extends qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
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
}`;function Kp(i,t,e){let n=new Uo;const s=new Wt,r=new Wt,o=new me,a=new Hp({depthPacking:Fl}),c=new Wp,l={},d=e.maxTextureSize,p={[In]:Ne,[Ne]:In,[pn]:pn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Vp,fragmentShader:Xp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const E=new Ue;E.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Y(E,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let u=this.type;this.render=function(L,R,I){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||L.length===0)return;const T=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Cn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const H=u!==fn&&this.type===fn,J=u===fn&&this.type!==fn;for(let Z=0,K=L.length;Z<K;Z++){const Q=L[Z],V=Q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ct=V.getFrameExtents();if(s.multiply(ct),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ct.x),s.x=r.x*ct.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ct.y),s.y=r.y*ct.y,V.mapSize.y=r.y)),V.map===null||H===!0||J===!0){const vt=this.type!==fn?{minFilter:Ie,magFilter:Ie}:{};V.map!==null&&V.map.dispose(),V.map=new Yn(s.x,s.y,vt),V.map.texture.name=Q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ht=V.getViewportCount();for(let vt=0;vt<ht;vt++){const Dt=V.getViewport(vt);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),X.viewport(o),V.updateMatrices(Q,vt),n=V.getFrustum(),x(R,I,V.camera,Q,this.type)}V.isPointLightShadow!==!0&&this.type===fn&&v(V,I),V.needsUpdate=!1}u=this.type,h.needsUpdate=!1,i.setRenderTarget(T,M,w)};function v(L,R){const I=t.update(g);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Yn(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(R,null,I,f,g,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(R,null,I,m,g,null)}function y(L,R,I,T){let M=null;const w=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(w!==void 0)M=w;else if(M=I.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const X=M.uuid,H=R.uuid;let J=l[X];J===void 0&&(J={},l[X]=J);let Z=J[H];Z===void 0&&(Z=M.clone(),J[H]=Z,R.addEventListener("dispose",O)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,T===fn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:p[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=i.properties.get(M);X.light=I}return M}function x(L,R,I,T,M){if(L.visible===!1)return;if(L.layers.test(R.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===fn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);const H=t.update(L),J=L.material;if(Array.isArray(J)){const Z=H.groups;for(let K=0,Q=Z.length;K<Q;K++){const V=Z[K],ct=J[V.materialIndex];if(ct&&ct.visible){const ht=y(L,ct,T,M);L.onBeforeShadow(i,L,R,I,H,ht,V),i.renderBufferDirect(I,null,H,ht,L,V),L.onAfterShadow(i,L,R,I,H,ht,V)}}}else if(J.visible){const Z=y(L,J,T,M);L.onBeforeShadow(i,L,R,I,H,Z,null),i.renderBufferDirect(I,null,H,Z,L,null),L.onAfterShadow(i,L,R,I,H,Z,null)}}const X=L.children;for(let H=0,J=X.length;H<J;H++)x(X[H],R,I,T,M)}function O(L){L.target.removeEventListener("dispose",O);for(const I in l){const T=l[I],M=L.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}const Yp={[Gr]:kr,[Hr]:Xr,[Wr]:Kr,[Si]:Vr,[kr]:Gr,[Xr]:Hr,[Kr]:Wr,[Vr]:Si};function qp(i,t){function e(){let N=!1;const dt=new me;let q=null;const nt=new me(0,0,0,0);return{setMask:function(mt){q!==mt&&!N&&(i.colorMask(mt,mt,mt,mt),q=mt)},setLocked:function(mt){N=mt},setClear:function(mt,ft,Gt,fe,Ae){Ae===!0&&(mt*=fe,ft*=fe,Gt*=fe),dt.set(mt,ft,Gt,fe),nt.equals(dt)===!1&&(i.clearColor(mt,ft,Gt,fe),nt.copy(dt))},reset:function(){N=!1,q=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,q=null,nt=null,mt=null;return{setReversed:function(ft){if(dt!==ft){const Gt=t.get("EXT_clip_control");dt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const fe=mt;mt=null,this.setClear(fe)}dt=ft},getReversed:function(){return dt},setTest:function(ft){ft?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!N&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(dt&&(ft=Yp[ft]),nt!==ft){switch(ft){case Gr:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case Si:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ft}},setLocked:function(ft){N=ft},setClear:function(ft){mt!==ft&&(dt&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){N=!1,q=null,nt=null,mt=null,dt=!1}}}function s(){let N=!1,dt=null,q=null,nt=null,mt=null,ft=null,Gt=null,fe=null,Ae=null;return{setTest:function(ee){N||(ee?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(ee){dt!==ee&&!N&&(i.stencilMask(ee),dt=ee)},setFunc:function(ee,Ye,on){(q!==ee||nt!==Ye||mt!==on)&&(i.stencilFunc(ee,Ye,on),q=ee,nt=Ye,mt=on)},setOp:function(ee,Ye,on){(ft!==ee||Gt!==Ye||fe!==on)&&(i.stencilOp(ee,Ye,on),ft=ee,Gt=Ye,fe=on)},setLocked:function(ee){N=ee},setClear:function(ee){Ae!==ee&&(i.clearStencil(ee),Ae=ee)},reset:function(){N=!1,dt=null,q=null,nt=null,mt=null,ft=null,Gt=null,fe=null,Ae=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let d={},p={},f=new WeakMap,m=[],E=null,g=!1,h=null,u=null,v=null,y=null,x=null,O=null,L=null,R=new Yt(0,0,0),I=0,T=!1,M=null,w=null,X=null,H=null,J=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(V)[1]),K=Q>=1):V.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),K=Q>=2);let ct=null,ht={};const vt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),jt=new me().fromArray(vt),j=new me().fromArray(Dt);function rt(N,dt,q,nt){const mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(N,ft),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<q;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(dt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}const gt={};gt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Si),zt(!1),Vt(Jo),st(i.CULL_FACE),D(Cn);function st(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function At(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function It(N,dt){return p[N]!==dt?(i.bindFramebuffer(N,dt),p[N]=dt,N===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Rt(N,dt){let q=m,nt=!1;if(N){q=f.get(dt),q===void 0&&(q=[],f.set(dt,q));const mt=N.textures;if(q.length!==mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Gt=mt.length;ft<Gt;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=mt.length,nt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,nt=!0);nt&&i.drawBuffers(q)}function ne(N){return E!==N?(i.useProgram(N),E=N,!0):!1}const wt={[Hn]:i.FUNC_ADD,[hl]:i.FUNC_SUBTRACT,[dl]:i.FUNC_REVERSE_SUBTRACT};wt[ul]=i.MIN,wt[fl]=i.MAX;const Ft={[pl]:i.ZERO,[ml]:i.ONE,[gl]:i.SRC_COLOR,[Fr]:i.SRC_ALPHA,[yl]:i.SRC_ALPHA_SATURATE,[vl]:i.DST_COLOR,[El]:i.DST_ALPHA,[_l]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[xl]:i.ONE_MINUS_DST_COLOR,[Sl]:i.ONE_MINUS_DST_ALPHA,[Ml]:i.CONSTANT_COLOR,[Al]:i.ONE_MINUS_CONSTANT_COLOR,[Tl]:i.CONSTANT_ALPHA,[bl]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,dt,q,nt,mt,ft,Gt,fe,Ae,ee){if(N===Cn){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(st(i.BLEND),g=!0),N!==ll){if(N!==h||ee!==T){if((u!==Hn||x!==Hn)&&(i.blendEquation(i.FUNC_ADD),u=Hn,x=Hn),ee)switch(N){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ea:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ea:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,O=null,L=null,R.set(0,0,0),I=0,h=N,T=ee}return}mt=mt||dt,ft=ft||q,Gt=Gt||nt,(dt!==u||mt!==x)&&(i.blendEquationSeparate(wt[dt],wt[mt]),u=dt,x=mt),(q!==v||nt!==y||ft!==O||Gt!==L)&&(i.blendFuncSeparate(Ft[q],Ft[nt],Ft[ft],Ft[Gt]),v=q,y=nt,O=ft,L=Gt),(fe.equals(R)===!1||Ae!==I)&&(i.blendColor(fe.r,fe.g,fe.b,Ae),R.copy(fe),I=Ae),h=N,T=!1}function ge(N,dt){N.side===pn?At(i.CULL_FACE):st(i.CULL_FACE);let q=N.side===Ne;dt&&(q=!q),zt(q),N.blending===gi&&N.transparent===!1?D(Cn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function Vt(N){N!==ol?(st(i.CULL_FACE),N!==w&&(N===Jo?i.cullFace(i.BACK):N===al?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),w=N}function Ct(N){N!==X&&(K&&i.lineWidth(N),X=N)}function ie(N,dt,q){N?(st(i.POLYGON_OFFSET_FILL),(H!==dt||J!==q)&&(i.polygonOffset(dt,q),H=dt,J=q)):At(i.POLYGON_OFFSET_FILL)}function Lt(N){N?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+Z-1),ct!==N&&(i.activeTexture(N),ct=N)}function A(N,dt,q){q===void 0&&(ct===null?q=i.TEXTURE0+Z-1:q=ct);let nt=ht[q];nt===void 0&&(nt={type:void 0,texture:void 0},ht[q]=nt),(nt.type!==N||nt.texture!==dt)&&(ct!==q&&(i.activeTexture(q),ct=q),i.bindTexture(N,dt||gt[N]),nt.type=N,nt.texture=dt)}function G(){const N=ht[ct];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){jt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),jt.copy(N))}function St(N){j.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function qt(N,dt){let q=l.get(dt);q===void 0&&(q=new WeakMap,l.set(dt,q));let nt=q.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(dt,N.name),q.set(N,nt))}function Xt(N,dt){const nt=l.get(dt).get(N);c.get(dt)!==nt&&(i.uniformBlockBinding(dt,nt,N.__bindingPointIndex),c.set(dt,nt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ct=null,ht={},p={},f=new WeakMap,m=[],E=null,g=!1,h=null,u=null,v=null,y=null,x=null,O=null,L=null,R=new Yt(0,0,0),I=0,T=!1,M=null,w=null,X=null,H=null,J=null,jt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:It,drawBuffers:Rt,useProgram:ne,setBlending:D,setMaterial:ge,setFlipSided:zt,setCullFace:Vt,setLineWidth:Ct,setPolygonOffset:ie,setScissorTest:Lt,activeTexture:C,bindTexture:A,unbindTexture:G,compressedTexImage2D:et,compressedTexImage3D:it,texImage2D:Et,texImage3D:Ot,updateUBOMapping:qt,uniformBlockBinding:Xt,texStorage2D:$t,texStorage3D:ot,texSubImage2D:tt,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Nt,viewport:St,reset:oe}}function qa(i,t,e,n){const s=$p(n);switch(e){case Ec:return i*t;case vc:return i*t;case xc:return i*t*2;case yc:return i*t/s.components*s.byteLength;case Po:return i*t/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case Do:return i*t*2/s.components*s.byteLength;case Sc:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case No:return i*t*4/s.components*s.byteLength;case ws:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Os:case Ps:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:case to:return Math.max(i,16)*Math.max(t,8)/4;case jr:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ds:case So:case vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ac:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case En:case mc:return{byteLength:1,components:1};case Xi:case gc:case Yi:return{byteLength:2,components:1};case Io:case Oo:return{byteLength:2,components:4};case Kn:case wo:case mn:return{byteLength:4,components:1};case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zp(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,d=new WeakMap;let p;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(C,A){return m?new OffscreenCanvas(C,A):Hs("canvas")}function g(C,A,G){let et=1;const it=Lt(C);if((it.width>G||it.height>G)&&(et=G/Math.max(it.width,it.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const tt=Math.floor(et*it.width),Tt=Math.floor(et*it.height);p===void 0&&(p=E(tt,Tt));const ut=A?E(tt,Tt):p;return ut.width=tt,ut.height=Tt,ut.getContext("2d").drawImage(C,0,0,tt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+tt+"x"+Tt+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function h(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,A,G,et,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=A;if(A===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8)),A===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),A===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8)),A===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),A===i.RGBA){const Tt=it?$s:Zt.getTransfer(et);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=Tt===se?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,A){let G;return C?A===null||A===Kn||A===yi?G=i.DEPTH24_STENCIL8:A===mn?G=i.DEPTH32F_STENCIL8:A===Xi&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Kn||A===yi?G=i.DEPTH_COMPONENT24:A===mn?G=i.DEPTH_COMPONENT32F:A===Xi&&(G=i.DEPTH_COMPONENT16),G}function O(C,A){return h(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ie&&C.minFilter!==sn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function L(C){const A=C.target;A.removeEventListener("dispose",L),I(A),A.isVideoTexture&&d.delete(A)}function R(C){const A=C.target;A.removeEventListener("dispose",R),M(A)}function I(C){const A=n.get(C);if(A.__webglInit===void 0)return;const G=C.source,et=f.get(G);if(et){const it=et[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(C),Object.keys(et).length===0&&f.delete(G)}n.remove(C)}function T(C){const A=n.get(C);i.deleteTexture(A.__webglTexture);const G=C.source,et=f.get(G);delete et[A.__cacheKey],o.memory.textures--}function M(C){const A=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let it=0;it<A.__webglFramebuffer[et].length;it++)i.deleteFramebuffer(A.__webglFramebuffer[et][it]);else i.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)i.deleteFramebuffer(A.__webglFramebuffer[et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const G=C.textures;for(let et=0,it=G.length;et<it;et++){const tt=n.get(G[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(G[et])}n.remove(C)}let w=0;function X(){w=0}function H(){const C=w;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),w+=1,C}function J(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function Z(C,A){const G=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){const et=C.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,A);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+A)}function K(C,A){const G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+A)}function Q(C,A){const G=n.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,A);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+A)}function V(C,A){const G=n.get(C);if(C.version>0&&G.__version!==C.version){rt(G,C,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+A)}const ct={[$r]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},ht={[Ie]:i.NEAREST,[Ul]:i.NEAREST_MIPMAP_NEAREST,[Qi]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[er]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},vt={[Gl]:i.NEVER,[Kl]:i.ALWAYS,[kl]:i.LESS,[bc]:i.LEQUAL,[Hl]:i.EQUAL,[Xl]:i.GEQUAL,[Wl]:i.GREATER,[Vl]:i.NOTEQUAL};function Dt(C,A){if(A.type===mn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===sn||A.magFilter===er||A.magFilter===Qi||A.magFilter===Xn||A.minFilter===sn||A.minFilter===er||A.minFilter===Qi||A.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ct[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ct[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ct[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ie||A.minFilter!==Qi&&A.minFilter!==Xn||A.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function jt(C,A){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",L));const et=A.source;let it=f.get(et);it===void 0&&(it={},f.set(et,it));const tt=J(A);if(tt!==C.__cacheKey){it[tt]===void 0&&(it[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[tt].usedTimes++;const Tt=it[C.__cacheKey];Tt!==void 0&&(it[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&T(A)),C.__cacheKey=tt,C.__webglTexture=it[tt].texture}return G}function j(C,A,G){let et=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=i.TEXTURE_3D);const it=jt(C,A),tt=A.source;e.bindTexture(et,C.__webglTexture,i.TEXTURE0+G);const Tt=n.get(tt);if(tt.version!==Tt.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const ut=Zt.getPrimaries(Zt.workingColorSpace),_t=A.colorSpace===Rn?null:Zt.getPrimaries(A.colorSpace),$t=A.colorSpace===Rn||ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ot=g(A.image,!1,s.maxTextureSize);ot=ie(A,ot);const Et=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type);let Nt=y(A.internalFormat,Et,Ot,A.colorSpace,A.isVideoTexture);Dt(et,A);let St;const qt=A.mipmaps,Xt=A.isVideoTexture!==!0,oe=Tt.__version===void 0||it===!0,N=tt.dataReady,dt=O(A,ot);if(A.isDepthTexture)Nt=x(A.format===Mi,A.type),oe&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,Et,Ot,null));else if(A.isDataTexture)if(qt.length>0){Xt&&oe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,qt[0].width,qt[0].height);for(let q=0,nt=qt.length;q<nt;q++)St=qt[q],Xt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,St.width,St.height,Et,Ot,St.data):e.texImage2D(i.TEXTURE_2D,q,Nt,St.width,St.height,0,Et,Ot,St.data);A.generateMipmaps=!1}else Xt?(oe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,ot.width,ot.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Et,Ot,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,Et,Ot,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Xt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,qt[0].width,qt[0].height,ot.depth);for(let q=0,nt=qt.length;q<nt;q++)if(St=qt[q],A.format!==Je)if(Et!==null)if(Xt){if(N)if(A.layerUpdates.size>0){const mt=qa(St.width,St.height,A.format,A.type);for(const ft of A.layerUpdates){const Gt=St.data.subarray(ft*mt/St.data.BYTES_PER_ELEMENT,(ft+1)*mt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ft,St.width,St.height,1,Et,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,ot.depth,Et,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Nt,St.width,St.height,ot.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,ot.depth,Et,Ot,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Nt,St.width,St.height,ot.depth,0,Et,Ot,St.data)}else{Xt&&oe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,qt[0].width,qt[0].height);for(let q=0,nt=qt.length;q<nt;q++)St=qt[q],A.format!==Je?Et!==null?Xt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,St.width,St.height,Et,St.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Nt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,St.width,St.height,Et,Ot,St.data):e.texImage2D(i.TEXTURE_2D,q,Nt,St.width,St.height,0,Et,Ot,St.data)}else if(A.isDataArrayTexture)if(Xt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,ot.width,ot.height,ot.depth),N)if(A.layerUpdates.size>0){const q=qa(ot.width,ot.height,A.format,A.type);for(const nt of A.layerUpdates){const mt=ot.data.subarray(nt*q/ot.data.BYTES_PER_ELEMENT,(nt+1)*q/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,Et,Ot,mt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Et,Ot,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,Et,Ot,ot.data);else if(A.isData3DTexture)Xt?(oe&&e.texStorage3D(i.TEXTURE_3D,dt,Nt,ot.width,ot.height,ot.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Et,Ot,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,Et,Ot,ot.data);else if(A.isFramebufferTexture){if(oe)if(Xt)e.texStorage2D(i.TEXTURE_2D,dt,Nt,ot.width,ot.height);else{let q=ot.width,nt=ot.height;for(let mt=0;mt<dt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Nt,q,nt,0,Et,Ot,null),q>>=1,nt>>=1}}else if(qt.length>0){if(Xt&&oe){const q=Lt(qt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Nt,q.width,q.height)}for(let q=0,nt=qt.length;q<nt;q++)St=qt[q],Xt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Et,Ot,St):e.texImage2D(i.TEXTURE_2D,q,Nt,Et,Ot,St);A.generateMipmaps=!1}else if(Xt){if(oe){const q=Lt(ot);e.texStorage2D(i.TEXTURE_2D,dt,Nt,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ot,ot)}else e.texImage2D(i.TEXTURE_2D,0,Nt,Et,Ot,ot);h(A)&&u(et),Tt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function rt(C,A,G){if(A.image.length!==6)return;const et=jt(C,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);const tt=n.get(it);if(it.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const Tt=Zt.getPrimaries(Zt.workingColorSpace),ut=A.colorSpace===Rn?null:Zt.getPrimaries(A.colorSpace),_t=A.colorSpace===Rn||Tt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const $t=A.isCompressedTexture||A.image[0].isCompressedTexture,ot=A.image[0]&&A.image[0].isDataTexture,Et=[];for(let nt=0;nt<6;nt++)!$t&&!ot?Et[nt]=g(A.image[nt],!0,s.maxCubemapSize):Et[nt]=ot?A.image[nt].image:A.image[nt],Et[nt]=ie(A,Et[nt]);const Ot=Et[0],Nt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),qt=y(A.internalFormat,Nt,St,A.colorSpace),Xt=A.isVideoTexture!==!0,oe=tt.__version===void 0||et===!0,N=it.dataReady;let dt=O(A,Ot);Dt(i.TEXTURE_CUBE_MAP,A);let q;if($t){Xt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,qt,Ot.width,Ot.height);for(let nt=0;nt<6;nt++){q=Et[nt].mipmaps;for(let mt=0;mt<q.length;mt++){const ft=q[mt];A.format!==Je?Nt!==null?Xt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,qt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,0,0,ft.width,ft.height,Nt,St,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt,qt,ft.width,ft.height,0,Nt,St,ft.data)}}}else{if(q=A.mipmaps,Xt&&oe){q.length>0&&dt++;const nt=Lt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,qt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et[nt].width,Et[nt].height,Nt,St,Et[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,qt,Et[nt].width,Et[nt].height,0,Nt,St,Et[nt].data);for(let mt=0;mt<q.length;mt++){const Gt=q[mt].image[nt].image;Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,Gt.width,Gt.height,Nt,St,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,qt,Gt.width,Gt.height,0,Nt,St,Gt.data)}}else{Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,St,Et[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,qt,Nt,St,Et[nt]);for(let mt=0;mt<q.length;mt++){const ft=q[mt];Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,0,0,Nt,St,ft.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,mt+1,qt,Nt,St,ft.image[nt])}}}h(A)&&u(i.TEXTURE_CUBE_MAP),tt.__version=it.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function gt(C,A,G,et,it,tt){const Tt=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),_t=y(G.internalFormat,Tt,ut,G.colorSpace),$t=n.get(A),ot=n.get(G);if(ot.__renderTarget=A,!$t.__hasExternalTextures){const Et=Math.max(1,A.width>>tt),Ot=Math.max(1,A.height>>tt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,tt,_t,Et,Ot,A.depth,0,Tt,ut,null):e.texImage2D(it,tt,_t,Et,Ot,0,Tt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,it,ot.__webglTexture,0,zt(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,it,ot.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(C,A,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){const et=A.depthTexture,it=et&&et.isDepthTexture?et.type:null,tt=x(A.stencilBuffer,it),Tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=zt(A);Vt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,tt,A.width,A.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,C)}else{const et=A.textures;for(let it=0;it<et.length;it++){const tt=et[it],Tt=r.convert(tt.format,tt.colorSpace),ut=r.convert(tt.type),_t=y(tt.internalFormat,Tt,ut,tt.colorSpace),$t=zt(A);G&&Vt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,_t,A.width,A.height):Vt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z(A.depthTexture,0);const it=et.__webglTexture,tt=zt(A);if(A.depthTexture.format===_i)Vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(A.depthTexture.format===Mi)Vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function It(C){const A=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const et=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){const it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",it)};et.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=et}if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");At(A.__webglFramebuffer,C)}else if(G){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=i.createRenderbuffer(),st(A.__webglDepthbuffer[et],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),st(A.__webglDepthbuffer,C,!1);else{const et=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,A,G){const et=n.get(C);A!==void 0&&gt(et.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&It(C)}function ne(C){const A=C.texture,G=n.get(C),et=n.get(A);C.addEventListener("dispose",R);const it=C.textures,tt=C.isWebGLCubeRenderTarget===!0,Tt=it.length>1;if(Tt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=A.version,o.memory.textures++),tt){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let _t=0;_t<A.mipmaps.length;_t++)G.__webglFramebuffer[ut][_t]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ut=0,_t=it.length;ut<_t;ut++){const $t=n.get(it[ut]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Vt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){const _t=it[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);const $t=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),Et=y(_t.internalFormat,$t,ot,_t.colorSpace,C.isXRRenderTarget===!0),Ot=zt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Et,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),st(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)gt(G.__webglFramebuffer[ut][_t],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else gt(G.__webglFramebuffer[ut],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);h(A)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,_t=it.length;ut<_t;ut++){const $t=it[ut],ot=n.get($t);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Dt(i.TEXTURE_2D,$t),gt(G.__webglFramebuffer,C,$t,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),h($t)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,et.__webglTexture),Dt(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let _t=0;_t<A.mipmaps.length;_t++)gt(G.__webglFramebuffer[_t],C,A,i.COLOR_ATTACHMENT0,ut,_t);else gt(G.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,ut,0);h(A)&&u(ut),e.unbindTexture()}C.depthBuffer&&It(C)}function wt(C){const A=C.textures;for(let G=0,et=A.length;G<et;G++){const it=A[G];if(h(it)){const tt=v(C),Tt=n.get(it).__webglTexture;e.bindTexture(tt,Tt),u(tt),e.unbindTexture()}}}const Ft=[],D=[];function ge(C){if(C.samples>0){if(Vt(C)===!1){const A=C.textures,G=C.width,et=C.height;let it=i.COLOR_BUFFER_BIT;const tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(C),ut=A.length>1;if(ut)for(let _t=0;_t<A.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let _t=0;_t<A.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const $t=n.get(A[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,it,i.NEAREST),c===!0&&(Ft.length=0,D.length=0,Ft.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ft.push(tt),D.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<A.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[_t]);const $t=n.get(A[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function zt(C){return Math.min(s.maxSamples,C.samples)}function Vt(C){const A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(C){const A=o.render.frame;d.get(C)!==A&&(d.set(C,A),C.update())}function ie(C,A){const G=C.colorSpace,et=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==bi&&G!==Rn&&(Zt.getTransfer(G)===se?(et!==Je||it!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=V,this.rebindTextures=Rt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function jp(i,t){function e(n,s=Rn){let r;const o=Zt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===Xi)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Sc)return i.RGB;if(n===Je)return i.RGBA;if(n===vc)return i.LUMINANCE;if(n===xc)return i.LUMINANCE_ALPHA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===Mc)return i.RG;if(n===Do)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===ws||n===Is||n===Os||n===Ps)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===Jr||n===Qr||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===ro||n===oo||n===ao||n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===Eo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ao)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ds||n===So||n===vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ds)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===xo||n===yo||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ds)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Jp extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Bt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const h=e.getJointPose(g,n),u=this._getHandJoint(l,g);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}const d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,E=.005;l.inputState.pinching&&f>m+E?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-E&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,em=`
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

}`;class nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Oe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:tm,fragmentShader:em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y(new js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class im extends Ri{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,p=null,f=null,m=null,E=null;const g=new nm,h=e.getContextAttributes();let u=null,v=null;const y=[],x=[],O=new Wt;let L=null;const R=new Ge;R.viewport=new me;const I=new Ge;I.viewport=new me;const T=[R,I],M=new Jp;let w=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=y[j];return rt===void 0&&(rt=new Lr,y[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=y[j];return rt===void 0&&(rt=new Lr,y[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=y[j];return rt===void 0&&(rt=new Lr,y[j]=rt),rt.getHandSpace()};function H(j){const rt=x.indexOf(j.inputSource);if(rt===-1)return;const gt=y[rt];gt!==void 0&&(gt.update(j.inputSource,j.frame,l||o),gt.dispatchEvent({type:j.type,data:j.inputSource}))}function J(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<y.length;j++){const rt=x[j];rt!==null&&(x[j]=null,y[j].disconnect(rt))}w=null,X=null,g.reset(),t.setRenderTarget(u),m=null,f=null,p=null,s=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",J),s.addEventListener("inputsourceschange",Z),h.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){const rt={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Yn(m.framebufferWidth,m.framebufferHeight,{format:Je,type:En,colorSpace:t.outputColorSpace,stencilBuffer:h.stencil})}else{let rt=null,gt=null,st=null;h.depth&&(st=h.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=h.stencil?Mi:_i,gt=h.stencil?yi:Kn);const At={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};p=new XRWebGLBinding(s,e),f=p.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Yn(f.textureWidth,f.textureHeight,{format:Je,type:En,depthTexture:new Gc(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:h.stencil,colorSpace:t.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(j){for(let rt=0;rt<j.removed.length;rt++){const gt=j.removed[rt],st=x.indexOf(gt);st>=0&&(x[st]=null,y[st].disconnect(gt))}for(let rt=0;rt<j.added.length;rt++){const gt=j.added[rt];let st=x.indexOf(gt);if(st===-1){for(let It=0;It<y.length;It++)if(It>=x.length){x.push(gt),st=It;break}else if(x[It]===null){x[It]=gt,st=It;break}if(st===-1)break}const At=y[st];At&&At.connect(gt)}}const K=new P,Q=new P;function V(j,rt,gt){K.setFromMatrixPosition(rt.matrixWorld),Q.setFromMatrixPosition(gt.matrixWorld);const st=K.distanceTo(Q),At=rt.projectionMatrix.elements,It=gt.projectionMatrix.elements,Rt=At[14]/(At[10]-1),ne=At[14]/(At[10]+1),wt=(At[9]+1)/At[5],Ft=(At[9]-1)/At[5],D=(At[8]-1)/At[0],ge=(It[8]+1)/It[0],zt=Rt*D,Vt=Rt*ge,Ct=st/(-D+ge),ie=Ct*-D;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ie),j.translateZ(Ct),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),At[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Lt=Rt+Ct,C=ne+Ct,A=zt-ie,G=Vt+(st-ie),et=wt*ne/C*Lt,it=Ft*ne/C*Lt;j.projectionMatrix.makePerspective(A,G,et,it,Lt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ct(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,gt=j.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),M.near=I.near=R.near=rt,M.far=I.far=R.far=gt,(w!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,X=M.far),R.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,M.layers.mask=R.layers.mask|I.layers.mask;const st=j.parent,At=M.cameras;ct(M,st);for(let It=0;It<At.length;It++)ct(At[It],st);At.length===2?V(M,R,I):M.projectionMatrix.copy(R.projectionMatrix),ht(j,M,st)};function ht(j,rt,gt){gt===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(gt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=To*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let vt=null;function Dt(j,rt){if(d=rt.getViewerPose(l||o),E=rt,d!==null){const gt=d.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let st=!1;gt.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let It=0;It<gt.length;It++){const Rt=gt[It];let ne=null;if(m!==null)ne=m.getViewport(Rt);else{const Ft=p.getViewSubImage(f,Rt);ne=Ft.viewport,It===0&&(t.setRenderTargetTextures(v,Ft.colorTexture,f.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(v))}let wt=T[It];wt===void 0&&(wt=new Ge,wt.layers.enable(It),wt.viewport=new me,T[It]=wt),wt.matrix.fromArray(Rt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Rt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(ne.x,ne.y,ne.width,ne.height),It===0&&(M.matrix.copy(wt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(wt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const It=p.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&g.init(t,It,s.renderState)}}for(let gt=0;gt<y.length;gt++){const st=x[gt],At=y[gt];st!==null&&At!==void 0&&At.update(st,rt,l||o)}vt&&vt(j,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),E=null}const jt=new Fc;jt.setAnimationLoop(Dt),this.setAnimationLoop=function(j){vt=j},this.dispose=function(){}}}const zn=new rn,sm=new de;function rm(i,t){function e(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function n(h,u){u.color.getRGB(h.fogColor.value,Nc(i)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function s(h,u,v,y,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(h,u):u.isMeshToonMaterial?(r(h,u),p(h,u)):u.isMeshPhongMaterial?(r(h,u),d(h,u)):u.isMeshStandardMaterial?(r(h,u),f(h,u),u.isMeshPhysicalMaterial&&m(h,u,x)):u.isMeshMatcapMaterial?(r(h,u),E(h,u)):u.isMeshDepthMaterial?r(h,u):u.isMeshDistanceMaterial?(r(h,u),g(h,u)):u.isMeshNormalMaterial?r(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?c(h,u,v,y):u.isSpriteMaterial?l(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,e(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Ne&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,e(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Ne&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,e(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,e(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const v=t.get(u),y=v.envMap,x=v.envMapRotation;y&&(h.envMap.value=y,zn.copy(x),zn.x*=-1,zn.y*=-1,zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(zn)),h.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,v,y){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=y*.5,u.map&&(h.map.value=u.map,e(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function l(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,e(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,e(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function d(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function p(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function f(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function m(h,u,v){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ne&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,h.specularIntensityMapTransform))}function E(h,u){u.matcap&&(h.matcap.value=u.matcap)}function g(h,u){const v=t.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function om(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function l(v,y){let x=s[v.id];x===void 0&&(E(v),x=d(v),s[v.id]=x,v.addEventListener("dispose",h));const O=y.program;n.updateUBOMapping(v,O);const L=t.render.frame;r[v.id]!==L&&(f(v),r[v.id]=L)}function d(v){const y=p();v.__bindingPointIndex=y;const x=i.createBuffer(),O=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,O,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function p(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=s[v.id],x=v.uniforms,O=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let L=0,R=x.length;L<R;L++){const I=Array.isArray(x[L])?x[L]:[x[L]];for(let T=0,M=I.length;T<M;T++){const w=I[T];if(m(w,L,T,O)===!0){const X=w.__offset,H=Array.isArray(w.value)?w.value:[w.value];let J=0;for(let Z=0;Z<H.length;Z++){const K=H[Z],Q=g(K);typeof K=="number"||typeof K=="boolean"?(w.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,X+J,w.__data)):K.isMatrix3?(w.__data[0]=K.elements[0],w.__data[1]=K.elements[1],w.__data[2]=K.elements[2],w.__data[3]=0,w.__data[4]=K.elements[3],w.__data[5]=K.elements[4],w.__data[6]=K.elements[5],w.__data[7]=0,w.__data[8]=K.elements[6],w.__data[9]=K.elements[7],w.__data[10]=K.elements[8],w.__data[11]=0):(K.toArray(w.__data,J),J+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,y,x,O){const L=v.value,R=y+"_"+x;if(O[R]===void 0)return typeof L=="number"||typeof L=="boolean"?O[R]=L:O[R]=L.clone(),!0;{const I=O[R];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return O[R]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function E(v){const y=v.uniforms;let x=0;const O=16;for(let R=0,I=y.length;R<I;R++){const T=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,w=T.length;M<w;M++){const X=T[M],H=Array.isArray(X.value)?X.value:[X.value];for(let J=0,Z=H.length;J<Z;J++){const K=H[J],Q=g(K),V=x%O,ct=V%Q.boundary,ht=V+ct;x+=ct,ht!==0&&O-ht<Q.storage&&(x+=O-ht),X.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=Q.storage}}}const L=x%O;return L>0&&(x+=O-L),v.__size=x,v.__cache={},this}function g(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function h(v){const y=v.target;y.removeEventListener("dispose",h);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}class am{constructor(t={}){const{canvas:e=ql(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const E=new Uint32Array(4),g=new Int32Array(4);let h=null,u=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Ln,this.toneMappingExposure=1;const x=this;let O=!1,L=0,R=0,I=null,T=-1,M=null;const w=new me,X=new me;let H=null;const J=new Yt(0);let Z=0,K=e.width,Q=e.height,V=1,ct=null,ht=null;const vt=new me(0,0,K,Q),Dt=new me(0,0,K,Q);let jt=!1;const j=new Uo;let rt=!1,gt=!1;const st=new de,At=new de,It=new P,Rt=new me,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Ft(){return I===null?V:1}let D=n;function ge(b,B){return e.getContext(b,B)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),D===null){const B="webgl2";if(D=ge(B,b),D===null)throw ge(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let zt,Vt,Ct,ie,Lt,C,A,G,et,it,tt,Tt,ut,_t,$t,ot,Et,Ot,Nt,St,qt,Xt,oe,N;function dt(){zt=new uf(D),zt.init(),Xt=new jp(D,zt),Vt=new of(D,zt,t,Xt),Ct=new qp(D,zt),Vt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),ie=new mf(D),Lt=new Pp,C=new Zp(D,zt,Ct,Lt,Vt,Xt,ie),A=new cf(x),G=new df(x),et=new xh(D),oe=new sf(D,et),it=new ff(D,et,ie,oe),tt=new _f(D,it,et,ie),Nt=new gf(D,Vt,C),ot=new af(Lt),Tt=new Op(x,A,G,zt,Vt,oe,ot),ut=new rm(x,Lt),_t=new Np,$t=new kp(zt),Ot=new nf(x,A,G,Ct,tt,m,c),Et=new Kp(x,tt,Vt),N=new om(D,ie,Vt,Ct),St=new rf(D,zt,ie),qt=new pf(D,zt,ie),ie.programs=Tt.programs,x.capabilities=Vt,x.extensions=zt,x.properties=Lt,x.renderLists=_t,x.shadowMap=Et,x.state=Ct,x.info=ie}dt();const q=new im(x,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const b=zt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=zt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(K,Q,!1))},this.getSize=function(b){return b.set(K,Q)},this.setSize=function(b,B,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,Q=B,e.width=Math.floor(b*V),e.height=Math.floor(B*V),k===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(K*V,Q*V).floor()},this.setDrawingBufferSize=function(b,B,k){K=b,Q=B,V=k,e.width=Math.floor(b*k),e.height=Math.floor(B*k),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(vt)},this.setViewport=function(b,B,k,W){b.isVector4?vt.set(b.x,b.y,b.z,b.w):vt.set(b,B,k,W),Ct.viewport(w.copy(vt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Dt)},this.setScissor=function(b,B,k,W){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,B,k,W),Ct.scissor(X.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(b){Ct.setScissorTest(jt=b)},this.setOpaqueSort=function(b){ct=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(b=!0,B=!0,k=!0){let W=0;if(b){let F=!1;if(I!==null){const at=I.texture.format;F=at===No||at===Do||at===Po}if(F){const at=I.texture.type,pt=at===En||at===Kn||at===Xi||at===yi||at===Io||at===Oo,xt=Ot.getClearColor(),yt=Ot.getClearAlpha(),Ut=xt.r,kt=xt.g,Mt=xt.b;pt?(E[0]=Ut,E[1]=kt,E[2]=Mt,E[3]=yt,D.clearBufferuiv(D.COLOR,0,E)):(g[0]=Ut,g[1]=kt,g[2]=Mt,g[3]=yt,D.clearBufferiv(D.COLOR,0,g))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT),k&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),$t.dispose(),Lt.dispose(),A.dispose(),G.dispose(),tt.dispose(),oe.dispose(),N.dispose(),Tt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Vo),q.removeEventListener("sessionend",Xo),Pn.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const b=ie.autoReset,B=Et.enabled,k=Et.autoUpdate,W=Et.needsUpdate,F=Et.type;dt(),ie.autoReset=b,Et.enabled=B,Et.autoUpdate=k,Et.needsUpdate=W,Et.type=F}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Gt(b){const B=b.target;B.removeEventListener("dispose",Gt),fe(B)}function fe(b){Ae(b),Lt.remove(b)}function Ae(b){const B=Lt.get(b).programs;B!==void 0&&(B.forEach(function(k){Tt.releaseProgram(k)}),b.isShaderMaterial&&Tt.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,k,W,F,at){B===null&&(B=ne);const pt=F.isMesh&&F.matrixWorld.determinant()<0,xt=el(b,B,k,W,F);Ct.setMaterial(W,pt);let yt=k.index,Ut=1;if(W.wireframe===!0){if(yt=it.getWireframeAttribute(k),yt===void 0)return;Ut=2}const kt=k.drawRange,Mt=k.attributes.position;let Jt=kt.start*Ut,ae=(kt.start+kt.count)*Ut;at!==null&&(Jt=Math.max(Jt,at.start*Ut),ae=Math.min(ae,(at.start+at.count)*Ut)),yt!==null?(Jt=Math.max(Jt,0),ae=Math.min(ae,yt.count)):Mt!=null&&(Jt=Math.max(Jt,0),ae=Math.min(ae,Mt.count));const le=ae-Jt;if(le<0||le===1/0)return;oe.setup(F,W,xt,k,yt);let Pe,Qt=St;if(yt!==null&&(Pe=et.get(yt),Qt=qt,Qt.setIndex(Pe)),F.isMesh)W.wireframe===!0?(Ct.setLineWidth(W.wireframeLinewidth*Ft()),Qt.setMode(D.LINES)):Qt.setMode(D.TRIANGLES);else if(F.isLine){let bt=W.linewidth;bt===void 0&&(bt=1),Ct.setLineWidth(bt*Ft()),F.isLineSegments?Qt.setMode(D.LINES):F.isLineLoop?Qt.setMode(D.LINE_LOOP):Qt.setMode(D.LINE_STRIP)}else F.isPoints?Qt.setMode(D.POINTS):F.isSprite&&Qt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const bt=F._multiDrawStarts,an=F._multiDrawCounts,te=F._multiDrawCount,qe=yt?et.get(yt).bytesPerElement:1,$n=Lt.get(W).currentProgram.getUniforms();for(let Be=0;Be<te;Be++)$n.setValue(D,"_gl_DrawID",Be),Qt.render(bt[Be]/qe,an[Be])}else if(F.isInstancedMesh)Qt.renderInstances(Jt,le,F.count);else if(k.isInstancedBufferGeometry){const bt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,an=Math.min(k.instanceCount,bt);Qt.renderInstances(Jt,le,an)}else Qt.render(Jt,le)};function ee(b,B,k){b.transparent===!0&&b.side===pn&&b.forceSinglePass===!1?(b.side=Ne,b.needsUpdate=!0,Ji(b,B,k),b.side=In,b.needsUpdate=!0,Ji(b,B,k),b.side=pn):Ji(b,B,k)}this.compile=function(b,B,k=null){k===null&&(k=b),u=$t.get(k),u.init(B),y.push(u),k.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),b!==k&&b.traverseVisible(function(F){F.isLight&&F.layers.test(B.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();const W=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let pt=0;pt<at.length;pt++){const xt=at[pt];ee(xt,k,F),W.add(xt)}else ee(at,k,F),W.add(at)}),y.pop(),u=null,W},this.compileAsync=function(b,B,k=null){const W=this.compile(b,B,k);return new Promise(F=>{function at(){if(W.forEach(function(pt){Lt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(b);return}setTimeout(at,10)}zt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ye=null;function on(b){Ye&&Ye(b)}function Vo(){Pn.stop()}function Xo(){Pn.start()}const Pn=new Fc;Pn.setAnimationLoop(on),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(b){Ye=b,q.setAnimationLoop(b),b===null?Pn.stop():Pn.start()},q.addEventListener("sessionstart",Vo),q.addEventListener("sessionend",Xo),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,B,I),u=$t.get(b,y.length),u.init(B),y.push(u),At.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(At),gt=this.localClippingEnabled,rt=ot.init(this.clippingPlanes,gt),h=_t.get(b,v.length),h.init(),v.push(h),q.enabled===!0&&q.isPresenting===!0){const at=x.xr.getDepthSensingMesh();at!==null&&tr(at,B,-1/0,x.sortObjects)}tr(b,B,0,x.sortObjects),h.finish(),x.sortObjects===!0&&h.sort(ct,ht),wt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,wt&&Ot.addToRenderList(h,b),this.info.render.frame++,rt===!0&&ot.beginShadows();const k=u.state.shadowsArray;Et.render(k,b,B),rt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=h.opaque,F=h.transmissive;if(u.setupLights(),B.isArrayCamera){const at=B.cameras;if(F.length>0)for(let pt=0,xt=at.length;pt<xt;pt++){const yt=at[pt];Yo(W,F,b,yt)}wt&&Ot.render(b);for(let pt=0,xt=at.length;pt<xt;pt++){const yt=at[pt];Ko(h,b,yt,yt.viewport)}}else F.length>0&&Yo(W,F,b,B),wt&&Ot.render(b),Ko(h,b,B);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,B),oe.resetDefaultState(),T=-1,M=null,y.pop(),y.length>0?(u=y[y.length-1],rt===!0&&ot.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?h=v[v.length-1]:h=null};function tr(b,B,k,W){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){W&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);const pt=tt.update(b),xt=b.material;xt.visible&&h.push(b,pt,xt,k,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const pt=tt.update(b),xt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Rt.copy(pt.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(xt)){const yt=pt.groups;for(let Ut=0,kt=yt.length;Ut<kt;Ut++){const Mt=yt[Ut],Jt=xt[Mt.materialIndex];Jt&&Jt.visible&&h.push(b,pt,Jt,k,Rt.z,Mt)}}else xt.visible&&h.push(b,pt,xt,k,Rt.z,null)}}const at=b.children;for(let pt=0,xt=at.length;pt<xt;pt++)tr(at[pt],B,k,W)}function Ko(b,B,k,W){const F=b.opaque,at=b.transmissive,pt=b.transparent;u.setupLightsView(k),rt===!0&&ot.setGlobalState(x.clippingPlanes,k),W&&Ct.viewport(w.copy(W)),F.length>0&&ji(F,B,k),at.length>0&&ji(at,B,k),pt.length>0&&ji(pt,B,k),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Yo(b,B,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new Yn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?Yi:En,minFilter:Xn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const at=u.state.transmissionRenderTarget[W.id],pt=W.viewport||w;at.setSize(pt.z,pt.w);const xt=x.getRenderTarget();x.setRenderTarget(at),x.getClearColor(J),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),wt&&Ot.render(k);const yt=x.toneMapping;x.toneMapping=Ln;const Ut=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),rt===!0&&ot.setGlobalState(x.clippingPlanes,W),ji(b,k,W),C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at),zt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Mt=0,Jt=B.length;Mt<Jt;Mt++){const ae=B[Mt],le=ae.object,Pe=ae.geometry,Qt=ae.material,bt=ae.group;if(Qt.side===pn&&le.layers.test(W.layers)){const an=Qt.side;Qt.side=Ne,Qt.needsUpdate=!0,qo(le,k,W,Pe,Qt,bt),Qt.side=an,Qt.needsUpdate=!0,kt=!0}}kt===!0&&(C.updateMultisampleRenderTarget(at),C.updateRenderTargetMipmap(at))}x.setRenderTarget(xt),x.setClearColor(J,Z),Ut!==void 0&&(W.viewport=Ut),x.toneMapping=yt}function ji(b,B,k){const W=B.isScene===!0?B.overrideMaterial:null;for(let F=0,at=b.length;F<at;F++){const pt=b[F],xt=pt.object,yt=pt.geometry,Ut=W===null?pt.material:W,kt=pt.group;xt.layers.test(k.layers)&&qo(xt,B,k,yt,Ut,kt)}}function qo(b,B,k,W,F,at){b.onBeforeRender(x,B,k,W,F,at),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(x,B,k,W,b,at),F.transparent===!0&&F.side===pn&&F.forceSinglePass===!1?(F.side=Ne,F.needsUpdate=!0,x.renderBufferDirect(k,B,W,F,b,at),F.side=In,F.needsUpdate=!0,x.renderBufferDirect(k,B,W,F,b,at),F.side=pn):x.renderBufferDirect(k,B,W,F,b,at),b.onAfterRender(x,B,k,W,F,at)}function Ji(b,B,k){B.isScene!==!0&&(B=ne);const W=Lt.get(b),F=u.state.lights,at=u.state.shadowsArray,pt=F.state.version,xt=Tt.getParameters(b,F.state,at,B,k),yt=Tt.getProgramCacheKey(xt);let Ut=W.programs;W.environment=b.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(b.isMeshStandardMaterial?G:A).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Gt),Ut=new Map,W.programs=Ut);let kt=Ut.get(yt);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===pt)return Zo(b,xt),kt}else xt.uniforms=Tt.getUniforms(b),b.onBeforeCompile(xt,x),kt=Tt.acquireProgram(xt,yt),Ut.set(yt,kt),W.uniforms=xt.uniforms;const Mt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Mt.clippingPlanes=ot.uniform),Zo(b,xt),W.needsLights=il(b),W.lightsStateVersion=pt,W.needsLights&&(Mt.ambientLightColor.value=F.state.ambient,Mt.lightProbe.value=F.state.probe,Mt.directionalLights.value=F.state.directional,Mt.directionalLightShadows.value=F.state.directionalShadow,Mt.spotLights.value=F.state.spot,Mt.spotLightShadows.value=F.state.spotShadow,Mt.rectAreaLights.value=F.state.rectArea,Mt.ltc_1.value=F.state.rectAreaLTC1,Mt.ltc_2.value=F.state.rectAreaLTC2,Mt.pointLights.value=F.state.point,Mt.pointLightShadows.value=F.state.pointShadow,Mt.hemisphereLights.value=F.state.hemi,Mt.directionalShadowMap.value=F.state.directionalShadowMap,Mt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Mt.spotShadowMap.value=F.state.spotShadowMap,Mt.spotLightMatrix.value=F.state.spotLightMatrix,Mt.spotLightMap.value=F.state.spotLightMap,Mt.pointShadowMap.value=F.state.pointShadowMap,Mt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function $o(b){if(b.uniformsList===null){const B=b.currentProgram.getUniforms();b.uniformsList=Us.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Zo(b,B){const k=Lt.get(b);k.outputColorSpace=B.outputColorSpace,k.batching=B.batching,k.batchingColor=B.batchingColor,k.instancing=B.instancing,k.instancingColor=B.instancingColor,k.instancingMorph=B.instancingMorph,k.skinning=B.skinning,k.morphTargets=B.morphTargets,k.morphNormals=B.morphNormals,k.morphColors=B.morphColors,k.morphTargetsCount=B.morphTargetsCount,k.numClippingPlanes=B.numClippingPlanes,k.numIntersection=B.numClipIntersection,k.vertexAlphas=B.vertexAlphas,k.vertexTangents=B.vertexTangents,k.toneMapping=B.toneMapping}function el(b,B,k,W,F){B.isScene!==!0&&(B=ne),C.resetTextureUnits();const at=B.fog,pt=W.isMeshStandardMaterial?B.environment:null,xt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bi,yt=(W.isMeshStandardMaterial?G:A).get(W.envMap||pt),Ut=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,kt=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Mt=!!k.morphAttributes.position,Jt=!!k.morphAttributes.normal,ae=!!k.morphAttributes.color;let le=Ln;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(le=x.toneMapping);const Pe=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Qt=Pe!==void 0?Pe.length:0,bt=Lt.get(W),an=u.state.lights;if(rt===!0&&(gt===!0||b!==M)){const We=b===M&&W.id===T;ot.setState(W,b,We)}let te=!1;W.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==an.state.version||bt.outputColorSpace!==xt||F.isBatchedMesh&&bt.batching===!1||!F.isBatchedMesh&&bt.batching===!0||F.isBatchedMesh&&bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&bt.instancing===!1||!F.isInstancedMesh&&bt.instancing===!0||F.isSkinnedMesh&&bt.skinning===!1||!F.isSkinnedMesh&&bt.skinning===!0||F.isInstancedMesh&&bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&bt.instancingMorph===!1&&F.morphTexture!==null||bt.envMap!==yt||W.fog===!0&&bt.fog!==at||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==ot.numPlanes||bt.numIntersection!==ot.numIntersection)||bt.vertexAlphas!==Ut||bt.vertexTangents!==kt||bt.morphTargets!==Mt||bt.morphNormals!==Jt||bt.morphColors!==ae||bt.toneMapping!==le||bt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,bt.__version=W.version);let qe=bt.currentProgram;te===!0&&(qe=Ji(W,B,F));let $n=!1,Be=!1,Li=!1;const he=qe.getUniforms(),tn=bt.uniforms;if(Ct.useProgram(qe.program)&&($n=!0,Be=!0,Li=!0),W.id!==T&&(T=W.id,Be=!0),$n||M!==b){Ct.buffers.depth.getReversed()?(st.copy(b.projectionMatrix),Zl(st),jl(st),he.setValue(D,"projectionMatrix",st)):he.setValue(D,"projectionMatrix",b.projectionMatrix),he.setValue(D,"viewMatrix",b.matrixWorldInverse);const Sn=he.map.cameraPosition;Sn!==void 0&&Sn.setValue(D,It.setFromMatrixPosition(b.matrixWorld)),Vt.logarithmicDepthBuffer&&he.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Be=!0,Li=!0)}if(F.isSkinnedMesh){he.setOptional(D,F,"bindMatrix"),he.setOptional(D,F,"bindMatrixInverse");const We=F.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),he.setValue(D,"boneTexture",We.boneTexture,C))}F.isBatchedMesh&&(he.setOptional(D,F,"batchingTexture"),he.setValue(D,"batchingTexture",F._matricesTexture,C),he.setOptional(D,F,"batchingIdTexture"),he.setValue(D,"batchingIdTexture",F._indirectTexture,C),he.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(D,"batchingColorTexture",F._colorsTexture,C));const wi=k.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&Nt.update(F,k,qe),(Be||bt.receiveShadow!==F.receiveShadow)&&(bt.receiveShadow=F.receiveShadow,he.setValue(D,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(tn.envMap.value=yt,tn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),Be&&(he.setValue(D,"toneMappingExposure",x.toneMappingExposure),bt.needsLights&&nl(tn,Li),at&&W.fog===!0&&ut.refreshFogUniforms(tn,at),ut.refreshMaterialUniforms(tn,W,V,Q,u.state.transmissionRenderTarget[b.id]),Us.upload(D,$o(bt),tn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Us.upload(D,$o(bt),tn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(D,"center",F.center),he.setValue(D,"modelViewMatrix",F.modelViewMatrix),he.setValue(D,"normalMatrix",F.normalMatrix),he.setValue(D,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const We=W.uniformsGroups;for(let Sn=0,vn=We.length;Sn<vn;Sn++){const jo=We[Sn];N.update(jo,qe),N.bind(jo,qe)}}return qe}function nl(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function il(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,B,k){Lt.get(b.texture).__webglTexture=B,Lt.get(b.depthTexture).__webglTexture=k;const W=Lt.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=k===void 0,W.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){const k=Lt.get(b);k.__webglFramebuffer=B,k.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(b,B=0,k=0){I=b,L=B,R=k;let W=!0,F=null,at=!1,pt=!1;if(b){const yt=Lt.get(b);if(yt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(yt.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(yt.__hasExternalTextures)C.rebindTextures(b,Lt.get(b.texture).__webglTexture,Lt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Mt=b.depthTexture;if(yt.__boundDepthTexture!==Mt){if(Mt!==null&&Lt.has(Mt)&&(b.width!==Mt.image.width||b.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(pt=!0);const kt=Lt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[B])?F=kt[B][k]:F=kt[B],at=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?F=Lt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?F=kt[k]:F=kt,w.copy(b.viewport),X.copy(b.scissor),H=b.scissorTest}else w.copy(vt).multiplyScalar(V).floor(),X.copy(Dt).multiplyScalar(V).floor(),H=jt;if(Ct.bindFramebuffer(D.FRAMEBUFFER,F)&&W&&Ct.drawBuffers(b,F),Ct.viewport(w),Ct.scissor(X),Ct.setScissorTest(H),at){const yt=Lt.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,k)}else if(pt){const yt=Lt.get(b.texture),Ut=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.__webglTexture,k||0,Ut)}T=-1},this.readRenderTargetPixels=function(b,B,k,W,F,at,pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){Ct.bindFramebuffer(D.FRAMEBUFFER,xt);try{const yt=b.texture,Ut=yt.format,kt=yt.type;if(!Vt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-W&&k>=0&&k<=b.height-F&&D.readPixels(B,k,W,F,Xt.convert(Ut),Xt.convert(kt),at)}finally{const yt=I!==null?Lt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(b,B,k,W,F,at,pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){const yt=b.texture,Ut=yt.format,kt=yt.type;if(!Vt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-W&&k>=0&&k<=b.height-F){Ct.bindFramebuffer(D.FRAMEBUFFER,xt);const Mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.bufferData(D.PIXEL_PACK_BUFFER,at.byteLength,D.STREAM_READ),D.readPixels(B,k,W,F,Xt.convert(Ut),Xt.convert(kt),0);const Jt=I!==null?Lt.get(I).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,Jt);const ae=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $l(D,ae,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,at),D.deleteBuffer(Mt),D.deleteSync(ae),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,k=0){b.isTexture!==!0&&(Gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-k),F=Math.floor(b.image.width*W),at=Math.floor(b.image.height*W),pt=B!==null?B.x:0,xt=B!==null?B.y:0;C.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,pt,xt,F,at),Ct.unbindTexture()},this.copyTextureToTexture=function(b,B,k=null,W=null,F=0){b.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],B=arguments[2],F=arguments[3]||0,k=null);let at,pt,xt,yt,Ut,kt,Mt,Jt,ae;const le=b.isCompressedTexture?b.mipmaps[F]:b.image;k!==null?(at=k.max.x-k.min.x,pt=k.max.y-k.min.y,xt=k.isBox3?k.max.z-k.min.z:1,yt=k.min.x,Ut=k.min.y,kt=k.isBox3?k.min.z:0):(at=le.width,pt=le.height,xt=le.depth||1,yt=0,Ut=0,kt=0),W!==null?(Mt=W.x,Jt=W.y,ae=W.z):(Mt=0,Jt=0,ae=0);const Pe=Xt.convert(B.format),Qt=Xt.convert(B.type);let bt;B.isData3DTexture?(C.setTexture3D(B,0),bt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),bt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const an=D.getParameter(D.UNPACK_ROW_LENGTH),te=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qe=D.getParameter(D.UNPACK_SKIP_PIXELS),$n=D.getParameter(D.UNPACK_SKIP_ROWS),Be=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,le.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,le.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);const Li=b.isDataArrayTexture||b.isData3DTexture,he=B.isDataArrayTexture||B.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const tn=Lt.get(b),wi=Lt.get(B),We=Lt.get(tn.__renderTarget),Sn=Lt.get(wi.__renderTarget);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,We.__webglFramebuffer),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let vn=0;vn<xt;vn++)Li&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(b).__webglTexture,F,kt+vn),b.isDepthTexture?(he&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(B).__webglTexture,F,ae+vn),D.blitFramebuffer(yt,Ut,at,pt,Mt,Jt,at,pt,D.DEPTH_BUFFER_BIT,D.NEAREST)):he?D.copyTexSubImage3D(bt,F,Mt,Jt,ae+vn,yt,Ut,at,pt):D.copyTexSubImage2D(bt,F,Mt,Jt,ae+vn,yt,Ut,at,pt);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(bt,F,Mt,Jt,ae,at,pt,xt,Pe,Qt,le.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,F,Mt,Jt,ae,at,pt,xt,Pe,le.data):D.texSubImage3D(bt,F,Mt,Jt,ae,at,pt,xt,Pe,Qt,le):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,F,Mt,Jt,at,pt,Pe,Qt,le.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,F,Mt,Jt,le.width,le.height,Pe,le.data):D.texSubImage2D(D.TEXTURE_2D,F,Mt,Jt,at,pt,Pe,Qt,le);D.pixelStorei(D.UNPACK_ROW_LENGTH,an),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,te),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,$n),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Be),F===0&&B.generateMipmaps&&D.generateMipmap(bt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,B,k=null,W=null,F=0){return b.isTexture!==!0&&(Gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,W=arguments[1]||null,b=arguments[2],B=arguments[3],F=arguments[4]||0),Gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,k,W,F)},this.initRenderTarget=function(b){Lt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){L=0,R=0,I=null,Ct.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Vi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new Vi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $a extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new P;class Ws{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ws(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Qs extends qn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hi;const Ni=new P,di=new P,ui=new P,fi=new Wt,Ui=new Wt,Xc=new de,vs=new P,Bi=new P,xs=new P,Za=new Wt,wr=new Wt,ja=new Wt;class Fo extends Me{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",hi===void 0){hi=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cm(e,5);hi.setIndex([0,1,2,0,2,3]),hi.setAttribute("position",new Ws(n,3,0,!1)),hi.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=hi,this.material=t,this.center=new Wt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),di.setFromMatrixScale(this.matrixWorld),Xc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ui.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&di.multiplyScalar(-ui.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;ys(vs.set(-.5,-.5,0),ui,o,di,s,r),ys(Bi.set(.5,-.5,0),ui,o,di,s,r),ys(xs.set(.5,.5,0),ui,o,di,s,r),Za.set(0,0),wr.set(1,0),ja.set(1,1);let a=t.ray.intersectTriangle(vs,Bi,xs,!1,Ni);if(a===null&&(ys(Bi.set(-.5,.5,0),ui,o,di,s,r),wr.set(0,1),a=t.ray.intersectTriangle(vs,xs,Bi,!1,Ni),a===null))return;const c=t.ray.origin.distanceTo(Ni);c<t.near||c>t.far||e.push({distance:c,point:Ni.clone(),uv:ke.getInterpolation(Ni,vs,Bi,xs,Za,wr,ja,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ys(i,t,e,n,s,r){fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ui.x=r*fi.x-s*fi.y,Ui.y=s*fi.x+r*fi.y):Ui.copy(fi),i.copy(t),i.x+=Ui.x,i.y+=Ui.y,i.applyMatrix4(Xc)}class zo extends qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vs=new P,Xs=new P,Ja=new de,Fi=new wc,Ms=new Zs,Ir=new P,Qa=new P;class lm extends Me{constructor(t=new Ue,e=new zo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vs.fromBufferAttribute(e,s-1),Xs.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vs.distanceTo(Xs);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(s),Ms.radius+=r,t.ray.intersectsSphere(Ms)===!1)return;Ja.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(Ja);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const m=Math.max(0,o.start),E=Math.min(d.count,o.start+o.count);for(let g=m,h=E-1;g<h;g+=l){const u=d.getX(g),v=d.getX(g+1),y=As(this,t,Fi,c,u,v);y&&e.push(y)}if(this.isLineLoop){const g=d.getX(E-1),h=d.getX(m),u=As(this,t,Fi,c,g,h);u&&e.push(u)}}else{const m=Math.max(0,o.start),E=Math.min(f.count,o.start+o.count);for(let g=m,h=E-1;g<h;g+=l){const u=As(this,t,Fi,c,g,g+1);u&&e.push(u)}if(this.isLineLoop){const g=As(this,t,Fi,c,E-1,m);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function As(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Vs.fromBufferAttribute(o,s),Xs.fromBufferAttribute(o,r),e.distanceSqToSegment(Vs,Xs,Ir,Qa)>n)return;Ir.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ir);if(!(c<t.near||c>t.far))return{distance:c,point:Qa.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const tc=new P,ec=new P;class Kc extends lm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)tc.fromBufferAttribute(e,s),ec.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+tc.distanceTo(ec);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zi extends Oe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Go extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new P,d=new Wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){const m=n+p/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[f]/t+1)/2,d.y=(o[f+1]/t+1)/2,c.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ko extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new P,x=new P,O=new P;for(let L=0;L<e.length;L+=3)m(e[L+0],y),m(e[L+1],x),m(e[L+2],O),c(y,x,O,v)}function c(v,y,x,O){const L=O+1,R=[];for(let I=0;I<=L;I++){R[I]=[];const T=v.clone().lerp(x,I/L),M=y.clone().lerp(x,I/L),w=L-I;for(let X=0;X<=w;X++)X===0&&I===L?R[I][X]=T:R[I][X]=T.clone().lerp(M,X/w)}for(let I=0;I<L;I++)for(let T=0;T<2*(L-I)-1;T++){const M=Math.floor(T/2);T%2===0?(f(R[I][M+1]),f(R[I+1][M]),f(R[I][M])):(f(R[I][M+1]),f(R[I+1][M+1]),f(R[I+1][M]))}}function l(v){const y=new P;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function d(){const v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=h(v)/2/Math.PI+.5,O=u(v)/Math.PI+.5;o.push(x,1-O)}E(),p()}function p(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],O=o[v+4],L=Math.max(y,x,O),R=Math.min(y,x,O);L>.9&&R<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),O<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function E(){const v=new P,y=new P,x=new P,O=new P,L=new Wt,R=new Wt,I=new Wt;for(let T=0,M=0;T<r.length;T+=9,M+=6){v.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),L.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),O.copy(v).add(y).add(x).divideScalar(3);const w=h(O);g(L,M+0,v,w),g(R,M+2,y,w),g(I,M+4,x,w)}}function g(v,y,x,O){O<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=O/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.vertices,t.indices,t.radius,t.details)}}const Ts=new P,bs=new P,Or=new P,Rs=new ke;class Yc extends Ue{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Ns*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],d=["a","b","c"],p=new Array(3),f={},m=[];for(let E=0;E<c;E+=3){o?(l[0]=o.getX(E),l[1]=o.getX(E+1),l[2]=o.getX(E+2)):(l[0]=E,l[1]=E+1,l[2]=E+2);const{a:g,b:h,c:u}=Rs;if(g.fromBufferAttribute(a,l[0]),h.fromBufferAttribute(a,l[1]),u.fromBufferAttribute(a,l[2]),Rs.getNormal(Or),p[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,p[1]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,p[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=p[v],O=p[y],L=Rs[d[v]],R=Rs[d[y]],I=`${x}_${O}`,T=`${O}_${x}`;T in f&&f[T]?(Or.dot(f[T].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(R.x,R.y,R.z)),f[T]=null):I in f||(f[I]={index0:l[v],index1:l[y],normal:Or.clone()})}}for(const E in f)if(f[E]){const{index0:g,index1:h}=f[E];Ts.fromBufferAttribute(a,g),bs.fromBufferAttribute(a,h),m.push(Ts.x,Ts.y,Ts.z),m.push(bs.x,bs.y,bs.z)}this.setAttribute("position",new pe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ki extends ko{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ki(t.radius,t.detail)}}class Pt extends qn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qc extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Pr=new de,nc=new P,ic=new P;class hm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nc.setFromMatrixPosition(t.matrixWorld),e.position.copy(nc),ic.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ic),e.updateMatrixWorld(),Pr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class dm extends hm{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sc extends qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new dm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rc extends qc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);class um{constructor(){U(this,"ctx",null);U(this,"soundEnabled",!0);U(this,"musicEnabled",!0);U(this,"voiceEnabled",!0);U(this,"musicTimer",null);U(this,"noteIdx",0);U(this,"melody",[523.25,659.25,783.99,1046.5,987.77,783.99,659.25,587.33,659.25,783.99,880,1046.5,783.99,659.25,587.33,523.25])}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.syncMusicLoop()}syncMusicLoop(){this.musicEnabled&&this.ctx?this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(!this.musicEnabled||!this.ctx||this.ctx.state!=="running")return;const t=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,this.playCelestaNote(t,.04,2),this.noteIdx%4===1&&this.playCelestaNote(t*.5,.03,2.6)},1550)):this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}playCelestaNote(t,e,n){if(!this.ctx)return;const s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t,s),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(e,s+.04),o.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(o),o.connect(this.ctx.destination),r.start(s),r.stop(s+n+.05)}playBlockSound(t,e){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const n=this.ctx.currentTime,s=e==="step"?.05:.16;if(t==="lego"){for(const[c,l]of[[0,e==="break"?1850:2450],[.03,e==="break"?1400:3300]]){const d=this.ctx.createOscillator(),p=this.ctx.createGain();d.type="triangle",d.frequency.setValueAtTime(l,n+c),d.frequency.exponentialRampToValueAtTime(l*.7,n+c+.035),p.gain.setValueAtTime(s,n+c),p.gain.exponentialRampToValueAtTime(.001,n+c+.04),d.connect(p),p.connect(this.ctx.destination),d.start(n+c),d.stop(n+c+.045)}return}if(t==="slime"){this.playCloudBounce(s);return}if(t==="crystal"||t==="glass"){const c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="sine";const d=e==="place"?1174.66:e==="break"?880:659.25;c.frequency.setValueAtTime(d,n),c.frequency.exponentialRampToValueAtTime(d*1.25,n+.11),l.gain.setValueAtTime(s*.85,n),l.gain.exponentialRampToValueAtTime(.001,n+.14),c.connect(l),l.connect(this.ctx.destination),c.start(n),c.stop(n+.15);return}const r=t==="wood"?240:t==="snow"||t==="sand"?380:t==="stone"?155:210,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(r*(e==="place"?1.25:.9),n),o.frequency.exponentialRampToValueAtTime(r*.55,n+.075),a.gain.setValueAtTime(s*.75,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+.09)}playCloudBounce(t=.22){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(260,e),n.frequency.exponentialRampToValueAtTime(780,e+.24),s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.3)}playUnicornHarp(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[523.25,659.25,783.99,987.77,1174.66,1567.98].forEach((n,s)=>{if(!this.ctx)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";const a=t+s*.055;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.14,a),o.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.45)})}playFrozenMagicChime(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[1046.5,1318.51,1567.98,2093].forEach((n,s)=>{if(!this.ctx)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";const a=t+s*.045;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.13,a),o.gain.exponentialRampToValueAtTime(.001,a+.5),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.52)})}playRoyalFanfare(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.51].forEach((n,s)=>{if(!this.ctx)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";const a=t+s*.085;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.18,a),o.gain.exponentialRampToValueAtTime(.001,a+.52),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.55)})}playThunderSmash(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sawtooth",e.frequency.setValueAtTime(220,t),e.frequency.exponentialRampToValueAtTime(38,t+.42),n.gain.setValueAtTime(.28,t),n.gain.exponentialRampToValueAtTime(.001,t+.45),e.connect(n),n.connect(this.ctx.destination),e.start(t),e.stop(t+.46)}playPortalWhoosh(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;[392,523.25,659.25,783.99,1046.5].forEach((e,n)=>{if(!this.ctx)return;const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine";const o=t+n*.055;s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(e*1.35,o+.34),r.gain.setValueAtTime(.13,o),r.gain.exponentialRampToValueAtTime(.001,o+.38),s.connect(r),r.connect(this.ctx.destination),s.start(o),s.stop(o+.4)})}playBunnyHop(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;const t=this.ctx.currentTime;for(const[e,n,s]of[[0,440,740],[.13,554.37,987.77],[.27,1046.5,1318.5]]){const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,t+e),r.frequency.exponentialRampToValueAtTime(s,t+e+.12),o.gain.setValueAtTime(.16,t+e),o.gain.exponentialRampToValueAtTime(.001,t+e+.18),r.connect(o),o.connect(this.ctx.destination),r.start(t+e),r.stop(t+e+.2)}}speak(t){if(!(!this.voiceEnabled||!this.soundEnabled)&&!(typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(t);e.lang="en-GB",e.rate=1.02,e.pitch=1.18,e.volume=.9,window.speechSynthesis.speak(e)}catch{}}}var _=(i=>(i[i.AIR=0]="AIR",i[i.GRASS=1]="GRASS",i[i.DIRT=2]="DIRT",i[i.STONE=3]="STONE",i[i.COBBLESTONE=4]="COBBLESTONE",i[i.STONE_BRICK=5]="STONE_BRICK",i[i.OAK_LOG=6]="OAK_LOG",i[i.OAK_PLANKS=7]="OAK_PLANKS",i[i.LEAVES=8]="LEAVES",i[i.SAND=9]="SAND",i[i.WATER=10]="WATER",i[i.GLASS=11]="GLASS",i[i.BRICK=12]="BRICK",i[i.GOLD_BLOCK=13]="GOLD_BLOCK",i[i.DIAMOND_BLOCK=14]="DIAMOND_BLOCK",i[i.EMERALD_SAFE=15]="EMERALD_SAFE",i[i.LAVA=16]="LAVA",i[i.SLIME_BOUNCE=17]="SLIME_BOUNCE",i[i.GLOWSTONE=18]="GLOWSTONE",i[i.BOOKSHELF=19]="BOOKSHELF",i[i.TNT_POPPER=20]="TNT_POPPER",i[i.PITCH_TURF_LIGHT=21]="PITCH_TURF_LIGHT",i[i.PITCH_TURF_DARK=22]="PITCH_TURF_DARK",i[i.PITCH_WHITE_LINE=23]="PITCH_WHITE_LINE",i[i.GOAL_NET=24]="GOAL_NET",i[i.LEEDS_WHITE=25]="LEEDS_WHITE",i[i.LEEDS_BLUE=26]="LEEDS_BLUE",i[i.LEEDS_YELLOW=27]="LEEDS_YELLOW",i[i.LEEDS_CREST=28]="LEEDS_CREST",i[i.HARVEY_GOLD_9=29]="HARVEY_GOLD_9",i[i.LEGO_RED=30]="LEGO_RED",i[i.LEGO_BLUE=31]="LEGO_BLUE",i[i.LEGO_YELLOW=32]="LEGO_YELLOW",i[i.LEGO_GREEN=33]="LEGO_GREEN",i[i.LEGO_ORANGE=34]="LEGO_ORANGE",i[i.LEGO_WHITE=35]="LEGO_WHITE",i[i.LEGO_PURPLE=36]="LEGO_PURPLE",i[i.BEDROCK=37]="BEDROCK",i[i.FLOWER_GRASS=38]="FLOWER_GRASS",i[i.PEARL_MARBLE=39]="PEARL_MARBLE",i[i.CASTLE_PINK_BRICK=40]="CASTLE_PINK_BRICK",i[i.ROSE_QUARTZ=41]="ROSE_QUARTZ",i[i.LAVENDER_BLOCK=42]="LAVENDER_BLOCK",i[i.MAGENTA_SPIRE=43]="MAGENTA_SPIRE",i[i.ROYAL_CARPET=44]="ROYAL_CARPET",i[i.ROSIE_CROWN=45]="ROSIE_CROWN",i[i.PINK_GLASS=46]="PINK_GLASS",i[i.SNOW_GRASS=47]="SNOW_GRASS",i[i.PURE_SNOW=48]="PURE_SNOW",i[i.PACKED_ICE=49]="PACKED_ICE",i[i.FROZEN_CRYSTAL_ICE=50]="FROZEN_CRYSTAL_ICE",i[i.AURORA_GLOW=51]="AURORA_GLOW",i[i.FROST_BRICK=52]="FROST_BRICK",i[i.SNOWMAN_FACE=53]="SNOWMAN_FACE",i[i.BIRCH_LOG=54]="BIRCH_LOG",i[i.CHERRY_BLOSSOM=55]="CHERRY_BLOSSOM",i[i.CLOUD_BOUNCE=56]="CLOUD_BOUNCE",i[i.RAINBOW_PRISM=57]="RAINBOW_PRISM",i[i.BRICK_PINK=58]="BRICK_PINK",i[i.BRICK_SKY=59]="BRICK_SKY",i[i.BRICK_MINT=60]="BRICK_MINT",i[i.PORTAL_ROSIE=61]="PORTAL_ROSIE",i[i.PORTAL_HARVEY=62]="PORTAL_HARVEY",i[i.DEEPSLATE=63]="DEEPSLATE",i[i.OBSIDIAN=64]="OBSIDIAN",i[i.COAL_ORE=65]="COAL_ORE",i[i.DEEP_GOLD_ORE=66]="DEEP_GOLD_ORE",i[i.EMERALD_ORE=67]="EMERALD_ORE",i[i.DEEP_DIAMOND_ORE=68]="DEEP_DIAMOND_ORE",i[i.DINO_FOSSIL=69]="DINO_FOSSIL",i[i.IRON_ORE=70]="IRON_ORE",i[i.CANDY_CANE=71]="CANDY_CANE",i[i.PINE_NEEDLES=72]="PINE_NEEDLES",i[i.XMAS_PRESENT=73]="XMAS_PRESENT",i[i.PORTAL_XMAS=74]="PORTAL_XMAS",i))(_||{});const S={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87},ue={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.GRASS_TOP,S.GRASS_SIDE,S.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.DIRT,S.DIRT,S.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.STONE,S.STONE,S.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.COBBLESTONE,S.COBBLESTONE,S.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.STONE_BRICK,S.STONE_BRICK,S.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.OAK_LOG_TOP,S.OAK_LOG_SIDE,S.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.OAK_PLANKS,S.OAK_PLANKS,S.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.LEAVES,S.LEAVES,S.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.SAND,S.SAND,S.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[S.WATER,S.WATER,S.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[S.GLASS,S.GLASS,S.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.BRICK,S.BRICK,S.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.GOLD,S.GOLD,S.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.DIAMOND,S.DIAMOND,S.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.EMERALD_SAFE,S.EMERALD_SAFE,S.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.LAVA,S.LAVA,S.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[S.SLIME,S.SLIME,S.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.GLOWSTONE,S.GLOWSTONE,S.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.OAK_PLANKS,S.BOOKSHELF,S.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.TNT_TOP,S.TNT_SIDE,S.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PITCH_LIGHT,S.GRASS_SIDE,S.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PITCH_DARK,S.GRASS_SIDE,S.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PITCH_LINE,S.GRASS_SIDE,S.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[S.GOAL_NET,S.GOAL_NET,S.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.LEEDS_WHITE,S.LEEDS_WHITE,S.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.LEEDS_BLUE,S.LEEDS_BLUE,S.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.LEEDS_YELLOW,S.LEEDS_YELLOW,S.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.LEEDS_YELLOW,S.LEEDS_CREST,S.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.GOLD,S.HARVEY_9,S.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[S.LEGO_RED_TOP,S.LEGO_RED_SIDE,S.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[S.LEGO_BLUE_TOP,S.LEGO_BLUE_SIDE,S.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[S.LEGO_YELLOW_TOP,S.LEGO_YELLOW_SIDE,S.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[S.LEGO_GREEN_TOP,S.LEGO_GREEN_SIDE,S.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[S.LEGO_ORANGE_TOP,S.LEGO_ORANGE_SIDE,S.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[S.LEGO_WHITE_TOP,S.LEGO_WHITE_SIDE,S.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[S.LEGO_PURPLE_TOP,S.LEGO_PURPLE_SIDE,S.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[S.BEDROCK,S.BEDROCK,S.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.FLOWER_GRASS_TOP,S.GRASS_SIDE,S.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PEARL_MARBLE,S.PEARL_MARBLE,S.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.CASTLE_PINK_BRICK,S.CASTLE_PINK_BRICK,S.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.ROSE_QUARTZ,S.ROSE_QUARTZ,S.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.LAVENDER_BLOCK,S.LAVENDER_BLOCK,S.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.MAGENTA_SPIRE,S.MAGENTA_SPIRE,S.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.ROYAL_CARPET,S.ROYAL_CARPET,S.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.GOLD,S.ROSIE_CROWN,S.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[S.PINK_GLASS,S.PINK_GLASS,S.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PURE_SNOW,S.SNOW_GRASS_SIDE,S.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PURE_SNOW,S.PURE_SNOW,S.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PACKED_ICE,S.PACKED_ICE,S.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.FROZEN_CRYSTAL_ICE,S.FROZEN_CRYSTAL_ICE,S.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.AURORA_GLOW,S.AURORA_GLOW,S.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.FROST_BRICK,S.FROST_BRICK,S.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.PURE_SNOW,S.SNOWMAN_FACE,S.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.BIRCH_TOP,S.BIRCH_SIDE,S.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.CHERRY_BLOSSOM,S.CHERRY_BLOSSOM,S.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[S.CLOUD_BOUNCE,S.CLOUD_BOUNCE,S.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.RAINBOW_PRISM,S.RAINBOW_PRISM,S.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[S.BRICK_PINK_TOP,S.BRICK_PINK_SIDE,S.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[S.BRICK_SKY_TOP,S.BRICK_SKY_SIDE,S.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[S.BRICK_MINT_TOP,S.BRICK_MINT_SIDE,S.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[S.PORTAL_ROSIE,S.PORTAL_ROSIE,S.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[S.PORTAL_HARVEY,S.PORTAL_HARVEY,S.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[S.DEEPSLATE,S.DEEPSLATE,S.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[S.OBSIDIAN,S.OBSIDIAN,S.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[S.COAL_ORE,S.COAL_ORE,S.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[S.DEEP_GOLD_ORE,S.DEEP_GOLD_ORE,S.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[S.EMERALD_ORE,S.EMERALD_ORE,S.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[S.DEEP_DIAMOND_ORE,S.DEEP_DIAMOND_ORE,S.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[S.DINO_FOSSIL,S.DINO_FOSSIL,S.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[S.IRON_ORE,S.IRON_ORE,S.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[S.CANDY_CANE,S.CANDY_CANE,S.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[S.PINE_NEEDLES,S.PINE_NEEDLES,S.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[S.XMAS_PRESENT,S.XMAS_PRESENT,S.XMAS_PRESENT]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[S.PORTAL_XMAS,S.PORTAL_XMAS,S.PORTAL_XMAS]}},fm=[40,50,57,58,59,45,56,55,13];function pm(i){return Object.values(ue).filter(t=>t.inInventory&&t.category===i)}const He=8,Ho=11,pi=16;function mm(i){return function(){let t=i+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Cs(i,t){const e=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,Math.round((e>>16&255)*t))),s=Math.min(255,Math.max(0,Math.round((e>>8&255)*t))),r=Math.min(255,Math.max(0,Math.round((e&255)*t)));return`rgb(${n},${s},${r})`}function gm(){const i=document.createElement("canvas");i.width=He*pi,i.height=Ho*pi;const t=i.getContext("2d");t.imageSmoothingEnabled=!1;const e=mm(20261225),n=g=>{const h=g%He,u=Math.floor(g/He);return[h*pi,u*pi]},s=(g,h)=>{const[u,v]=n(g);for(let y=0;y<pi;y++)for(let x=0;x<pi;x++)t.fillStyle=h[Math.floor(e()*h.length)],t.fillRect(u+x,v+y,1,1)},r=(g,h,u,v,y=1,x=1)=>{const[O,L]=n(g);t.fillStyle=v,t.fillRect(O+h,L+u,y,x)},o=(g,h,u,v)=>{s(g,[h,Cs(h,1.06),Cs(h,.94)]),r(g,0,0,u,16,1),r(g,0,0,u,1,16),r(g,0,15,v,16,1),r(g,15,0,v,1,16),r(g,2,2,u,4,2),r(g,2,4,u,2,2)};s(S.GRASS_TOP,["#59a83c","#63b543","#4f9934","#6ec24c","#55a138"]),s(S.DIRT,["#866043","#79553a","#946b4b","#6d4c33","#8c6547"]),s(S.GRASS_SIDE,["#866043","#79553a","#946b4b","#6d4c33"]);const a=[3,4,3,5,4,2,3,4,5,3,2,4,3,5,3,3];for(let g=0;g<16;g++){const h=a[g];for(let u=0;u<h;u++)r(S.GRASS_SIDE,g,u,u===h-1?"#45872d":"#63b844")}s(S.STONE,["#7d7d7d","#868686","#737373","#8f8f8f","#6d6d6d"]),s(S.COBBLESTONE,["#6a6a6a","#7c7c7c","#585858","#8a8a8a"]);for(const[g,h,u,v]of[[1,1,5,4],[7,1,4,3],[12,1,3,5],[1,6,4,4],[6,5,5,5],[12,7,3,4],[1,11,6,4],[8,11,7,4]])r(S.COBBLESTONE,g,h,"#929292",u,1),r(S.COBBLESTONE,g,h+v-1,"#4b4b4b",u,1),r(S.COBBLESTONE,g-1,h,"#454545",1,v);s(S.STONE_BRICK,["#7b7b7b","#848484","#757575"]),r(S.STONE_BRICK,0,0,"#969696",16,1),r(S.STONE_BRICK,0,7,"#525252",16,1),r(S.STONE_BRICK,0,8,"#969696",16,1),r(S.STONE_BRICK,0,15,"#525252",16,1),r(S.STONE_BRICK,7,0,"#525252",1,8),r(S.STONE_BRICK,15,8,"#525252",1,8),s(S.OAK_LOG_SIDE,["#665033","#57432a","#735b3b","#4d3b24"]);for(let g=1;g<16;g+=3)r(S.OAK_LOG_SIDE,g,0,"#473620",1,16);s(S.OAK_LOG_TOP,["#b5945f","#a68653","#c2a069"]),r(S.OAK_LOG_TOP,0,0,"#614c30",16,2),r(S.OAK_LOG_TOP,0,14,"#614c30",16,2),r(S.OAK_LOG_TOP,0,0,"#614c30",2,16),r(S.OAK_LOG_TOP,14,0,"#614c30",2,16),s(S.OAK_PLANKS,["#b8945f","#ad8a55","#c49f68","#a3814e"]);for(const g of[3,7,11,15])r(S.OAK_PLANKS,0,g,"#7d623b",16,1);s(S.LEAVES,["#3c8527","#499c30","#2f6e1d","#54ad39","#347821"]),s(S.SAND,["#dfd39c","#e8dca6","#d4c78e","#eee3b0"]),s(S.WATER,["#2f89e8","#3e9bfa","#2678d4","#56adff"]);for(let g=2;g<16;g+=4)r(S.WATER,g*3%10,g,"#99ceff",5,1);{const[g,h]=n(S.GLASS);t.clearRect(g,h,16,16),r(S.GLASS,0,0,"#d8f3ff",16,1),r(S.GLASS,0,15,"#9ad1ea",16,1),r(S.GLASS,0,0,"#d8f3ff",1,16),r(S.GLASS,15,0,"#9ad1ea",1,16),r(S.GLASS,3,3,"#ffffff",2,1)}s(S.BRICK,["#9e493b","#ad5344","#8f4033"]);for(const g of[3,7,11,15])r(S.BRICK,0,g,"#cbbfb3",16,1);o(S.GOLD,"#f7c622","#fff08a","#c28f08"),o(S.DIAMOND,"#4eedd9","#b8fff6","#22a898"),o(S.EMERALD_SAFE,"#23d160","#9effbe","#128a3c"),r(S.EMERALD_SAFE,6,4,"#ffffff",4,8),r(S.EMERALD_SAFE,4,6,"#ffffff",8,4),s(S.LAVA,["#ff5500","#ff7700","#e63900","#ffaa00","#ffcc22"]),r(S.LAVA,2,3,"#ffee55",5,2),r(S.LAVA,9,10,"#ffee55",4,3),s(S.SLIME,["#68d84b","#77e858","#5cc740"]),r(S.SLIME,0,0,"#9dff85",16,2),r(S.SLIME,3,3,"#48b02e",10,10),r(S.SLIME,5,5,"#8eff73",6,6),s(S.GLOWSTONE,["#ffe57f","#ffd54f","#fff8c9","#f0ad28"]),r(S.GLOWSTONE,4,4,"#ffffff",8,8),s(S.BOOKSHELF,["#b8945f","#ad8a55"]),r(S.BOOKSHELF,1,2,"#3d2c19",14,5),r(S.BOOKSHELF,1,9,"#3d2c19",14,5);const c=["#d93829","#266dd3","#f2c12e","#2ea84e","#9b4dca","#e87a24"];for(let g=2;g<14;g+=2)r(S.BOOKSHELF,g,3,c[g*3%c.length],2,4),r(S.BOOKSHELF,g,10,c[(g*5+1)%c.length],2,4);s(S.TNT_SIDE,["#d93426","#c72a1c"]),r(S.TNT_SIDE,0,5,"#f2f2f2",16,6),r(S.TNT_SIDE,3,6,"#111111",10,4),s(S.TNT_TOP,["#a8281d","#8c2017","#c73224"]),r(S.TNT_TOP,6,6,"#f0f0f0",4,4),s(S.PITCH_LIGHT,["#47b839","#50c441","#42ad34"]),s(S.PITCH_DARK,["#37992b","#3ea632","#318c26"]),s(S.PITCH_LINE,["#f4f7f5","#ffffff","#e8ede9"]);{const[g,h]=n(S.GOAL_NET);t.clearRect(g,h,16,16);for(let u=0;u<16;u+=4)r(S.GOAL_NET,u,0,"#f4f6f9",1,16),r(S.GOAL_NET,0,u,"#f4f6f9",16,1)}o(S.LEEDS_WHITE,"#f5f7fa","#ffffff","#cfd8e3"),o(S.LEEDS_BLUE,"#1D428A","#3965bd","#112959"),o(S.LEEDS_YELLOW,"#FFCD00","#ffe566","#cc9f00"),s(S.LEEDS_CREST,["#1D428A","#183978"]),r(S.LEEDS_CREST,0,0,"#FFCD00",16,2),r(S.LEEDS_CREST,0,14,"#FFCD00",16,2),r(S.LEEDS_CREST,0,0,"#FFCD00",2,16),r(S.LEEDS_CREST,14,0,"#FFCD00",2,16),r(S.LEEDS_CREST,5,4,"#ffffff",6,8),r(S.LEEDS_CREST,6,6,"#FFCD00",4,4),s(S.HARVEY_9,["#ffffff","#f3f6fb"]),r(S.HARVEY_9,0,0,"#1D428A",16,2),r(S.HARVEY_9,0,2,"#FFCD00",16,1),r(S.HARVEY_9,0,14,"#1D428A",16,2),r(S.HARVEY_9,5,4,"#1D428A",6,2),r(S.HARVEY_9,5,4,"#1D428A",2,5),r(S.HARVEY_9,9,4,"#1D428A",2,9),r(S.HARVEY_9,5,8,"#1D428A",6,2),r(S.HARVEY_9,5,11,"#1D428A",6,2),s(S.BEDROCK,["#333333","#4a4a4a","#222222","#5c5c5c"]),s(S.FLOWER_GRASS_TOP,["#5ec449","#67cf51","#54b840","#73db5c"]),r(S.FLOWER_GRASS_TOP,3,4,"#ff7eb9",2,2),r(S.FLOWER_GRASS_TOP,11,10,"#fff066",2,2),r(S.FLOWER_GRASS_TOP,9,3,"#ffffff",1,1),o(S.PEARL_MARBLE,"#f7f4fa","#ffffff","#dcd3e6"),s(S.CASTLE_PINK_BRICK,["#f788be","#ff99ca","#eb78b0"]);for(const g of[3,7,11,15])r(S.CASTLE_PINK_BRICK,0,g,"#ffe6f2",16,1);r(S.CASTLE_PINK_BRICK,7,0,"#ffe6f2",1,4),r(S.CASTLE_PINK_BRICK,3,4,"#ffe6f2",1,4),r(S.CASTLE_PINK_BRICK,11,4,"#ffe6f2",1,4),r(S.CASTLE_PINK_BRICK,7,8,"#ffe6f2",1,4),o(S.ROSE_QUARTZ,"#ffb3d9","#ffe6f3","#d97aa8"),o(S.LAVENDER_BLOCK,"#c490ff","#e5ccff","#8f59cc"),s(S.MAGENTA_SPIRE,["#d63384","#e34493","#c22574"]);for(let g=3;g<16;g+=4)r(S.MAGENTA_SPIRE,0,g,"#ff85c0",16,1);s(S.ROYAL_CARPET,["#d62865","#e0316e","#c4215a"]),r(S.ROYAL_CARPET,0,0,"#ffd43b",16,2),r(S.ROYAL_CARPET,0,14,"#ffd43b",16,2),s(S.ROSIE_CROWN,["#fff0f7","#ffe3f1"]),r(S.ROSIE_CROWN,0,0,"#ffd43b",16,2),r(S.ROSIE_CROWN,0,14,"#ffd43b",16,2),r(S.ROSIE_CROWN,0,0,"#ffd43b",2,16),r(S.ROSIE_CROWN,14,0,"#ffd43b",2,16),r(S.ROSIE_CROWN,4,4,"#ffb700",8,2),r(S.ROSIE_CROWN,7,2,"#ffb700",2,2),r(S.ROSIE_CROWN,5,7,"#d62872",2,6),r(S.ROSIE_CROWN,7,7,"#d62872",3,1),r(S.ROSIE_CROWN,10,8,"#d62872",1,2),r(S.ROSIE_CROWN,7,10,"#d62872",3,1),r(S.ROSIE_CROWN,9,11,"#d62872",2,2);{const[g,h]=n(S.PINK_GLASS);t.clearRect(g,h,16,16),r(S.PINK_GLASS,0,0,"#ffc2e2",16,2),r(S.PINK_GLASS,0,14,"#e68ab8",16,2),r(S.PINK_GLASS,0,0,"#ffc2e2",2,16),r(S.PINK_GLASS,14,0,"#e68ab8",2,16)}s(S.PURE_SNOW,["#f7fbff","#ffffff","#eaf4fc"]),s(S.SNOW_GRASS_SIDE,["#8c6547","#7d593e"]);for(let g=0;g<16;g++)for(let h=0;h<a[g];h++)r(S.SNOW_GRASS_SIDE,g,h,"#ffffff");o(S.PACKED_ICE,"#7cc6fe","#c9e9ff","#4da3e8"),o(S.FROZEN_CRYSTAL_ICE,"#9be8ff","#ffffff","#4cc3f7"),r(S.FROZEN_CRYSTAL_ICE,7,3,"#ffffff",2,10),r(S.FROZEN_CRYSTAL_ICE,3,7,"#ffffff",10,2);for(let g=0;g<16;g++){const h=g<4?"#69f0ae":g<8?"#40c4ff":g<12?"#b388ff":"#ff80ab";r(S.AURORA_GLOW,0,g,h,16,1)}s(S.FROST_BRICK,["#8bd3f7","#9ddcf9","#77c2eb"]);for(const g of[3,7,11,15])r(S.FROST_BRICK,0,g,"#e1f6ff",16,1);s(S.SNOWMAN_FACE,["#ffffff","#f2f9ff"]),r(S.SNOWMAN_FACE,4,4,"#222831",2,2),r(S.SNOWMAN_FACE,10,4,"#222831",2,2),r(S.SNOWMAN_FACE,7,7,"#ff7b00",4,2),r(S.SNOWMAN_FACE,4,11,"#222831",8,1),s(S.BIRCH_SIDE,["#f4f4f0","#eaeae4","#ffffff"]),r(S.BIRCH_SIDE,2,3,"#4a4a48",3,1),r(S.BIRCH_SIDE,10,8,"#4a4a48",4,1),s(S.BIRCH_TOP,["#d9c69e","#cfb98e"]),s(S.CHERRY_BLOSSOM,["#ff85c1","#ff9ece","#f26ca7","#ffb8dc"]),s(S.CLOUD_BOUNCE,["#ffbde6","#ffc9ec","#ffaadf"]),r(S.CLOUD_BOUNCE,4,5,"#ffffff",8,6);const l=["#ff4f79","#ff4f79","#ff9233","#ff9233","#ffe047","#ffe047","#4ee69d","#4ee69d","#4dc4ff","#4dc4ff","#8c66ff","#8c66ff","#e066ff","#e066ff","#ff85c1","#ff85c1"];for(let g=0;g<16;g++)r(S.RAINBOW_PRISM,0,g,l[g],16,1);s(S.PORTAL_ROSIE,["#d633ff","#ff66cc","#9933ff","#ffb3ff"]),r(S.PORTAL_ROSIE,4,4,"#ffffff",8,2),r(S.PORTAL_ROSIE,5,10,"#ffe066",6,2),s(S.PORTAL_HARVEY,["#1d62d9","#38b6ff","#ffcd00","#70d6ff"]),r(S.PORTAL_HARVEY,4,4,"#ffffff",8,2),r(S.PORTAL_HARVEY,5,10,"#ffcd00",6,2);const d=[[S.LEGO_RED_TOP,S.LEGO_RED_SIDE,"#e32619"],[S.LEGO_BLUE_TOP,S.LEGO_BLUE_SIDE,"#0057a8"],[S.LEGO_YELLOW_TOP,S.LEGO_YELLOW_SIDE,"#f7d117"],[S.LEGO_GREEN_TOP,S.LEGO_GREEN_SIDE,"#28a745"],[S.LEGO_ORANGE_TOP,S.LEGO_ORANGE_SIDE,"#ff7b00"],[S.LEGO_WHITE_TOP,S.LEGO_WHITE_SIDE,"#f0f3f7"],[S.LEGO_PURPLE_TOP,S.LEGO_PURPLE_SIDE,"#8b3dff"],[S.BRICK_PINK_TOP,S.BRICK_PINK_SIDE,"#ff66b3"],[S.BRICK_SKY_TOP,S.BRICK_SKY_SIDE,"#5cc8ff"],[S.BRICK_MINT_TOP,S.BRICK_MINT_SIDE,"#4ee69d"]];for(const[g,h,u]of d){const v=Cs(u,1.22),y=Cs(u,.76);r(h,0,0,u,16,16),r(h,0,0,v,16,1),r(h,0,0,v,1,16),r(h,0,15,y,16,1),r(h,15,0,y,1,16),r(h,2,2,v,1,11),r(g,0,0,u,16,16),r(g,0,0,v,16,1),r(g,0,15,y,16,1);for(const x of[2,10])for(const O of[2,10])r(g,x,O,v,4,1),r(g,x,O+1,u,4,2),r(g,x,O+3,y,4,1)}const p=g=>{s(g,["#323741","#292d36","#3c424f","#23262e"]);for(const h of[3,7,11,15])r(g,0,h,"#1d2027",16,1),r(g,h*3%11,h-1,"#484f5e",5,1)};p(S.DEEPSLATE),s(S.OBSIDIAN,["#161024","#211636","#100b1c","#2c1d47"]);for(const[g,h]of[[2,3],[9,2],[5,8],[12,10],[3,13],[10,14]])r(S.OBSIDIAN,g,h,"#4e3180",3,1),r(S.OBSIDIAN,g+1,h+1,"#6c46ab",1,1);const f=(g,h,u,v)=>{p(g);for(const[y,x]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(g,y,x,h,3,3),r(g,y,x,u,2,1),r(g,y+2,x+2,v,1,1)};f(S.COAL_ORE,"#15171c","#2c3038","#090a0c"),f(S.DEEP_GOLD_ORE,"#f5b800","#fff28c","#b57b00"),f(S.EMERALD_ORE,"#17dd62","#82ffad","#0b8f3c"),f(S.DEEP_DIAMOND_ORE,"#4eedd9","#bdfff6","#199e8d"),p(S.DINO_FOSSIL),r(S.DINO_FOSSIL,7,1,"#f4eedc",2,14);for(const g of[3,7,11])r(S.DINO_FOSSIL,2,g,"#f4eedc",12,2),r(S.DINO_FOSSIL,3,g,"#ffffff",10,1),r(S.DINO_FOSSIL,2,g+2,"#cfc4a9",2,1),r(S.DINO_FOSSIL,12,g+2,"#cfc4a9",2,1);s(S.IRON_ORE,["#7d7d7d","#868686","#737373","#8f8f8f"]);for(const[g,h]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(S.IRON_ORE,g,h,"#d8af93",3,3),r(S.IRON_ORE,g,h,"#f7decb",2,1),r(S.IRON_ORE,g+2,h+2,"#996d51",1,1);for(let g=0;g<16;g++)for(let h=0;h<16;h++){const u=(h+g)%8,v=u<4?u===0?"#f0f5fa":"#ffffff":u===4?"#ff3b47":"#d91925";r(S.CANDY_CANE,h,g,v)}s(S.PINE_NEEDLES,["#144d29","#1c6336","#0f3b1f","#227540"]);for(const[g,h,u]of[[3,3,"#ff2a38"],[11,4,"#ffe600"],[7,8,"#4eedd9"],[3,12,"#ffe600"],[12,11,"#ff5cb8"]])r(S.PINE_NEEDLES,g,h,u,2,2),r(S.PINE_NEEDLES,g,h,"#ffffff",1,1);s(S.XMAS_PRESENT,["#d91e2a","#c41622","#e82c38"]),r(S.XMAS_PRESENT,6,0,"#ffd700",4,16),r(S.XMAS_PRESENT,0,6,"#ffd700",16,4),r(S.XMAS_PRESENT,7,0,"#fff49c",2,16),r(S.XMAS_PRESENT,0,7,"#fff49c",16,2),r(S.XMAS_PRESENT,5,5,"#ffae00",6,6),r(S.XMAS_PRESENT,6,6,"#fff8bf",4,4),s(S.PORTAL_XMAS,["#16823e","#d91e2a","#1fa650","#ff3b47","#ffd700"]);for(const[g,h]of[[3,3],[11,4],[7,8],[4,12],[11,12]])r(S.PORTAL_XMAS,g,h,"#fff8bf",2,2);const m=new Zi(i);m.magFilter=Ie,m.minFilter=Ie,m.colorSpace=ye,m.generateMipmaps=!1,m.needsUpdate=!0;const E=new Map;for(const g of Object.values(ue))g.inInventory&&E.set(g.id,_m(i,g.tiles,!!g.isLego));return{atlasCanvas:i,texture:m,iconDataUrls:E}}function _m(i,t,e){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d");r.imageSmoothingEnabled=!1;const o=(d,p)=>{const f=document.createElement("canvas");f.width=16,f.height=16;const m=f.getContext("2d");m.imageSmoothingEnabled=!1;const E=d%He*16,g=Math.floor(d/He)*16;return m.drawImage(i,E,g,16,16,0,0,16,16),p<1&&(m.fillStyle=`rgba(0,0,0,${1-p})`,m.globalCompositeOperation="source-atop",m.fillRect(0,0,16,16)),f},a=o(t[0],1),c=o(t[1],.82),l=o(t[1],.65);if(r.save(),r.translate(32,10),r.transform(1.4,.7,-1.4,.7,0,0),r.drawImage(a,0,0),r.restore(),r.save(),r.translate(9.6,21.2),r.transform(1.4,.7,0,1.55,0,0),r.drawImage(c,0,0),r.restore(),r.save(),r.translate(32,32.4),r.transform(1.4,-.7,0,1.55,0,0),r.drawImage(l,0,0),r.restore(),e)for(const[d,p]of[[32,15],[22,20],[42,20],[32,25]])r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(d-4,p-1,8,5),r.drawImage(a,1,1,4,4,d-4,p-4,8,5),r.fillStyle="rgba(255,255,255,0.35)",r.fillRect(d-3,p-4,6,2);return s.toDataURL()}const Ke=16,we=-20,Bs=48,Em=Bs-we,Fs=8,zs=8,Ee=Fs*Ke,Re=zs*Ke,Sm=[{dir:[0,1,0],shade:1,tileSlot:0,corners:[{pos:[0,1,1],uv:[0,1],aoOffsets:[[-1,1,0],[0,1,1],[-1,1,1]]},{pos:[1,1,1],uv:[1,1],aoOffsets:[[1,1,0],[0,1,1],[1,1,1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,1,0],[0,1,-1],[1,1,-1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,1,0],[0,1,-1],[-1,1,-1]]}]},{dir:[0,-1,0],shade:.52,tileSlot:2,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,-1,0],[0,-1,-1],[-1,-1,-1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,-1,0],[0,-1,-1],[1,-1,-1]]},{pos:[1,0,1],uv:[1,0],aoOffsets:[[1,-1,0],[0,-1,1],[1,-1,1]]},{pos:[0,0,1],uv:[0,0],aoOffsets:[[-1,-1,0],[0,-1,1],[-1,-1,1]]}]},{dir:[0,0,1],shade:.84,tileSlot:1,corners:[{pos:[0,0,1],uv:[0,1],aoOffsets:[[-1,0,1],[0,-1,1],[-1,-1,1]]},{pos:[1,0,1],uv:[1,1],aoOffsets:[[1,0,1],[0,-1,1],[1,-1,1]]},{pos:[1,1,1],uv:[1,0],aoOffsets:[[1,0,1],[0,1,1],[1,1,1]]},{pos:[0,1,1],uv:[0,0],aoOffsets:[[-1,0,1],[0,1,1],[-1,1,1]]}]},{dir:[0,0,-1],shade:.8,tileSlot:1,corners:[{pos:[1,0,0],uv:[0,1],aoOffsets:[[1,0,-1],[0,-1,-1],[1,-1,-1]]},{pos:[0,0,0],uv:[1,1],aoOffsets:[[-1,0,-1],[0,-1,-1],[-1,-1,-1]]},{pos:[0,1,0],uv:[1,0],aoOffsets:[[-1,0,-1],[0,1,-1],[-1,1,-1]]},{pos:[1,1,0],uv:[0,0],aoOffsets:[[1,0,-1],[0,1,-1],[1,1,-1]]}]},{dir:[1,0,0],shade:.7,tileSlot:1,corners:[{pos:[1,0,1],uv:[0,1],aoOffsets:[[1,0,1],[1,-1,0],[1,-1,1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,0,-1],[1,-1,0],[1,-1,-1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,0,-1],[1,1,0],[1,1,-1]]},{pos:[1,1,1],uv:[0,0],aoOffsets:[[1,0,1],[1,1,0],[1,1,1]]}]},{dir:[-1,0,0],shade:.68,tileSlot:1,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,0,-1],[-1,-1,0],[-1,-1,-1]]},{pos:[0,0,1],uv:[1,1],aoOffsets:[[-1,0,1],[-1,-1,0],[-1,-1,1]]},{pos:[0,1,1],uv:[1,0],aoOffsets:[[-1,0,1],[-1,1,0],[-1,1,1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,0,-1],[-1,1,0],[-1,1,-1]]}]}],vm=[.46,.66,.83,1];class xm{constructor(t){U(this,"data",new Uint8Array(Ee*Em*Re));U(this,"userDeltas",new Map);U(this,"group",new Bt);U(this,"opaqueMat");U(this,"waterMat");U(this,"chunkMeshes",new Map);U(this,"dirtyChunks",new Set);U(this,"activeFluids",new Set);U(this,"fluidLevels",new Map);this.opaqueMat=new ce({map:t,vertexColors:!0,alphaTest:.4}),this.waterMat=new ce({map:t,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1})}clearFluidState(){this.activeFluids.clear(),this.fluidLevels.clear()}index(t,e,n){return(e-we)*(Ee*Re)+n*Ee+t}inBounds(t,e,n){return t>=0&&t<Ee&&e>=we&&e<Bs&&n>=0&&n<Re}getBlock(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]:_.AIR}setBlock(t,e,n,s,r=!1){if(!this.inBounds(t,e,n))return!1;const o=this.index(t,e,n);if(this.data[o]===s)return!1;if(this.data[o]=s,r&&this.userDeltas.set(o,s),s===_.WATER||s===_.LAVA)this.fluidLevels.has(o)||this.fluidLevels.set(o,s===_.WATER?6:4),this.activeFluids.add(o);else if(s===_.AIR){this.fluidLevels.delete(o),this.activeFluids.delete(o);for(const[f,m,E]of[[t,e+1,n],[t+1,e,n],[t-1,e,n],[t,e,n+1],[t,e,n-1]]){if(!this.inBounds(f,m,E))continue;const g=this.getBlock(f,m,E);if(g===_.WATER||g===_.LAVA){const h=this.index(f,m,E);this.fluidLevels.has(h)||this.fluidLevels.set(h,g===_.WATER?6:4),this.activeFluids.add(h)}}}const c=Math.floor(t/Ke),l=Math.floor(n/Ke);this.markChunkDirty(c,l);const d=t%Ke,p=n%Ke;return d===0&&c>0&&this.markChunkDirty(c-1,l),d===Ke-1&&c<Fs-1&&this.markChunkDirty(c+1,l),p===0&&l>0&&this.markChunkDirty(c,l-1),p===Ke-1&&l<zs-1&&this.markChunkDirty(c,l+1),!0}isSolid(t,e,n){if(e<we)return!0;if(!this.inBounds(t,e,n))return t<0||t>=Ee||n<0||n>=Re;const s=this.data[this.index(t,e,n)];return ue[s]?.solid??!1}isOpaqueForAO(t,e,n){if(!this.inBounds(t,e,n))return!1;const s=this.data[this.index(t,e,n)];return ue[s]?.opaque??!1}markAllChunksDirty(){for(let t=0;t<zs;t++)for(let e=0;e<Fs;e++)this.markChunkDirty(e,t)}markChunkDirty(t,e){t<0||t>=Fs||e<0||e>=zs||this.dirtyChunks.add(`${t},${e}`)}rebuildDirtyChunks(t=64){let e=0;for(const n of Array.from(this.dirtyChunks)){this.dirtyChunks.delete(n);const[s,r]=n.split(",").map(Number);if(this.rebuildChunk(s,r),e++,e>=t)break}}rebuildChunk(t,e){const n=`${t},${e}`,s=this.chunkMeshes.get(n);s?.opaque&&(this.group.remove(s.opaque),s.opaque.geometry.dispose()),s?.water&&(this.group.remove(s.water),s.water.geometry.dispose());const r=[],o=[],a=[],c=[],l=[],d=[],p=[],f=[],m=t*Ke,E=e*Ke,g=1/He,h=1/Ho,u=8e-4;for(let y=we;y<Bs;y++)for(let x=E;x<E+Ke;x++)for(let O=m;O<m+Ke;O++){const L=this.getBlock(O,y,x);if(L===_.AIR)continue;const R=ue[L];if(!R)continue;const I=!!R.translucent,T=I?l:r,M=I?d:o,w=I?p:a,X=I?f:c;for(let H=0;H<6;H++){const J=Sm[H],Z=O+J.dir[0],K=y+J.dir[1],Q=x+J.dir[2],V=this.getBlock(Z,K,Q),ct=ue[V];if(I){if(V===L||ct?.opaque)continue}else if(R.cutout){if(ct?.opaque)continue}else if(ct?.opaque)continue;const ht=R.tiles[J.tileSlot],vt=ht%He,Dt=Math.floor(ht/He),jt=vt*g+u,j=(vt+1)*g-u,rt=1-Dt*h-u,gt=1-(Dt+1)*h+u,st=T.length/3,At=[];for(let It=0;It<4;It++){const Rt=J.corners[It];T.push(O+Rt.pos[0],y+Rt.pos[1]-((L===_.WATER||L===_.LAVA)&&J.dir[1]===1?.12:0),x+Rt.pos[2]);const ne=Rt.uv[0]===0?jt:j,wt=Rt.uv[1]===0?rt:gt;M.push(ne,wt);let Ft=J.shade;if(R.emissive)At.push(3),Ft=1;else{const D=this.isOpaqueForAO(O+Rt.aoOffsets[0][0],y+Rt.aoOffsets[0][1],x+Rt.aoOffsets[0][2])?1:0,ge=this.isOpaqueForAO(O+Rt.aoOffsets[1][0],y+Rt.aoOffsets[1][1],x+Rt.aoOffsets[1][2])?1:0,zt=this.isOpaqueForAO(O+Rt.aoOffsets[2][0],y+Rt.aoOffsets[2][1],x+Rt.aoOffsets[2][2])?1:0,Vt=D&&ge?0:3-(D+ge+zt);At.push(Vt),Ft*=vm[Vt]}w.push(Ft,Ft,Ft)}At[0]+At[2]>At[1]+At[3]?X.push(st,st+1,st+2,st,st+2,st+3):X.push(st+1,st+2,st+3,st+1,st+3,st),R.isLego&&H===0&&V===_.AIR&&this.appendLegoStuds(O,y+1,x,R.tiles[0],g,h,u,r,o,a,c)}}const v={};if(c.length>0){const y=new Ue;y.setAttribute("position",new pe(r,3)),y.setAttribute("uv",new pe(o,2)),y.setAttribute("color",new pe(a,3)),y.setIndex(c),y.computeBoundingSphere();const x=new Y(y,this.opaqueMat);this.group.add(x),v.opaque=x}if(f.length>0){const y=new Ue;y.setAttribute("position",new pe(l,3)),y.setAttribute("uv",new pe(d,2)),y.setAttribute("color",new pe(p,3)),y.setIndex(f),y.computeBoundingSphere();const x=new Y(y,this.waterMat);x.renderOrder=2,this.group.add(x),v.water=x}this.chunkMeshes.set(n,v)}appendLegoStuds(t,e,n,s,r,o,a,c,l,d,p){const f=s%He,m=Math.floor(s/He),E=(f+.5)*r,g=1-(m+.5)*o,h=.14,u=.13,v=[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],y=(x,O,L,R,I)=>{const T=c.length/3;c.push(...x,...O,...L,...R),l.push(E,g,E+a,g,E+a,g+a,E,g+a);for(let M=0;M<4;M++)d.push(I,I,I);p.push(T,T+1,T+2,T,T+2,T+3)};for(const[x,O]of v){const L=t+x-u,R=t+x+u,I=n+O-u,T=n+O+u,M=e,w=e+h;y([L,w,T],[R,w,T],[R,w,I],[L,w,I],1.05),y([L,M,T],[R,M,T],[R,w,T],[L,w,T],.88),y([R,M,I],[L,M,I],[L,w,I],[R,w,I],.78),y([R,M,T],[R,M,I],[R,w,I],[R,w,T],.72),y([L,M,I],[L,M,T],[L,w,T],[L,w,I],.72)}}raycast(t,e,n=7.5,s=!1){const r=e.x,o=e.y,a=e.z,c=Math.hypot(r,o,a);if(c<1e-6)return null;const l=r/c,d=o/c,p=a/c;let f=Math.floor(t.x),m=Math.floor(t.y),E=Math.floor(t.z);const g=l>0?1:-1,h=d>0?1:-1,u=p>0?1:-1,v=l===0?1/0:Math.abs(1/l),y=d===0?1/0:Math.abs(1/d),x=p===0?1/0:Math.abs(1/p);let O=l===0?1/0:(l>0?f+1-t.x:t.x-f)*v,L=d===0?1/0:(d>0?m+1-t.y:t.y-m)*y,R=p===0?1/0:(p>0?E+1-t.z:t.z-E)*x,I=0,T=0,M=0,w=0;for(;I<=n;){if(this.inBounds(f,m,E)){const X=this.getBlock(f,m,E);if(!(X===_.AIR||X===_.PORTAL_ROSIE||X===_.PORTAL_HARVEY||X===_.PORTAL_XMAS||!s&&(X===_.WATER||X===_.LAVA)))return{x:f,y:m,z:E,nx:T,ny:M,nz:w,placeX:f+T,placeY:m+M,placeZ:E+w,blockId:X,distance:I}}O<L?O<R?(f+=g,I=O,O+=v,T=-g,M=0,w=0):(E+=u,I=R,R+=x,T=0,M=0,w=-u):L<R?(m+=h,I=L,L+=y,T=0,M=-h,w=0):(E+=u,I=R,R+=x,T=0,M=0,w=-u)}return null}getHighestSolidY(t,e){const n=Math.max(0,Math.min(Ee-1,Math.floor(t))),s=Math.max(0,Math.min(Re-1,Math.floor(e)));for(let r=Bs-1;r>=we;r--)if(this.isSolid(n,r,s))return r+1;return we+1}serializeDeltas(){return Array.from(this.userDeltas.entries())}applyDeltas(t){this.userDeltas.clear();for(const[e,n]of t)e>=0&&e<this.data.length&&(this.data[e]=n,this.userDeltas.set(e,n));this.markAllChunksDirty()}detonateTNT(t,e,n,s=2.6,r,o){const a=[];this.inBounds(t,e,n)&&(this.setBlock(t,e,n,_.AIR,!0),a.push([t,e,n]));const c=Math.ceil(s),l=s*s;for(let d=-c;d<=c;d++)for(let p=-c;p<=c;p++)for(let f=-c;f<=c;f++){if(f===0&&d===0&&p===0||f*f+d*d*1.15+p*p>l)continue;const m=t+f,E=e+d,g=n+p;if(!this.inBounds(m,E,g)||E<=we)continue;const h=this.getBlock(m,E,g);if(h===_.AIR||h===_.OBSIDIAN)continue;if(h===_.TNT_POPPER){this.setBlock(m,E,g,_.AIR,!0),a.push([m,E,g]),o?.(m,E,g);continue}const u=ue[h];!u||!u.breakable||this.setBlock(m,E,g,_.AIR,!0)&&(a.push([m,E,g]),r?.(h,m,E,g))}return a}stepFluids(t){if(this.activeFluids.size===0)return 0;const e=Array.from(this.activeFluids).slice(0,96),n=Ee*Re;let s=0;for(const r of e){this.activeFluids.delete(r);const o=this.data[r];if(o!==_.WATER&&o!==_.LAVA)continue;const a=Math.floor(r/n),c=a+we,l=r-a*n,d=Math.floor(l/Ee),p=l-d*Ee,f=o===_.WATER?6:4,m=this.fluidLevels.get(r)??f;if(c-1>we){const g=this.getBlock(p,c-1,d);if(g===_.AIR){const h=this.index(p,c-1,d);this.fluidLevels.set(h,f-1),this.setBlock(p,c-1,d,o,!0)&&(s++,t?.(p,c-1,d,o)),this.activeFluids.add(r);continue}(o===_.WATER&&g===_.LAVA||o===_.LAVA&&g===_.WATER)&&this.setBlock(p,c-1,d,_.OBSIDIAN,!0)&&(s++,t?.(p,c-1,d,_.OBSIDIAN))}if(!(m<=1||!(this.isSolid(p,c-1,d)||(this.getBlock(p,c-1,d)===_.WATER||this.getBlock(p,c-1,d)===_.LAVA)&&this.isSolid(p,c-2,d))))for(const[g,h]of[[p+1,d],[p-1,d],[p,d+1],[p,d-1]]){if(g<=1||g>=Ee-2||h<=1||h>=Re-2)continue;const u=this.getBlock(g,c,h);if(o===_.WATER&&u===_.LAVA||o===_.LAVA&&u===_.WATER)this.setBlock(g,c,h,_.COBBLESTONE,!0)&&(s++,t?.(g,c,h,_.COBBLESTONE));else if(u===_.AIR){const y=c-1>we&&this.getBlock(g,c-1,h)===_.AIR?Math.max(m-1,3):m-1,x=this.index(g,c,h);this.fluidLevels.set(x,y),this.setBlock(g,c,h,o,!0)&&(s++,t?.(g,c,h,o))}}}return s}}const Hi={label:"👑 ROSIE'S CASTLE PORTAL",x:76.5,z:51.5,arrivalX:33.5,arrivalY:9.5,arrivalZ:61.5,arrivalYaw:0},Wi={label:"⚽ HARVEY'S STADIUM PORTAL",x:45.5,z:58.5,arrivalX:68.5,arrivalY:10.5,arrivalZ:58.5,arrivalYaw:0},ym=[{name:"North Stand Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:23.2,maxZ:26.2},{name:"South Kop Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:61.8,maxZ:64.8}],Dr=[{id:"home",label:"Home",emoji:"🏠",x:68.5,y:10.5,z:58.5,yaw:0,pitch:.09},{id:"stadium",label:"Pitch",emoji:"⚽",x:33.5,y:9.5,z:46.8,yaw:0,pitch:-.05},{id:"lego",label:"LEGO",emoji:"🧱",x:92.5,y:9.5,z:56.5,yaw:0,pitch:.05},{id:"mine",label:"Mine",emoji:"⛏️",x:96.5,y:9.2,z:76.2,yaw:Math.PI,pitch:-.05},{id:"lava",label:"Arena",emoji:"🌋",x:64.5,y:9.5,z:79.5,yaw:Math.PI,pitch:.1},{id:"obby",label:"Obby",emoji:"☁️",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}],Gs={label:"🎄✨ SECRET CHRISTMAS PORTAL!",x:80.5,z:77.5,arrivalX:64.5,arrivalY:9.5,arrivalZ:62.5,arrivalYaw:0},Nr=[{id:"tree",label:"Xmas Tree",emoji:"🎄",x:64.5,y:9.5,z:61.5,yaw:0,pitch:.14},{id:"santa",label:"Workshop",emoji:"🎅",x:34.5,y:9.5,z:55.5,yaw:0,pitch:.08},{id:"rink",label:"Ice Rink",emoji:"⛸️",x:96.5,y:9.5,z:65.5,yaw:0,pitch:.05},{id:"gifts",label:"Presents",emoji:"🎁",x:64.5,y:9.5,z:53.5,yaw:0,pitch:.1}],Ls=[{id:"castle",label:"Castle",emoji:"🏰",x:33.5,y:9.5,z:61.5,yaw:0,pitch:.1},{id:"frozen",label:"Frozen",emoji:"❄️",x:94.5,y:9.5,z:59.5,yaw:0,pitch:.12},{id:"meadow",label:"Unicorns",emoji:"🦄",x:64.5,y:9.5,z:78.5,yaw:Math.PI,pitch:.1},{id:"pool",label:"Lagoon",emoji:"🏊‍♀️",x:64.5,y:9.5,z:58.5,yaw:0,pitch:.1},{id:"obby",label:"Sky Obby",emoji:"☁️",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}],Mm={H:["10001","10001","10001","11111","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],V:["10001","10001","10001","10001","10001","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],Y:["10001","10001","01010","00100","00100","00100","00100"],O:["01110","10001","10001","10001","10001","10001","01110"],S:["01111","10000","10000","01110","00001","00001","11110"],I:["11111","00100","00100","00100","00100","00100","11111"],X:["10001","10001","01010","00100","01010","10001","10001"],M:["10001","11011","10101","10101","10001","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"]};function z(i,t,e,n,s,r,o,a){const c=Math.max(0,Math.min(t,s)),l=Math.min(Ee-1,Math.max(t,s)),d=Math.max(we,Math.min(e,r)),p=Math.min(47,Math.max(e,r)),f=Math.max(0,Math.min(n,o)),m=Math.min(Re-1,Math.max(n,o));for(let E=d;E<=p;E++)for(let g=f;g<=m;g++)for(let h=c;h<=l;h++)i.data[i.index(h,E,g)]=a}function Ti(i,t,e,n,s=7){const r=n==="to-christmas"?_.CANDY_CANE:n==="to-rosie"?_.CASTLE_PINK_BRICK:_.LEEDS_BLUE,o=n==="to-christmas"||n==="to-rosie"?_.GOLD_BLOCK:_.LEEDS_YELLOW,a=n==="to-christmas"?_.PURE_SNOW:n==="to-rosie"?_.ROYAL_CARPET:_.LEEDS_WHITE,c=n==="to-christmas"?_.XMAS_PRESENT:n==="to-rosie"?_.ROSIE_CROWN:_.HARVEY_GOLD_9,l=n==="to-christmas"?_.PORTAL_XMAS:n==="to-rosie"?_.PORTAL_ROSIE:_.PORTAL_HARVEY;z(i,t-4,s,e-3,t+4,s,e+4,o),z(i,t-2,s,e-3,t+2,s,e+4,a),z(i,t-4,s+1,e-3,t+4,s+8,e+4,_.AIR),z(i,t-3,s+1,e,t-3,s+6,e+1,r),z(i,t+3,s+1,e,t+3,s+6,e+1,r),z(i,t-3,s+6,e,t+3,s+6,e+1,r),z(i,t-2,s+1,e,t+2,s+5,e+1,l);for(const d of[e,e+1])i.data[i.index(t-3,s+6,d)]=_.GLOWSTONE,i.data[i.index(t+3,s+6,d)]=_.GLOWSTONE;z(i,t-2,s+7,e,t+2,s+7,e+1,o),i.data[i.index(t,s+8,e)]=c,i.data[i.index(t,s+8,e+1)]=c}function $c(i,t){const e=[[45,9,77,_.SLIME_BOUNCE],[41,12,81,t?_.BRICK_PINK:_.LEGO_RED],[37,14,84,t?_.BRICK_SKY:_.LEGO_BLUE],[34,16,88,t?_.CLOUD_BOUNCE:_.SLIME_BOUNCE],[34,20,93,t?_.RAINBOW_PRISM:_.LEGO_YELLOW],[38,22,97,t?_.BRICK_MINT:_.LEGO_GREEN],[42,24,99,t?_.CLOUD_BOUNCE:_.SLIME_BOUNCE]];for(const[n,s,r,o]of e)z(i,n-1,s,r-1,n+1,s,r+1,o);z(i,38,27,101,46,27,109,t?_.CLOUD_BOUNCE:_.PEARL_MARBLE),z(i,39,28,102,45,28,108,_.GOLD_BLOCK),i.data[i.index(42,29,105)]=t?_.ROSIE_CROWN:_.HARVEY_GOLD_9,i.data[i.index(39,29,102)]=_.DIAMOND_BLOCK,i.data[i.index(45,29,102)]=_.DIAMOND_BLOCK,i.data[i.index(39,29,108)]=_.GLOWSTONE,i.data[i.index(45,29,108)]=_.GLOWSTONE}function Am(i,t="harvey"){if(i.clearFluidState(),i.data.fill(_.AIR),t==="christmas"){Pm(i),i.markAllChunksDirty();return}if(t==="rosie"||t==="frozen"||t==="rainbow"){Lm(i,t),i.markAllChunksDirty();return}if(t==="lego"){Ys(i);for(let e=0;e<Re;e++)for(let n=0;n<Ee;n++){for(let r=2;r<=6;r++)i.data[i.index(n,r,e)]=_.DIRT;const s=(Math.floor(n/16)+Math.floor(e/16))%2===0;i.data[i.index(n,7,e)]=s?_.LEGO_GREEN:_.GRASS}Ks(i,"HARVEY",52,!1),oc(i),Ti(i,76,51,"to-rosie"),i.markAllChunksDirty();return}Ys(i);for(let e=0;e<Re;e++)for(let n=0;n<Ee;n++){const s=Math.sin(n*.075)*2.1+Math.cos(e*.07)*2.1+Math.sin((n+e)*.045)*1.6;let r=Math.round(7.5+s);e<18&&(r=Math.max(r,11+Math.round((18-e)*.35)));const o=n>=11&&n<=55&&e>=18&&e<=70,a=n>=55&&n<=80&&e>=46&&e<=76,c=n>=78&&n<=112&&e>=26&&e<=64,l=n>=46&&n<=84&&e>=75&&e<=112,d=n>=84&&n<=105&&e>=74&&e<=97;(o||a||c||l||d)&&(r=7);const p=!o&&!a&&!c&&!l&&!d&&e>66&&e<74&&n>84&&n<118;p&&(r=5);for(let f=2;f<=r;f++){let m=_.STONE;if(f===r)m=r<=5?_.SAND:_.GRASS;else if(f>=r-2)m=_.DIRT;else{const g=((n*26544357^f*19349663^e*83492791)>>>0)%100;g<9?m=_.IRON_ORE:g>=9&&g<16&&(m=_.COAL_ORE)}i.data[i.index(n,f,e)]=m}p&&(i.data[i.index(n,6,e)]=_.WATER,i.data[i.index(n,7,e)]=_.WATER)}Ks(i,"HARVEY",52,!1),Tm(i),bm(i),oc(i),Rm(i),$c(i,!1),Cm(i),Ti(i,76,51,"to-rosie");for(const[e,n]of[[8,18],[6,40],[8,66],[18,82],[108,80],[114,48],[116,26],[92,18],[38,14]])Zc(i,e,i.getHighestSolidY(e,n),n,_.OAK_LOG,_.LEAVES);i.markAllChunksDirty()}function Zc(i,t,e,n,s,r){z(i,t,e,n,t,e+4,n,s),z(i,t-2,e+3,n-2,t+2,e+4,n+2,r),z(i,t-1,e+5,n-1,t+1,e+6,n+1,r),z(i,t,e,n,t,e+4,n,s)}function Ks(i,t,e,n){const o=n?_.LAVENDER_BLOCK:_.LEEDS_BLUE,a=n?_.GOLD_BLOCK:_.LEEDS_YELLOW;z(i,e-2,12,14,e+t.length*6+1,14,16,o),z(i,e-2,14,16,e+t.length*6+1,14,16,a);for(let c=0;c<t.length;c++){const l=Mm[t[c]];if(!l)continue;const d=e+c*6,p=n?c%2===0?_.ROSE_QUARTZ:_.FROZEN_CRYSTAL_ICE:_.LEEDS_WHITE,f=n?_.MAGENTA_SPIRE:_.LEEDS_BLUE;for(let m=0;m<7;m++)for(let E=0;E<5;E++)if(l[m][E]==="1"){const g=15+(6-m);i.data[i.index(d+E,g,16)]=m===0?_.GOLD_BLOCK:p,i.data[i.index(d+E,g,15)]=f}}for(let c=e;c<=e+t.length*6-2;c+=6)i.data[i.index(c,14,17)]=_.GLOWSTONE}function Tm(i){for(let c=24;c<=64;c++){const l=Math.floor((c-26)/3)%2===0;for(let d=17;d<=49;d++){i.data[i.index(d,7,c)]=l?_.PITCH_TURF_LIGHT:_.PITCH_TURF_DARK;for(let p=8;p<=24;p++)i.data[i.index(d,p,c)]=_.AIR}}for(let c=19;c<=47;c++)i.data[i.index(c,7,26)]=_.PITCH_WHITE_LINE,i.data[i.index(c,7,62)]=_.PITCH_WHITE_LINE,i.data[i.index(c,7,44)]=_.PITCH_WHITE_LINE;for(let c=26;c<=62;c++)i.data[i.index(19,7,c)]=_.PITCH_WHITE_LINE,i.data[i.index(47,7,c)]=_.PITCH_WHITE_LINE;for(let c=-4;c<=4;c++)for(let l=-4;l<=4;l++)Math.round(Math.hypot(l,c))===4&&(i.data[i.index(33+l,7,44+c)]=_.PITCH_WHITE_LINE);i.data[i.index(33,7,44)]=_.PITCH_WHITE_LINE;for(let c=26;c<=40;c++)i.data[i.index(c,7,32)]=_.PITCH_WHITE_LINE,i.data[i.index(c,7,56)]=_.PITCH_WHITE_LINE;for(let c=0;c<=6;c++)i.data[i.index(26,7,26+c)]=_.PITCH_WHITE_LINE,i.data[i.index(40,7,26+c)]=_.PITCH_WHITE_LINE,i.data[i.index(26,7,62-c)]=_.PITCH_WHITE_LINE,i.data[i.index(40,7,62-c)]=_.PITCH_WHITE_LINE;const a=(c,l)=>{const d=c+l*3,p=Math.min(c,d),f=Math.max(c,d);z(i,29,8,d,37,12,d,_.GOAL_NET),z(i,29,12,p,37,12,f,_.GOAL_NET),z(i,29,8,p,29,12,f,_.GOAL_NET),z(i,37,8,p,37,12,f,_.GOAL_NET),z(i,29,8,c,29,12,c,_.LEEDS_WHITE),z(i,37,8,c,37,12,c,_.LEEDS_WHITE),z(i,29,12,c,37,12,c,_.LEEDS_WHITE),z(i,30,8,Math.min(c,c+l*2),36,11,Math.max(c,c+l*2),_.AIR)};a(26,-1),a(62,1);for(let c=0;c<5;c++){const l=8+c,d=c%3===0?_.LEEDS_BLUE:c%3===1?_.LEEDS_WHITE:_.LEEDS_YELLOW;z(i,16-c,8,24,16-c,l,64,d),z(i,50+c,8,24,50+c,l,41,d),z(i,50+c,8,47,50+c,l,64,d)}z(i,11,14,24,12,15,64,_.LEEDS_BLUE),z(i,12,15,24,12,15,64,_.LEEDS_YELLOW);for(let c=28;c<=60;c+=8)i.data[i.index(12,14,c)]=_.LEEDS_CREST,i.data[i.index(54,14,c)]=_.HARVEY_GOLD_9;z(i,54,14,24,55,15,41,_.LEEDS_BLUE),z(i,54,14,47,55,15,64,_.LEEDS_BLUE),z(i,50,12,41,55,13,47,_.LEEDS_BLUE),i.data[i.index(55,13,44)]=_.HARVEY_GOLD_9,i.data[i.index(55,13,43)]=_.LEEDS_CREST,i.data[i.index(55,13,45)]=_.LEEDS_CREST;for(const[c,l]of[[15,21],[51,21],[15,67],[51,67]])z(i,c,8,l,c,21,l,_.STONE_BRICK),z(i,c-1,22,l-1,c+1,24,l+1,_.GLOWSTONE),z(i,c-1,25,l-1,c+1,25,l+1,_.LEEDS_BLUE)}function bm(i){z(i,50,7,43,66,7,45,_.STONE_BRICK),z(i,63,7,43,65,7,79,_.STONE_BRICK),z(i,65,7,54,86,7,56,_.STONE_BRICK);const t=67,e=73,n=60,s=66;z(i,t,7,n,e,11,s,_.OAK_PLANKS),z(i,t+1,8,n+1,e-1,11,s-1,_.AIR);for(const r of[t,e])for(const o of[n,s])z(i,r,8,o,r,11,o,_.OAK_LOG);z(i,t,8,n+2,t,10,n+4,_.AIR),z(i,t+2,9,n,t+4,10,n,_.GLASS),z(i,e,9,n+2,e,10,n+4,_.GLASS),z(i,e-1,8,s-1,e-1,9,s-1,_.BOOKSHELF),i.data[i.index(t+3,11,n+3)]=_.GLOWSTONE,i.data[i.index(t,11,n+3)]=_.HARVEY_GOLD_9,z(i,t-1,12,n-1,e+1,12,s+1,_.LEGO_RED),z(i,t,13,n,e,13,s,_.LEGO_YELLOW),z(i,60,8,52,61,8,53,_.SLIME_BOUNCE)}function oc(i){z(i,84,7,38,100,7,54,_.LEGO_GREEN);const t=[_.LEGO_RED,_.LEGO_YELLOW,_.LEGO_BLUE,_.LEGO_ORANGE,_.LEGO_PURPLE];for(let e=0;e<=16;e++){const n=t[e%t.length];i.data[i.index(84+e,7,38)]=n,i.data[i.index(84+e,7,54)]=n,i.data[i.index(84,7,38+e)]=n,i.data[i.index(100,7,38+e)]=n}z(i,88,8,32,89,13,34,_.LEGO_RED),z(i,95,8,32,96,13,34,_.LEGO_BLUE),z(i,88,14,32,96,15,34,_.LEGO_YELLOW),z(i,90,16,32,94,16,34,_.LEGO_ORANGE),z(i,103,8,42,106,9,47,_.LEGO_BLUE),z(i,103,10,43,106,11,48,_.LEGO_RED),z(i,103,12,42,106,13,46,_.LEGO_YELLOW),z(i,80,8,45,82,8,47,_.SLIME_BOUNCE)}function Rm(i){const t=[[64,8,83,_.EMERALD_SAFE],[64,9,86,_.LEGO_RED],[61,10,89,_.LEGO_YELLOW],[58,11,91,_.SLIME_BOUNCE],[58,14,95,_.EMERALD_SAFE],[62,15,97,_.LEGO_BLUE],[66,16,97,_.LEGO_ORANGE],[70,17,95,_.OAK_PLANKS],[68,8,84,_.LEGO_BLUE],[71,9,86,_.LEGO_GREEN],[73,10,89,_.LEGO_YELLOW],[74,11,92,_.SLIME_BOUNCE]];for(const[e,n,s,r]of t)z(i,e-1,8,s-1,e+1,n-1,s+1,_.STONE_BRICK),z(i,e-1,n,s-1,e+1,n,s+1,r);z(i,63,8,100,65,17,102,_.STONE_BRICK),z(i,61,18,98,67,18,104,_.GOLD_BLOCK),z(i,62,18,99,66,18,103,_.EMERALD_SAFE),i.data[i.index(64,19,101)]=_.HARVEY_GOLD_9,i.data[i.index(61,19,98)]=_.GLOWSTONE,i.data[i.index(67,19,98)]=_.GLOWSTONE,i.data[i.index(61,19,104)]=_.GLOWSTONE,i.data[i.index(67,19,104)]=_.GLOWSTONE}function Ys(i){for(let n=0;n<Re;n++)for(let s=0;s<Ee;s++){i.data[i.index(s,we,n)]=_.BEDROCK;const r=s===0||s===Ee-1||n===0||n===Re-1;for(let o=we+1;o<=1;o++){if(r){i.data[i.index(s,o,n)]=_.BEDROCK;continue}let a=o<=-18&&(s*7+n*11)%5===0?_.OBSIDIAN:_.DEEPSLATE;const l=((s*73856093^o*19349663^n*83492791)>>>0)%100;o<=-10&&l<4?a=_.DEEP_DIAMOND_ORE:o<=-9&&l>=4&&l<7?a=_.DINO_FOSSIL:o<=-5&&l>=7&&l<12?a=_.DEEP_GOLD_ORE:o<=-4&&l>=12&&l<17?a=_.EMERALD_ORE:l>=17&&l<23?a=_.IRON_ORE:l>=23&&l<29&&(a=_.COAL_ORE),i.data[i.index(s,o,n)]=a}}const t=(n,s,r,o,a,c)=>{for(let l=a;l<=c;l++){const d=(l-a)/Math.max(1,c-a),p=d>.55?1-(d-.55)*.95:1,f=r*p,m=o*p;for(let E=Math.max(2,Math.floor(s-m));E<=Math.min(Re-3,Math.ceil(s+m));E++)for(let g=Math.max(2,Math.floor(n-f));g<=Math.min(Ee-3,Math.ceil(n+f));g++){const h=(g-n)/Math.max(1,f),u=(E-s)/Math.max(1,m);h*h+u*u<=1&&(i.data[i.index(g,l,E)]=_.AIR)}}for(let l=0;l<16;l++){const d=l/16*Math.PI*2,p=Math.round(n+Math.cos(d)*(r-1.5)),f=Math.round(s+Math.sin(d)*(o-1.5));if(i.inBounds(p,a-1,f)){const g=l%4===0?_.DEEP_DIAMOND_ORE:l%4===1?_.DEEP_GOLD_ORE:l%4===2?_.EMERALD_ORE:_.GLOWSTONE;i.data[i.index(p,a,f)]=g}const m=Math.round(n+Math.cos(d)*(r*.55)),E=Math.round(s+Math.sin(d)*(o*.55));l%2===0&&i.inBounds(m,c,E)&&(i.data[i.index(m,c,E)]=l%4===0?_.AURORA_GLOW:_.GLOWSTONE)}};t(94,90,13,12,-15,-3),t(66,64,13,12,-15,-4),t(34,44,13,12,-15,-4);const e=(n,s,r,o)=>{const a=Math.max(Math.abs(r-n),Math.abs(o-s));for(let c=0;c<=a;c++){const l=a===0?0:c/a,d=Math.round(n+(r-n)*l),p=Math.round(s+(o-s)*l);z(i,d-2,-15,p-2,d+2,-11,p+2,_.AIR),z(i,d-2,-16,p-2,d+2,-16,p+2,_.DEEPSLATE),c%5===0&&(i.data[i.index(d,-11,p)]=_.GLOWSTONE,i.data[i.index(d-2,-14,p)]=_.DEEP_GOLD_ORE,i.data[i.index(d+2,-14,p)]=_.DEEP_DIAMOND_ORE)}};e(86,84,73,69),e(59,59,41,49),z(i,95,-4,91,97,0,93,_.AIR),z(i,94,-16,90,98,-16,94,_.EMERALD_SAFE),z(i,95,-15,91,97,-15,93,_.SLIME_BOUNCE),z(i,91,-9,89,93,-9,91,_.SLIME_BOUNCE),z(i,91,-10,89,93,-10,91,_.GOLD_BLOCK),z(i,86,-15,86,88,-12,88,_.DEEP_DIAMOND_ORE),i.data[i.index(87,-11,87)]=_.DIAMOND_BLOCK,i.data[i.index(87,-10,87)]=_.AURORA_GLOW,z(i,61,-12,64,71,-12,64,_.DINO_FOSSIL);for(const n of[62,65,68])z(i,n,-15,61,n,-12,61,_.DINO_FOSSIL),z(i,n,-15,67,n,-12,67,_.DINO_FOSSIL),z(i,n,-12,61,n,-12,67,_.DINO_FOSSIL);z(i,72,-13,62,74,-10,66,_.DINO_FOSSIL),i.data[i.index(74,-11,63)]=_.GLOWSTONE,i.data[i.index(74,-11,65)]=_.GLOWSTONE,z(i,65,-15,58,67,-15,60,_.SLIME_BOUNCE),z(i,31,-15,41,37,-15,47,_.DEEP_GOLD_ORE),z(i,32,-14,42,36,-14,46,_.DEEP_DIAMOND_ORE),z(i,33,-13,43,35,-13,45,_.DIAMOND_BLOCK),i.data[i.index(34,-12,44)]=_.HARVEY_GOLD_9,i.data[i.index(34,-11,44)]=_.GLOWSTONE,z(i,39,-15,43,41,-15,45,_.SLIME_BOUNCE),t(80,77,9,9,-15,-4),z(i,73,-16,70,87,-16,84,_.SNOW_GRASS),Ti(i,80,77,"to-christmas",-16);for(const[n,s]of[[75,73],[85,73],[75,82],[85,82]])z(i,n,-15,s,n,-12,s,_.CANDY_CANE),i.data[i.index(n,-11,s)]=_.GLOWSTONE;i.data[i.index(76,-15,75)]=_.XMAS_PRESENT,i.data[i.index(84,-15,75)]=_.XMAS_PRESENT}function Cm(i){z(i,65,7,75,98,7,77,_.STONE_BRICK),z(i,92,7,75,100,7,81,_.STONE_BRICK),z(i,91,8,75,101,16,80,_.AIR),z(i,91,8,82,101,11,96,_.STONE),z(i,91,12,82,101,12,96,_.GRASS),z(i,92,13,83,100,13,95,_.GRASS),z(i,92,1,81,100,11,95,_.BEDROCK),z(i,93,2,82,99,10,94,_.STONE_BRICK),z(i,94,3,87,98,9,93,_.AIR);for(let t=0;t<5;t++){const e=82+t,n=7-t;z(i,94,2,e,98,n,e,_.STONE_BRICK),z(i,94,n+1,e,98,Math.min(10,n+4),e,_.AIR),t%2===0&&(i.data[i.index(94,Math.min(10,n+3),e)]=_.GLOWSTONE,i.data[i.index(98,Math.min(10,n+3),e)]=_.GLOWSTONE)}for(const[t,e]of[[94,87],[98,87],[94,93],[98,93]])z(i,t,3,e,t,6,e,_.LEEDS_BLUE),i.data[i.index(t,7,e)]=_.GLOWSTONE;z(i,95,2,88,97,2,90,_.GOLD_BLOCK),i.data[i.index(96,3,89)]=_.DIAMOND_BLOCK,z(i,95,1,91,97,2,93,_.DEEPSLATE),z(i,92,8,80,93,13,81,_.OAK_LOG),z(i,99,8,80,100,13,81,_.OAK_LOG),z(i,92,12,80,100,13,81,_.OAK_PLANKS),z(i,94,8,80,98,11,80,_.AIR),i.data[i.index(93,11,79)]=_.GLOWSTONE,i.data[i.index(99,11,79)]=_.GLOWSTONE,z(i,94,14,80,98,14,81,_.GOLD_BLOCK),z(i,95,15,80,97,15,80,_.DIAMOND_BLOCK),i.data[i.index(96,16,80)]=_.HARVEY_GOLD_9,z(i,94,8,81,98,11,81,_.OBSIDIAN),i.data[i.index(96,9,81)]=_.GOLD_BLOCK,i.data[i.index(96,10,81)]=_.DIAMOND_BLOCK}function Lm(i,t){Ys(i);for(let e=0;e<Re;e++)for(let n=0;n<Ee;n++){const s=t==="frozen"||t==="rosie"&&n>=76&&e<=68,r=t==="rainbow"?0:Math.sin(n*.07)*1.8+Math.cos(e*.07)*1.8+Math.sin((n+e)*.04)*1.3;let o=Math.round(7.4+r);e<18&&(o=Math.max(o,11+Math.round((18-e)*.35)));const a=n>=14&&n<=53&&e>=22&&e<=65,c=n>=53&&n<=77&&e>=38&&e<=74,l=n>=77&&n<=112&&e>=22&&e<=64,d=n>=44&&n<=86&&e>=74&&e<=112;(a||c||l||d||t==="rainbow")&&(o=7);const p=t==="rosie"&&n>=17&&n<=49&&e>=25&&e<=55&&(n<=19||n>=47||e<=27||e>=53)&&!(n>=31&&n<=35&&e>=52),f=t==="rosie"&&n>=57&&n<=71&&e>=42&&e<=51;(p||f)&&(o=5);for(let m=2;m<=o;m++){let E=m<=o-2?_.STONE:_.DIRT;if(m<=o-2){const h=((n*26544357^m*19349663^e*83492791)>>>0)%100;h<9?E=_.IRON_ORE:h>=9&&h<16&&(E=_.COAL_ORE)}m===o&&(o<=5?E=s?_.PACKED_ICE:_.PEARL_MARBLE:s?E=_.SNOW_GRASS:E=_.FLOWER_GRASS),i.data[i.index(n,m,e)]=E}(p||f)&&(i.data[i.index(n,6,e)]=_.WATER,i.data[i.index(n,7,e)]=_.WATER)}if(Ks(i,"ROSIE",50,!0),t!=="frozen"&&wm(i),t!=="rainbow"&&Im(i,t==="frozen"?48:94),Om(i),$c(i,!0),t==="rosie"){z(i,35,7,57,94,7,59,_.PEARL_MARBLE),z(i,63,7,52,65,7,81,_.PEARL_MARBLE),z(i,63,7,41,72,7,52,_.ROSE_QUARTZ);for(let e=42;e<=51;e++)for(let n=57;n<=71;n++)i.data[i.index(n,6,e)]=_.WATER,i.data[i.index(n,7,e)]=_.WATER;z(i,64,8,51,64,8,52,_.GOLD_BLOCK),i.data[i.index(64,8,50)]=_.CLOUD_BOUNCE}Ti(i,45,58,"to-harvey");for(const[e,n,s]of[[10,32,!1],[10,56,!1],[24,74,!1],[88,82,!1],[104,74,!1],[82,20,!0],[114,34,!0],[114,54,!0],[42,16,!1]]){const r=s||t==="frozen";Zc(i,e,i.getHighestSolidY(e,n),n,r?_.PACKED_ICE:_.BIRCH_LOG,r?_.FROZEN_CRYSTAL_ICE:_.CHERRY_BLOSSOM)}}function zi(i,t,e,n){for(let s=8;s<=n;s++){const r=s%4===0?_.PEARL_MARBLE:_.CASTLE_PINK_BRICK;z(i,t-2,s,e-2,t+2,s,e+2,r),i.data[i.index(t-2,s,e-2)]=_.AIR,i.data[i.index(t+2,s,e-2)]=_.AIR,i.data[i.index(t-2,s,e+2)]=_.AIR,i.data[i.index(t+2,s,e+2)]=_.AIR}z(i,t-3,n+1,e-3,t+3,n+1,e+3,_.MAGENTA_SPIRE),z(i,t-2,n+2,e-2,t+2,n+3,e+2,_.MAGENTA_SPIRE),z(i,t-1,n+4,e-1,t+1,n+5,e+1,_.LAVENDER_BLOCK),z(i,t,n+6,e,t,n+8,e,_.GOLD_BLOCK),i.data[i.index(t,n+9,e)]=_.GLOWSTONE}function wm(i){z(i,20,7,28,46,7,52,_.PEARL_MARBLE),z(i,22,8,30,44,13,50,_.CASTLE_PINK_BRICK),z(i,23,8,31,43,13,49,_.AIR);for(let t=22;t<=44;t+=2)i.data[i.index(t,14,30)]=_.GOLD_BLOCK,i.data[i.index(t,14,50)]=_.GOLD_BLOCK;for(let t=30;t<=50;t+=2)i.data[i.index(22,14,t)]=_.GOLD_BLOCK,i.data[i.index(44,14,t)]=_.GOLD_BLOCK;for(const t of[26,39])z(i,t,10,50,t+1,12,50,_.PINK_GLASS),z(i,t,10,30,t+1,12,30,_.PINK_GLASS);z(i,28,14,31,38,18,41,_.ROSE_QUARTZ),z(i,29,14,32,37,17,40,_.AIR),z(i,31,15,41,35,17,41,_.PINK_GLASS),i.data[i.index(33,16,41)]=_.ROSIE_CROWN,zi(i,22,30,16),zi(i,44,30,16),zi(i,22,50,16),zi(i,44,50,16),zi(i,33,35,22),z(i,31,8,50,35,12,50,_.AIR),z(i,30,12,50,36,13,50,_.GOLD_BLOCK),i.data[i.index(33,13,50)]=_.ROSIE_CROWN,z(i,31,7,33,35,7,60,_.PEARL_MARBLE),z(i,32,7,33,34,7,60,_.ROYAL_CARPET),z(i,31,8,32,35,8,34,_.GOLD_BLOCK),z(i,32,9,32,34,11,32,_.GOLD_BLOCK),i.data[i.index(33,9,33)]=_.ROYAL_CARPET,i.data[i.index(32,9,33)]=_.GOLD_BLOCK,i.data[i.index(34,9,33)]=_.GOLD_BLOCK,i.data[i.index(33,10,32)]=_.ROSIE_CROWN,i.data[i.index(33,12,32)]=_.DIAMOND_BLOCK,z(i,26,8,57,27,8,58,_.CLOUD_BOUNCE)}function Im(i,t){z(i,t-12,7,28,t+12,7,56,_.PURE_SNOW),z(i,t-9,7,31,t+9,7,49,_.PACKED_ICE),z(i,t-8,8,32,t+8,14,48,_.FROST_BRICK),z(i,t-7,8,33,t+7,14,47,_.AIR);for(let n=0;n<5;n++){const s=8+n,r=54-n;z(i,t-2,8,r,t+2,s,r,_.FROZEN_CRYSTAL_ICE),i.data[i.index(t-3,s+1,r)]=_.DIAMOND_BLOCK,i.data[i.index(t+3,s+1,r)]=_.DIAMOND_BLOCK}z(i,t-2,8,48,t+2,11,48,_.AIR),z(i,t-4,12,47,t+4,12,50,_.FROZEN_CRYSTAL_ICE),z(i,t-2,13,48,t+2,15,48,_.AIR);for(const[n,s,r]of[[t-8,32,20],[t+8,32,20],[t-8,48,20],[t+8,48,20],[t,40,27]])z(i,n-2,8,s-2,n+2,r-5,s+2,_.PACKED_ICE),z(i,n-1,r-4,s-1,n+1,r-2,s+1,_.FROZEN_CRYSTAL_ICE),z(i,n,r-1,s,n,r,s,_.DIAMOND_BLOCK),i.data[i.index(n,r+1,s)]=_.AURORA_GLOW;z(i,t-6,8,34,t+6,15,46,_.AIR),z(i,t-1,8,38,t+1,9,40,_.DIAMOND_BLOCK),i.data[i.index(t,10,39)]=_.AURORA_GLOW;for(const[n,s]of[[t-6,53],[t+6,53],[t+9,51]])i.data[i.index(n,8,s)]=_.PURE_SNOW,i.data[i.index(n,9,s)]=_.PURE_SNOW,i.data[i.index(n,10,s)]=_.SNOWMAN_FACE}function Om(i){const t=[_.BRICK_PINK,_.LEGO_YELLOW,_.BRICK_MINT,_.BRICK_SKY,_.LEGO_PURPLE];for(let n=82;n<=90;n++)for(let s=58;s<=70;s++){const r=s===58||s===70||n===82||n===90;i.data[i.index(s,7,n)]=r?t[(s+n)%t.length]:_.LEGO_WHITE}const e=[_.LEGO_RED,_.BRICK_PINK,_.LEGO_YELLOW,_.BRICK_MINT,_.BRICK_SKY,_.LEGO_PURPLE,_.RAINBOW_PRISM];for(let n=0;n<e.length;n++){const s=14-n*.85;for(let r=0;r<=180;r+=4){const o=r*Math.PI/180,a=Math.round(64+Math.cos(o)*s),c=Math.round(8+Math.sin(o)*s*.95);i.inBounds(a,c,98)&&(i.data[i.index(a,c,98)]=e[n],i.data[i.index(a,c,99)]=e[n])}}z(i,49,8,97,52,9,100,_.CLOUD_BOUNCE),z(i,76,8,97,79,9,100,_.CLOUD_BOUNCE)}function Pm(i){Ys(i);for(let e=0;e<Re;e++)for(let n=0;n<Ee;n++){const s=Math.sin(n*.065)*1.6+Math.cos(e*.065)*1.6+Math.sin((n+e)*.04)*1.2;let r=Math.round(7.4+s);e<18&&(r=Math.max(r,11+Math.round((18-e)*.35))),n>=20&&n<=112&&e>=26&&e<=78&&(r=7);for(let o=2;o<=r;o++){let a=_.STONE;o===r?a=_.SNOW_GRASS:o>=r-1&&(a=_.PURE_SNOW),i.data[i.index(n,o,e)]=a}}Ks(i,"XMAS",53,!0),z(i,34,7,56,98,7,60,_.PEARL_MARBLE),z(i,62,7,38,66,7,70,_.PEARL_MARBLE),z(i,62,8,45,66,13,49,_.OAK_LOG);const t=[[11,13,8],[14,17,7],[18,21,5],[22,25,4],[26,28,3],[29,30,1]];for(const[e,n,s]of t)for(let r=e;r<=n;r++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)if(a*a+o*o<=s*s+1){const c=a*a+o*o>=(s-1)*(s-1);let l=_.PINE_NEEDLES;if(c&&(Math.abs(a)+Math.abs(o)+r)%5===0){const d=a*3+o*7+r&3;l=d===0?_.LEGO_RED:d===1?_.GOLD_BLOCK:d===2?_.DIAMOND_BLOCK:_.GLOWSTONE}i.data[i.index(64+a,r,47+o)]=l}z(i,64,31,47,64,34,47,_.GOLD_BLOCK),z(i,62,32,47,66,32,47,_.GOLD_BLOCK),i.data[i.index(64,32,47)]=_.GLOWSTONE;for(const[e,n,s]of[[59,51,2],[61,52,1],[67,52,2],[69,51,1],[58,46,2],[70,46,2],[60,42,1],[68,42,1]])z(i,e,8,n,e+1,7+s,n+1,_.XMAS_PRESENT);z(i,26,7,36,42,7,50,_.OAK_PLANKS),z(i,27,8,37,41,13,49,_.OAK_LOG),z(i,28,8,38,40,12,48,_.AIR),z(i,32,8,49,36,11,49,_.AIR);for(const e of[27,31,37,41])z(i,e,8,50,e,13,50,_.CANDY_CANE);for(let e=0;e<4;e++)z(i,26+e,14+e,36+e,42-e,14+e,50-e,e%2===0?_.LEGO_RED:_.PURE_SNOW);z(i,29,8,38,31,19,40,_.BRICK),i.data[i.index(30,9,40)]=_.GLOWSTONE,z(i,33,8,41,38,9,43,_.XMAS_PRESENT),z(i,84,7,34,108,7,60,_.PACKED_ICE);for(let e=84;e<=108;e++)i.data[i.index(e,8,34)]=_.CANDY_CANE,i.data[i.index(e,8,60)]=_.CANDY_CANE;for(let e=34;e<=60;e++)i.data[i.index(84,8,e)]=_.CANDY_CANE,i.data[i.index(108,8,e)]=_.CANDY_CANE;for(const e of[36,58])z(i,93,8,e,93,11,e,_.CANDY_CANE),z(i,99,8,e,99,11,e,_.CANDY_CANE),z(i,93,11,e,99,11,e,_.CANDY_CANE);for(const[e,n]of[[48,54],[80,54],[60,62],[68,62]])i.data[i.index(e,8,n)]=_.PURE_SNOW,i.data[i.index(e,9,n)]=_.PURE_SNOW,i.data[i.index(e,10,n)]=_.SNOWMAN_FACE;Ti(i,50,65,"to-harvey",7),Ti(i,78,65,"to-rosie",7)}class Dm{constructor(){U(this,"group",new Bt);U(this,"position",new P(33.5,8.5,44.5));U(this,"velocity",new P(0,0,0));U(this,"radius",.42);U(this,"goldenMode",!1);U(this,"ballMesh");U(this,"shadowMesh");U(this,"goalCooldown",0);U(this,"onGoalScored");U(this,"onBallKick");this.ballMesh=this.createVoxelBallMesh(!1),this.group.add(this.ballMesh);const t=new Go(.42,12);t.rotateX(-Math.PI/2),this.shadowMesh=new Y(t,new ce({color:0,transparent:!0,opacity:.28})),this.group.add(this.shadowMesh)}setGoldenMode(t){this.goldenMode!==t&&(this.goldenMode=t,this.group.remove(this.ballMesh),this.ballMesh.geometry.dispose(),this.ballMesh=this.createVoxelBallMesh(t),this.group.add(this.ballMesh))}createVoxelBallMesh(t){const e=o=>{const a=document.createElement("canvas");a.width=16,a.height=16;const c=a.getContext("2d");c.fillStyle=t?"#ffd633":"#f7f9fc",c.fillRect(0,0,16,16),c.fillStyle=t?"#1D428A":"#1b1f26",o?(c.fillRect(6,0,4,4),c.fillRect(6,12,4,4),c.fillRect(0,6,4,4),c.fillRect(12,6,4,4)):(c.fillRect(5,4,6,7),c.fillRect(4,5,8,5),c.fillRect(0,0,3,3),c.fillRect(13,0,3,3),c.fillRect(0,13,3,3),c.fillRect(13,13,3,3)),c.fillStyle=t?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",c.fillRect(0,0,16,1),c.fillRect(0,0,1,16);const l=new Zi(a);return l.magFilter=Ie,l.minFilter=Ie,l.colorSpace=ye,new Pt({map:l})},n=e(!1),s=e(!0),r=new $(.72,.72,.72);return new Y(r,[n,n,s,s,n,n])}resetToCentreSpot(){this.position.set(33.5,8.6,44.5),this.velocity.set(0,2.5,0)}summonInFrontOfPlayer(t,e,n){const s=t.x-Math.sin(e)*1.65,r=t.z-Math.cos(e)*1.65,o=n.getHighestSolidY(s,r);this.position.set(s,Math.max(t.y+.55,o+.55),r),this.velocity.set(0,2.4,0)}superKick(t,e=18.5){const n=new P(t.x,0,t.z);n.lengthSq()<.001&&n.set(0,0,-1),n.normalize(),this.velocity.x=n.x*e,this.velocity.z=n.z*e,this.velocity.y=Math.max(5.8,t.y*11.5+6.4),this.onBallKick?.(1)}update(t,e,n,s,r){const o=Math.min(t,.05);this.goalCooldown>0&&(this.goalCooldown-=o),this.velocity.y-=21*o;const a=this.position.x-n.x,c=this.position.z-n.z,l=this.position.y-(n.y+.55),d=Math.hypot(a,c);if(d<.88&&Math.abs(l)<1.15){const h=d>.01?a/d:0,u=d>.01?c/d:-1,v=Math.max(5.5,Math.hypot(s.x,s.z)*1.45);this.velocity.x=h*v,this.velocity.z=u*v,this.velocity.y<2.2&&(this.velocity.y=2.6),this.position.x=n.x+h*.9,this.position.z=n.z+u*.9,this.onBallKick?.(.45)}r&&Math.hypot(this.position.x-r.x,this.position.z-r.z)<.85&&this.position.y<r.y+1.85&&(this.velocity.z=Math.abs(this.velocity.z)*.75+4.5,this.velocity.x+=(this.position.x-r.x)*6,this.velocity.y=4.2,this.onBallKick?.(.6)),this.position.y+=this.velocity.y*o,e.isSolid(Math.floor(this.position.x),Math.floor(this.position.y-this.radius),Math.floor(this.position.z))?(this.position.y=Math.floor(this.position.y-this.radius)+1+this.radius,Math.abs(this.velocity.y)>1.6?this.velocity.y=-this.velocity.y*.64:this.velocity.y=0,this.velocity.x*=Math.pow(.22,o),this.velocity.z*=Math.pow(.22,o)):(this.velocity.x*=Math.pow(.75,o),this.velocity.z*=Math.pow(.75,o)),this.velocity.y>0&&e.isSolid(Math.floor(this.position.x),Math.floor(this.position.y+this.radius),Math.floor(this.position.z))&&(this.velocity.y=-this.velocity.y*.6);const p=this.position.x+this.velocity.x*o;e.isSolid(Math.floor(p+Math.sign(this.velocity.x)*this.radius),Math.floor(this.position.y),Math.floor(this.position.z))?this.velocity.x=-this.velocity.x*.68:this.position.x=p;const f=this.position.z+this.velocity.z*o;if(e.isSolid(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(f+Math.sign(this.velocity.z)*this.radius))){const u=e.getBlock(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(f+Math.sign(this.velocity.z)*this.radius))===_.GOAL_NET?.2:.68;this.velocity.z=-this.velocity.z*u}else this.position.z=f;this.ballMesh.position.copy(this.position),this.ballMesh.rotation.x+=this.velocity.z*o*1.9,this.ballMesh.rotation.z-=this.velocity.x*o*1.9;const m=e.getHighestSolidY(this.position.x,this.position.z);this.shadowMesh.position.set(this.position.x,m+.02,this.position.z);const E=Math.max(0,this.position.y-m),g=Math.max(.35,1-E*.08);if(this.shadowMesh.scale.set(g,g,g),this.goalCooldown<=0){for(const u of ym)if(this.position.x>=u.minX&&this.position.x<=u.maxX&&this.position.y>=u.minY&&this.position.y<=u.maxY&&this.position.z>=u.minZ&&this.position.z<=u.maxZ){this.goalCooldown=2.6,this.onGoalScored?.(u.name,this.position.clone());return}if(this.velocity.length()>3){const u=Math.floor(this.position.x),v=Math.floor(this.position.y),y=Math.floor(this.position.z);for(const[x,O]of[[1,0],[-1,0],[0,1],[0,-1]])if(e.getBlock(u+x,v,y+O)===_.GOAL_NET&&(y<22||y>66||u<27||u>39)){this.goalCooldown=2.6,this.onGoalScored?.("Harvey's Custom Goal",this.position.clone());return}}}}}class Nm{constructor(t){U(this,"position",new P(33.5,9.5,61.5));U(this,"velocity",new P(0,0,0));U(this,"yaw",0);U(this,"pitch",.08);U(this,"isGrounded",!1);U(this,"isFlying",!1);U(this,"isRidingUnicorn",!1);U(this,"iceWalkEnabled",!1);U(this,"thirdPerson",!1);U(this,"avatarScale",1);U(this,"speedMultiplier",1);U(this,"selectedBlock",_.CASTLE_PINK_BRICK);U(this,"halfWidth",.3);U(this,"height",1.72);U(this,"eyeHeight",1.52);U(this,"fpGroup",new Bt);U(this,"fpHeldMesh");U(this,"fpArmMesh");U(this,"fpUnicornHead",new Bt);U(this,"atlasTexture");U(this,"avatarGroup",new Bt);U(this,"princessBody",new Bt);U(this,"mountGroup",new Bt);U(this,"leftWingPivot",new Bt);U(this,"rightWingPivot",new Bt);U(this,"leftArmPivot",new Bt);U(this,"rightArmPivot",new Bt);U(this,"leftLegPivot",new Bt);U(this,"rightLegPivot",new Bt);U(this,"headGroup",new Bt);U(this,"walkPhase",0);U(this,"swingTimer",0);U(this,"stepSoundAccum",0);U(this,"sparkleAccum",0);U(this,"onFootstep");U(this,"onCloudBounce");U(this,"onUnicornSparkle");U(this,"onIceStepFreeze");this.atlasTexture=t;const e=new $(.15,.44,.15);this.fpArmMesh=new Y(e,new Pt({color:8378623})),this.fpArmMesh.position.set(.46,-.44,-.56),this.fpArmMesh.rotation.set(.45,-.3,-.25);const n=new Y(new $(.16,.07,.16),new Pt({color:16744121}));n.position.y=.18,this.fpArmMesh.add(n);const s=new Y(new $(.14,.12,.14),new Pt({color:16173480}));s.position.y=.25,this.fpArmMesh.add(s),this.fpHeldMesh=this.buildHeldBlockMesh(this.selectedBlock),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.buildFpUnicornHead(),this.fpUnicornHead.visible=!1,this.fpGroup.add(this.fpArmMesh,this.fpHeldMesh,this.fpUnicornHead),this.buildPrincessRosieAndUnicorn(),this.avatarGroup.visible=!1}buildFpUnicornHead(){const t=new Pt({color:16777215}),e=new Pt({color:16745921}),n=new Pt({color:16766720}),s=new Pt({color:6551023}),r=new Y(new $(.24,.34,.26),t);r.position.set(0,-.46,-.72),r.rotation.x=.3;const o=new Y(new $(.26,.22,.34),t);o.position.set(0,-.28,-.82);const a=new Y(new $(.06,.24,.06),n);a.position.set(0,-.1,-.84),a.rotation.x=-.25;const c=new Y(new $(.06,.1,.05),e);c.position.set(-.09,-.15,-.74);const l=c.clone();l.position.x=.09;const d=new Y(new $(.08,.14,.12),e);d.position.set(0,-.22,-.66);const p=new Y(new $(.08,.14,.12),s);p.position.set(0,-.34,-.62),this.fpUnicornHead.add(r,o,a,c,l,d,p)}setSelectedBlock(t){this.selectedBlock!==t&&(this.selectedBlock=t,this.fpGroup.remove(this.fpHeldMesh),this.fpHeldMesh.geometry.dispose(),this.fpHeldMesh=this.buildHeldBlockMesh(t),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.fpGroup.add(this.fpHeldMesh),this.triggerSwing())}triggerSwing(){this.swingTimer=.24}buildHeldBlockMesh(t){const e=ue[t]??ue[_.CASTLE_PINK_BRICK],n=new $(.28,.28,.28),s=n.getAttribute("uv"),r=1/He,o=1/Ho,a=.001,c=[e.tiles[1],e.tiles[1],e.tiles[0],e.tiles[2],e.tiles[1],e.tiles[1]];for(let d=0;d<6;d++){const p=c[d],f=p%He,m=Math.floor(p/He),E=f*r+a,g=(f+1)*r-a,h=1-m*o-a,u=1-(m+1)*o+a,v=d*4;s.setXY(v+0,E,h),s.setXY(v+1,g,h),s.setXY(v+2,E,u),s.setXY(v+3,g,u)}s.needsUpdate=!0;const l=new Y(n,new Pt({map:this.atlasTexture,alphaTest:.3}));if(e.isLego){const d=new Pt({color:e.studColor??16737971});for(const p of[-.065,.065])for(const f of[-.065,.065]){const m=new Y(new $(.065,.045,.065),d);m.position.set(p,.16,f),l.add(m)}}return l}buildPrincessRosieAndUnicorn(){const t=new Pt({color:16239536}),e=new Pt({color:13208139}),n=new Pt({color:16744121}),s=new Pt({color:8378623}),r=new Pt({color:16766720}),o=new Y(new $(.45,.45,.45),t);o.position.y=.22;const a=new Y(new $(.48,.14,.48),e);a.position.y=.41;const c=new Y(new $(.48,.56,.14),e);c.position.set(0,.15,.2);const l=new Y(new $(.38,.09,.38),r);l.position.set(0,.5,0);const d=new Y(new $(.16,.15,.08),r);d.position.set(0,.56,-.16);const p=new Y(new $(.08,.08,.1),new ce({color:16727450}));p.position.set(0,.55,-.17);const f=new ce({color:2781147}),m=new Y(new $(.07,.07,.02),f);m.position.set(-.1,.24,-.23);const E=m.clone();E.position.x=.1;const g=new Y(new $(.14,.04,.02),new ce({color:14701192}));g.position.set(0,.13,-.23),this.headGroup.add(o,a,c,l,d,p,m,E,g),this.headGroup.position.set(0,1.24,0);const h=new Y(new $(.44,.52,.24),n);h.position.set(0,.98,0);const u=new Y(new $(.56,.38,.38),n);u.position.set(0,.55,0);const v=new Y(new $(.46,.72,.05),new Pt({color:10217727,transparent:!0,opacity:.85}));v.position.set(0,.82,.16),v.rotation.x=.12;const y=()=>{const Z=new Bt,K=new Y(new $(.2,.22,.2),s);K.position.y=-.11;const Q=new Y(new $(.17,.34,.17),t);return Q.position.y=-.36,Z.add(K,Q),Z};this.leftArmPivot=y(),this.leftArmPivot.position.set(-.32,1.22,0),this.rightArmPivot=y(),this.rightArmPivot.position.set(.32,1.22,0);const x=()=>{const Z=new Bt,K=new Y(new $(.18,.34,.18),t);K.position.y=-.18;const Q=new Y(new $(.2,.12,.24),s);return Q.position.set(0,-.4,-.02),Z.add(K,Q),Z};this.leftLegPivot=x(),this.leftLegPivot.position.set(-.11,.46,0),this.rightLegPivot=x(),this.rightLegPivot.position.set(.11,.46,0),this.princessBody.add(this.headGroup,h,u,v,this.leftArmPivot,this.rightArmPivot,this.leftLegPivot,this.rightLegPivot);const O=new Pt({color:16777215}),L=new Y(new $(.62,.56,1.22),O);L.position.set(0,.72,0);const R=new Y(new $(.66,.12,.54),n);R.position.set(0,.98,.04);const I=new Y(new $(.32,.52,.34),O);I.position.set(0,1.08,-.52),I.rotation.x=.25;const T=new Y(new $(.36,.32,.48),O);T.position.set(0,1.32,-.72);const M=new Y(new $(.08,.34,.08),r);M.position.set(0,1.58,-.82),M.rotation.x=-.3,[16737971,16769095,6080767,12021503].forEach((Z,K)=>{const Q=new Y(new $(.12,.13,.16),new Pt({color:Z}));Q.position.set(0,1.32-K*.11,-.44+K*.03);const V=Q.clone();V.position.set(0,.84-K*.12,.68+K*.05),this.mountGroup.add(Q,V)});for(const[Z,K]of[[-.2,-.42],[.2,-.42],[-.2,.42],[.2,.42]]){const Q=new Y(new $(.18,.46,.18),O);Q.position.set(Z,.26,K);const V=new Y(new $(.19,.09,.19),r);V.position.set(Z,.05,K),this.mountGroup.add(Q,V)}const X=new Pt({color:16054783}),H=new Y(new $(.68,.1,.44),X);H.position.x=-.34,this.leftWingPivot.add(H),this.leftWingPivot.position.set(-.3,.96,-.05);const J=new Y(new $(.68,.1,.44),X);J.position.x=.34,this.rightWingPivot.add(J),this.rightWingPivot.position.set(.3,.96,-.05),this.mountGroup.add(L,R,I,T,M,this.leftWingPivot,this.rightWingPivot),this.mountGroup.visible=!1,this.avatarGroup.add(this.mountGroup,this.princessBody)}update(t,e,n,s){const r=Math.min(t,.05);if(this.iceWalkEnabled){const v=Math.floor(this.position.x),y=Math.floor(this.position.y-.2),x=Math.floor(this.position.z);let O=!1;for(let L=-1;L<=1;L++)for(let R=-1;R<=1;R++)for(const I of[y,y-1])n.getBlock(v+R,I,x+L)===_.WATER&&(n.setBlock(v+R,I,x+L,_.FROZEN_CRYSTAL_ICE,!0),O=!0);O&&this.onIceStepFreeze?.(this.position.clone())}const o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),c=Math.cos(this.yaw),l=-Math.sin(this.yaw);let d=c*e.moveX+o*e.moveZ,p=l*e.moveX+a*e.moveZ;const f=Math.hypot(d,p);f>1&&(d/=f,p/=f);const m=(this.isFlying?11.2:this.isRidingUnicorn?8.8:6.3)*this.speedMultiplier;this.velocity.x=d*m,this.velocity.z=p*m;const E=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.4),Math.floor(this.position.z))===_.WATER,g=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.25),Math.floor(this.position.z))===_.LAVA;if(this.isFlying){let v=0;e.jump&&(v+=8),e.descend&&(v-=8),this.velocity.y=v}else this.isRidingUnicorn?e.jump?(this.velocity.y=7.4,this.isGrounded=!1):(this.velocity.y-=13*r,this.velocity.y=Math.max(this.velocity.y,-4.5)):g?(this.velocity.y=11.5,this.isGrounded=!1):E?(this.velocity.y-=8.5*r,this.velocity.y=Math.max(this.velocity.y,-3.2),e.jump&&(this.velocity.y=5.4)):(this.velocity.y-=24*r,e.jump&&this.isGrounded&&(this.velocity.y=8.9,this.isGrounded=!1));this.moveWithCollision(n,r,!this.isFlying&&f>.15),this.position.x=Math.max(1.4,Math.min(Ee-1.4,this.position.x)),this.position.z=Math.max(1.4,Math.min(Re-1.4,this.position.z)),this.position.y<we+1.1&&(this.position.y=n.getHighestSolidY(this.position.x,this.position.z)+.1,this.velocity.y=0);const h=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.08),Math.floor(this.position.z));(h===_.CLOUD_BOUNCE||h===_.SLIME_BOUNCE)&&this.isGrounded&&!this.isFlying&&(this.velocity.y=ue[h].bounce??15.5,this.isGrounded=!1,this.onCloudBounce?.());const u=Math.hypot(this.velocity.x,this.velocity.z);u>.4?(this.walkPhase+=r*u*1.65,this.isGrounded&&(this.stepSoundAccum+=r*u,this.stepSoundAccum>2.2&&(this.stepSoundAccum=0,this.onFootstep?.(h||_.FLOWER_GRASS))),this.isRidingUnicorn&&(this.sparkleAccum+=r,this.sparkleAccum>.16&&(this.sparkleAccum=0,this.onUnicornSparkle?.(this.position.clone())))):this.walkPhase*=.85,this.swingTimer>0&&(this.swingTimer=Math.max(0,this.swingTimer-r)),this.syncCameraAndModels(s,n,u)}moveWithCollision(t,e,n){const s=this.velocity.y*e;this.position.y+=s,this.collides(t,this.position.x,this.position.y,this.position.z)?(this.position.y-=s,s<0&&(this.isGrounded=!0),this.velocity.y=0):s!==0&&(this.isGrounded=!1);const r=this.velocity.x*e;this.position.x+=r,this.collides(t,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(t,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.x-=r,this.velocity.x=0));const o=this.velocity.z*e;this.position.z+=o,this.collides(t,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(t,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.z-=o,this.velocity.z=0))}collides(t,e,n,s){const r=Math.floor(e-this.halfWidth),o=Math.floor(e+this.halfWidth),a=Math.floor(n),c=Math.floor(n+this.height),l=Math.floor(s-this.halfWidth),d=Math.floor(s+this.halfWidth);for(let p=a;p<=c;p++)for(let f=l;f<=d;f++)for(let m=r;m<=o;m++)if(t.isSolid(m,p,f))return!0;return!1}overlapsBlock(t,e,n){return this.position.x+this.halfWidth>t&&this.position.x-this.halfWidth<t+1&&this.position.y+this.height>e&&this.position.y<e+1&&this.position.z+this.halfWidth>n&&this.position.z-this.halfWidth<n+1}syncCameraAndModels(t,e,n){const s=this.isRidingUnicorn?.45:0,r=new P(this.position.x,this.position.y+this.eyeHeight*this.avatarScale+s,this.position.z),o=this.swingTimer>0?Math.sin(this.swingTimer/.24*Math.PI):0,a=n>.3&&this.isGrounded?Math.sin(this.walkPhase)*.025:0;if(this.avatarGroup.visible=this.thirdPerson,this.avatarGroup.position.copy(this.position),this.avatarGroup.rotation.y=this.yaw,this.avatarGroup.scale.setScalar(this.avatarScale),this.headGroup.rotation.x=this.pitch*.65,this.mountGroup.visible=this.isRidingUnicorn,this.princessBody.position.y=this.isRidingUnicorn?.58:0,this.isRidingUnicorn){const l=Math.sin(performance.now()*.012)*.45;this.leftWingPivot.rotation.z=l,this.rightWingPivot.rotation.z=-l}const c=!this.isRidingUnicorn&&n>.3?Math.sin(this.walkPhase)*.68:0;if(this.leftLegPivot.rotation.x=c,this.rightLegPivot.rotation.x=-c,this.leftArmPivot.rotation.x=-c*.7,this.rightArmPivot.rotation.x=c*.7-o*1.4,this.fpGroup.visible=!this.thirdPerson,this.fpUnicornHead.visible=this.isRidingUnicorn,this.fpUnicornHead.position.y=Math.sin(this.walkPhase*.8)*.02,this.fpHeldMesh.position.set(.44-o*.14,-.34+a-o*.1,-.62-o*.15),this.fpHeldMesh.rotation.set(.22-o*.8,-.65+o*.3,.05),this.fpArmMesh.position.set(.46,-.44+a-o*.08,-.56-o*.1),t.rotation.order="YXZ",t.rotation.y=this.yaw,t.rotation.x=this.pitch,!this.thirdPerson)t.position.set(r.x,r.y+a*1.2,r.z);else{const d=new P(0,0,-1).applyEuler(t.rotation).clone().negate();let p=this.isRidingUnicorn?4.5:3.8;const f=e.raycast(r,d,p);f&&f.distance>.6&&(p=Math.max(.9,f.distance-.35)),t.position.copy(r).addScaledVector(d,p),t.position.y+=.35}}}function Um(i=!0){const t=new Bt,e=new Pt({color:16777215}),n=new Pt({color:16754377}),s=new Pt({color:16766720}),r=new Pt({color:16735400}),o=new ce({color:2495539}),a=new Y(new $(.48,.42,.68),e);a.position.set(0,.36,.04);const c=new Y(new $(.36,.12,.52),n);c.position.set(0,.2,.02);const l=new Y(new $(.44,.38,.42),e);l.position.set(0,.64,-.32);const d=new Y(new $(.1,.08,.06),r);d.position.set(0,.62,-.55);for(const y of[-.15,.15]){const x=new Y(new $(.08,.1,.05),o);x.position.set(y,.68,-.53);const O=new Y(new $(.1,.06,.05),n);O.position.set(y*1.15,.58,-.53),t.add(x,O)}const p=new Bt;p.position.set(0,.82,-.3);for(const y of[-.12,.12]){const x=new Y(new $(.13,.42,.09),e);x.position.set(y,.2,0),x.rotation.z=y<0?.08:-.08;const O=new Y(new $(.07,.32,.04),n);O.position.set(y,.2,-.04),O.rotation.z=x.rotation.z,p.add(x,O)}const f=new Y(new $(.18,.1,.14),s);f.position.set(0,.06,-.04);const m=new Y(new $(.22,.08,.06),r);m.position.set(0,.05,-.12),p.add(f,m);const E=new Y(new $(.2,.2,.2),e);E.position.set(0,.42,.44);for(const[y,x,O,L]of[[-.15,-.2,.13,.16],[.15,-.2,.13,.16],[-.17,.22,.15,.24],[.17,.22,.15,.24]]){const R=new Y(new $(O,.16,L),e);R.position.set(y,.08,x),t.add(R)}const g=new Bt,h=new Y(new $(.12,.12,.34),new Pt({color:16754176})),u=new Y(new $(.08,.08,.14),s);u.position.z=-.14;const v=new Y(new $(.16,.14,.1),new Pt({color:3787096}));if(v.position.z=.18,g.add(h,u,v),g.position.set(0,.48,-.68),g.rotation.y=.35,g.visible=!1,t.add(a,c,l,d,p,E,g),i&&typeof document<"u"){const y=document.createElement("canvas");y.width=340,y.height=88;const x=y.getContext("2d");x.fillStyle="rgba(214, 51, 132, 0.92)",x.strokeStyle="#FFD700",x.lineWidth=7,x.beginPath(),x.roundRect(8,8,324,72,20),x.fill(),x.stroke(),x.fillStyle="#FFFFFF",x.font='900 28px "Trebuchet MS", Arial, sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("🐰 FLOPSY",170,44);const O=new Zi(y);O.colorSpace=ye;const L=new Fo(new Qs({map:O,transparent:!0}));L.scale.set(1.9,.5,1),L.position.set(0,1.56,-.15),t.add(L)}return{root:t,earsPivot:p,carrotGroup:g}}class Bm{constructor(){U(this,"group",new Bt);U(this,"snowingEnabled",!0);U(this,"goldenRainbowTrail",!1);U(this,"bunnyCompanionActive",!0);U(this,"flopsyRig");U(this,"bunnyHopPhase",0);U(this,"bunnyTrickTimer",0);U(this,"unicorns",[]);U(this,"snowflakes",[]);U(this,"cloudsGroup",new Bt);U(this,"particles",[]);U(this,"magicCastCount",0);this.buildMeadowUnicorns(),this.buildFlopsyRoyalBunny(),this.buildSnowfall(),this.buildPastelClouds()}buildFlopsyRoyalBunny(){this.flopsyRig=Um(!0),this.flopsyRig.root.position.set(35,9,60.5),this.group.add(this.flopsyRig.root)}cuddleAndFeedBunny(t,e,n){this.bunnyCompanionActive=!0;const s=t.x-Math.sin(e)*1.9,r=t.z-Math.cos(e)*1.9,o=n.getHighestSolidY(s,r),a=t.y>o+2?t.y:o;this.flopsyRig.root.position.set(s,a,r),this.flopsyRig.root.rotation.y=e+Math.PI,this.bunnyTrickTimer=2.2,this.flopsyRig.carrotGroup.visible=!0;const c=new P(s,a+.85,r);return this.spawnParticles(c,[16737971,16766720,16754377,16777215,16747520],34,6.8),c}buildMeadowUnicorns(){const t=[[39,57,16777215,16737971],[58,72,16770804,12021503],[69,86,16777215,6080767],[55,92,15918847,16745921],[88,56,14677759,6551023],[72,54,16777215,16766720]],e=new Pt({color:16766720}),n=new ce({color:3874388});for(const[s,r,o,a]of t){const c=new Bt,l=new Pt({color:o}),d=new Pt({color:a}),p=new Y(new $(.58,.52,1.12),l);p.position.y=.68;const f=new Y(new $(.3,.48,.32),l);f.position.set(0,1,-.46),f.rotation.x=.22;const m=new Y(new $(.34,.3,.44),l);m.position.set(0,1.24,-.66);const E=new Y(new $(.08,.34,.08),e);E.position.set(0,1.48,-.76),E.rotation.x=-.28;const g=new Y(new $(.05,.06,.05),n);g.position.set(-.16,1.26,-.72);const h=g.clone();h.position.x=.16;const u=new Y(new $(.12,.44,.16),d);u.position.set(0,1.06,-.34);const v=new Y(new $(.14,.46,.18),d);v.position.set(0,.64,.64),v.rotation.x=.3;for(const[I,T]of[[-.18,-.38],[.18,-.38],[-.18,.38],[.18,.38]]){const M=new Y(new $(.16,.44,.16),l);M.position.set(I,.24,T);const w=new Y(new $(.17,.08,.17),e);w.position.set(I,.04,T),c.add(M,w)}const y=new Pt({color:16777215}),x=new Bt,O=new Y(new $(.54,.08,.38),y);O.position.x=-.27,x.add(O),x.position.set(-.26,.9,-.05);const L=new Bt,R=new Y(new $(.54,.08,.38),y);R.position.x=.27,L.add(R),L.position.set(.26,.9,-.05),c.add(p,f,m,E,g,h,u,v,x,L),this.group.add(c),this.unicorns.push({mesh:c,leftWing:x,rightWing:L,x:s,z:r,dir:Math.random()*Math.PI*2,timer:2})}}buildSnowfall(){const t=new $(.13,.13,.13),e=new ce({color:16777215,transparent:!0,opacity:.88});for(let n=0;n<110;n++){const s=new Y(t,e);s.position.set(20+Math.random()*92,8+Math.random()*22,20+Math.random()*92),this.snowflakes.push(s),this.group.add(s)}}buildPastelClouds(){const t=new ce({color:16774651,transparent:!0,opacity:.86});for(let e=0;e<14;e++){const n=6+e%4*3,s=4+e*3%4*2,r=new Y(new $(n,1.4,s),t);r.position.set(e*23%128,34+e%3*2,e*31%128),this.cloudsGroup.add(r)}this.group.add(this.cloudsGroup)}spawnParticles(t,e,n=20,s=5.5){const r=new $(.16,.16,.16);for(let o=0;o<n;o++){const a=new ce({color:e[o%e.length]}),c=new Y(r,a);c.position.copy(t);const l=Math.random()*Math.PI*2,d=(.35+Math.random()*.75)*s;this.group.add(c),this.particles.push({mesh:c,vx:Math.cos(l)*d,vy:2.2+Math.random()*s,vz:Math.sin(l)*d,life:.7+Math.random()*.55})}}spawnRainbowFireworks(t){const e=[16737971,16766720,6551023,12021503,16777215,5170845];this.spawnParticles(t.clone().add(new P(0,1.4,0)),e,44,8.2)}castFrozenIceMagic(t,e,n){this.magicCastCount++;const s=[10217727,16777215,6551023,12882175];for(let a=1.2;a<=6.2;a+=.7){const c=t.clone().addScaledVector(e,a);this.spawnParticles(c,s,4,2.4)}const r=n.raycast(t,e,9.5,!0);if(!r){const a=t.clone().addScaledVector(e,5.5);return this.spawnParticles(a,s,28,6.5),{frozeWater:!1,builtSnowman:!1,targetPos:a}}const o=new P(r.x+.5,r.y+1,r.z+.5);if(this.spawnParticles(o,s,32,7),r.blockId===_.WATER){for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)n.getBlock(r.x+c,r.y,r.z+a)===_.WATER&&n.setBlock(r.x+c,r.y,r.z+a,c===0&&a===0?_.DIAMOND_BLOCK:_.FROZEN_CRYSTAL_ICE,!0);return{frozeWater:!0,builtSnowman:!1,targetPos:o}}if(this.magicCastCount%3===0&&n.inBounds(r.placeX,r.placeY+2,r.placeZ))return n.setBlock(r.placeX,r.placeY,r.placeZ,_.PURE_SNOW,!0),n.setBlock(r.placeX,r.placeY+1,r.placeZ,_.SNOWMAN_FACE,!0),{frozeWater:!1,builtSnowman:!0,targetPos:o};for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=n.getBlock(r.x+c,r.y,r.z+a);(l===_.FLOWER_GRASS||l===_.DIRT)&&n.setBlock(r.x+c,r.y,r.z+a,_.SNOW_GRASS,!0)}if(n.inBounds(r.placeX,r.placeY,r.placeZ)){const a=this.magicCastCount%2===0?_.FROZEN_CRYSTAL_ICE:_.DIAMOND_BLOCK;n.setBlock(r.placeX,r.placeY,r.placeZ,a,!0)}return{frozeWater:!1,builtSnowman:!1,targetPos:o}}update(t,e,n,s=0){const r=Math.min(t,.05),o=performance.now()*.008;this.updateFlopsyBunny(r,e,n,s);for(let a=0;a<this.unicorns.length;a++){const c=this.unicorns[a];c.timer-=r,c.timer<=0&&(c.dir+=(Math.random()-.5)*2,c.timer=2.5+Math.random()*3);const l=c.x-Math.sin(c.dir)*r*.9,d=c.z-Math.cos(c.dir)*r*.9,p=e.getHighestSolidY(c.x,c.z),f=e.getHighestSolidY(l,d),m=e.getBlock(Math.floor(l),f-1,Math.floor(d));Math.abs(f-p)<=1&&m!==_.WATER&&l>8&&l<120&&d>18&&d<118?(c.x=l,c.z=d):c.dir+=Math.PI*.7;const E=Math.sin(o+a)*.32;c.leftWing.rotation.z=E,c.rightWing.rotation.z=-E,c.mesh.position.set(c.x,e.getHighestSolidY(c.x,c.z)+Math.abs(Math.sin(o*.7+a))*.08,c.z),c.mesh.rotation.y=c.dir}for(let a=0;a<this.snowflakes.length;a++){const c=this.snowflakes[a];c.visible=this.snowingEnabled,this.snowingEnabled&&(c.position.y-=r*1.9,c.position.x+=Math.sin(o*.3+a)*r*.5,c.position.y<7.5&&c.position.set(n.x+(Math.random()-.5)*42,n.y+12+Math.random()*10,n.z+(Math.random()-.5)*42))}for(const a of this.cloudsGroup.children)a.position.x+=r*.8,a.position.x>136&&(a.position.x=-8);for(let a=this.particles.length-1;a>=0;a--){const c=this.particles[a];if(c.life-=r,c.life<=0){this.group.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(a,1);continue}c.vy-=12.5*r,c.mesh.position.x+=c.vx*r,c.mesh.position.y+=c.vy*r,c.mesh.position.z+=c.vz*r,c.mesh.rotation.x+=r*5,c.mesh.rotation.y+=r*4}}updateFlopsyBunny(t,e,n,s){if(!this.flopsyRig)return;const r=this.flopsyRig.root;if(r.visible=this.bunnyCompanionActive,!this.bunnyCompanionActive)return;if(this.bunnyTrickTimer>0){this.bunnyTrickTimer=Math.max(0,this.bunnyTrickTimer-t);const E=e.getHighestSolidY(r.position.x,r.position.z),g=n.y>E+2?n.y:E,h=Math.abs(Math.sin(this.bunnyTrickTimer*9.5))*.82;r.position.y=g+h,r.rotation.y+=t*5.8,this.flopsyRig.earsPivot.rotation.x=Math.sin(this.bunnyTrickTimer*16)*.35,this.flopsyRig.carrotGroup.visible=this.bunnyTrickTimer>.15;return}this.flopsyRig.carrotGroup.visible=!1;const o=n.x+Math.cos(s)*1.55-Math.sin(s)*1.15,a=n.z-Math.sin(s)*1.55-Math.cos(s)*1.15,c=o-r.position.x,l=a-r.position.z,d=Math.hypot(c,l);if(d>26)r.position.set(o,n.y,a);else if(d>.22){const E=Math.min(1,t*6);r.position.x+=c*E,r.position.z+=l*E,r.rotation.y=Math.atan2(-c,-l),this.bunnyHopPhase+=t*11.5}else r.rotation.y=s,this.bunnyHopPhase+=t*3.2;const p=e.getHighestSolidY(r.position.x,r.position.z),f=n.y>p+2.2?n.y:p,m=d>.22?Math.abs(Math.sin(this.bunnyHopPhase))*.42:Math.abs(Math.sin(this.bunnyHopPhase))*.07;r.position.y+=(f+m-r.position.y)*Math.min(1,t*14),this.flopsyRig.earsPivot.rotation.x=Math.sin(this.bunnyHopPhase*1.2)*.22}}function Fm(){return{coal:0,ironOre:0,goldOre:0,emeraldGem:0,diamondGem:0,dinoFossil:0,ironBar:0,goldBar:0,emeraldBar:0,diamondBar:0}}function ac(i){return{...Fm(),...i||{}}}function zm(i){return(i.ironBar||0)+(i.goldBar||0)+(i.emeraldBar||0)+(i.diamondBar||0)}function cc(i,t,e=0){const n=ue[t];if(!n)return null;switch(n.oreDrop){case"coal":return i.coal++,{banner:`⛏️ +1 ⚫ COAL (Pouch: ${i.coal})`,stars:1};case"ironOre":return i.ironOre++,{banner:`⛏️ +1 🪨 RAW IRON ORE (Pouch: ${i.ironOre})`,stars:1};case"goldOre":return i.goldOre++,{banner:`⛏️ +1 🌕 RAW GOLD ORE (Pouch: ${i.goldOre})`,stars:2};case"emeraldGem":return i.emeraldGem++,{banner:`⛏️ +1 💚 EMERALD GEM (Pouch: ${i.emeraldGem})`,stars:2};case"diamondGem":return i.diamondGem++,{banner:`⛏️ +1 💠 DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:3};case"dinoFossil":return i.dinoFossil++,{banner:`🦴 +1 DINO FOSSIL BONE (Pouch: ${i.dinoFossil})`,stars:4};case"xmasPresent":return i.goldBar++,i.diamondGem++,i.coal++,{banner:"🎁 XMAS PRESENT! +1 🥇 GOLD BAR & +1 💠 DIAMOND!",stars:3}}return t===_.GOLD_BLOCK?(i.goldOre++,{banner:`⛏️ +1 🌕 GOLD NUGGET (Pouch: ${i.goldOre})`,stars:0}):t===_.DIAMOND_BLOCK?(i.diamondGem++,{banner:`⛏️ +1 💠 DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:0}):(t===_.STONE||t===_.COBBLESTONE||t===_.DEEPSLATE)&&e>0&&e%4===0?(i.ironOre++,{banner:`⛏️ FOUND +1 🪨 IRON ORE IN ROCK! (Pouch: ${i.ironOre})`,stars:0}):null}const Gm=[{id:"smelt-iron-blast",title:"🔥 Blast-Smelt 2x Iron Bars",costLabel:"1x 🪨 Iron Ore + 1x ⚫ Coal",resultLabel:"🥈 +2 Iron Bars!",canSmelt:i=>i.ironOre>=1&&i.coal>=1,smelt:i=>(i.ironOre--,i.coal--,i.ironBar+=2,`🔥 BLAST FURNACE! +2 🥈 IRON BARS (Now: ${i.ironBar})!`)},{id:"smelt-iron",title:"🥈 Smelt Iron Bar",costLabel:"1x 🪨 Raw Iron Ore",resultLabel:"🥈 +1 Iron Bar",canSmelt:i=>i.ironOre>=1,smelt:i=>(i.ironOre--,i.ironBar++,`🔥 SMELTED +1 🥈 IRON BAR (Now: ${i.ironBar})!`)},{id:"smelt-gold",title:"🥇 Smelt Gold Bar",costLabel:"1x 🌕 Raw Gold Ore",resultLabel:"🥇 +1 Gold Bar",canSmelt:i=>i.goldOre>=1,smelt:i=>(i.goldOre--,i.goldBar++,`🔥 SMELTED +1 🥇 GOLD BAR (Now: ${i.goldBar})!`)},{id:"smelt-emerald",title:"❇️ Polish Emerald Bar",costLabel:"1x 💚 Emerald Gem",resultLabel:"❇️ +1 Emerald Bar",canSmelt:i=>i.emeraldGem>=1,smelt:i=>(i.emeraldGem--,i.emeraldBar++,`✨ FORGED +1 ❇️ EMERALD BAR (Now: ${i.emeraldBar})!`)},{id:"smelt-diamond",title:"💎 Forge Diamond Bar",costLabel:"1x 💠 Diamond Gem",resultLabel:"💎 +1 Diamond Bar",canSmelt:i=>i.diamondGem>=1,smelt:i=>(i.diamondGem--,i.diamondBar++,`💎 FORGED +1 💎 DIAMOND BAR (Now: ${i.diamondBar})!`)}];function km(i){let t=0;for(;i.ironOre>0&&i.coal>0;)i.ironOre--,i.coal--,i.ironBar+=2,t+=2;return i.ironOre>0&&(t+=i.ironOre,i.ironBar+=i.ironOre,i.ironOre=0),i.goldOre>0&&(t+=i.goldOre,i.goldBar+=i.goldOre,i.goldOre=0),i.emeraldGem>0&&(t+=i.emeraldGem,i.emeraldBar+=i.emeraldGem,i.emeraldGem=0),i.diamondGem>0&&(t+=i.diamondGem,i.diamondBar+=i.diamondGem,i.diamondGem=0),t}const lc=[{id:"tnt_pack",emoji:"🧨",title:"Explosive TNT & Mining Pack",costLabel:"1x 🥈 Iron Bar + 1x ⚫ Coal",desc:"Equips real Explosive TNT that blows 3D craters through rock & ores!",canCraft:i=>i.ironBar>=1&&i.coal>=1,spend:i=>{i.ironBar-=1,i.coal-=1}},{id:"fluid_pack",emoji:"🌊",title:"Flowing Water & Lava Buckets",costLabel:"1x 🥈 Iron Bar",desc:"Equips Flowing Water & Lava blocks to pour waterfalls & fill craters!",canCraft:i=>i.ironBar>=1,spend:i=>{i.ironBar-=1}},{id:"gold_blocks",emoji:"🧱",title:"Golden & Candy Castle Blocks",costLabel:"2x 🥇 Gold Bars",desc:"Forges shiny Gold Blocks & Candy Cane blocks into your hotbar!",canCraft:i=>i.goldBar>=2,spend:i=>{i.goldBar-=2}},{id:"armour",emoji:"🛡️",title:"Forge Diamond Knight Armour",costLabel:"2x 🥈 Iron Bars + 1x 💎 Diamond Bar",desc:"Hammers your bars into full 3D Diamond Knight Armour & Shield!",canCraft:i=>i.ironBar>=2&&i.diamondBar>=1,spend:i=>{i.ironBar-=2,i.diamondBar-=1}},{id:"car",emoji:"🏎️",title:"Build Turbo Race Car",costLabel:"3x 🥈 Iron Bars + 1x 🥇 Gold Bar",desc:"Builds & spawns your drivable 3D Leeds #9 Turbo Sports Car!",canCraft:i=>i.ironBar>=3&&i.goldBar>=1,spend:i=>{i.ironBar-=3,i.goldBar-=1}},{id:"trex",emoji:"🦖",title:"Revive Rideable T-Rex!",costLabel:"2x 🦴 Dino Fossils + 1x ❇️ Emerald Bar",desc:"Brings ancient Dinosaur Fossils to life as a giant Rideable T-Rex!",canCraft:i=>i.dinoFossil>=2&&i.emeraldBar>=1,spend:i=>{i.dinoFossil-=2,i.emeraldBar-=1}},{id:"pickaxe",emoji:"💎",title:"Forge Diamond Pickaxe",costLabel:"2x 💎 Diamond Bars + 1x 🥇 Gold Bar",desc:"Forges the Legendary 3D Diamond Pickaxe to dig into deep caves!",canCraft:i=>i.diamondBar>=2&&i.goldBar>=1,spend:i=>{i.diamondBar-=2,i.goldBar-=1}}];function Hm(i,t,e){i.innerHTML="";const n=document.createElement("div");n.style.cssText="display:flex;flex-wrap:wrap;gap:6px;background:#1c2538;border:2px solid #ffcd00;padding:8px 10px;border-radius:8px;color:#fff;font-weight:900;font-size:13px;justify-content:space-between;align-items:center;";const s=[`⚫ Coal: ${t.coal}`,`🪨 Iron Ore: ${t.ironOre}`,`🌕 Gold Ore: ${t.goldOre}`,`💚 Emerald: ${t.emeraldGem}`,`💠 Diamond: ${t.diamondGem}`,`🦴 Fossils: ${t.dinoFossil}`,`🥈 Iron Bars: ${t.ironBar}`,`🥇 Gold Bars: ${t.goldBar}`,`❇️ Emerald Bars: ${t.emeraldBar}`,`💎 Diamond Bars: ${t.diamondBar}`];n.innerHTML=s.map((f,m)=>`<span style="background:${m>=6?"#2a4d8f":"#2d3340"};padding:4px 8px;border-radius:6px;border:1px solid ${m>=6?"#4eedd9":"#666"};">${f}</span>`).join(""),i.appendChild(n);const r=document.createElement("div");r.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-top:8px;",r.innerHTML='<strong style="font-size:16px;color:#1b2840;">🔥 STEP 1: SMELT RAW ORES INTO BARS</strong>';const o=document.createElement("button");o.className="mc-btn mc-btn-lava",o.style.cssText="padding:7px 12px;font-size:13px;";const a=t.ironOre+t.goldOre+t.emeraldGem+t.diamondGem;o.textContent=a>0?`🔥 SMELT ALL ORES (${a})!`:"⛏️ Mine Rock & Ores First!",o.disabled=a===0,o.style.opacity=a>0?"1":"0.55",o.addEventListener("click",()=>{const f=km(t);f>0&&e.onSmelt(`🔥 FURNACE SMELTED +${f} SHINY BARS!`)}),r.appendChild(o),i.appendChild(r);const c=document.createElement("div");c.className="cards-grid";for(const f of Gm){const m=f.canSmelt(t),E=document.createElement("div");E.className="lego-card",E.innerHTML=`
      <div class="lego-card-title">${f.title}</div>
      <div class="lego-card-desc">Needs: <strong>${f.costLabel}</strong> &rarr; Gives <strong>${f.resultLabel}</strong></div>
    `;const g=document.createElement("button");g.className=`mc-btn ${m?"mc-btn-lava":""}`,g.textContent=m?`🔥 SMELT (${f.resultLabel})`:`🔒 Need ${f.costLabel}`,g.disabled=!m,g.style.opacity=m?"1":"0.55",g.addEventListener("click",()=>{if(!f.canSmelt(t))return;const h=f.smelt(t);e.onSmelt(h)}),E.appendChild(g),c.appendChild(E)}i.appendChild(c);const l=document.createElement("div");l.style.cssText="margin-top:10px;",l.innerHTML='<strong style="font-size:16px;color:#1b2840;">🛠️ STEP 2: BUILD BLOCKS, ARMOUR, CARS &amp; DINOS FROM BARS</strong>',i.appendChild(l);const d=document.createElement("div");d.className="cards-grid";const p=e.allowedCrafts?lc.filter(f=>e.allowedCrafts.includes(f.id)):lc;for(const f of p){const m=f.canCraft(t),E=document.createElement("div");E.className="lego-card",E.innerHTML=`
      <div class="lego-card-title">${f.emoji} ${f.title}</div>
      <div class="lego-card-desc">${f.desc}<br/><strong>Cost: ${f.costLabel}</strong></div>
    `;const g=document.createElement("button");g.className=`mc-btn ${m?"mc-btn-green":""}`,g.textContent=m?`⚒️ BUILD ${f.emoji} NOW!`:`🔒 Need ${f.costLabel}`,g.disabled=!m,g.style.opacity=m?"1":"0.55",g.addEventListener("click",()=>{f.canCraft(t)&&(f.spend(t),e.onCraft(f.id,f))}),E.appendChild(g),d.appendChild(E)}i.appendChild(d)}class Wm{constructor(){U(this,"group",new Bt);U(this,"active",!1);U(this,"crystals",[]);U(this,"collectedCount",0);U(this,"onCrystalCollected");U(this,"onHuntCompleted")}startHunt(t){this.stopHunt(),this.active=!0,this.collectedCount=0;const e=[["Pink Castle Crystal",16737971,33.5,45.5],["Royal Bridge Crystal",16766720,48.5,58.5],["Crystal Lagoon Star",6551023,64.5,54.5],["Frozen Palace Gem",8378623,94.5,53.5],["Unicorn Rainbow Heart",12882175,64.5,85.5]];for(const[n,s,r,o]of e){const a=t.getHighestSolidY(r,o),c=new P(r,a+1.15,o),l=new Bt;l.position.copy(c);const d=new Y(new Ki(.68,0),new Pt({color:s,emissive:s,emissiveIntensity:.35})),p=new Y(new $(1.1,.18,1.1),new ce({color:16777215}));p.position.y=-.75;const f=new Y(new $(.24,22,.24),new ce({color:s,transparent:!0,opacity:.42}));f.position.y=10,l.add(d,p,f),this.group.add(l),this.crystals.push({name:n,color:s,position:c,collected:!1,mesh:l,gem:d})}}stopHunt(){this.active=!1;for(const t of this.crystals)this.group.remove(t.mesh);this.crystals=[]}update(t,e){if(!this.active)return;const n=performance.now()*.004;for(const s of this.crystals)if(!s.collected&&(s.gem.rotation.y+=t*2.4,s.gem.position.y=Math.sin(n+s.position.x)*.25,e.distanceTo(s.position)<2.6&&(s.collected=!0,s.mesh.visible=!1,this.collectedCount++,this.onCrystalCollected?.(this.collectedCount,this.crystals.length,s.position.clone()),this.collectedCount>=this.crystals.length))){const r=s.position.clone();this.stopHunt(),this.onHuntCompleted?.(r);return}}}const Ur=[{id:"starwand",emoji:"🪄",label:"STAR WAND",color:"#e03e8d"},{id:"freezeray",emoji:"❄️",label:"FREEZE RAY",color:"#2298d6"},{id:"potion",emoji:"🧪",label:"MAGIC POTION",color:"#9146e8"},{id:"pets",emoji:"🐾",label:"PET PARADE",color:"#d99b00"}];class Vm{constructor(){U(this,"group",new Bt);U(this,"jetpackActive",!1);U(this,"iceBridgeActive",!1);U(this,"potionStage","normal");U(this,"petsActive",!1);U(this,"slimeWaveActive",!1);U(this,"slimes",[]);U(this,"slimesRemaining",0);U(this,"projectiles",[]);U(this,"beams",[]);U(this,"petMeshes",[]);U(this,"portalSignSprites",[]);U(this,"portalCooldown",.45);U(this,"nextSlimeId",1);U(this,"wandShotCounter",0);U(this,"onSpawnParticles");U(this,"onSlimePopped");U(this,"onSlimeWaveCleared");U(this,"onSlimeBoingPlayer");U(this,"onEnterPortal");U(this,"onBlockChanged");U(this,"onHitTntBlock");this.buildPetSquad()}syncPortalSignForWorld(t){for(const n of this.portalSignSprites)this.group.remove(n),n.material.map?.dispose(),n.material.dispose();this.portalSignSprites=[];const e=(n,s,r,o,a)=>{const c=document.createElement("canvas");c.width=512,c.height=128;const l=c.getContext("2d");l.fillStyle=s,l.strokeStyle="#FFD700",l.lineWidth=10,l.beginPath(),l.roundRect(12,12,488,104,24),l.fill(),l.stroke(),l.fillStyle="#FFFFFF",l.font='900 34px "Trebuchet MS", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(n,256,64);const d=new Zi(c);d.colorSpace=ye;const p=new Fo(new Qs({map:d,transparent:!0}));p.scale.set(5.6,1.4,1),p.position.set(r,o,a),this.group.add(p),this.portalSignSprites.push(p)};if(t==="christmas")e("⚽ HARVEY'S STADIUM PORTAL","rgba(29, 66, 138, 0.94)",50.5,17.2,65.5),e("👑 ROSIE'S CASTLE PORTAL","rgba(186, 38, 128, 0.94)",78.5,17.2,65.5);else{const n=t==="rosie"||t==="frozen"||t==="rainbow",s=n?Wi:Hi;e(s.label,n?"rgba(29, 66, 138, 0.92)":"rgba(186, 38, 128, 0.92)",s.x,17.2,s.z+.5),e(Gs.label,"rgba(180, 22, 36, 0.95)",Gs.x,-6.6,Gs.z+.5)}this.portalCooldown=Math.max(this.portalCooldown,.45)}buildPetSquad(){const t=[{body:16761570,accent:16766720,ears:"unicorn"},{body:15247432,accent:7028249,ears:"puppy"},{body:16777215,accent:16752334,ears:"bunny"}];for(const e of t){const n=new Bt,s=new Pt({color:e.body}),r=new Pt({color:e.accent}),o=new ce({color:1973028}),a=new Y(new $(.38,.32,.56),s);a.position.y=.32;const c=new Y(new $(.32,.28,.32),s);c.position.set(0,.52,-.26);const l=new Y(new $(.05,.05,.03),o);l.position.set(-.09,.54,-.43);const d=l.clone();if(d.position.x=.09,e.ears==="unicorn"){const f=new Y(new $(.06,.2,.06),r);f.position.set(0,.72,-.32),n.add(f)}else if(e.ears==="bunny"){const f=new Y(new $(.08,.24,.06),r);f.position.set(-.08,.74,-.24);const m=f.clone();m.position.x=.08,n.add(f,m)}else{const f=new Y(new $(.08,.14,.1),r);f.position.set(-.16,.54,-.24);const m=f.clone();m.position.x=.16,n.add(f,m)}for(const[f,m]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]]){const E=new Y(new $(.1,.2,.1),s);E.position.set(f,.1,m),n.add(E)}const p=new Y(new $(.1,.14,.14),r);p.position.set(0,.42,.32),n.add(a,c,l,d,p),n.visible=!1,this.group.add(n),this.petMeshes.push(n)}}startSlimeWave(t,e){this.stopSlimeWave(),this.slimeWaveActive=!0;const n=[6871115,16735416,3716863,16764928,10639871,3073691,16743209,6087142];for(let s=0;s<8;s++){const r=s/8*Math.PI*2,o=6.5+s%2*3,a=Math.max(8,Math.min(120,t.x+Math.cos(r)*o)),c=Math.max(18,Math.min(116,t.z+Math.sin(r)*o)),l=e.getHighestSolidY(a,c)+.6,d=new Bt,p=n[s%n.length],f=new Y(new $(1.05,1.05,1.05),new Pt({color:p,transparent:!0,opacity:.82}));f.position.y=.52;const m=new Y(new $(.62,.62,.62),new Pt({color:p}));m.position.y=.52;const E=new ce({color:16777215}),g=new ce({color:1118481});for(const v of[-.22,.22]){const y=new Y(new $(.22,.22,.06),E);y.position.set(v,.66,-.52);const x=new Y(new $(.11,.11,.08),g);x.position.set(v,.65,-.53),d.add(y,x)}const h=new Y(new $(.24,.09,.06),g);h.position.set(0,.36,-.52),d.add(f,m,h);const u=new Y(new $(1.32,1.32,1.32),new Pt({color:10217727,transparent:!0,opacity:.62,emissive:2254472}));u.position.y=.64,u.visible=!1,d.add(u),d.position.set(a,l,c),this.group.add(d),this.slimes.push({id:this.nextSlimeId++,group:d,iceShell:u,pos:new P(a,l,c),vel:new P,color:p,frozen:!1,hopTimer:.3+s%4*.25})}this.slimesRemaining=this.slimes.length}stopSlimeWave(){this.slimeWaveActive=!1;for(const t of this.slimes)this.group.remove(t.group);this.slimes=[],this.slimesRemaining=0}usePower(t,e,n,s,r,o){switch(t){case"blaster":{const a=[[_.LEGO_RED,14886425],[_.LEGO_YELLOW,16240919],[_.LEGO_BLUE,22440],[_.LEGO_GREEN,2664261],[_.LEGO_ORANGE,16743168]],[c,l]=a[Math.floor(Math.random()*a.length)],d=new Y(new $(.36,.36,.36),new Pt({color:l})),p=e.clone().addScaledVector(n,.8);return d.position.copy(p),this.group.add(d),this.projectiles.push({kind:"lego",mesh:d,pos:p,vel:n.clone().normalize().multiplyScalar(29),life:1.6,blockId:c}),"🔫 LEGO BRICK BLASTER!"}case"lightning":{const a=o.raycast(e,n,22,!0),c=a?new P(a.x+.5,a.y+1,a.z+.5):e.clone().addScaledVector(n,8);this.spawnLightningBolt(c);for(let l=this.slimes.length-1;l>=0;l--)this.slimes[l].pos.distanceTo(c)<6.2&&this.popSlimeAtIndex(l,!1);if(a)for(let l=-1;l<=1;l++)for(let d=-1;d<=1;d++){const p=a.x+d,f=a.y,m=a.z+l,E=o.getBlock(p,f,m);f>1&&ue[E]?.breakable&&!ue[E]?.requiresDiamondPickaxe&&o.setBlock(p,f,m,_.AIR,!0)&&this.onBlockChanged?.(p,f,m,_.AIR)}return this.onSpawnParticles?.(c,[16771584,6551023,16777215,1917578],38,9.5),"⚡ THOR LIGHTNING SMASH!"}case"jetpack":return this.jetpackActive=!this.jetpackActive,this.jetpackActive&&(r.y=11.5),this.jetpackActive?"🚀 TURBO JETPACK ON! HOLD JUMP TO ROCKET!":"🚀 JETPACK OFF";case"grapple":{const a=o.raycast(e,n,32,!1);if(!a)return r.x=n.x*16,r.z=n.z*16,r.y=Math.max(10,n.y*16+7),"🕸️ SUPER LEAP!";const c=new P(a.x+.5,a.y+1.25,a.z+.5);return this.spawnBeamLine(e,c,3800938,.35),s.set(c.x,Math.max(c.y,o.getHighestSolidY(c.x,c.z)+.2),c.z),r.set(0,5.5,0),o.inBounds(a.x,a.y+1,a.z)&&o.getBlock(a.x,a.y+1,a.z)===_.AIR&&(o.setBlock(a.x,a.y+1,a.z,_.SLIME_BOUNCE,!0),this.onBlockChanged?.(a.x,a.y+1,a.z,_.SLIME_BOUNCE),s.y=a.y+2.2),this.onSpawnParticles?.(c,[6871115,16777215,16771584],22,6),"🕸️ SLIME GRAPPLE ZIP!"}case"starwand":{const a=new Y(new Ki(.32,0),new ce({color:16737996})),c=e.clone().addScaledVector(n,.8);return a.position.copy(c),this.group.add(a),this.projectiles.push({kind:"star",mesh:a,pos:c,vel:n.clone().normalize().multiplyScalar(27),life:1.7,blockId:_.ROSE_QUARTZ}),"🪄 RAINBOW STAR WAND! ✨"}case"freezeray":{this.iceBridgeActive=!0;const a=new Y(new Ki(.3,0),new ce({color:7399679})),c=e.clone().addScaledVector(n,.8);return a.position.copy(c),this.group.add(a),this.projectiles.push({kind:"freeze",mesh:a,pos:c,vel:n.clone().normalize().multiplyScalar(28),life:1.6,blockId:_.FROZEN_CRYSTAL_ICE}),"❄️ ELSA FREEZE-RAY & ICE BRIDGE!"}case"potion":return this.potionStage=this.potionStage==="normal"?"giant":this.potionStage==="giant"?"fairy":"normal",this.onSpawnParticles?.(s,[16737971,12021503,16766720,6551023],28,6.5),this.potionStage==="giant"?"🧪 GIANT PRINCESS POTION!":this.potionStage==="fairy"?"🧪 SUPER FAIRY SPEED POTION!":"🧪 NORMAL SIZE!";case"pets":{this.petsActive=!this.petsActive;for(const a of this.petMeshes)a.visible=this.petsActive,a.position.copy(s);return this.petsActive&&this.onSpawnParticles?.(s,[16745921,16766720,16777215],24,5.5),this.petsActive?"🐾 ROYAL PET PARADE HERE!":"🐾 PETS RESTING!"}}}spawnRemoteEffect(t,e,n){t==="lightning"?(this.spawnLightningBolt(n),this.onSpawnParticles?.(n,[16771584,6551023,16777215],24,7.5)):t==="grapple"?this.spawnBeamLine(e,n,3800938,.35):t==="freezeray"?(this.spawnBeamLine(e,n,7399679,.32),this.onSpawnParticles?.(n,[10217727,16777215],18,5)):(this.spawnBeamLine(e,n,16737996,.28),this.onSpawnParticles?.(n,[16737971,16766720,6551023],18,5))}spawnLightningBolt(t){const e=new Bt,n=new ce({color:16773197}),s=new ce({color:8451583});for(let r=0;r<7;r++){const o=new Y(new $(.38,3.6,.38),r%2===0?n:s);o.position.set(t.x+(r%2===0?.25:-.25),t.y+r*3.2+1.5,t.z),o.rotation.z=r%2===0?.16:-.16,e.add(o)}this.group.add(e),this.beams.push({mesh:e,life:.32})}spawnBeamLine(t,e,n,s){const r=t.distanceTo(e),o=t.clone().add(e).multiplyScalar(.5),a=new Y(new $(.14,.14,r),new ce({color:n}));a.position.copy(o),a.lookAt(e),this.group.add(a),this.beams.push({mesh:a,life:s})}popSlimeAtIndex(t,e){const n=this.slimes[t];if(!n)return;const s=n.pos.clone();this.group.remove(n.group),this.slimes.splice(t,1),this.slimesRemaining=this.slimes.length;const r=e?[10217727,16777215,5172697,16766720]:[n.color,16766720,16777215,16737971];this.onSpawnParticles?.(s.add(new P(0,.6,0)),r,34,8.2),this.onSlimePopped?.(this.slimesRemaining,8,s,e),this.slimeWaveActive&&this.slimes.length===0&&(this.slimeWaveActive=!1,this.onSlimeWaveCleared?.(s))}update(t,e,n,s,r,o){const a=Math.min(t,.05);if(this.portalCooldown>0)this.portalCooldown-=a;else{let c=null;for(const l of[.25,.9,1.5]){for(const d of[-.42,0,.42]){for(const p of[-.42,0,.42]){const f=e.getBlock(Math.floor(n.x+d),Math.floor(n.y+l),Math.floor(n.z+p));if(f===_.PORTAL_ROSIE){c="rosie";break}if(f===_.PORTAL_HARVEY){c="harvey";break}if(f===_.PORTAL_XMAS){c="christmas";break}}if(c)break}if(c)break}if(c){this.portalCooldown=2.6,this.onEnterPortal?.(c);return}}if(this.jetpackActive&&o&&(s.y=Math.min(11.5,s.y+38*a),Math.random()<.65&&this.onSpawnParticles?.(n.clone().add(new P(0,.2,0)),[16737792,16764160,1917578],2,2.8)),this.iceBridgeActive){const c=Math.floor(n.x-Math.sin(r)*.85),l=Math.floor(n.z-Math.cos(r)*.85),d=Math.floor(n.y-.15);for(const[p,f]of[[Math.floor(n.x),Math.floor(n.z)],[c,l]])e.getBlock(p,d,f)===_.WATER&&(e.setBlock(p,d,f,_.FROZEN_CRYSTAL_ICE,!0),this.onBlockChanged?.(p,d,f,_.FROZEN_CRYSTAL_ICE))}for(let c=this.projectiles.length-1;c>=0;c--){const l=this.projectiles[c];if(l.life-=a,l.pos.addScaledVector(l.vel,a),l.mesh.position.copy(l.pos),l.mesh.rotation.x+=a*10,l.mesh.rotation.y+=a*12,Math.random()<.55){const h=l.kind==="freeze"?[10217727,16777215]:l.kind==="star"?[16737971,16766720,6551023]:[16766720,16777215];this.onSpawnParticles?.(l.pos,h,1,1.5)}let d=!1;for(let h=this.slimes.length-1;h>=0;h--){const u=this.slimes[h];if(l.pos.distanceTo(u.pos.clone().add(new P(0,.55,0)))<1.65){d=!0,l.kind==="freeze"&&!u.frozen?(u.frozen=!0,u.iceShell.visible=!0,u.vel.set(0,0,0),this.onSpawnParticles?.(u.pos,[10217727,16777215],20,5)):this.popSlimeAtIndex(h,u.frozen);break}}const p=Math.floor(l.pos.x),f=Math.floor(l.pos.y),m=Math.floor(l.pos.z),E=e.getBlock(p,f,m),g=!d&&e.inBounds(p,f,m)&&(ue[E]?.solid||l.kind==="freeze"&&E===_.WATER);if(d||g||l.life<=0){if(g&&E===_.TNT_POPPER)this.onHitTntBlock?.(p,f,m);else if(g){if(l.kind==="lego"){const h=l.pos.clone().addScaledVector(l.vel,-a*1.2),u=Math.floor(h.x),v=Math.floor(h.y),y=Math.floor(h.z);e.inBounds(u,v,y)&&e.getBlock(u,v,y)===_.AIR&&(e.setBlock(u,v,y,l.blockId,!0),this.onBlockChanged?.(u,v,y,l.blockId)),this.onSpawnParticles?.(l.pos,[14886425,16240919,22440],12,4.5)}else if(l.kind==="star"){if(this.wandShotCounter++,this.wandShotCounter%3===0&&(E===_.GRASS||E===_.FLOWER_GRASS)&&e.inBounds(p,f+5,m)){for(let h=1;h<=3;h++)e.setBlock(p,f+h,m,_.BIRCH_LOG,!0),this.onBlockChanged?.(p,f+h,m,_.BIRCH_LOG);for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++)e.setBlock(p+h,f+4,m+u,_.CHERRY_BLOSSOM,!0),this.onBlockChanged?.(p+h,f+4,m+u,_.CHERRY_BLOSSOM)}else if(ue[E]?.breakable&&f>1){const h=this.wandShotCounter%2===0?_.GOLD_BLOCK:_.ROSE_QUARTZ;e.setBlock(p,f,m,h,!0),this.onBlockChanged?.(p,f,m,h)}this.onSpawnParticles?.(l.pos,[16737971,16766720,6551023,16777215],18,5.5)}else if(l.kind==="freeze"){for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){const v=e.getBlock(p+u,f,m+h);if(v===_.WATER||v===_.GRASS||v===_.FLOWER_GRASS){const y=v===_.WATER?_.FROZEN_CRYSTAL_ICE:_.SNOW_GRASS;e.setBlock(p+u,f,m+h,y,!0),this.onBlockChanged?.(p+u,f,m+h,y)}}this.onSpawnParticles?.(l.pos,[10217727,16777215,5172697],18,5.5)}}this.group.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),this.projectiles.splice(c,1)}}for(let c=this.beams.length-1;c>=0;c--)this.beams[c].life-=a,this.beams[c].life<=0&&(this.group.remove(this.beams[c].mesh),this.beams.splice(c,1));for(const c of this.slimes){if(c.frozen){c.group.position.copy(c.pos);continue}c.vel.y-=20*a,c.hopTimer-=a;const l=e.getHighestSolidY(c.pos.x,c.pos.z);if(c.pos.y<=l+.02&&(c.pos.y=l,c.vel.y=0,c.vel.x*=.8,c.vel.z*=.8,c.hopTimer<=0)){c.hopTimer=.85+Math.random()*.7;const p=new P(n.x-c.pos.x,0,n.z-c.pos.z);p.lengthSq()>.1&&p.normalize(),c.vel.x=p.x*3.4,c.vel.z=p.z*3.4,c.vel.y=7.6,c.group.rotation.y=Math.atan2(-p.x,-p.z)}c.pos.x=Math.max(6,Math.min(122,c.pos.x+c.vel.x*a)),c.pos.z=Math.max(18,Math.min(118,c.pos.z+c.vel.z*a)),c.pos.y+=c.vel.y*a,c.pos.y<l&&(c.pos.y=l);const d=c.vel.y>1?1.18:c.pos.y<=l+.05?.86:1;if(c.group.scale.set(1/Math.sqrt(d),d,1/Math.sqrt(d)),c.group.position.copy(c.pos),c.pos.distanceTo(n)<1.25){const p=n.clone().sub(c.pos).setY(0).normalize();s.y=Math.max(s.y,9.5),c.vel.x=-p.x*5,c.vel.z=-p.z*5,c.vel.y=5,this.onSlimeBoingPlayer?.()}}if(this.petsActive){const c=performance.now()*.008;this.petMeshes.forEach((l,d)=>{l.visible=!0;const p=1.6+d*1.15,f=(d-1)*.75,m=n.x+Math.sin(r)*p+Math.cos(r)*f,E=n.z+Math.cos(r)*p-Math.sin(r)*f;l.position.x+=(m-l.position.x)*Math.min(1,a*5.5),l.position.z+=(E-l.position.z)*Math.min(1,a*5.5);const g=e.getHighestSolidY(l.position.x,l.position.z);l.position.y=g+Math.abs(Math.sin(c+d*1.5))*.16,l.rotation.y=r})}}}const Ro=[{id:"unicorn-rider",title:"Unicorn Princess!",emoji:"🦄",desc:"Ride Sparkle your Magic Winged Unicorn!",check:i=>i.unicornRides>=1},{id:"ice-queen",title:"Frozen Ice Queen!",emoji:"❄️",desc:"Cast Frozen Ice Magic 3 times!",check:i=>i.iceMagicCasts>=3},{id:"crystal-1",title:"Crystal Finder!",emoji:"💎",desc:"Find your first Magic Frozen Crystal!",check:i=>i.crystalsCollected>=1},{id:"crystal-hunt",title:"Frozen Hero Rosie!",emoji:"🌟",desc:"Collect all 5 Frozen Crystals in a Hunt!",check:i=>i.crystalHuntsWon>=1},{id:"royal-set",title:"Crown Builder!",emoji:"👑",desc:"Finish a Guided Royal or Frozen Set!",check:i=>i.setsCompleted>=1},{id:"castle-builder",title:"Castle Architect!",emoji:"🏰",desc:"Build 25 blocks in your Kingdom!",check:i=>i.blocksPlaced>=25},{id:"rainbow-maker",title:"Rainbow Maker!",emoji:"🌈",desc:"Place 10 Rainbow or Pastel Bricks!",check:i=>i.rainbowPlaced>=10},{id:"cloud-bouncer",title:"Cloud Bouncer!",emoji:"☁️",desc:"Bounce 5 times on Pink Bounce Clouds!",check:i=>i.cloudBounces>=5},{id:"pegasus-sky",title:"Sky Pegasus!",emoji:"🪽",desc:"Fly high into the fairy clouds!",check:i=>i.flewHigh},{id:"aurora-star",title:"Starlight Princess!",emoji:"🌌",desc:"Turn on the Magical Aurora Night Sky!",check:i=>i.visitedAurora},{id:"ice-master",title:"Elsa Magic Master!",emoji:"⛄",desc:"Cast Frozen Ice Magic 10 times!",check:i=>i.iceMagicCasts>=10},{id:"bunny-bestie",title:"Best Bunny Friends!",emoji:"🐰",desc:"Feed Flopsy your Royal Bunny a Golden Carrot!",check:i=>(i.bunnyCuddles??0)>=1},{id:"queen-rosie",title:"Queen Rosie!",emoji:"💖",desc:"Unlock 6 Royal Stickers!",check:i=>i.unlockedStickers.length>=6}],jc="rosiecraft_stats_v1",Wo="rosiecraft_world_v4_";function Xm(){const i={unicornRides:0,iceMagicCasts:0,crystalsCollected:0,crystalHuntsWon:0,setsCompleted:0,blocksPlaced:0,rainbowPlaced:0,cloudBounces:0,flewHigh:!1,visitedAurora:!1,unlockedStickers:[],soundEnabled:!0,musicEnabled:!0,voiceEnabled:!0,auroraNightMode:!1,snowingEnabled:!0};try{const t=localStorage.getItem(jc);return t?{...i,...JSON.parse(t)}:i}catch{return i}}function Xe(i){try{localStorage.setItem(jc,JSON.stringify(i))}catch{}}function Km(i){const t=[];for(const e of Ro)!i.unlockedStickers.includes(e.id)&&e.check(i)&&(i.unlockedStickers.push(e.id),t.push(e));return t.length>0&&Xe(i),t}function Ym(i,t){try{const e=localStorage.getItem(Wo+i);return e?JSON.parse(e):{preset:t,deltas:[]}}catch{return{preset:t,deltas:[]}}}function qm(i,t){try{localStorage.setItem(Wo+i,JSON.stringify(t))}catch{}}function $m(i){try{localStorage.removeItem(Wo+i)}catch{}}const Zm=[{id:"princess-tiara",name:"Rosie's Golden Tiara",emoji:"👑",description:"Build a sparkling Gold and Pink Crystal Crown!",steps:[{dx:-2,dy:0,dz:0,block:_.GOLD_BLOCK},{dx:-1,dy:0,dz:0,block:_.GOLD_BLOCK},{dx:0,dy:0,dz:0,block:_.ROSIE_CROWN},{dx:1,dy:0,dz:0,block:_.GOLD_BLOCK},{dx:2,dy:0,dz:0,block:_.GOLD_BLOCK},{dx:-2,dy:1,dz:0,block:_.ROSE_QUARTZ},{dx:-1,dy:1,dz:0,block:_.GOLD_BLOCK},{dx:0,dy:1,dz:0,block:_.DIAMOND_BLOCK},{dx:1,dy:1,dz:0,block:_.GOLD_BLOCK},{dx:2,dy:1,dz:0,block:_.ROSE_QUARTZ},{dx:-2,dy:2,dz:0,block:_.GOLD_BLOCK},{dx:0,dy:2,dz:0,block:_.GOLD_BLOCK},{dx:2,dy:2,dz:0,block:_.GOLD_BLOCK}]},{id:"frozen-throne",name:"Frozen Ice Throne",emoji:"❄️",description:"Sparkling Elsa-style Crystal Ice & Diamond Throne!",steps:[{dx:-1,dy:0,dz:0,block:_.PACKED_ICE},{dx:0,dy:0,dz:0,block:_.FROZEN_CRYSTAL_ICE},{dx:1,dy:0,dz:0,block:_.PACKED_ICE},{dx:-1,dy:1,dz:0,block:_.DIAMOND_BLOCK},{dx:1,dy:1,dz:0,block:_.DIAMOND_BLOCK},{dx:-1,dy:1,dz:-1,block:_.FROZEN_CRYSTAL_ICE},{dx:0,dy:1,dz:-1,block:_.FROZEN_CRYSTAL_ICE},{dx:1,dy:1,dz:-1,block:_.FROZEN_CRYSTAL_ICE},{dx:-1,dy:2,dz:-1,block:_.DIAMOND_BLOCK},{dx:0,dy:2,dz:-1,block:_.AURORA_GLOW},{dx:1,dy:2,dz:-1,block:_.DIAMOND_BLOCK},{dx:0,dy:3,dz:-1,block:_.DIAMOND_BLOCK}]},{id:"princess-turret",name:"Pink Castle Tower",emoji:"🏰",description:"Pink Castle Tower with a Bouncy Cloud top!",steps:[{dx:-1,dy:0,dz:0,block:_.CASTLE_PINK_BRICK},{dx:0,dy:0,dz:0,block:_.PEARL_MARBLE},{dx:1,dy:0,dz:0,block:_.CASTLE_PINK_BRICK},{dx:-1,dy:1,dz:0,block:_.CASTLE_PINK_BRICK},{dx:0,dy:1,dz:0,block:_.ROSIE_CROWN},{dx:1,dy:1,dz:0,block:_.CASTLE_PINK_BRICK},{dx:-1,dy:2,dz:0,block:_.MAGENTA_SPIRE},{dx:0,dy:2,dz:0,block:_.MAGENTA_SPIRE},{dx:1,dy:2,dz:0,block:_.MAGENTA_SPIRE},{dx:0,dy:3,dz:0,block:_.GOLD_BLOCK},{dx:0,dy:4,dz:0,block:_.CLOUD_BOUNCE}]},{id:"rainbow-gate",name:"Unicorn Rainbow Arch",emoji:"🌈",description:"Pastel studded Rainbow Arch for your Unicorn!",steps:[{dx:-2,dy:0,dz:0,block:_.BRICK_PINK},{dx:-2,dy:1,dz:0,block:_.LEGO_YELLOW},{dx:-2,dy:2,dz:0,block:_.BRICK_MINT},{dx:2,dy:0,dz:0,block:_.BRICK_PINK},{dx:2,dy:1,dz:0,block:_.LEGO_YELLOW},{dx:2,dy:2,dz:0,block:_.BRICK_MINT},{dx:-1,dy:3,dz:0,block:_.BRICK_SKY},{dx:0,dy:3,dz:0,block:_.RAINBOW_PRISM},{dx:1,dy:3,dz:0,block:_.LEGO_PURPLE}]},{id:"snowman-buddy",name:"Friendly Snowman",emoji:"⛄",description:"Build a happy Frozen Snowman friend!",steps:[{dx:-1,dy:0,dz:0,block:_.PURE_SNOW},{dx:1,dy:0,dz:0,block:_.PURE_SNOW},{dx:0,dy:0,dz:0,block:_.PURE_SNOW},{dx:0,dy:1,dz:0,block:_.PURE_SNOW},{dx:-1,dy:1,dz:0,block:_.FROZEN_CRYSTAL_ICE},{dx:1,dy:1,dz:0,block:_.FROZEN_CRYSTAL_ICE},{dx:0,dy:2,dz:0,block:_.SNOWMAN_FACE},{dx:0,dy:3,dz:0,block:_.GOLD_BLOCK}]}];class jm{constructor(){U(this,"group",new Bt);U(this,"activeBlueprint",null);U(this,"stepIndex",0);U(this,"origin",new P);U(this,"ghostMesh");U(this,"onStepPlaced");U(this,"onBlueprintCompleted");const t=new $(1.03,1.03,1.03);this.ghostMesh=new Y(t,new ce({color:16745944,transparent:!0,opacity:.48,depthWrite:!1}));const e=new Kc(new Yc(t),new zo({color:16777215}));this.ghostMesh.add(e),this.ghostMesh.visible=!1,this.group.add(this.ghostMesh)}startBlueprint(t,e,n,s){this.activeBlueprint=t,this.stepIndex=0;const r=Math.round(e.x-Math.sin(n)*3.4),o=Math.round(e.z-Math.cos(n)*3.4),a=s.getHighestSolidY(r,o);return this.origin.set(r,a,o),this.syncGhost(),t.steps[0].block}cancel(){this.activeBlueprint=null,this.ghostMesh.visible=!1}getCurrentTarget(){if(!this.activeBlueprint||this.stepIndex>=this.activeBlueprint.steps.length)return null;const t=this.activeBlueprint.steps[this.stepIndex];return{x:this.origin.x+t.dx,y:this.origin.y+t.dy,z:this.origin.z+t.dz,block:t.block}}snapNextStep(t){const e=this.getCurrentTarget();if(!e||!this.activeBlueprint)return null;t.setBlock(e.x,e.y,e.z,e.block,!0);const n=new P(e.x+.5,e.y+.5,e.z+.5);if(this.stepIndex++,this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,e.block,n),this.stepIndex>=this.activeBlueprint.steps.length){const s=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(s,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}checkManualPlacement(t,e,n){const s=this.getCurrentTarget();if(!s||!this.activeBlueprint)return null;if(s.x===t&&s.y===e&&s.z===n){this.stepIndex++;const r=new P(t+.5,e+.5,n+.5);if(this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,s.block,r),this.stepIndex>=this.activeBlueprint.steps.length){const o=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(o,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}return s.block}syncGhost(){const t=this.getCurrentTarget();if(!t){this.ghostMesh.visible=!1;return}this.ghostMesh.visible=!0,this.ghostMesh.position.set(t.x+.5,t.y+.5,t.z+.5)}update(){if(this.ghostMesh.visible){const t=this.ghostMesh.material;t.opacity=.36+Math.sin(performance.now()*.007)*.16}}}const Jm=["wss://tracker.webtorrent.dev","wss://tracker.openwebtorrent.com"],hc="7363686f6669656c6432",Qm=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"],t0="schofield/siblings/coop/2026/v3";function dc(i){return(i+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)+"00000000000000000000").slice(0,20)}function Jc(i){return i==="christmas"?"🎄 Secret Xmas World":i==="rosie"||i==="frozen"||i==="rainbow"?"👑 Rosie's Castle":"⚽ Harvey's World"}function Qc(i){return i==="daddy"?{emoji:"🧔‍♂️",name:"Daddy"}:i==="rosie"?{emoji:"👑",name:"Rosie"}:{emoji:"⚽",name:"Harvey"}}class e0{constructor(t,e,n){U(this,"connected",!1);U(this,"hadError",!1);U(this,"ws",null);U(this,"peerId");U(this,"announceTimer",null);U(this,"reconnectTimer",null);U(this,"closed",!1);this.url=t,this.onJsonPacket=n,this.peerId=dc(`-SF26-${e[0].toUpperCase()}-`),this.connect()}connect(){if(!(this.closed||typeof WebSocket>"u"))try{const t=new WebSocket(this.url);this.ws=t,t.onopen=()=>{this.connected=!0,this.hadError=!1,this.sendPresenceAnnounce(),this.announceTimer&&clearInterval(this.announceTimer),this.announceTimer=setInterval(()=>this.sendPresenceAnnounce(),12e3)},t.onmessage=n=>{try{const s=JSON.parse(String(n.data)),r=s?.offer?.sdp||s?.answer?.sdp;typeof r=="string"&&r.startsWith("{")&&this.onJsonPacket(r)}catch{}};const e=()=>{this.connected=!1,this.announceTimer&&(clearInterval(this.announceTimer),this.announceTimer=null),!this.closed&&!this.reconnectTimer&&(this.reconnectTimer=setTimeout(()=>{this.reconnectTimer=null,this.connect()},2400))};t.onclose=e,t.onerror=()=>{this.hadError=!0;try{t.close()}catch{}}}catch{this.hadError=!0}}sendPresenceAnnounce(){if(!(!this.ws||this.ws.readyState!==WebSocket.OPEN))try{this.ws.send(JSON.stringify({action:"announce",info_hash:hc,peer_id:this.peerId,numwant:8,uploaded:0,downloaded:0,left:1e3}))}catch{}}publish(t){if(!(!this.connected||!this.ws||this.ws.readyState!==WebSocket.OPEN))try{const e=[];for(let n=0;n<5;n++)e.push({offer_id:dc(`of${n}`),offer:{type:"offer",sdp:t}});this.ws.send(JSON.stringify({action:"announce",info_hash:hc,peer_id:this.peerId,numwant:5,uploaded:0,downloaded:0,left:1e3,offers:e}))}catch{}}}function Br(i){const t=[];let e=i;do{let n=e%128;e=Math.floor(e/128),e>0&&(n|=128),t.push(n)}while(e>0);return t}class n0{constructor(t,e,n,s){U(this,"connected",!1);U(this,"ws",null);U(this,"pingTimer",null);U(this,"reconnectTimer",null);U(this,"encoder",new TextEncoder);U(this,"decoder",new TextDecoder);U(this,"topicBytes");this.url=t,this.clientId=e,this.onJsonPacket=s,this.topicBytes=this.encoder.encode(n),this.connect()}connect(){if(!(typeof WebSocket>"u"))try{const t=new WebSocket(this.url,"mqtt");t.binaryType="arraybuffer",this.ws=t,t.onopen=()=>{const e=this.encoder.encode(this.clientId),n=12+e.length,s=Br(n),r=new Uint8Array(1+s.length+n);let o=0;r[o++]=16;for(const a of s)r[o++]=a;r[o++]=0,r[o++]=4,r[o++]=77,r[o++]=81,r[o++]=84,r[o++]=84,r[o++]=4,r[o++]=2,r[o++]=0,r[o++]=30,r[o++]=e.length>>8&255,r[o++]=e.length&255,r.set(e,o),t.send(r)},t.onmessage=e=>{if(!(e.data instanceof ArrayBuffer))return;const n=new Uint8Array(e.data);let s=0;for(;s<n.length;){const o=n[s++]>>4;let a=1,c=0,l=0;do{if(s>=n.length)return;l=n[s++],c+=(l&127)*a,a*=128}while(l&128);const d=s+c;if(d>n.length)return;if(o===2){const p=4+this.topicBytes.length+1,f=Br(p),m=new Uint8Array(1+f.length+p);let E=0;m[E++]=130;for(const g of f)m[E++]=g;m[E++]=0,m[E++]=1,m[E++]=this.topicBytes.length>>8&255,m[E++]=this.topicBytes.length&255,m.set(this.topicBytes,E),E+=this.topicBytes.length,m[E]=0,t.send(m)}else if(o===9)this.connected=!0,this.pingTimer&&clearInterval(this.pingTimer),this.pingTimer=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(new Uint8Array([192,0]))}catch{}},15e3);else if(o===3){const p=n[s]<<8|n[s+1],f=s+2+p;f<=d&&this.onJsonPacket(this.decoder.decode(n.subarray(f,d)))}s=d}},t.onclose=()=>{this.connected=!1,this.pingTimer&&clearInterval(this.pingTimer),this.reconnectTimer||(this.reconnectTimer=setTimeout(()=>{this.reconnectTimer=null,this.connect()},3e3))},t.onerror=()=>{try{t.close()}catch{}}}catch{}}publish(t){if(!(!this.connected||!this.ws||this.ws.readyState!==WebSocket.OPEN))try{const e=this.encoder.encode(t),n=2+this.topicBytes.length+e.length,s=Br(n),r=new Uint8Array(1+s.length+n);let o=0;r[o++]=48;for(const a of s)r[o++]=a;r[o++]=this.topicBytes.length>>8&255,r[o++]=this.topicBytes.length&255,r.set(this.topicBytes,o),o+=this.topicBytes.length,r.set(e,o),this.ws.send(r)}catch{}}}class i0{constructor(t){U(this,"group",new Bt);U(this,"uid",`${Math.random().toString(36).slice(2,9)}`);U(this,"myIdentity");U(this,"port443Relays",[]);U(this,"mqttRelays",[]);U(this,"broadcastChan",null);U(this,"remotes",new Map);U(this,"seenEventKeys",new Set);U(this,"seenEventQueue",[]);U(this,"outSeq",0);U(this,"stateSendAccum",0);U(this,"lastPresenceKey","");U(this,"onRemoteBlock");U(this,"onRemoteTnt");U(this,"onRemoteBall");U(this,"onRemotePower");U(this,"onRemoteWave");U(this,"onPresenceChanged");if(this.myIdentity=t,typeof BroadcastChannel<"u")try{this.broadcastChan=new BroadcastChannel("schofield-family-coop-v3"),this.broadcastChan.onmessage=n=>{n.data&&typeof n.data=="object"&&this.handlePacket(n.data)}}catch{}const e=n=>{try{this.handlePacket(JSON.parse(n))}catch{}};for(const n of Jm)this.port443Relays.push(new e0(n,t,e));Qm.forEach((n,s)=>{this.mqttRelays.push(new n0(n,`sch_${t}_${this.uid}_${s}`,t0,e))})}getDiagnostics(){const t=this.port443Relays.some(s=>s.connected),e=this.mqttRelays.some(s=>s.connected),n=this.port443Relays.length>0&&this.port443Relays.every(s=>s.hadError&&!s.connected);return{port443Connected:t,anyConnected:t||e,allBlocked:!t&&!e&&n,whitelistUrl:"https://tracker.webtorrent.dev"}}broadcast(t){t.seq=++this.outSeq;try{this.broadcastChan?.postMessage(t)}catch{}const e=JSON.stringify(t);for(const n of this.port443Relays)n.publish(e);for(const n of this.mqttRelays)n.publish(e)}sendBlockEdit(t,e,n,s,r){this.broadcast({type:"block",uid:this.uid,worldId:t,x:e,y:n,z:s,blockId:r})}sendTntExplosion(t,e,n,s,r=2.6){this.broadcast({type:"tnt",uid:this.uid,worldId:t,x:e,y:n,z:s,radius:r})}sendBallSync(t,e,n){this.broadcast({type:"ball",uid:this.uid,worldId:t,x:e.x,y:e.y,z:e.z,vx:n.x,vy:n.y,vz:n.z})}sendPowerEffect(t,e,n,s){this.broadcast({type:"power",uid:this.uid,worldId:t,power:e,ox:n.x,oy:n.y,oz:n.z,tx:s.x,ty:s.y,tz:s.z})}sendWave(t,e){this.broadcast({type:"wave",uid:this.uid,identity:this.myIdentity,worldId:t,x:e.x,y:e.y,z:e.z})}handlePacket(t){if(!(!t||t.uid===this.uid)){if(t.type==="state"){let e=this.remotes.get(t.uid);if(e||(e=this.createRemoteSiblingAvatar(t.uid,t.identity),this.remotes.set(t.uid,e),this.group.add(e.root)),t.seq&&t.seq<e.lastStateSeq)return;t.seq&&(e.lastStateSeq=t.seq),e.worldId=t.worldId,e.targetPos.set(t.x,t.y,t.z),e.root.position.lengthSq()<.01&&e.root.position.copy(e.targetPos),e.targetYaw=t.yaw,e.moving=t.moving,e.ridingUnicorn=t.ridingUnicorn,e.ridingLion=!!t.ridingLion,e.hasLionCompanion=!!t.hasLionCompanion,e.hasBunnyCompanion=!!t.hasBunnyCompanion,e.scale=t.scale||(t.identity==="daddy"?1.12:1),e.lastSeen=performance.now();return}if(t.seq){const e=`${t.uid}:${t.type}:${t.seq}`;if(this.seenEventKeys.has(e))return;if(this.seenEventKeys.add(e),this.seenEventQueue.push(e),this.seenEventQueue.length>220){const n=this.seenEventQueue.shift();n&&this.seenEventKeys.delete(n)}}t.type==="block"?this.onRemoteBlock?.(t.worldId,t.x,t.y,t.z,t.blockId):t.type==="tnt"?this.onRemoteTnt?.(t.worldId,t.x,t.y,t.z,t.radius):t.type==="ball"?this.onRemoteBall?.(t.worldId,new P(t.x,t.y,t.z),new P(t.vx,t.vy,t.vz)):t.type==="power"?this.onRemotePower?.(t.worldId,t.power,new P(t.ox,t.oy,t.oz),new P(t.tx,t.ty,t.tz)):t.type==="wave"&&this.onRemoteWave?.(t.identity,new P(t.x,t.y,t.z))}}getAllOnlineFamily(){const t=new Map;for(const e of this.remotes.values()){const n=e.identity!==this.myIdentity?e.identity:e.uid,s=t.get(n);(!s||e.lastSeen>s.lastSeen)&&t.set(n,e)}return Array.from(t.values()).map(e=>{const n=Qc(e.identity);return{uid:e.uid,identity:e.identity,displayName:n.name,emoji:n.emoji,worldId:e.worldId,worldLabel:Jc(e.worldId),pos:e.targetPos.clone(),yaw:e.targetYaw}})}getPrimarySibling(){const t=this.getAllOnlineFamily();return t.length===0?null:t.find(e=>e.identity!==this.myIdentity)??t[0]}getMemberByIdentity(t){return this.getAllOnlineFamily().find(e=>e.identity===t)??null}update(t,e,n,s,r,o,a,c=1,l=!1,d=!1,p=!1){const f=Math.min(t,.05);this.stateSendAccum+=f,this.stateSendAccum>=.09&&(this.stateSendAccum=0,this.broadcast({type:"state",uid:this.uid,identity:this.myIdentity,worldId:e,x:Number(n.x.toFixed(2)),y:Number(n.y.toFixed(2)),z:Number(n.z.toFixed(2)),yaw:Number(s.toFixed(3)),pitch:Number(r.toFixed(3)),moving:o,ridingUnicorn:a,ridingLion:l,hasLionCompanion:d,hasBunnyCompanion:p,scale:c}));const m=performance.now(),E=new Map;for(const u of this.remotes.values()){if(u.identity===this.myIdentity)continue;const v=E.get(u.identity);(!v||u.lastSeen>v.lastSeen)&&E.set(u.identity,u)}for(const[u,v]of Array.from(this.remotes.entries())){if(m-v.lastSeen>7e3){this.group.remove(v.root),this.remotes.delete(u);continue}const x=(v.identity===this.myIdentity||E.get(v.identity)===v)&&v.worldId===e;if(v.root.visible=x,!x)continue;v.root.position.distanceTo(v.targetPos)>30?v.root.position.copy(v.targetPos):v.root.position.lerp(v.targetPos,Math.min(1,f*14)),v.root.rotation.y=v.targetYaw,v.root.scale.setScalar(v.scale);const O=v.root.position.distanceTo(n),L=Math.min(5.4,Math.max(2.6,2.4+O*.065));v.tagSprite.scale.set(L,L*.25,1);const R=v.beaconBeam.material;if(R.opacity=O<5.5?.1:Math.min(.46,.15+(O-5.5)*.015),v.unicornMount.visible=v.ridingUnicorn,v.lionMount.visible=!v.ridingUnicorn&&v.ridingLion,v.companionLion.visible=!v.ridingLion&&v.hasLionCompanion,v.companionBunny.visible=v.hasBunnyCompanion,v.companionBunny.position.y=v.hasBunnyCompanion?Math.abs(Math.sin(m*.009))*.32:0,v.bodyGroup.position.y=v.ridingUnicorn?.58:v.ridingLion?.62:0,v.ridingUnicorn){const I=Math.sin(m*.012)*.45;v.leftWing.rotation.z=I,v.rightWing.rotation.z=-I}if(v.moving&&!v.ridingUnicorn&&!v.ridingLion){v.walkPhase+=f*10;const I=Math.sin(v.walkPhase)*.7;v.leftLeg.rotation.x=I,v.rightLeg.rotation.x=-I,v.leftArm.rotation.x=-I*.8,v.rightArm.rotation.x=I*.8}else v.leftLeg.rotation.x*=.8,v.rightLeg.rotation.x*=.8,v.leftArm.rotation.x*=.8,v.rightArm.rotation.x*=.8}const g=this.getAllOnlineFamily(),h=g.length===0?`offline:${this.getDiagnostics().anyConnected?"ready":"wait"}`:g.map(u=>`${u.identity}:${u.worldId}`).sort().join("|");h!==this.lastPresenceKey&&(this.lastPresenceKey=h,this.onPresenceChanged?.(g))}createRemoteSiblingAvatar(t,e){const n=new Bt,s=new Bt,r=new Bt,o=e==="rosie",a=e==="daddy",c=new Pt({color:16107168}),l=new Pt({color:o?13208139:a?3876372:6044704}),d=new Pt({color:o?16744121:a?1256540:16185596}),p=new Pt({color:o?8378623:a?2242639:1917578}),f=new Pt({color:16766720}),m=new Y(new $(.46,.46,.46),c);m.position.set(0,1.48,0);const E=new Y(new $(.48,.16,.48),l);E.position.set(0,1.66,0);const g=new ce({color:1917578}),h=new Y(new $(.07,.07,.03),g);h.position.set(-.1,1.5,-.23);const u=h.clone();if(u.position.x=.1,s.add(m,E,h,u),o){const wt=new Y(new $(.48,.52,.14),l);wt.position.set(0,1.4,.2);const Ft=new Y(new $(.36,.12,.36),f);Ft.position.set(0,1.76,0);const D=new Y(new $(.56,.38,.38),d);D.position.set(0,.56,0),s.add(wt,Ft,D)}else if(a){const wt=new Y(new $(.47,.17,.47),l);wt.position.set(0,1.33,-.01);const Ft=new Y(new $(.38,.11,.38),f);Ft.position.set(0,1.78,0);const D=new Y(new $(.47,.1,.25),f);D.position.set(0,1.1,0),s.add(wt,Ft,D)}const v=new Y(new $(.46,.6,.24),d);v.position.set(0,.96,0),s.add(v);const y=(wt,Ft)=>{const D=new Bt,ge=new Y(new $(.2,.28,.2),wt);ge.position.y=-.14;const zt=new Y(new $(.19,.28,.19),Ft);return zt.position.y=-.42,D.add(ge,zt),D},x=y(o?p:d,c);x.position.set(-.33,1.24,0);const O=y(o?p:d,c);O.position.set(.33,1.24,0);const L=y(p,f);L.position.set(-.12,.62,0);const R=y(p,f);R.position.set(.12,.62,0),s.add(x,O,L,R);const I=o?16737996:a?5172697:16764160,T=new Y(new $(.32,24,.32),new ce({color:I,transparent:!0,opacity:.32,depthWrite:!1}));T.position.set(0,14.5,0),n.add(T);const M=document.createElement("canvas");M.width=420,M.height=104;const w=M.getContext("2d");w.fillStyle=o?"rgba(196, 36, 130, 0.95)":a?"rgba(15, 92, 110, 0.95)":"rgba(29, 66, 138, 0.95)",w.strokeStyle="#FFD700",w.lineWidth=9,w.beginPath(),w.roundRect(8,8,404,88,22),w.fill(),w.stroke(),w.fillStyle="#FFFFFF",w.font='900 34px "Trebuchet MS", Arial, sans-serif',w.textAlign="center",w.textBaseline="middle";const X=o?"👑 PRINCESS ROSIE":a?"🧔‍♂️ DADDY #1":"⚽ HARVEY #9";w.fillText(X,210,52);const H=new Zi(M);H.colorSpace=ye;const J=new Qs({map:H,transparent:!0,depthTest:!1,depthWrite:!1}),Z=new Fo(J);Z.renderOrder=12,Z.scale.set(2.6,.65,1),Z.position.set(0,2.38,0),s.add(Z);const K=new Pt({color:16777215}),Q=new Y(new $(.6,.54,1.18),K);Q.position.set(0,.7,0);const V=new Y(new $(.36,.32,.46),K);V.position.set(0,1.28,-.68);const ct=new Y(new $(.08,.34,.08),f);ct.position.set(0,1.54,-.78);const ht=new Bt,vt=new Y(new $(.62,.09,.4),K);vt.position.x=-.31,ht.add(vt),ht.position.set(-.28,.94,0);const Dt=new Bt,jt=new Y(new $(.62,.09,.4),K);jt.position.x=.31,Dt.add(jt),Dt.position.set(.28,.94,0),r.add(Q,V,ct,ht,Dt),r.visible=!1;const j=()=>{const wt=new Bt,Ft=new Pt({color:14916644}),D=new Pt({color:8206856}),ge=new Pt({color:16244904}),zt=new Y(new $(.76,.66,1.44),Ft);zt.position.set(0,.76,.05);const Vt=new Y(new $(1.04,1.02,.72),D);Vt.position.set(0,1.12,-.64);const Ct=new Y(new $(.6,.54,.6),Ft);Ct.position.set(0,1.14,-.96);const ie=new Y(new $(.4,.22,.3),ge);ie.position.set(0,1.04,-1.32);for(const[Lt,C]of[[-.24,-.45],[.24,-.45],[-.24,.52],[.24,.52]]){const A=new Y(new $(.22,.56,.22),Ft);A.position.set(Lt,.28,C),wt.add(A)}return wt.add(zt,Vt,Ct,ie),wt},rt=j();rt.visible=!1;const gt=j();gt.position.set(-1.55,0,-.35),gt.visible=!1;const st=new Bt,At=new Pt({color:16754377}),It=new Y(new $(.46,.4,.66),K);It.position.set(0,.34,0);const Rt=new Y(new $(.42,.36,.4),K);Rt.position.set(0,.62,-.32);for(const wt of[-.12,.12]){const Ft=new Y(new $(.12,.4,.08),K);Ft.position.set(wt,1,-.3);const D=new Y(new $(.06,.3,.04),At);D.position.set(wt,1,-.34),st.add(Ft,D)}const ne=new Y(new $(.16,.09,.12),f);return ne.position.set(0,.86,-.32),st.add(It,Rt,ne),st.position.set(1.4,0,-.35),st.visible=!1,n.add(r,rt,gt,st,s),{uid:t,identity:e,worldId:"harvey",targetPos:new P,targetYaw:0,moving:!1,ridingUnicorn:!1,ridingLion:!1,hasLionCompanion:!1,hasBunnyCompanion:!1,scale:a?1.12:1,lastSeen:performance.now(),lastStateSeq:0,root:n,unicornMount:r,lionMount:rt,companionLion:gt,companionBunny:st,beaconBeam:T,tagSprite:Z,bodyGroup:s,leftLeg:L,rightLeg:R,leftArm:x,rightArm:O,leftWing:ht,rightWing:Dt,walkPhase:0}}}function s0(i,t,e,n,s){i.innerHTML="";const r=t.getDiagnostics(),o=t.getAllOnlineFamily(),a=document.createElement("div"),c=r.anyConnected?"#165b33":r.allBlocked?"#8a2520":"#2c3e59";a.style.cssText=`background:${c};color:#fff;border:2px solid #ffd700;padding:10px 14px;border-radius:8px;font-weight:900;font-size:14px;`,r.anyConnected?a.textContent=`🟢 FAMILY CO-OP CONNECTED! (${o.length+1} Family Device${o.length===0?"":"s"} Active)`:r.allBlocked?a.textContent=`🔒 Amazon Kids Web Filter blocked multiplayer relay. In Parent Dashboard -> Manage Web Content -> Websites, add: ${r.whitelistUrl}`:a.textContent="⏳ Connecting to Family Co-Op over Wi-Fi...",i.appendChild(a);const l=document.createElement("div");l.className="cards-grid",l.style.marginTop="10px";const d=["daddy","harvey","rosie"];for(const g of d){const h=Qc(g),u=document.createElement("div");if(u.className="lego-card",g===t.myIdentity){u.innerHTML=`
        <div class="lego-card-title">${h.emoji} ${h.name} (YOU!)</div>
        <div class="lego-card-desc">🟢 Playing in <strong>${Jc(e)}</strong></div>
      `,l.appendChild(u);continue}const v=o.find(y=>y.identity===g);if(v){u.innerHTML=`
        <div class="lego-card-title">${h.emoji} ${h.name} &bull; <span style="color:#1b8a3d;">🟢 ONLINE!</span></div>
        <div class="lego-card-desc">Currently in <strong>${v.worldLabel}</strong></div>
      `;const y=document.createElement("button");y.className="mc-btn mc-btn-green",y.textContent=`🌀 WARP RIGHT TO ${h.name.toUpperCase()}! 👋`,y.addEventListener("click",()=>s.onJoinMember(v)),u.appendChild(y)}else u.innerHTML=`
        <div class="lego-card-title">${h.emoji} ${h.name}</div>
        <div class="lego-card-desc">⚪ Offline (open ${h.name}Craft on Wi-Fi to play together!)</div>
      `;l.appendChild(u)}i.appendChild(l);const p=e==="christmas"||o.some(g=>g.worldId==="christmas"),f=n||p,m=document.createElement("div");m.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;";const E=(g,h,u)=>{const v=document.createElement("button");v.className=`mc-btn ${u}`,v.style.flex="1",v.textContent=h,v.addEventListener("click",()=>s.onTravelWorld(g)),m.appendChild(v)};if(E("harvey","⚽ Harvey's World","mc-btn-leeds"),E("rosie","👑 Rosie's Castle","mc-btn-portal"),f)E("christmas","🎄 Secret Christmas World!","mc-btn-green");else{const g=document.createElement("div");g.style.cssText="flex:1 1 100%;background:#1e293b;color:#ffd700;padding:8px 12px;border-radius:6px;font-weight:900;font-size:13px;text-align:center;",g.textContent="🎄 SECRET MYSTERY: Dig deep down into the Underground Caves to discover a hidden Christmas Portal!",m.appendChild(g)}i.appendChild(m)}const uc=["Made for Princess Rosie!","Visit Harvey via the Portal!","Rainbow Star Wand!","Elsa Freeze-Ray Magic!","Ride Your Magic Unicorn!","Royal Pet Parade!"];class r0{constructor(){U(this,"renderer");U(this,"scene",new $a);U(this,"camera");U(this,"fpScene",new $a);U(this,"fpCamera",new Ge(65,1,.05,10));U(this,"world");U(this,"player");U(this,"football",new Dm);U(this,"magicWorld",new Bm);U(this,"crystalHunt",new Wm);U(this,"royalBuilder",new jm);U(this,"powers",new Vm);U(this,"multiplayer",new i0("rosie"));U(this,"sound",new um);U(this,"stats",Xm());U(this,"hotbar",[...fm]);U(this,"selectedSlot",0);U(this,"activePower","starwand");U(this,"activeSlotId","rosie");U(this,"isPlaying",!1);U(this,"currentHit",null);U(this,"fps",60);U(this,"iconUrls");U(this,"highlightBox");U(this,"skySunny",new Yt(8966911));U(this,"skyAurora",new Yt(2628429));U(this,"ambientLight");U(this,"dirLight");U(this,"input",{moveX:0,moveZ:0,jump:!1,descend:!1});U(this,"keyState",new Set);U(this,"activeDpadDirs",new Map);U(this,"bannerTimeout",null);U(this,"autoSaveAccum",0);U(this,"fluidAccum",0);U(this,"panoramaAngle",0);U(this,"frameCounter",0);U(this,"fpsTimer",0);const t=document.getElementById("voxel-canvas");this.renderer=new am({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.autoClear=!1,this.renderer.outputColorSpace=ye,this.camera=new Ge(72,window.innerWidth/window.innerHeight,.1,190),this.fpCamera.aspect=window.innerWidth/window.innerHeight,this.fpCamera.updateProjectionMatrix(),this.scene.background=this.skySunny.clone(),this.scene.fog=new Vi(10936831,58,128),this.ambientLight=new rc(16777215,.92),this.dirLight=new sc(16774891,.85),this.dirLight.position.set(45,80,35),this.scene.add(this.ambientLight,this.dirLight),this.fpScene.add(new rc(16777215,.95));const e=new sc(16774888,.75);e.position.set(2,4,3),this.fpScene.add(e);const n=gm();this.iconUrls=n.iconDataUrls,this.world=new xm(n.texture),this.player=new Nm(n.texture),this.fpScene.add(this.player.fpGroup),this.scene.add(this.world.group,this.player.avatarGroup,this.football.group,this.magicWorld.group,this.crystalHunt.group,this.royalBuilder.group,this.powers.group,this.multiplayer.group);const s=new Yc(new $(1.015,1.015,1.015));this.highlightBox=new Kc(s,new zo({color:16737971})),this.highlightBox.visible=!1,this.scene.add(this.highlightBox),this.applySavedSettings(),this.loadSlot("rosie"),this.wireCallbacks(),this.setupUI(),this.setupControls(),window.addEventListener("resize",()=>this.onResize())}applySavedSettings(){this.sound.soundEnabled=this.stats.soundEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,this.magicWorld.snowingEnabled=this.stats.snowingEnabled,this.applySkyTheme()}getForge(){return this.stats.forge?typeof this.stats.forge.ironBar!="number"&&Object.assign(this.stats.forge,ac(this.stats.forge)):this.stats.forge=ac(),this.stats.forge}applySkyTheme(){this.activeSlotId==="christmas"||this.stats.auroraNightMode?(this.scene.background=this.skyAurora.clone(),this.scene.fog=new Vi(2628429,52,124),this.ambientLight.intensity=.85):(this.scene.background=this.skySunny.clone(),this.scene.fog=new Vi(10936831,58,128),this.ambientLight.intensity=.95)}loadSlot(t,e){this.activeSlotId=t,this.crystalHunt.stopHunt(),this.powers.stopSlimeWave(),document.getElementById("hunt-hud")?.classList.add("hidden"),document.getElementById("slime-hud")?.classList.add("hidden"),this.royalBuilder.cancel(),Am(this.world,t);const n=Ym(t,t);n.deltas.length>0&&this.world.applyDeltas(n.deltas),this.world.rebuildDirtyChunks(64),this.powers.syncPortalSignForWorld(t),this.applySkyTheme(),this.renderWarpBar();const s=document.getElementById("btn-portal-switch");if(s&&(s.textContent=t==="harvey"||t==="christmas"?"🌀 Rosie's Castle":"🌀 Harvey's World"),this.football.group.visible=t==="harvey"||t==="stadium"||t==="christmas",this.football.resetToCentreSpot(),e){const o=!this.player.collides(this.world,e.x,e.y+.12,e.z)?e.y+.12:Math.max(e.y,this.world.getHighestSolidY(e.x,e.z)+.15);this.player.position.set(e.x,o,e.z),this.player.yaw=e.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0)}else if(n.player)this.player.position.set(n.player.x,n.player.y,n.player.z),this.player.yaw=n.player.yaw,this.player.pitch=n.player.pitch;else{const o=t==="frozen"?Ls[1]:(t==="christmas"?Nr:t==="harvey"?Dr:Ls)[0];this.warpTo(o.id,!1)}this.syncCoopPillLabel()}computeFaceToFaceSpot(t){const e=[[-Math.sin(t.yaw)*2.6,-Math.cos(t.yaw)*2.6],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]];for(const[n,s]of e){const r=Math.max(3,Math.min(124,t.pos.x+n)),o=Math.max(3,Math.min(124,t.pos.z+s));if(!this.player.collides(this.world,r,t.pos.y+.15,o))return{x:r,y:t.pos.y,z:o,yaw:Math.atan2(r-t.pos.x,o-t.pos.z)}}return{x:t.pos.x+2,y:t.pos.y,z:t.pos.z+2,yaw:Math.atan2(2,2)}}syncCoopPillLabel(t=!1){const e=document.getElementById("btn-coop-pill"),n=document.getElementById("coop-label");if(!e||!n)return;const s=this.multiplayer.getAllOnlineFamily();if(s.length===0){e.classList.remove("online"),n.textContent=this.multiplayer.getDiagnostics().anyConnected?"Family Co-Op":"Co-Op Connecting";return}if(e.classList.add("online"),s.length>=2)n.textContent=`Family (${s.length+1} Online!) 👋`;else{const r=s[0];n.textContent=r.worldId===this.activeSlotId?`With ${r.displayName}! 👋`:`Join ${r.displayName}! 🌀`}if(t&&this.isPlaying){const r=s.map(o=>o.displayName.toUpperCase()).join(" & ");this.sound.playRoyalFanfare(),this.showBanner(`👫 ${r} ONLINE! TAP FAMILY CO-OP TOP-LEFT!`,2800)}}warpFaceToFaceWithMember(t){t.worldId!==this.activeSlotId&&(t.worldId==="christmas"&&(this.stats.discoveredXmas=!0),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot(t.worldId));const e=this.computeFaceToFaceSpot(t),s=!this.player.collides(this.world,e.x,e.y+.12,e.z)?e.y+.12:Math.max(e.y,this.world.getHighestSolidY(e.x,e.z)+.15);this.player.position.set(e.x,s,e.z),this.player.yaw=e.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.syncCoopPillLabel(),this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.magicWorld.spawnRainbowFireworks(this.player.position),this.showBanner(`👫 RIGHT IN FRONT OF ${t.displayName.toUpperCase()}! 👋`,2400)}openFamilyCoopModal(){const t=document.getElementById("coop-modal-body");t&&(s0(t,this.multiplayer,this.activeSlotId,!!this.stats.discoveredXmas,{onJoinMember:e=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.warpFaceToFaceWithMember(e)},onTravelWorld:e=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.travelThroughPortal(e)}}),document.getElementById("modal-coop")?.classList.remove("hidden"))}travelThroughPortal(t){this.activeSlotId==="christmas"?this.player.position.set(64.5,9.2,61.5):this.player.position.y<0?this.player.position.set(80.5,-14.8,81.8):this.activeSlotId==="harvey"?this.player.position.set(Hi.arrivalX,Hi.arrivalY,Hi.arrivalZ):this.player.position.set(Wi.arrivalX,Wi.arrivalY,Wi.arrivalZ),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),t==="christmas"&&(this.stats.discoveredXmas=!0,Xe(this.stats));const e=this.multiplayer.getAllOnlineFamily().find(s=>s.worldId===t),n=t==="christmas"?Gs:t==="harvey"?Wi:Hi;if(this.loadSlot(t,{x:n.arrivalX,y:n.arrivalY,z:n.arrivalZ,yaw:n.arrivalYaw}),e){const s=this.computeFaceToFaceSpot(e),r=!this.player.collides(this.world,s.x,s.y+.12,s.z);this.player.position.set(s.x,r?s.y+.12:this.world.getHighestSolidY(s.x,s.z)+.15,s.z),this.player.yaw=s.yaw,this.player.pitch=-.04,this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.magicWorld.spawnRainbowFireworks(this.player.position),this.sound.speak(`Whoosh! Look right ahead Rosie, there is ${e.displayName}!`),this.showBanner(`👫 TELEPORTED RIGHT IN FRONT OF ${e.displayName.toUpperCase()}! 👋`,2800);return}this.magicWorld.spawnRainbowFireworks(this.player.position),t==="christmas"?(this.sound.playRoyalFanfare(),this.sound.speak("Ho ho ho! Magical! Princess Rosie discovered the Secret Christmas World!"),this.showBanner("🎄✨ SECRET NORTH POLE CHRISTMAS WORLD DISCOVERED! 🎁",3600)):t==="harvey"?(this.sound.speak("Whoosh! Welcome to Harvey's Football World, Princess Rosie!"),this.showBanner("⚽ WELCOME TO HARVEY'S WORLD!",2600)):(this.sound.speak("Whoosh! Welcome home to Princess Rosie's Castle!"),this.showBanner("👑 WELCOME TO ROSIE'S KINGDOM!",2600))}renderWarpBar(){const t=document.getElementById("warp-bar");if(!t)return;t.innerHTML="";const e=this.activeSlotId==="christmas"?Nr:this.activeSlotId==="harvey"?Dr:Ls;for(const n of e){const s=document.createElement("button");s.className="mc-chip",s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>this.warpTo(n.id,!0)),t.appendChild(s)}if(this.stats.discoveredXmas&&this.activeSlotId!=="christmas"){const n=document.createElement("button");n.className="mc-chip",n.textContent="🎄 Xmas",n.addEventListener("click",()=>this.travelThroughPortal("christmas")),t.appendChild(n)}}saveCurrentWorld(){qm(this.activeSlotId,{preset:this.activeSlotId,deltas:this.world.serializeDeltas(),player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch}}),Xe(this.stats)}warpTo(t,e=!0){const n=this.activeSlotId==="christmas"?Nr:this.activeSlotId==="harvey"?Dr:Ls,s=n.find(o=>o.id===t)??n[0],r=Math.max(s.y,this.world.getHighestSolidY(s.x,s.z)+.15);this.player.position.set(s.x,r,s.z),this.player.velocity.set(0,0,0),this.player.yaw=s.yaw,this.player.pitch=s.pitch,e&&this.showBanner(`${s.emoji} ${s.label.toUpperCase()}!`,1600)}wireCallbacks(){this.player.onFootstep=t=>{const e=ue[t]??ue[_.FLOWER_GRASS];this.sound.playBlockSound(e.sound,"step")},this.player.onCloudBounce=()=>{this.sound.playCloudBounce(.28),this.magicWorld.spawnParticles(this.player.position,[16745921,16777215,16766720],16,5),this.stats.cloudBounces++,this.checkStickers()},this.player.onUnicornSparkle=t=>{this.magicWorld.spawnParticles(t,[16737971,16769095,6551023,12021503,16777215],4,2.2)},this.player.onIceStepFreeze=t=>{this.sound.playFrozenMagicChime(),this.magicWorld.spawnParticles(t,[10217727,16777215,6551023],10,3.8)},this.football.onBallKick=()=>{this.sound.playCloudBounce(.2),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)},this.football.onGoalScored=(t,e)=>{this.sound.playRoyalFanfare(),this.sound.speak("Goal for Princess Rosie!"),this.magicWorld.spawnRainbowFireworks(e),this.showBanner("⚽👑 PRINCESS ROSIE SCORED A GOAL!",2800),window.setTimeout(()=>this.football.resetToCentreSpot(),1900)},this.powers.onSpawnParticles=(t,e,n,s)=>{this.magicWorld.spawnParticles(t,e,n,s)},this.powers.onBlockChanged=(t,e,n,s)=>{this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,s)},this.powers.onEnterPortal=t=>{this.travelThroughPortal(t)},this.powers.onHitTntBlock=(t,e,n)=>{this.triggerTntFuse(t,e,n,250)},this.powers.onSlimeBoingPlayer=()=>{this.sound.playCloudBounce(.2)},this.powers.onSlimePopped=(t,e,n,s)=>{s?this.sound.playFrozenMagicChime():this.sound.playUnicornHarp();const r=document.getElementById("slime-hud-text");r&&(r.textContent=`👾 FREEZE OR POP SLIMES: ${t} LEFT!`)},this.powers.onSlimeWaveCleared=t=>{this.sound.playRoyalFanfare(),this.sound.speak("Hooray! Princess Rosie popped all the cheeky slimes!"),this.magicWorld.spawnRainbowFireworks(t),document.getElementById("slime-hud")?.classList.add("hidden"),this.showBanner("👑 PRINCESS SLIME CHAMPION!",3e3)},this.multiplayer.onRemoteBlock=(t,e,n,s,r)=>{t===this.activeSlotId&&this.world.setBlock(e,n,s,r,!0)},this.multiplayer.onRemoteTnt=(t,e,n,s,r)=>{t===this.activeSlotId&&(this.world.detonateTNT(e,n,s,r),this.sound.playThunderSmash(),this.magicWorld.spawnRainbowFireworks(new P(e+.5,n+.5,s+.5)))},this.multiplayer.onRemoteBall=(t,e,n)=>{t===this.activeSlotId&&(this.football.position.copy(e),this.football.velocity.copy(n))},this.multiplayer.onRemotePower=(t,e,n,s)=>{t===this.activeSlotId&&this.powers.spawnRemoteEffect(e,n,s)},this.multiplayer.onRemoteWave=(t,e)=>{this.sound.playRoyalFanfare(),this.magicWorld.spawnRainbowFireworks(e);const n=t==="harvey"?"HARVEY #9":t==="daddy"?"DADDY #1":"PRINCESS ROSIE";this.showBanner(`👋 ${n} SAYS HI!`,2200)},this.multiplayer.onPresenceChanged=t=>{this.syncCoopPillLabel(t.length>0)},this.crystalHunt.onCrystalCollected=(t,e,n)=>{this.stats.crystalsCollected++,this.updateTopCounters(),this.sound.playFrozenMagicChime(),this.magicWorld.spawnRainbowFireworks(n);const s=document.getElementById("hunt-hud-text");s&&(s.textContent=`💎 MAGIC CRYSTALS FOUND: ${t}/${e}`),this.showBanner(`💎 CRYSTAL ${t} OF ${e}! SPARKLE!`,1800),this.checkStickers()},this.crystalHunt.onHuntCompleted=t=>{this.stats.crystalHuntsWon++,this.updateTopCounters(),this.sound.playRoyalFanfare(),this.sound.speak("Hooray! Princess Rosie found all five magic Frozen crystals!"),this.magicWorld.spawnRainbowFireworks(t),document.getElementById("hunt-hud")?.classList.add("hidden"),this.showBanner("👑 PRINCESS ROSIE FOUND ALL 5 CRYSTALS!",3200),this.checkStickers(),this.saveCurrentWorld()},this.royalBuilder.onStepPlaced=(t,e,n,s)=>{this.sound.playBlockSound("crystal","place"),this.magicWorld.spawnParticles(s,[16745921,16766720,6551023],10,3.5),this.stats.blocksPlaced++,ue[n]?.category==="rainbow"&&this.stats.rainbowPlaced++,this.updateRoyalGuideBar(t,e),this.checkStickers()},this.royalBuilder.onBlueprintCompleted=(t,e)=>{this.stats.setsCompleted++,this.sound.playRoyalFanfare(),this.sound.speak(`Magical! Princess Rosie built the ${t.name}!`),this.magicWorld.spawnRainbowFireworks(e),document.getElementById("royal-guide-bar")?.classList.add("hidden"),this.showBanner(`${t.emoji} ${t.name.toUpperCase()} COMPLETE!`,3e3),this.checkStickers(),this.saveCurrentWorld()}}checkStickers(){const t=Km(this.stats);if(this.updateTopCounters(),t.length>0){const e=t[0];this.sound.playRoyalFanfare(),window.setTimeout(()=>{this.showBanner(`💖 NEW STICKER: ${e.emoji} ${e.title}`,2800)},850)}}cuddleRoyalBunny(){const t=this.magicWorld.cuddleAndFeedBunny(this.player.position,this.player.yaw,this.world);this.stats.bunnyCuddles=(this.stats.bunnyCuddles??0)+1,this.sound.playBunnyHop(),this.magicWorld.spawnRainbowFireworks(t),this.sound.speak("Boing boing! Flopsy your royal bunny loves her golden carrot, Princess Rosie!"),this.showBanner("🐰💖 FLOPSY LOVES HER GOLDEN CARROT! 🥕✨",2500),this.checkStickers(),this.saveCurrentWorld()}toggleUnicornRide(){this.player.isRidingUnicorn=!this.player.isRidingUnicorn,document.getElementById("btn-unicorn")?.classList.toggle("active",this.player.isRidingUnicorn),this.sound.playUnicornHarp(),this.magicWorld.spawnRainbowFireworks(this.player.position),this.player.isRidingUnicorn?(this.stats.unicornRides++,this.sound.speak("Hop on Sparkle your magic unicorn!"),this.showBanner("🦄 RIDING SPARKLE! HOLD JUMP TO FLY!",2400),this.checkStickers()):this.showBanner("🦄 SPARKLE IS WAITING NEARBY!",1500)}castEquippedMagic(){this.player.triggerSwing();const t=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight*this.player.avatarScale+(this.player.isRidingUnicorn?.45:0),this.player.position.z),e=new P;this.camera.getWorldDirection(e),this.activePower==="freezeray"?(this.player.iceWalkEnabled=!0,this.magicWorld.castFrozenIceMagic(t,e,this.world),this.stats.iceMagicCasts++):this.activePower==="starwand"&&this.stats.iceMagicCasts++;const n=this.powers.usePower(this.activePower,t,e,this.player.position,this.player.velocity,this.world);this.player.avatarScale=this.powers.potionStage==="giant"?1.85:1,this.player.speedMultiplier=this.powers.potionStage==="fairy"?1.75:1,this.activePower==="freezeray"?this.sound.playFrozenMagicChime():this.sound.playUnicornHarp();const s=this.currentHit?new P(this.currentHit.x+.5,this.currentHit.y+1,this.currentHit.z+.5):t.clone().addScaledVector(e,8);this.multiplayer.sendPowerEffect(this.activeSlotId,this.activePower,t,s),this.renderPowerBelt(),this.syncSettingsLabels(),this.checkStickers(),this.showBanner(n,1400)}renderPowerBelt(){const t=document.getElementById("power-belt");if(t){t.innerHTML="";for(const e of Ur){const n=document.createElement("button"),s=e.id==="pets"&&this.powers.petsActive||e.id==="potion"&&this.powers.potionStage!=="normal";n.className=`power-chip${this.activePower===e.id?" active":""}`,(this.activePower===e.id||s)&&(n.style.background=e.color),n.innerHTML=`<span>${e.emoji}</span><span>${e.label}</span>`,n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.activePower=e.id,this.syncPowerActionButton(),this.castEquippedMagic()}),t.appendChild(n)}this.syncPowerActionButton()}}syncPowerActionButton(){const t=Ur.find(s=>s.id===this.activePower)??Ur[0],e=document.getElementById("power-fire-icon"),n=document.getElementById("power-fire-lbl");e&&(e.textContent=t.emoji),n&&(n.textContent=t.id==="starwand"?"WAND!":t.id==="freezeray"?"FREEZE!":t.id==="potion"?"POTION!":"PETS!")}placeBlockAction(){if(this.player.triggerSwing(),this.royalBuilder.activeBlueprint){const r=this.royalBuilder.getCurrentTarget();if(r&&this.player.position.distanceTo(new P(r.x+.5,r.y+.5,r.z+.5))<8&&(!this.currentHit||this.currentHit.placeX===r.x&&this.currentHit.placeY===r.y&&this.currentHit.placeZ===r.z)){const a=this.royalBuilder.snapNextStep(this.world);return this.multiplayer.sendBlockEdit(this.activeSlotId,r.x,r.y,r.z,r.block),a&&this.equipBlockInHotbar(a),!0}}if(!this.currentHit)return!1;const{placeX:t,placeY:e,placeZ:n}=this.currentHit;if(!this.world.inBounds(t,e,n))return!1;const s=this.hotbar[this.selectedSlot];if(this.player.overlapsBlock(t,e,n))if(e<=Math.floor(this.player.position.y+.35))this.player.position.y=e+1.02,this.player.velocity.y=Math.max(0,this.player.velocity.y);else return!1;if(this.world.setBlock(t,e,n,s,!0)){this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,s);const r=ue[s];this.sound.playBlockSound(r.sound,"place"),this.stats.blocksPlaced++,r.category==="rainbow"&&this.stats.rainbowPlaced++,s===_.TNT_POPPER&&(this.showBanner("🧨 TNT FUSE LIT! STAND BACK! 💥",1100),this.triggerTntFuse(t,e,n,1100));const o=this.royalBuilder.checkManualPlacement(t,e,n);return o&&this.equipBlockInHotbar(o),this.checkStickers(),!0}return!1}triggerTntFuse(t,e,n,s=1100){window.setTimeout(()=>{if(this.world.getBlock(t,e,n)!==_.TNT_POPPER&&s>300)return;const r=this.getForge();let o=0;this.world.detonateTNT(t,e,n,2.6,l=>{this.stats.blocksBroken=(this.stats.blocksBroken||0)+1,cc(r,l,this.stats.blocksBroken)&&o++},(l,d,p)=>{this.triggerTntFuse(l,d,p,220)}),this.multiplayer.sendTntExplosion(this.activeSlotId,t,e,n,2.6);const a=new P(t+.5,e+.5,n+.5);this.sound.playThunderSmash(),this.magicWorld.spawnRainbowFireworks(a),this.player.position.distanceTo(a)<5&&!this.player.isFlying&&(this.player.velocity.y=Math.max(this.player.velocity.y,10.2)),this.updateTopCounters(),Xe(this.stats),this.showBanner(o>0?`💥 KABOOM! +${o} GEMS & ORES IN FORGE!`:"💥 KABOOM! CRATER BLASTED!",2e3)},s)}breakBlockAction(){if(this.player.triggerSwing(),!this.currentHit)return!1;const{x:t,y:e,z:n,blockId:s}=this.currentHit,r=ue[s];if(!r||!r.breakable)return!1;if(r.requiresDiamondPickaxe&&!this.stats.hasPickaxe)return this.sound.playBlockSound("crystal","place"),this.showBanner("💎 FORGE A DIAMOND PICKAXE (⚒️ FORGE) OR USE TNT TO DIG DEEP!",2400),!1;if(this.world.setBlock(t,e,n,_.AIR,!0)){this.multiplayer.sendBlockEdit(this.activeSlotId,t,e,n,_.AIR),this.sound.playBlockSound(r.sound,"break"),this.magicWorld.spawnParticles(new P(t+.5,e+.5,n+.5),[16745921,10217727,16766720],14,4.5),this.stats.blocksBroken=(this.stats.blocksBroken||0)+1;const o=cc(this.getForge(),s,this.stats.blocksBroken);return o&&(this.updateTopCounters(),this.showBanner(o.banner,2200),Xe(this.stats)),!0}return!1}toggleCrystalHunt(){if(this.crystalHunt.active)this.crystalHunt.stopHunt(),document.getElementById("hunt-hud")?.classList.add("hidden");else{this.crystalHunt.startHunt(this.world),this.magicWorld.snowingEnabled=!0,document.getElementById("hunt-hud")?.classList.remove("hidden");const t=document.getElementById("hunt-hud-text");t&&(t.textContent="💎 FIND THE 5 GLOWING CRYSTALS: 0/5"),this.sound.playUnicornHarp(),this.sound.speak("Princess Rosie! Find the five glowing Frozen crystals!"),this.showBanner("💎 FOLLOW THE RAINBOW BEAMS!",2400)}}toggleSlimeWave(){if(this.powers.slimeWaveActive)this.powers.stopSlimeWave(),document.getElementById("slime-hud")?.classList.add("hidden");else{this.powers.startSlimeWave(this.player.position,this.world),document.getElementById("slime-hud")?.classList.remove("hidden");const t=document.getElementById("slime-hud-text");t&&(t.textContent="👾 FREEZE OR POP SLIMES: 8 LEFT!"),this.sound.playUnicornHarp(),this.sound.speak("Cheeky jelly slimes! Freeze them into ice cubes or use your Rainbow Star Wand!"),this.showBanner("👾 8 CHEEKY SLIMES! USE WAND OR FREEZE! ✨",2400)}}equipBlockInHotbar(t){const e=this.hotbar.indexOf(t);e!==-1?this.selectHotbarSlot(e):(this.hotbar[this.selectedSlot]=t,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot))}selectHotbarSlot(t){this.selectedSlot=Math.max(0,Math.min(8,t));const e=this.hotbar[this.selectedSlot];this.player.setSelectedBlock(e);const n=document.getElementById("block-toast");n&&(n.textContent=ue[e]?.name??"Block"),document.querySelectorAll(".hotbar-slot").forEach((s,r)=>{s.classList.toggle("selected",r===this.selectedSlot)})}setupUI(){const t=document.getElementById("splash-text");let e=0;window.setInterval(()=>{!this.isPlaying&&t&&(e=(e+1)%uc.length,t.textContent=uc[e])},3200);const n=()=>{try{const r=document.documentElement;document.fullscreenElement||(r.requestFullscreen?r.requestFullscreen().catch(()=>{}):r.webkitRequestFullscreen&&r.webkitRequestFullscreen()),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}},s=r=>{n(),this.sound.unlock(),this.isPlaying=!0,document.getElementById("title-screen")?.classList.add("hidden"),document.getElementById("hud")?.classList.remove("hidden"),document.getElementById("crosshair")?.classList.remove("hidden"),r==="harvey"?this.travelThroughPortal("harvey"):r==="frozen"?(this.loadSlot("rosie"),this.warpTo("frozen",!1),this.player.iceWalkEnabled=!0,this.sound.speak("Welcome to the Frozen Ice Palace, Princess Rosie!"),this.showBanner("❄️ WELCOME TO THE FROZEN ICE PALACE!",2400)):r==="unicorn"?(this.loadSlot("rosie"),this.warpTo("meadow",!1),this.player.thirdPerson=!0,this.player.isRidingUnicorn||this.toggleUnicornRide()):(this.sound.speak("Welcome to RosieCraft, Princess Rosie!"),this.showBanner("👑 WELCOME PRINCESS ROSIE!",2400))};document.getElementById("btn-play-main")?.addEventListener("click",()=>s("main")),document.getElementById("btn-play-frozen")?.addEventListener("click",()=>s("frozen")),document.getElementById("btn-play-unicorn")?.addEventListener("click",()=>s("unicorn")),document.getElementById("btn-play-harvey")?.addEventListener("click",()=>s("harvey")),document.getElementById("btn-portal-switch")?.addEventListener("click",()=>{this.travelThroughPortal(this.activeSlotId==="harvey"?"rosie":"harvey")}),document.getElementById("btn-coop-pill")?.addEventListener("click",()=>{this.openFamilyCoopModal()}),document.getElementById("btn-bunny")?.addEventListener("click",()=>this.cuddleRoyalBunny()),document.getElementById("btn-forge")?.addEventListener("click",()=>this.openForgeModal()),document.getElementById("btn-hunt-toggle")?.addEventListener("click",()=>this.toggleCrystalHunt()),document.getElementById("btn-hunt-stop")?.addEventListener("click",()=>this.toggleCrystalHunt()),document.getElementById("btn-slimes-toggle")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-slime-stop")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-camera")?.addEventListener("click",()=>{this.player.thirdPerson=!this.player.thirdPerson,this.showBanner(this.player.thirdPerson?"👑 PRINCESS ROSIE VIEW!":"👁️ FIRST-PERSON VIEW!",1400)}),document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):n()}),document.getElementById("btn-inventory")?.addEventListener("click",()=>{this.renderInventoryGrid("castle"),document.getElementById("modal-inventory")?.classList.remove("hidden")}),document.querySelectorAll(".mc-tab").forEach(r=>{r.addEventListener("click",()=>{document.querySelectorAll(".mc-tab").forEach(o=>o.classList.remove("active")),r.classList.add("active"),this.renderInventoryGrid(r.dataset.cat||"castle")})}),document.getElementById("btn-royal-sets")?.addEventListener("click",()=>{this.renderRoyalSetsModal(),document.getElementById("modal-sets")?.classList.remove("hidden")}),document.getElementById("btn-royal-snap")?.addEventListener("click",()=>{const r=this.royalBuilder.getCurrentTarget(),o=this.royalBuilder.snapNextStep(this.world);r&&this.multiplayer.sendBlockEdit(this.activeSlotId,r.x,r.y,r.z,r.block),o&&this.equipBlockInHotbar(o)}),document.getElementById("btn-royal-cancel")?.addEventListener("click",()=>{this.royalBuilder.cancel(),document.getElementById("royal-guide-bar")?.classList.add("hidden")}),document.getElementById("btn-stickers")?.addEventListener("click",()=>{this.renderStickersModal(),document.getElementById("modal-stickers")?.classList.remove("hidden")}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.syncSettingsLabels(),document.getElementById("modal-settings")?.classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(r=>{r.addEventListener("click",()=>{document.getElementById(r.dataset.close)?.classList.add("hidden")})}),this.setupSettingsButtons(),this.renderPowerBelt(),this.renderHotbar(),this.selectHotbarSlot(0),this.updateTopCounters()}setupSettingsButtons(){document.getElementById("tog-sound")?.addEventListener("click",()=>{this.stats.soundEnabled=!this.stats.soundEnabled,this.sound.soundEnabled=this.stats.soundEnabled,Xe(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-music")?.addEventListener("click",()=>{this.stats.musicEnabled=!this.stats.musicEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.syncMusicLoop(),Xe(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-voice")?.addEventListener("click",()=>{this.stats.voiceEnabled=!this.stats.voiceEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,Xe(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-snow")?.addEventListener("click",()=>{this.stats.snowingEnabled=!this.stats.snowingEnabled,this.magicWorld.snowingEnabled=this.stats.snowingEnabled,Xe(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-icewalk")?.addEventListener("click",()=>{this.player.iceWalkEnabled=!this.player.iceWalkEnabled,this.syncSettingsLabels()}),document.getElementById("tog-aurora")?.addEventListener("click",()=>{this.stats.auroraNightMode=!this.stats.auroraNightMode,this.stats.auroraNightMode&&(this.stats.visitedAurora=!0,this.checkStickers()),this.applySkyTheme(),Xe(this.stats),this.syncSettingsLabels()}),document.querySelectorAll("[data-slot]").forEach(s=>{s.addEventListener("click",()=>{this.saveCurrentWorld();const r=s.dataset.slot;this.loadSlot(r),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner(`✨ LOADED ${r.toUpperCase()} KINGDOM!`,1800)})}),document.getElementById("btn-home-title")?.addEventListener("click",()=>{this.saveCurrentWorld(),this.isPlaying=!1,document.getElementById("modal-settings")?.classList.add("hidden"),document.getElementById("hud")?.classList.add("hidden"),document.getElementById("crosshair")?.classList.add("hidden"),document.getElementById("title-screen")?.classList.remove("hidden")});let t=null;const e=document.getElementById("btn-reset-world"),n=()=>{t!==null&&(clearTimeout(t),t=null),e&&(e.textContent="🔄 Hold 2s to Reset Kingdom")};e?.addEventListener("pointerdown",()=>{e.textContent="⏳ Keep Holding...",t=window.setTimeout(()=>{$m(this.activeSlotId),this.loadSlot(this.activeSlotId),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner("✨ FRESH SPARKLING KINGDOM READY!",2e3),n()},1800)}),e?.addEventListener("pointerup",n),e?.addEventListener("pointercancel",n),e?.addEventListener("pointerleave",n)}syncSettingsLabels(){const t=(e,n)=>{const s=document.getElementById(e);s&&(s.textContent=n)};t("tog-sound",`🔊 Sound: ${this.stats.soundEnabled?"ON":"OFF"}`),t("tog-music",`🎵 Music: ${this.stats.musicEnabled?"ON":"OFF"}`),t("tog-voice",`🗣️ Voice: ${this.stats.voiceEnabled?"ON":"OFF"}`),t("tog-snow",`❄️ Snowflakes: ${this.stats.snowingEnabled?"ON":"OFF"}`),t("tog-icewalk",`👣 Elsa Ice-Walk: ${this.player.iceWalkEnabled?"ON":"OFF"}`),t("tog-aurora",`🌌 Sky: ${this.stats.auroraNightMode?"AURORA STARS":"SUNNY FAIRY"}`)}renderHotbar(){const t=document.getElementById("hotbar-slots");t&&(t.innerHTML="",this.hotbar.forEach((e,n)=>{const s=document.createElement("button");s.className=`hotbar-slot${n===this.selectedSlot?" selected":""}`,s.title=ue[e]?.name??"";const r=document.createElement("img");r.src=this.iconUrls.get(e)??"",r.alt=ue[e]?.name??"",s.appendChild(r),s.addEventListener("pointerdown",o=>{o.stopPropagation(),this.selectHotbarSlot(n)}),t.appendChild(s)}))}renderInventoryGrid(t){const e=document.getElementById("inventory-grid");if(e){e.innerHTML="";for(const n of pm(t)){const s=document.createElement("button");s.className="inv-item";const r=document.createElement("img");r.src=this.iconUrls.get(n.id)??"",r.alt=n.name;const o=document.createElement("span");o.textContent=n.name,s.append(r,o),s.addEventListener("click",()=>{this.hotbar[this.selectedSlot]=n.id,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot),this.sound.playBlockSound(n.sound,"place"),document.getElementById("modal-inventory")?.classList.add("hidden")}),e.appendChild(s)}}}renderRoyalSetsModal(){const t=document.getElementById("royal-sets-grid");if(t){t.innerHTML="";for(const e of Zm){const n=document.createElement("div");n.className="lego-card",n.innerHTML=`
        <div class="lego-card-title">${e.emoji} ${e.name}</div>
        <div class="lego-card-desc">${e.description} (${e.steps.length} blocks)</div>
      `;const s=document.createElement("button");s.className="mc-btn mc-btn-pink",s.textContent="▶ START MAGIC BUILD",s.addEventListener("click",()=>{const r=this.royalBuilder.startBlueprint(e,this.player.position,this.player.yaw,this.world);this.equipBlockInHotbar(r),this.updateRoyalGuideBar(0,e.steps.length),document.getElementById("royal-guide-bar")?.classList.remove("hidden"),document.getElementById("modal-sets")?.classList.add("hidden"),this.showBanner(`${e.emoji} TAP MAGIC SNAP TO BUILD!`,2200)}),n.appendChild(s),t.appendChild(n)}}}updateRoyalGuideBar(t,e){const n=document.getElementById("royal-guide-label");n&&this.royalBuilder.activeBlueprint&&(n.textContent=`${this.royalBuilder.activeBlueprint.emoji} ${this.royalBuilder.activeBlueprint.name}: ${t}/${e}`)}renderStickersModal(){const t=document.getElementById("stickers-grid");if(t){t.innerHTML="";for(const e of Ro){const n=this.stats.unlockedStickers.includes(e.id),s=document.createElement("div");s.className=`trophy-card${n?" unlocked":""}`,s.innerHTML=`
        <div class="trophy-emoji">${n?e.emoji:"🔒"}</div>
        <div class="trophy-title">${e.title}</div>
        <div class="trophy-desc">${e.desc}</div>
      `,t.appendChild(s)}}}updateTopCounters(){const t=document.getElementById("crystal-count");t&&(t.textContent=String(this.stats.crystalsCollected));const e=document.getElementById("sticker-count");e&&(e.textContent=`${this.stats.unlockedStickers.length}/${Ro.length}`);const n=document.getElementById("bar-count");n&&(n.textContent=String(zm(this.getForge())))}openForgeModal(){const t=document.getElementById("forge-body");if(!t)return;const e=this.getForge(),n=()=>{this.updateTopCounters(),Xe(this.stats),Hm(t,e,{allowedCrafts:["tnt_pack","fluid_pack","gold_blocks","pickaxe"],onSmelt:s=>{this.sound.playFrozenMagicChime(),this.showBanner(s,2200),n()},onCraft:(s,r)=>{s==="tnt_pack"?this.equipBlockInHotbar(_.TNT_POPPER):s==="fluid_pack"?(this.hotbar[7]=_.WATER,this.hotbar[8]=_.LAVA,this.renderHotbar(),this.equipBlockInHotbar(_.WATER)):s==="gold_blocks"?(this.hotbar[5]=_.GOLD_BLOCK,this.hotbar[6]=_.CANDY_CANE,this.renderHotbar(),this.equipBlockInHotbar(_.GOLD_BLOCK)):s==="pickaxe"&&(this.stats.hasPickaxe=!0),Xe(this.stats),this.updateTopCounters(),this.sound.playRoyalFanfare(),this.magicWorld.spawnRainbowFireworks(this.player.position),document.getElementById("modal-forge")?.classList.add("hidden"),this.showBanner(`⚒️ BUILT FROM BARS: ${r.title.toUpperCase()}!`,2800)}})};n(),document.getElementById("modal-forge")?.classList.remove("hidden")}showBanner(t,e=2e3){const n=document.getElementById("banner-toast");n&&(n.textContent=t,n.classList.remove("hidden"),this.bannerTimeout!==null&&clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{n.classList.add("hidden")},e))}setupControls(){const t=document.getElementById("left-dpad"),e=(h,u,v)=>{const y=t.getBoundingClientRect(),x=y.left+y.width/2,O=y.top+y.height/2,L=(u-x)/(y.width/2),R=(v-O)/(y.height/2);let I="";(Math.abs(L)>.2||Math.abs(R)>.2)&&(Math.abs(R)>=Math.abs(L)*.7&&(I+=R<0?"up":"down"),Math.abs(L)>=Math.abs(R)*.7&&(I+=L<0?"left":"right")),this.activeDpadDirs.set(h,I),this.recomputeMoveInput()};t.addEventListener("pointerdown",h=>{h.preventDefault(),t.setPointerCapture(h.pointerId),e(h.pointerId,h.clientX,h.clientY)}),t.addEventListener("pointermove",h=>{this.activeDpadDirs.has(h.pointerId)&&e(h.pointerId,h.clientX,h.clientY)});const n=h=>{this.activeDpadDirs.delete(h.pointerId)&&this.recomputeMoveInput()};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n);const s=document.getElementById("look-zone");let r=null,o=0,a=0,c=0,l=0;s.addEventListener("pointerdown",h=>{r===null&&(r=h.pointerId,o=h.clientX,a=h.clientY,c=0,l=performance.now(),s.setPointerCapture(h.pointerId))}),s.addEventListener("pointermove",h=>{if(h.pointerId!==r)return;const u=h.clientX-o,v=h.clientY-a;o=h.clientX,a=h.clientY,c+=Math.hypot(u,v),this.player.yaw-=u*.0052,this.player.pitch=Math.max(-Math.PI*.47,Math.min(Math.PI*.47,this.player.pitch-v*.0046))});const d=h=>{if(h.pointerId!==r)return;const u=performance.now()-l;r=null,c<10&&u<230&&this.placeBlockAction()};s.addEventListener("pointerup",d),s.addEventListener("pointercancel",d),document.getElementById("btn-build")?.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),this.placeBlockAction()}),document.getElementById("btn-break")?.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),this.breakBlockAction()}),document.getElementById("btn-magic")?.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),this.castEquippedMagic()}),document.getElementById("btn-unicorn")?.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),this.toggleUnicornRide()});const p=document.getElementById("btn-fly"),f=document.getElementById("btn-down");p.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),this.player.isFlying=!this.player.isFlying,p.classList.toggle("active",this.player.isFlying),f.classList.toggle("hidden",!this.player.isFlying),this.player.isFlying&&(this.player.position.y+=.4,this.showBanner("🪽 FAIRY FLIGHT ON! HOLD JUMP TO RISE!",1500))});const m=document.getElementById("btn-jump");m.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),m.setPointerCapture(h.pointerId),this.input.jump=!0});const E=()=>{this.input.jump=!1};m.addEventListener("pointerup",E),m.addEventListener("pointercancel",E),f.addEventListener("pointerdown",h=>{h.preventDefault(),h.stopPropagation(),f.setPointerCapture(h.pointerId),this.input.descend=!0});const g=()=>{this.input.descend=!1};f.addEventListener("pointerup",g),f.addEventListener("pointercancel",g),window.addEventListener("keydown",h=>{if(this.keyState.add(h.code),this.recomputeMoveInput(),h.code==="Space"&&(this.input.jump=!0),h.code==="ShiftLeft"&&(this.input.descend=!0),h.code==="KeyU"&&this.toggleUnicornRide(),h.code==="KeyM"&&this.castEquippedMagic(),h.code==="KeyE"&&this.placeBlockAction(),h.code==="KeyQ"&&this.breakBlockAction(),h.code==="KeyF"&&p.dispatchEvent(new PointerEvent("pointerdown")),h.code.startsWith("Digit")){const u=Number(h.code.replace("Digit",""));u>=1&&u<=9&&this.selectHotbarSlot(u-1)}}),window.addEventListener("keyup",h=>{this.keyState.delete(h.code),this.recomputeMoveInput(),h.code==="Space"&&(this.input.jump=!1),h.code==="ShiftLeft"&&(this.input.descend=!1)})}recomputeMoveInput(){let t=0,e=0;for(const n of this.activeDpadDirs.values())n.includes("up")&&(e+=1),n.includes("down")&&(e-=1),n.includes("left")&&(t-=1),n.includes("right")&&(t+=1);(this.keyState.has("KeyW")||this.keyState.has("ArrowUp"))&&(e+=1),(this.keyState.has("KeyS")||this.keyState.has("ArrowDown"))&&(e-=1),(this.keyState.has("KeyA")||this.keyState.has("ArrowLeft"))&&(t-=1),(this.keyState.has("KeyD")||this.keyState.has("ArrowRight"))&&(t+=1),this.input.moveX=Math.max(-1,Math.min(1,t)),this.input.moveZ=Math.max(-1,Math.min(1,e)),document.querySelector(".dpad-up")?.classList.toggle("active",this.input.moveZ>0),document.querySelector(".dpad-down")?.classList.toggle("active",this.input.moveZ<0),document.querySelector(".dpad-left")?.classList.toggle("active",this.input.moveX<0),document.querySelector(".dpad-right")?.classList.toggle("active",this.input.moveX>0)}onResize(){const t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.fpCamera.aspect=t/e,this.fpCamera.updateProjectionMatrix()}start(){let t=performance.now();const e=n=>{const s=(n-t)/1e3;t=n,this.update(s),this.render(),requestAnimationFrame(e)};requestAnimationFrame(e)}update(t){this.frameCounter++,this.fpsTimer+=t,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCounter/this.fpsTimer),this.frameCounter=0,this.fpsTimer=0),this.world.rebuildDirtyChunks(8),this.fluidAccum+=t,this.fluidAccum>=.2&&(this.fluidAccum=0,this.world.stepFluids()),this.magicWorld.update(t,this.world,this.player.position,this.player.yaw);const e=Math.hypot(this.player.velocity.x,this.player.velocity.z)>.35;if(this.multiplayer.update(t,this.activeSlotId,this.player.position,this.player.yaw,this.player.pitch,e,this.player.isRidingUnicorn,this.player.avatarScale,!1,!1,this.magicWorld.bunnyCompanionActive),!this.isPlaying){this.panoramaAngle+=t*.14;const r=60+Math.cos(this.panoramaAngle)*20,o=58+Math.sin(this.panoramaAngle)*16;this.camera.position.set(r,21.5,o),this.camera.lookAt(58,13,30),this.highlightBox.visible=!1;return}this.player.update(t,this.input,this.world,this.camera),this.powers.update(t,this.world,this.player.position,this.player.velocity,this.player.yaw,this.input.jump),this.football.group.visible&&this.football.update(t,this.world,this.player.position,this.player.velocity),(this.player.isFlying||this.player.isRidingUnicorn)&&this.player.position.y>25&&!this.stats.flewHigh&&(this.stats.flewHigh=!0,this.checkStickers()),this.crystalHunt.update(t,this.player.position),this.royalBuilder.update();const n=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight*this.player.avatarScale+(this.player.isRidingUnicorn?.45:0),this.player.position.z),s=new P;this.camera.getWorldDirection(s),this.currentHit=this.world.raycast(n,s,7.5),this.currentHit?(this.highlightBox.visible=!0,this.highlightBox.position.set(this.currentHit.x+.5,this.currentHit.y+.5,this.currentHit.z+.5)):this.highlightBox.visible=!1,this.autoSaveAccum+=t,this.autoSaveAccum>5&&(this.autoSaveAccum=0,this.saveCurrentWorld())}render(){this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.isPlaying&&!this.player.thirdPerson&&(this.renderer.clearDepth(),this.renderer.render(this.fpScene,this.fpCamera))}}const tl=new r0;tl.start();window.__ROSIECRAFT__=tl;"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{let i=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{i||(i=!0,window.location.reload())}),navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(t=>t.update()).catch(()=>{})});
