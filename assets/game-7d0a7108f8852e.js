var cu=Object.defineProperty;var hu=(i,e,t)=>e in i?cu(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var C=(i,e,t)=>hu(i,typeof e!="symbol"?e+"":e,t);var ul="170";var uu=0,ql=1,du=2;var th=1,fu=2,xn=3,Wn=0,Ht=1,nn=2,Gn=0,Fi=1,Xl=2,Zl=3,$l=4,pu=5,oi=100,mu=101,gu=102,Eu=103,_u=104,xu=200,yu=201,bu=202,vu=203,Xo=204,Zo=205,Su=206,Mu=207,Ru=208,Tu=209,Au=210,wu=211,Iu=212,Cu=213,Lu=214,$o=0,Jo=1,jo=2,Wi=3,Qo=4,ea=5,ta=6,na=7,dl=0,Ou=1,Pu=2,zn=0,Bu=1,Du=2,Nu=3,ku=4,Fu=5,Uu=6,Hu=7;var nh=300,Vi=301,Ki=302,ia=303,sa=304,Dr=306,Yi=1e3,li=1001,ra=1002,yt=1003,Gu=1004;var Ps=1005;var cn=1006,go=1007;var ci=1008;var Tn=1009,ih=1010,sh=1011,_s=1012,fl=1013,hi=1014,vn=1015,Ms=1016,pl=1017,ml=1018,qi=1020,rh=35902,oh=1021,ah=1022,rn=1023,lh=1024,ch=1025,Ui=1026,Xi=1027,hh=1028,gl=1029,uh=1030,El=1031;var _l=1033,cr=33776,hr=33777,ur=33778,dr=33779,oa=35840,aa=35841,la=35842,ca=35843,ha=36196,ua=37492,da=37496,fa=37808,pa=37809,ma=37810,ga=37811,Ea=37812,_a=37813,xa=37814,ya=37815,ba=37816,va=37817,Sa=37818,Ma=37819,Ra=37820,Ta=37821,fr=36492,Aa=36494,wa=36495,dh=36283,Ia=36284,Ca=36285,La=36286;var pr=2300,Oa=2301,Eo=2302,Jl=2400,jl=2401,Ql=2402;var zu=3200,Wu=3201;var fh=0,Vu=1,Hn="",ut="srgb",es="srgb-linear",Nr="linear",ot="srgb";var xi=7680;var ec=519,Ku=512,Yu=513,qu=514,ph=515,Xu=516,Zu=517,$u=518,Ju=519,Pa=35044;var tc="300 es",Sn=2e3,mr=2001,Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nc=1234567,Hi=Math.PI/180,xs=180/Math.PI;function Mn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function xl(i,e){return(i%e+e)%e}function ju(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qu(i,e,t){return i!==e?(t-i)/(e-i):0}function gs(i,e,t){return(1-t)*i+t*e}function ed(i,e,t,n){return gs(i,e,1-Math.exp(-t*n))}function td(i,e=1){return e-Math.abs(xl(i,e*2)-e)}function nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rd(i,e){return i+Math.random()*(e-i)}function od(i){return i*(.5-Math.random())}function ad(i){i!==void 0&&(nc=i);let e=nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ld(i){return i*Hi}function cd(i){return i*xs}function hd(i){return(i&i-1)===0&&i!==0}function ud(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fd(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),m=r((n-e)/2),E=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*E,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*E,a*c);break;case"ZYZ":i.set(l*E,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mh={DEG2RAD:Hi,RAD2DEG:xs,generateUUID:Mn,clamp:Bt,euclideanModulo:xl,mapLinear:ju,inverseLerp:Qu,lerp:gs,damp:ed,pingpong:td,smoothstep:nd,smootherstep:id,randInt:sd,randFloat:rd,randFloatSpread:od,seededRandom:ad,degToRad:ld,radToDeg:cd,isPowerOfTwo:hd,ceilPowerOfTwo:ud,floorPowerOfTwo:dd,setQuaternionFromProperEuler:fd,normalize:it,denormalize:sn},Ve=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],E=n[8],_=s[0],p=s[3],u=s[6],g=s[1],b=s[4],y=s[7],I=s[2],T=s[5],A=s[8];return r[0]=o*_+a*g+l*I,r[3]=o*p+a*b+l*T,r[6]=o*u+a*y+l*A,r[1]=c*_+h*g+d*I,r[4]=c*p+h*b+d*T,r[7]=c*u+h*y+d*A,r[2]=f*_+m*g+E*I,r[5]=f*p+m*b+E*T,r[8]=f*u+m*y+E*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,E=t*d+n*f+s*m;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/E;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_o.makeScale(e,t)),this}rotate(e){return this.premultiply(_o.makeRotation(-e)),this}translate(e,t){return this.premultiply(_o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_o=new ze;function gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pd(){let i=gr("canvas");return i.style.display="block",i}var ic={};function ps(i){i in ic||(ic[i]=!0,console.warn(i))}function md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function gd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ed(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Je={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sc=[.64,.33,.3,.6,.15,.06],rc=[.2126,.7152,.0722],oc=[.3127,.329],ac=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[es]:{primaries:sc,whitePoint:oc,transfer:Nr,toXYZ:ac,fromXYZ:lc,luminanceCoefficients:rc,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:sc,whitePoint:oc,transfer:ot,toXYZ:ac,fromXYZ:lc,luminanceCoefficients:rc,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}});var yi,Ba=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{yi===void 0&&(yi=gr("canvas")),yi.width=e.width,yi.height=e.height;let n=yi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,Er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xo(s[o].image)):r.push(xo(s[o]))}else r=xo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xd=0,Dt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=cn,o=ci,a=rn,l=Tn,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Mn(),this.name="",this.source=new Er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=nh;Dt.DEFAULT_ANISOTROPY=1;var Et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],E=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(E-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(E+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(m+1)/2,I=(u+1)/2,T=(h+f)/4,A=(d+_)/4,L=(E+p)/4;return b>y&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=A/r,s=L/r),this.set(n,s,r,t),this}let g=Math.sqrt((p-E)*(p-E)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(p-E)/g,this.y=(d-_)/g,this.z=(f-h)/g,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Da=class extends Vn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Dt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Er(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],E=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=E,e[t+3]=_;return}if(d!==_||l!==f||c!==m||h!==E){let p=1-a,u=l*f+c*m+h*E+d*_,g=u>=0?1:-1,b=1-u*u;if(b>Number.EPSILON){let I=Math.sqrt(b),T=Math.atan2(I,u*g);p=Math.sin(p*T)/I,a=Math.sin(a*T)/I}let y=a*g;if(l=l*p+f*y,c=c*p+m*y,h=h*p+E*y,d=d*p+_*y,p===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],E=r[o+3];return e[t]=a*E+h*d+l*m-c*f,e[t+1]=l*E+h*f+c*d-a*m,e[t+2]=c*E+h*m+a*f-l*d,e[t+3]=h*E-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),E=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*E,this._y=c*m*d-f*h*E,this._z=c*h*E+f*m*d,this._w=c*h*d-f*m*E;break;case"YXZ":this._x=f*h*d+c*m*E,this._y=c*m*d-f*h*E,this._z=c*h*E-f*m*d,this._w=c*h*d+f*m*E;break;case"ZXY":this._x=f*h*d-c*m*E,this._y=c*m*d+f*h*E,this._z=c*h*E+f*m*d,this._w=c*h*d-f*m*E;break;case"ZYX":this._x=f*h*d-c*m*E,this._y=c*m*d+f*h*E,this._z=c*h*E-f*m*d,this._w=c*h*d+f*m*E;break;case"YZX":this._x=f*h*d+c*m*E,this._y=c*m*d+f*h*E,this._z=c*h*E-f*m*d,this._w=c*h*d-f*m*E;break;case"XZY":this._x=f*h*d-c*m*E,this._y=c*m*d-f*h*E,this._z=c*h*E+f*m*d,this._w=c*h*d+f*m*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yo.copy(this).projectOnVector(e),this.sub(yo)}reflect(e){return this.sub(yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new B,cc=new Kn,ui=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qt):Qt.fromBufferAttribute(r,o),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),Ds.subVectors(this.max,os),bi.subVectors(e.a,os),vi.subVectors(e.b,os),Si.subVectors(e.c,os),Bn.subVectors(vi,bi),Dn.subVectors(Si,vi),Qn.subVectors(bi,Si);let t=[0,-Bn.z,Bn.y,0,-Dn.z,Dn.y,0,-Qn.z,Qn.y,Bn.z,0,-Bn.x,Dn.z,0,-Dn.x,Qn.z,0,-Qn.x,-Bn.y,Bn.x,0,-Dn.y,Dn.x,0,-Qn.y,Qn.x,0];return!bo(t,bi,vi,Si,Ds)||(t=[1,0,0,0,1,0,0,0,1],!bo(t,bi,vi,Si,Ds))?!1:(Ns.crossVectors(Bn,Dn),t=[Ns.x,Ns.y,Ns.z],bo(t,bi,vi,Si,Ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pn=[new B,new B,new B,new B,new B,new B,new B,new B],Qt=new B,Bs=new ui,bi=new B,vi=new B,Si=new B,Bn=new B,Dn=new B,Qn=new B,os=new B,Ds=new B,Ns=new B,ei=new B;function bo(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ei.fromArray(i,r);let a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=e.dot(ei),c=t.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yd=new ui,as=new B,vo=new B,Zi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(vo)),this.expandByPoint(as.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mn=new B,So=new B,ks=new B,Nn=new B,Mo=new B,Fs=new B,Ro=new B,xr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){So.copy(e).add(t).multiplyScalar(.5),ks.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(So);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ks),a=Nn.dot(this.direction),l=-Nn.dot(ks),c=Nn.lengthSq(),h=Math.abs(1-o*o),d,f,m,E;if(h>0)if(d=o*l-a,f=o*a-l,E=r*h,d>=0)if(f>=-E)if(f<=E){let _=1/h;d*=_,f*=_,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-E?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=E?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(So).addScaledVector(ks,f),m}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),s=mn.dot(mn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,s,r){Mo.subVectors(t,e),Fs.subVectors(n,e),Ro.crossVectors(Mo,Fs);let o=this.direction.dot(Ro),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,e);let l=a*this.direction.dot(Fs.crossVectors(Nn,Fs));if(l<0)return null;let c=a*this.direction.dot(Mo.cross(Nn));if(c<0||l+c>o)return null;let h=-a*Nn.dot(Ro);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,m,E,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,m,E,_,p)}set(e,t,n,s,r,o,a,l,c,h,d,f,m,E,_,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=E,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Mi.setFromMatrixColumn(e,0).length(),r=1/Mi.setFromMatrixColumn(e,1).length(),o=1/Mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*d,E=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+E*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=E+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,E=c*h,_=c*d;t[0]=f+_*a,t[4]=E*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-E,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,E=c*h,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=E+m*a,t[1]=m+E*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*d,E=a*h,_=a*d;t[0]=l*h,t[4]=E*c-m,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=m*c-E,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,E=a*l,_=a*c;t[0]=l*h,t[4]=_-f*d,t[8]=E*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+E,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,m=o*c,E=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=o*h,t[9]=m*d-E,t[2]=E*d-m,t[6]=a*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bd,e,vd)}lookAt(e,t,n){let s=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),kn.crossVectors(n,Wt),kn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),kn.crossVectors(n,Wt)),kn.normalize(),Us.crossVectors(Wt,kn),s[0]=kn.x,s[4]=Us.x,s[8]=Wt.x,s[1]=kn.y,s[5]=Us.y,s[9]=Wt.y,s[2]=kn.z,s[6]=Us.z,s[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],E=n[2],_=n[6],p=n[10],u=n[14],g=n[3],b=n[7],y=n[11],I=n[15],T=s[0],A=s[4],L=s[8],M=s[12],v=s[1],O=s[5],X=s[9],z=s[13],$=s[2],j=s[6],K=s[10],ne=s[14],Y=s[3],le=s[7],he=s[11],be=s[15];return r[0]=o*T+a*v+l*$+c*Y,r[4]=o*A+a*O+l*j+c*le,r[8]=o*L+a*X+l*K+c*he,r[12]=o*M+a*z+l*ne+c*be,r[1]=h*T+d*v+f*$+m*Y,r[5]=h*A+d*O+f*j+m*le,r[9]=h*L+d*X+f*K+m*he,r[13]=h*M+d*z+f*ne+m*be,r[2]=E*T+_*v+p*$+u*Y,r[6]=E*A+_*O+p*j+u*le,r[10]=E*L+_*X+p*K+u*he,r[14]=E*M+_*z+p*ne+u*be,r[3]=g*T+b*v+y*$+I*Y,r[7]=g*A+b*O+y*j+I*le,r[11]=g*L+b*X+y*K+I*he,r[15]=g*M+b*z+y*ne+I*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],E=e[3],_=e[7],p=e[11],u=e[15];return E*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+_*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],E=e[12],_=e[13],p=e[14],u=e[15],g=d*p*c-_*f*c+_*l*m-a*p*m-d*l*u+a*f*u,b=E*f*c-h*p*c-E*l*m+o*p*m+h*l*u-o*f*u,y=h*_*c-E*d*c+E*a*m-o*_*m-h*a*u+o*d*u,I=E*d*l-h*_*l-E*a*f+o*_*f+h*a*p-o*d*p,T=t*g+n*b+s*y+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=g*A,e[1]=(_*f*r-d*p*r-_*s*m+n*p*m+d*s*u-n*f*u)*A,e[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*u+n*l*u)*A,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*A,e[4]=b*A,e[5]=(h*p*r-E*f*r+E*s*m-t*p*m-h*s*u+t*f*u)*A,e[6]=(E*l*r-o*p*r-E*s*c+t*p*c+o*s*u-t*l*u)*A,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*m+t*l*m)*A,e[8]=y*A,e[9]=(E*d*r-h*_*r-E*n*m+t*_*m+h*n*u-t*d*u)*A,e[10]=(o*_*r-E*a*r+E*n*c-t*_*c-o*n*u+t*a*u)*A,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*m-t*a*m)*A,e[12]=I*A,e[13]=(h*_*s-E*d*s+E*n*f-t*_*f-h*n*p+t*d*p)*A,e[14]=(E*a*s-o*_*s-E*n*l+t*_*l+o*n*p-t*a*p)*A,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,E=r*d,_=o*h,p=o*d,u=a*d,g=l*c,b=l*h,y=l*d,I=n.x,T=n.y,A=n.z;return s[0]=(1-(_+u))*I,s[1]=(m+y)*I,s[2]=(E-b)*I,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(f+u))*T,s[6]=(p+g)*T,s[7]=0,s[8]=(E+b)*A,s[9]=(p-g)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Mi.set(s[0],s[1],s[2]).length(),o=Mi.set(s[4],s[5],s[6]).length(),a=Mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],en.copy(this);let c=1/r,h=1/o,d=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,t.setFromRotationMatrix(en),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Sn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,E;if(a===Sn)m=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===mr)m=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Sn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),f=(t+e)*c,m=(n+s)*h,E,_;if(a===Sn)E=(o+r)*d,_=-2*d;else if(a===mr)E=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mi=new B,en=new mt,bd=new B(0,0,0),vd=new B(1,1,1),kn=new B,Us=new B,Wt=new B,hc=new mt,uc=new Kn,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sd=0,dc=new B,Ri=new Kn,gn=new mt,Hs=new B,ls=new B,Md=new B,Rd=new Kn,fc=new B(1,0,0),pc=new B(0,1,0),mc=new B(0,0,1),gc={type:"added"},Td={type:"removed"},Ti={type:"childadded",child:null},To={type:"childremoved",child:null},Lt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new hn,n=new Kn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ze}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(ls,Hs,this.up):gn.lookAt(Hs,ls,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(gn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Td),To.child=e,this.dispatchEvent(To),To.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Rd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),E=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),E.length>0&&(n.nodes=E)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new B(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new B,En=new B,Ao=new B,_n=new B,Ai=new B,wi=new B,Ec=new B,wo=new B,Io=new B,Co=new B,Lo=new Et,Oo=new Et,Po=new Et,bn=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),En.subVectors(n,t),Ao.subVectors(e,t);let o=tn.dot(tn),a=tn.dot(En),l=tn.dot(Ao),c=En.dot(En),h=En.dot(Ao),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,E=(o*h-a*l)*f;return r.set(1-m-E,E,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lo.setScalar(0),Oo.setScalar(0),Po.setScalar(0),Lo.fromBufferAttribute(e,t),Oo.fromBufferAttribute(e,n),Po.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lo,r.x),o.addScaledVector(Oo,r.y),o.addScaledVector(Po,r.z),o}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),En.subVectors(e,t),tn.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),tn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ai.subVectors(s,n),wi.subVectors(r,n),wo.subVectors(e,n);let l=Ai.dot(wo),c=wi.dot(wo);if(l<=0&&c<=0)return t.copy(n);Io.subVectors(e,s);let h=Ai.dot(Io),d=wi.dot(Io);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ai,o);Co.subVectors(e,r);let m=Ai.dot(Co),E=wi.dot(Co);if(E>=0&&m<=E)return t.copy(r);let _=m*c-l*E;if(_<=0&&c>=0&&E<=0)return a=c/(c-E),t.copy(n).addScaledVector(wi,a);let p=h*E-m*d;if(p<=0&&d-h>=0&&m-E>=0)return Ec.subVectors(r,s),a=(d-h)/(d-h+(m-E)),t.copy(s).addScaledVector(Ec,a);let u=1/(p+_+f);return o=_*u,a=f*u,t.copy(n).addScaledVector(Ai,o).addScaledVector(wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Bo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=xl(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bo(o,r,e+1/3),this.g=Bo(o,r,e),this.b=Bo(o,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=Eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Je.fromWorkingColorSpace(It.copy(this),e),Math.round(Bt(It.r*255,0,255))*65536+Math.round(Bt(It.g*255,0,255))*256+Math.round(Bt(It.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(It.copy(this),t);let n=It.r,s=It.g,r=It.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=ut){Je.fromWorkingColorSpace(It.copy(this),e);let t=It.r,n=It.g,s=It.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Gs);let n=gs(Fn.h,Gs.h,t),s=gs(Fn.s,Gs.s,t),r=gs(Fn.l,Gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new We;We.NAMES=Eh;var Ad=0,wn=class extends Vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Mn(),this.name="",this.blending=Fi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=Zo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xe=class extends wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new B,zs=new Ve,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pa&&(e.usage=this.usage),e}};var br=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wd=0,Zt=new mt,Do=new Lt,Ii=new B,Vt=new ui,cs=new ui,St=new B,Rt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gh(e)?vr:br)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Do.lookAt(e),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Vt.min,cs.min),Vt.expandByPoint(St),St.addVectors(Vt.max,cs.max),Vt.expandByPoint(St)):(Vt.expandByPoint(cs.min),Vt.expandByPoint(cs.max))}Vt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)St.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(e,c),St.add(Ii)),s=Math.max(s,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new B,l[L]=new B;let c=new B,h=new B,d=new B,f=new Ve,m=new Ve,E=new Ve,_=new B,p=new B;function u(L,M,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,M),E.fromBufferAttribute(r,v),h.sub(c),d.sub(c),m.sub(f),E.sub(f);let O=1/(m.x*E.y-E.x*m.y);isFinite(O)&&(_.copy(h).multiplyScalar(E.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-E.x).multiplyScalar(O),a[L].add(_),a[M].add(_),a[v].add(_),l[L].add(p),l[M].add(p),l[v].add(p))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let L=0,M=g.length;L<M;++L){let v=g[L],O=v.start,X=v.count;for(let z=O,$=O+X;z<$;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new B,y=new B,I=new B,T=new B;function A(L){I.fromBufferAttribute(s,L),T.copy(I);let M=a[L];b.copy(M),b.sub(I.multiplyScalar(I.dot(M))).normalize(),y.crossVectors(T,M);let O=y.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,O)}for(let L=0,M=g.length;L<M;++L){let v=g[L],O=v.start,X=v.count;for(let z=O,$=O+X;z<$;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let f=0,m=e.count;f<m;f+=3){let E=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,E),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,E),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,E=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let u=0;u<h;u++)f[E++]=c[m++]}return new Kt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=new mt,ti=new xr,Ws=new Zi,xc=new B,Vs=new B,Ks=new B,Ys=new B,No=new B,qs=new B,yc=new B,Xs=new B,G=class extends Lt{constructor(e=new Rt,t=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(No.fromBufferAttribute(d,e),o?qs.addScaledVector(No,h):qs.addScaledVector(No.sub(t),h))}t.add(qs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),ti.copy(e.ray).recast(e.near),!(Ws.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ws,xc)===null||ti.origin.distanceToSquared(xc)>(e.far-e.near)**2))&&(_c.copy(r).invert(),ti.copy(e.ray).applyMatrix4(_c),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ti)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let E=0,_=f.length;E<_;E++){let p=f[E],u=o[p.materialIndex],g=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=g,I=b;y<I;y+=3){let T=a.getX(y),A=a.getX(y+1),L=a.getX(y+2);s=Zs(this,u,e,n,c,h,d,T,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let E=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=E,u=_;p<u;p+=3){let g=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);s=Zs(this,o,e,n,c,h,d,g,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let E=0,_=f.length;E<_;E++){let p=f[E],u=o[p.materialIndex],g=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=g,I=b;y<I;y+=3){let T=y,A=y+1,L=y+2;s=Zs(this,u,e,n,c,h,d,T,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let E=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=E,u=_;p<u;p+=3){let g=p,b=p+1,y=p+2;s=Zs(this,o,e,n,c,h,d,g,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Id(i,e,t,n,s,r,o,a){let l;if(e.side===Ht?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Wn,a),l===null)return null;Xs.copy(a),Xs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xs);return c<t.near||c>t.far?null:{distance:c,point:Xs.clone(),object:i}}function Zs(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Vs),i.getVertexPosition(l,Ks),i.getVertexPosition(c,Ys);let h=Id(i,e,t,n,Vs,Ks,Ys,yc);if(h){let d=new B;bn.getBarycoord(yc,Vs,Ks,Ys,d),s&&(h.uv=bn.getInterpolatedAttribute(s,a,l,c,d,new Ve)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,l,c,d,new Ve)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};bn.getNormal(Vs,Ks,Ys,f.normal),h.face=f,h.barycoord=d}return h}var q=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;E("z","y","x",-1,-1,n,t,e,o,r,0),E("z","y","x",1,-1,n,t,-e,o,r,1),E("x","z","y",1,1,e,n,t,s,o,2),E("x","z","y",1,-1,e,n,-t,s,o,3),E("x","y","z",1,-1,e,t,n,s,r,4),E("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function E(_,p,u,g,b,y,I,T,A,L,M){let v=y/A,O=I/L,X=y/2,z=I/2,$=T/2,j=A+1,K=L+1,ne=0,Y=0,le=new B;for(let he=0;he<K;he++){let be=he*O-z;for(let De=0;De<j;De++){let je=De*v-X;le[_]=je*g,le[p]=be*b,le[u]=$,c.push(le.x,le.y,le.z),le[_]=0,le[p]=0,le[u]=T>0?1:-1,h.push(le.x,le.y,le.z),d.push(De/A),d.push(1-he/L),ne+=1}}for(let he=0;he<L;he++)for(let be=0;be<A;be++){let De=f+be+j*he,je=f+be+j*(he+1),J=f+(be+1)+j*(he+1),re=f+(be+1)+j*he;l.push(De,je,re),l.push(je,J,re),Y+=6}a.addGroup(m,Y,M),m+=Y,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $i(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pt(i){let e={};for(let t=0;t<i.length;t++){let n=$i(i[t]);for(let s in n)e[s]=n[s]}return e}function Cd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}var Ld={clone:$i,merge:Pt},Od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Od,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Cd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Sr=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Sn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new B,bc=new Ve,vc=new Ve,Ct=class extends Sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xs*2*Math.atan(Math.tan(Hi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,bc,vc),t.subVectors(vc,bc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ci=-90,Li=1,ka=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Ci,Li,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Ci,Li,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Ci,Li,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Ci,Li,e,t);a.layers=this.layers,this.add(a);let l=new Ct(Ci,Li,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Ci,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=E,n.texture.needsPMREMUpdate=!0}},Mr=class extends Dt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fa=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new q(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:Gn});r.uniforms.tEquirect.value=t;let o=new G(s,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=cn),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ko=new B,Bd=new B,Dd=new ze,yn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dd.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new Zi,$s=new B,ys=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],E=s[9],_=s[10],p=s[11],u=s[12],g=s[13],b=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,p-m,y-u).normalize(),n[1].setComponents(l+r,f+c,p+m,y+u).normalize(),n[2].setComponents(l+o,f+h,p+E,y+g).normalize(),n[3].setComponents(l-o,f-h,p-E,y-g).normalize(),n[4].setComponents(l-a,f-d,p-_,y-b).normalize(),t===Sn)n[5].setComponents(l+a,f+d,p+_,y+b).normalize();else if(t===mr)n[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($s.x=s.normal.x>0?e.max.x:e.min.x,$s.y=s.normal.y>0?e.max.y:e.min.y,$s.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,E)=>m.start-E.start);let f=0;for(let m=1;m<d.length;m++){let E=d[f],_=d[m];_.start<=E.start+E.count+1?E.count=Math.max(E.count,_.start+_.count-E.start):(++f,d[f]=_)}d.length=f+1;for(let m=0,E=d.length;m<E;m++){let _=d[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ji=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,m=[],E=[],_=[],p=[];for(let u=0;u<h;u++){let g=u*f-o;for(let b=0;b<c;b++){let y=b*d-r;E.push(y,-g,0),_.push(0,0,1),p.push(b/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<a;g++){let b=g+c*u,y=g+c*(u+1),I=g+1+c*(u+1),T=g+1+c*u;m.push(b,y,T),m.push(y,I,T)}this.setIndex(m),this.setAttribute("position",new at(E,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,kf=`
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mp=`#ifdef USE_SKINNING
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
#endif`,Rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Kp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,sm=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,om=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,hm=`#define TOON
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
}`,um=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:kd,alphahash_pars_fragment:Fd,alphamap_fragment:Ud,alphamap_pars_fragment:Hd,alphatest_fragment:Gd,alphatest_pars_fragment:zd,aomap_fragment:Wd,aomap_pars_fragment:Vd,batching_pars_vertex:Kd,batching_vertex:Yd,begin_vertex:qd,beginnormal_vertex:Xd,bsdfs:Zd,iridescence_fragment:$d,bumpmap_pars_fragment:Jd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:of,common:af,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:_f,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Cf,envmap_vertex:yf,fog_vertex:bf,fog_pars_vertex:vf,fog_fragment:Sf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:wf,lights_pars_begin:If,lights_toon_fragment:Lf,lights_toon_pars_fragment:Of,lights_phong_fragment:Pf,lights_phong_pars_fragment:Bf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:kf,lights_fragment_maps:Ff,lights_fragment_end:Uf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Wf,map_fragment:Vf,map_pars_fragment:Kf,map_particle_fragment:Yf,map_particle_pars_fragment:qf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:$f,morphcolor_vertex:Jf,morphnormal_vertex:jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:ep,normal_fragment_begin:tp,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:sp,normal_vertex:rp,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:dp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:bp,shadowmask_pars_fragment:vp,skinbase_vertex:Sp,skinning_pars_vertex:Mp,skinning_vertex:Rp,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:wp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Cp,transmission_fragment:Lp,transmission_pars_fragment:Op,uv_pars_fragment:Pp,uv_pars_vertex:Bp,uv_vertex:Dp,worldpos_vertex:Np,background_vert:kp,background_frag:Fp,backgroundCube_vert:Up,backgroundCube_frag:Hp,cube_vert:Gp,cube_frag:zp,depth_vert:Wp,depth_frag:Vp,distanceRGBA_vert:Kp,distanceRGBA_frag:Yp,equirect_vert:qp,equirect_frag:Xp,linedashed_vert:Zp,linedashed_frag:$p,meshbasic_vert:Jp,meshbasic_frag:jp,meshlambert_vert:Qp,meshlambert_frag:em,meshmatcap_vert:tm,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:sm,meshphong_vert:rm,meshphong_frag:om,meshphysical_vert:am,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:dm,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},ce={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ln={basic:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new We(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Pt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Pt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new We(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Pt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Pt([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Pt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Pt([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Pt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Pt([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Pt([ce.common,ce.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Pt([ce.lights,ce.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ln.physical={uniforms:Pt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Js={r:0,b:0,g:0},ii=new hn,Em=new mt;function _m(i,e,t,n,s,r,o){let a=new We(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function E(g){let b=g.isScene===!0?g.background:null;return b&&b.isTexture&&(b=(g.backgroundBlurriness>0?t:e).get(b)),b}function _(g){let b=!1,y=E(g);y===null?u(a,l):y&&y.isColor&&(u(y,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(g,b){let y=E(b);y&&(y.isCubeTexture||y.mapping===Dr)?(h===void 0&&(h=new G(new q(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:$i(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(b.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(ii)),h.material.toneMapped=Je.getTransfer(y.colorSpace)!==ot,(d!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new G(new Ji(2,2),new un({name:"BackgroundMaterial",uniforms:$i(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Je.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function u(g,b){g.getRGB(Js,_h(i)),n.buffers.color.setClear(Js.r,Js.g,Js.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(g,b=1){a.set(g),l=b,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,u(a,l)},render:_,addToRenderList:p}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,O,X,z,$){let j=!1,K=d(z,X,O);r!==K&&(r=K,c(r.object)),j=m(v,z,X,$),j&&E(v,z,X,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(v,O,X,z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,O,X){let z=X.wireframe===!0,$=n[v.id];$===void 0&&($={},n[v.id]=$);let j=$[O.id];j===void 0&&(j={},$[O.id]=j);let K=j[z];return K===void 0&&(K=f(l()),j[z]=K),K}function f(v){let O=[],X=[],z=[];for(let $=0;$<t;$++)O[$]=0,X[$]=0,z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:z,object:v,attributes:{},index:null}}function m(v,O,X,z){let $=r.attributes,j=O.attributes,K=0,ne=X.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let he=$[Y],be=j[Y];if(be===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(be=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(be=v.instanceColor)),he===void 0||he.attribute!==be||be&&he.data!==be.data)return!0;K++}return r.attributesNum!==K||r.index!==z}function E(v,O,X,z){let $={},j=O.attributes,K=0,ne=X.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let he=j[Y];he===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));let be={};be.attribute=he,he&&he.data&&(be.data=he.data),$[Y]=be,K++}r.attributes=$,r.attributesNum=K,r.index=z}function _(){let v=r.newAttributes;for(let O=0,X=v.length;O<X;O++)v[O]=0}function p(v){u(v,0)}function u(v,O){let X=r.newAttributes,z=r.enabledAttributes,$=r.attributeDivisors;X[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),$[v]!==O&&(i.vertexAttribDivisor(v,O),$[v]=O)}function g(){let v=r.newAttributes,O=r.enabledAttributes;for(let X=0,z=O.length;X<z;X++)O[X]!==v[X]&&(i.disableVertexAttribArray(X),O[X]=0)}function b(v,O,X,z,$,j,K){K===!0?i.vertexAttribIPointer(v,O,X,$,j):i.vertexAttribPointer(v,O,X,z,$,j)}function y(v,O,X,z){_();let $=z.attributes,j=X.getAttributes(),K=O.defaultAttributeValues;for(let ne in j){let Y=j[ne];if(Y.location>=0){let le=$[ne];if(le===void 0&&(ne==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),ne==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),le!==void 0){let he=le.normalized,be=le.itemSize,De=e.get(le);if(De===void 0)continue;let je=De.buffer,J=De.type,re=De.bytesPerElement,ge=J===i.INT||J===i.UNSIGNED_INT||le.gpuType===fl;if(le.isInterleavedBufferAttribute){let se=le.data,Te=se.stride,Pe=le.offset;if(se.isInstancedInterleavedBuffer){for(let Ie=0;Ie<Y.locationSize;Ie++)u(Y.location+Ie,se.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ie=0;Ie<Y.locationSize;Ie++)p(Y.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Ie=0;Ie<Y.locationSize;Ie++)b(Y.location+Ie,be/Y.locationSize,J,he,Te*re,(Pe+be/Y.locationSize*Ie)*re,ge)}else{if(le.isInstancedBufferAttribute){for(let se=0;se<Y.locationSize;se++)u(Y.location+se,le.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let se=0;se<Y.locationSize;se++)p(Y.location+se);i.bindBuffer(i.ARRAY_BUFFER,je);for(let se=0;se<Y.locationSize;se++)b(Y.location+se,be/Y.locationSize,J,he,be*re,be/Y.locationSize*se*re,ge)}}else if(K!==void 0){let he=K[ne];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(Y.location,he);break;case 3:i.vertexAttrib3fv(Y.location,he);break;case 4:i.vertexAttrib4fv(Y.location,he);break;default:i.vertexAttrib1fv(Y.location,he)}}}}g()}function I(){L();for(let v in n){let O=n[v];for(let X in O){let z=O[X];for(let $ in z)h(z[$].object),delete z[$];delete O[X]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let O=n[v.id];for(let X in O){let z=O[X];for(let $ in z)h(z[$].object),delete z[$];delete O[X]}delete n[v.id]}function A(v){for(let O in n){let X=n[O];if(X[v.id]===void 0)continue;let z=X[v.id];for(let $ in z)h(z[$].object),delete z[$];delete X[v.id]}}function L(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:g}}function ym(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let E=0;E<d;E++)m+=h[E];t.update(m,n,1)}function l(c,h,d,f){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let E=0;E<c.length;E++)o(c[E],h[E],f[E]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let E=0;for(let _=0;_<d;_++)E+=h[_]*f[_];t.update(E,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==rn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Tn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!L)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=E>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:E,maxTextureSize:_,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:g,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:I,maxSamples:T}}function vm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let E=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||E===null||E.length===0||r&&!p)r?h(null):c();else{let g=r?0:n,b=g*4,y=u.clippingState||null;l.value=y,y=h(E,f,b,m);for(let I=0;I!==b;++I)y[I]=t[I];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,E){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,E!==!0||p===null){let u=m+_*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(p===null||p.length<u)&&(p=new Float32Array(u));for(let b=0,y=m;b!==_;++b,y+=4)o.copy(d[b]).applyMatrix4(g,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Sm(i){let e=new WeakMap;function t(o,a){return a===ia?o.mapping=Vi:a===sa&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ia||a===sa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Rr=class extends Sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ki=4,Sc=[.125,.215,.35,.446,.526,.582],ai=20,Fo=new Rr,Mc=new We,Uo=null,Ho=0,Go=0,zo=!1,ri=(1+Math.sqrt(5))/2,Oi=1/ri,Rc=[new B(-ri,Oi,0),new B(ri,Oi,0),new B(-Oi,0,ri),new B(Oi,0,ri),new B(0,ri,-Oi),new B(0,ri,Oi),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Tr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Uo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,Ho,Go),this._renderer.xr.enabled=zo,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),Ho=this._renderer.getActiveCubeFace(),Go=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ms,format:rn,colorSpace:es,depthBuffer:!1},s=Tc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(r)),this._blurMaterial=Rm(r,e,t)}return s}_compileMaterial(e){let t=new G(this._lodPlanes[0],e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,s){let a=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Mc),h.toneMapping=zn,h.autoClear=!1;let m=new Xe({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),E=new G(new q,m),_=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Mc),_=!0);for(let u=0;u<6;u++){let g=u%3;g===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):g===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let b=this._cubeSize;js(s,g*b,u>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(E,a),h.render(e,a)}E.geometry.dispose(),E.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vi||e.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new G(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;js(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rc[(s-r-1)%Rc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new G(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),_=r/E,p=isFinite(r)?1+Math.floor(h*_):ai;p>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ai}`);let u=[],g=0;for(let A=0;A<ai;++A){let L=A/_,M=Math.exp(-L*L/2);u.push(M),A===0?g+=M:A<p&&(g+=2*M)}for(let A=0;A<u.length;A++)u[A]=u[A]/g;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=E,f.mipInt.value=b-n;let y=this._sizeLods[s],I=3*y*(s>b-ki?s-b+ki:0),T=4*(this._cubeSize-y);js(t,I,T,3*y,2*y),l.setRenderTarget(t),l.render(d,Fo)}};function Mm(i){let e=[],t=[],n=[],s=i,r=i-ki+1+Sc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ki?l=Sc[o-i+ki-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,E=6,_=3,p=2,u=1,g=new Float32Array(_*E*m),b=new Float32Array(p*E*m),y=new Float32Array(u*E*m);for(let T=0;T<m;T++){let A=T%3*2/3-1,L=T>2?0:-1,M=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];g.set(M,_*E*T),b.set(f,p*E*T);let v=[T,T,T,T,T,T];y.set(v,u*E*T)}let I=new Rt;I.setAttribute("position",new Kt(g,_)),I.setAttribute("uv",new Kt(b,p)),I.setAttribute("faceIndex",new Kt(y,u)),e.push(I),s>ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tc(i,e,t){let n=new An(i,e,t);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function js(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Rm(i,e,t){let n=new Float32Array(ai),s=new B(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Ac(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function wc(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function Tm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ia||l===sa,h=l===Vi||l===Ki;if(c||h){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Tr(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Tr(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Am(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wm(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let E in f.attributes)e.remove(f.attributes[E]);for(let E in f.morphAttributes){let _=f.morphAttributes[E];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let E in f)e.update(f[E],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let E in m){let _=m[E];for(let p=0,u=_.length;p<u;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,E=d.attributes.position,_=0;if(m!==null){let g=m.array;_=m.version;for(let b=0,y=g.length;b<y;b+=3){let I=g[b+0],T=g[b+1],A=g[b+2];f.push(I,T,T,A,A,I)}}else if(E!==void 0){let g=E.array;_=E.version;for(let b=0,y=g.length/3-1;b<y;b+=3){let I=b+0,T=b+1,A=b+2;f.push(I,T,T,A,A,I)}}else return;let p=new(gh(f)?vr:br)(f,1);p.version=_;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Im(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),t.update(m,n,1)}function c(f,m,E){E!==0&&(i.drawElementsInstanced(n,m,r,f*o,E),t.update(m,n,E))}function h(f,m,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,E);let p=0;for(let u=0;u<E;u++)p+=m[u];t.update(p,n,1)}function d(f,m,E,_){if(E===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<f.length;u++)c(f[u]/o,m[u],_[u]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,E);let u=0;for(let g=0;g<E;g++)u+=m[g]*_[g];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Cm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Lm(i,e,t){let n=new WeakMap,s=new Et;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],b=0;m===!0&&(b=1),E===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*I*4*d),A=new _r(T,y,I,d);A.type=vn,A.needsUpdate=!0;let L=b*4;for(let v=0;v<d;v++){let O=p[v],X=u[v],z=g[v],$=y*I*4*v;for(let j=0;j<O.count;j++){let K=j*L;m===!0&&(s.fromBufferAttribute(O,j),T[$+K+0]=s.x,T[$+K+1]=s.y,T[$+K+2]=s.z,T[$+K+3]=0),E===!0&&(s.fromBufferAttribute(X,j),T[$+K+4]=s.x,T[$+K+5]=s.y,T[$+K+6]=s.z,T[$+K+7]=0),_===!0&&(s.fromBufferAttribute(z,j),T[$+K+8]=s.x,T[$+K+9]=s.y,T[$+K+10]=s.z,T[$+K+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Ve(y,I)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let E=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",E),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Om(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ar=class extends Dt{constructor(e,t,n,s,r,o,a,l,c,h=Ui){if(h!==Ui&&h!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ui&&(n=hi),n===void 0&&h===Xi&&(n=qi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:yt,this.minFilter=l!==void 0?l:yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yh=new Dt,Ic=new Ar(1,1),bh=new _r,vh=new Na,Sh=new Mr,Cc=[],Lc=[],Oc=new Float32Array(16),Pc=new Float32Array(9),Bc=new Float32Array(4);function ts(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kr(i,e){let t=Lc[e];t===void 0&&(t=new Int32Array(e),Lc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),vt(t,n)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Pc.set(n),i.uniformMatrix3fv(this.addr,!1,Pc),vt(t,n)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(bt(t,n))return;Oc.set(n),i.uniformMatrix4fv(this.addr,!1,Oc),vt(t,n)}}function Hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ic.compareFunction=ph,r=Ic):r=yh,t.setTexture2D(e||r,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Sh,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bh,s)}function jm(i){switch(i){case 5126:return Pm;case 35664:return Bm;case 35665:return Dm;case 35666:return Nm;case 35674:return km;case 35675:return Fm;case 35676:return Um;case 5124:case 35670:return Hm;case 35667:case 35671:return Gm;case 35668:case 35672:return zm;case 35669:case 35673:return Wm;case 5125:return Vm;case 36294:return Km;case 36295:return Ym;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Jm}}function Qm(i,e){i.uniform1fv(this.addr,e)}function e0(i,e){let t=ts(e,this.size,2);i.uniform2fv(this.addr,t)}function t0(i,e){let t=ts(e,this.size,3);i.uniform3fv(this.addr,t)}function n0(i,e){let t=ts(e,this.size,4);i.uniform4fv(this.addr,t)}function i0(i,e){let t=ts(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s0(i,e){let t=ts(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r0(i,e){let t=ts(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function o0(i,e){i.uniform1iv(this.addr,e)}function a0(i,e){i.uniform2iv(this.addr,e)}function l0(i,e){i.uniform3iv(this.addr,e)}function c0(i,e){i.uniform4iv(this.addr,e)}function h0(i,e){i.uniform1uiv(this.addr,e)}function u0(i,e){i.uniform2uiv(this.addr,e)}function d0(i,e){i.uniform3uiv(this.addr,e)}function f0(i,e){i.uniform4uiv(this.addr,e)}function p0(i,e,t){let n=this.cache,s=e.length,r=kr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||yh,r[o])}function m0(i,e,t){let n=this.cache,s=e.length,r=kr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||vh,r[o])}function g0(i,e,t){let n=this.cache,s=e.length,r=kr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Sh,r[o])}function E0(i,e,t){let n=this.cache,s=e.length,r=kr(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bh,r[o])}function _0(i){switch(i){case 5126:return Qm;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return E0}}var Ua=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}},Ha=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_0(t.type)}},Ga=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wo=/(\w+)(\])?(\[|\.)?/g;function Dc(i,e){i.seq.push(e),i.map[e.id]=e}function x0(i,e,t){let n=i.name,s=n.length;for(Wo.lastIndex=0;;){let r=Wo.exec(n),o=Wo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dc(t,c===void 0?new Ua(a,i,e):new Ha(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ga(a),Dc(t,d)),t=d}}}var zi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);x0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Nc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var y0=37297,b0=0;function v0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kc=new ze;function S0(i){Je._getMatrix(kc,Je.workingColorSpace,i);let e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+v0(i.getShaderSource(e),o)}else return s}function M0(i,e){let t=S0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R0(i,e){let t;switch(e){case Bu:t="Linear";break;case Du:t="Reinhard";break;case Nu:t="Cineon";break;case ku:t="ACESFilmic";break;case Uu:t="AgX";break;case Hu:t="Neutral";break;case Fu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qs=new B;function T0(){Je.getLuminanceCoefficients(Qs);let i=Qs.x.toFixed(4),e=Qs.y.toFixed(4),t=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function w0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ms(i){return i!==""}function Uc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(i){return i.replace(C0,O0)}var L0=new Map;function O0(i,e){let t=qe[e];if(t===void 0){let n=L0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return za(t)}var P0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(i){return i.replace(P0,B0)}function B0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zc(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function N0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vi:case Ki:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function F0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ou:e="ENVMAP_BLENDING_MIX";break;case Pu:e="ENVMAP_BLENDING_ADD";break}return e}function U0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function H0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D0(t),c=N0(t),h=k0(t),d=F0(t),f=U0(t),m=A0(t),E=w0(r),_=s.createProgram(),p,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(ms).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(ms).join(`
`),u.length>0&&(u+=`
`)):(p=[zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),u=[zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?qe.tonemapping_pars_fragment:"",t.toneMapping!==zn?R0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,M0("linearToOutputTexel",t.outputColorSpace),T0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),o=za(o),o=Uc(o,t),o=Hc(o,t),a=za(a),a=Uc(a,t),a=Hc(a,t),o=Gc(o),a=Gc(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=g+p+o,y=g+u+a,I=Nc(s,s.VERTEX_SHADER,b),T=Nc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,I),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(O){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(I).trim(),$=s.getShaderInfoLog(T).trim(),j=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,T);else{let ne=Fc(s,I,"vertex"),Y=Fc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+X+`
`+ne+`
`+Y)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||$==="")&&(K=!1);K&&(O.diagnostics={runnable:j,programLog:X,vertexShader:{log:z,prefix:p},fragmentShader:{log:$,prefix:u}})}s.deleteShader(I),s.deleteShader(T),L=new zi(s,_),M=I0(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,y0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=b0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=T,this}var G0=0,Wa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Va(e),t.set(e,n)),n}},Va=class{constructor(e){this.id=G0++,this.code=e,this.usedTimes=0}};function z0(i,e,t,n,s,r,o){let a=new yr,l=new Wa,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,v,O,X,z){let $=X.fog,j=z.geometry,K=M.isMeshStandardMaterial?X.environment:null,ne=(M.isMeshStandardMaterial?t:e).get(M.envMap||K),Y=ne&&ne.mapping===Dr?ne.image.height:null,le=E[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let he=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,be=he!==void 0?he.length:0,De=0;j.morphAttributes.position!==void 0&&(De=1),j.morphAttributes.normal!==void 0&&(De=2),j.morphAttributes.color!==void 0&&(De=3);let je,J,re,ge;if(le){let nt=ln[le];je=nt.vertexShader,J=nt.fragmentShader}else je=M.vertexShader,J=M.fragmentShader,l.update(M),re=l.getVertexShaderID(M),ge=l.getFragmentShaderID(M);let se=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Pe=z.isInstancedMesh===!0,Ie=z.isBatchedMesh===!0,st=!!M.map,Oe=!!M.matcap,Fe=!!ne,D=!!M.aoMap,_t=!!M.lightMap,Ue=!!M.bumpMap,Ke=!!M.normalMap,Ce=!!M.displacementMap,rt=!!M.emissiveMap,Le=!!M.metalnessMap,w=!!M.roughnessMap,S=M.anisotropy>0,H=M.clearcoat>0,ee=M.dispersion>0,ie=M.iridescence>0,Q=M.sheen>0,Ae=M.transmission>0,de=S&&!!M.anisotropyMap,Ee=H&&!!M.clearcoatMap,$e=H&&!!M.clearcoatNormalMap,oe=H&&!!M.clearcoatRoughnessMap,_e=ie&&!!M.iridescenceMap,Be=ie&&!!M.iridescenceThicknessMap,Ne=Q&&!!M.sheenColorMap,xe=Q&&!!M.sheenRoughnessMap,Ze=!!M.specularMap,Ye=!!M.specularColorMap,ct=!!M.specularIntensityMap,N=Ae&&!!M.transmissionMap,ue=Ae&&!!M.thicknessMap,Z=!!M.gradientMap,te=!!M.alphaMap,me=M.alphaTest>0,fe=!!M.alphaHash,He=!!M.extensions,gt=zn;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(gt=i.toneMapping);let At={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:je,fragmentShader:J,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ie,batchingColor:Ie&&z._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&z.instanceColor!==null,instancingMorph:Pe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:es,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:Oe,envMap:Fe,envMapMode:Fe&&ne.mapping,envMapCubeUVHeight:Y,aoMap:D,lightMap:_t,bumpMap:Ue,normalMap:Ke,displacementMap:f&&Ce,emissiveMap:rt,normalMapObjectSpace:Ke&&M.normalMapType===Vu,normalMapTangentSpace:Ke&&M.normalMapType===fh,metalnessMap:Le,roughnessMap:w,anisotropy:S,anisotropyMap:de,clearcoat:H,clearcoatMap:Ee,clearcoatNormalMap:$e,clearcoatRoughnessMap:oe,dispersion:ee,iridescence:ie,iridescenceMap:_e,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:Ne,sheenRoughnessMap:xe,specularMap:Ze,specularColorMap:Ye,specularIntensityMap:ct,transmission:Ae,transmissionMap:N,thicknessMap:ue,gradientMap:Z,opaque:M.transparent===!1&&M.blending===Fi&&M.alphaToCoverage===!1,alphaMap:te,alphaTest:me,alphaHash:fe,combine:M.combine,mapUv:st&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:_t&&_(M.lightMap.channel),bumpMapUv:Ue&&_(M.bumpMap.channel),normalMapUv:Ke&&_(M.normalMap.channel),displacementMapUv:Ce&&_(M.displacementMap.channel),emissiveMapUv:rt&&_(M.emissiveMap.channel),metalnessMapUv:Le&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:de&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:$e&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(M.sheenRoughnessMap.channel),specularMapUv:Ze&&_(M.specularMap.channel),specularColorMapUv:Ye&&_(M.specularColorMap.channel),specularIntensityMapUv:ct&&_(M.specularIntensityMap.channel),transmissionMapUv:N&&_(M.transmissionMap.channel),thicknessMapUv:ue&&_(M.thicknessMap.channel),alphaMapUv:te&&_(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ke||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(st||te),fog:!!$,useFog:M.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:De,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&Je.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:rt&&M.emissiveMap.isVideoTexture===!0&&Je.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===Ht,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function u(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)v.push(O),v.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(g(v,M),b(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function g(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let v=E[M.type],O;if(v){let X=ln[v];O=Ld.clone(X.uniforms)}else O=M.uniforms;return O}function I(M,v){let O;for(let X=0,z=h.length;X<z;X++){let $=h[X];if($.cacheKey===v){O=$,++O.usedTimes;break}}return O===void 0&&(O=new H0(i,v,M,r),h.push(O)),O}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:y,acquireProgram:I,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:L}}function W0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,E,_,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:E,renderOrder:d.renderOrder,z:_,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=E,u.renderOrder=d.renderOrder,u.z=_,u.group=p),e++,u}function a(d,f,m,E,_,p){let u=o(d,f,m,E,_,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,E,_,p){let u=o(d,f,m,E,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||V0),n.length>1&&n.sort(f||Wc),s.length>1&&s.sort(f||Wc)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function K0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vc,i.set(n,[o])):s>=r.length?(o=new Vc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new We};break;case"SpotLight":t={position:new B,direction:new B,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X0=0;function Z0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new Y0,t=q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new mt,o=new mt;function a(c){let h=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,E=0,_=0,p=0,u=0,g=0,b=0,y=0,I=0,T=0,A=0;c.sort(Z0);for(let M=0,v=c.length;M<v;M++){let O=c[M],X=O.color,z=O.intensity,$=O.distance,j=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=X.r*z,d+=X.g*z,f+=X.b*z;else if(O.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(O.sh.coefficients[K],z);A++}else if(O.isDirectionalLight){let K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ne=O.shadow,Y=t.get(O);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=O.shadow.matrix,g++}n.directional[m]=K,m++}else if(O.isSpotLight){let K=e.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(X).multiplyScalar(z),K.distance=$,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,n.spot[_]=K;let ne=O.shadow;if(O.map&&(n.spotLightMap[I]=O.map,I++,ne.updateMatrices(O),O.castShadow&&T++),n.spotLightMatrix[_]=ne.matrix,O.castShadow){let Y=t.get(O);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=j,y++}_++}else if(O.isRectAreaLight){let K=e.get(O);K.color.copy(X).multiplyScalar(z),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),n.rectArea[p]=K,p++}else if(O.isPointLight){let K=e.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){let ne=O.shadow,Y=t.get(O);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,Y.shadowCameraNear=ne.camera.near,Y.shadowCameraFar=ne.camera.far,n.pointShadow[E]=Y,n.pointShadowMap[E]=j,n.pointShadowMatrix[E]=O.shadow.matrix,b++}n.point[E]=K,E++}else if(O.isHemisphereLight){let K=e.get(O);K.skyColor.copy(O.color).multiplyScalar(z),K.groundColor.copy(O.groundColor).multiplyScalar(z),n.hemi[u]=K,u++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==m||L.pointLength!==E||L.spotLength!==_||L.rectAreaLength!==p||L.hemiLength!==u||L.numDirectionalShadows!==g||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==I||L.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=E,n.hemi.length=u,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,L.directionalLength=m,L.pointLength=E,L.spotLength=_,L.rectAreaLength=p,L.hemiLength=u,L.numDirectionalShadows=g,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=I,L.numLightProbes=A,n.version=X0++)}function l(c,h){let d=0,f=0,m=0,E=0,_=0,p=h.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){let b=c[u];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(b.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let y=n.rectArea[E];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),E++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function Kc(i){let e=new $0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function J0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kc(i),e.set(s,[a])):r>=o.length?(a=new Kc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ka=class extends wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function eg(i,e,t){let n=new ys,s=new Ve,r=new Ve,o=new Et,a=new Ka({depthPacking:Wu}),l=new Ya,c={},h=t.maxTextureSize,d={[Wn]:Ht,[Ht]:Wn,[nn]:nn},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let E=new Rt;E.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new G(E,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let u=this.type;this.render=function(T,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Gn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=u!==xn&&this.type===xn,$=u===xn&&this.type!==xn;for(let j=0,K=T.length;j<K;j++){let ne=T[j],Y=ne.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let le=Y.getFrameExtents();if(s.multiply(le),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||$===!0){let be=this.type!==xn?{minFilter:yt,magFilter:yt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new An(s.x,s.y,be),Y.map.texture.name=ne.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let he=Y.getViewportCount();for(let be=0;be<he;be++){let De=Y.getViewport(be);o.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),X.viewport(o),Y.updateMatrices(ne,be),n=Y.getFrustum(),y(A,L,Y.camera,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===xn&&g(Y,L),Y.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,v,O)};function g(T,A){let L=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new An(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,L,m,_,null)}function b(T,A,L,M){let v=null,O=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)v=O;else if(v=L.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let X=v.uuid,z=A.uuid,$=c[X];$===void 0&&($={},c[X]=$);let j=$[z];j===void 0&&(j=v.clone(),$[z]=j,A.addEventListener("dispose",I)),v=j}if(v.visible=A.visible,v.wireframe=A.wireframe,M===xn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:d[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let X=i.properties.get(v);X.light=L}return v}function y(T,A,L,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let z=e.update(T),$=T.material;if(Array.isArray($)){let j=z.groups;for(let K=0,ne=j.length;K<ne;K++){let Y=j[K],le=$[Y.materialIndex];if(le&&le.visible){let he=b(T,le,M,v);T.onBeforeShadow(i,T,A,L,z,he,Y),i.renderBufferDirect(L,null,z,he,T,Y),T.onAfterShadow(i,T,A,L,z,he,Y)}}}else if($.visible){let j=b(T,$,M,v);T.onBeforeShadow(i,T,A,L,z,j,null),i.renderBufferDirect(L,null,z,j,T,null),T.onAfterShadow(i,T,A,L,z,j,null)}}let X=T.children;for(let z=0,$=X.length;z<$;z++)y(X[z],A,L,M,v)}function I(T){T.target.removeEventListener("dispose",I);for(let L in c){let M=c[L],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var tg={[$o]:Jo,[jo]:ta,[Qo]:na,[Wi]:ea,[Jo]:$o,[ta]:jo,[na]:Qo,[ea]:Wi};function ng(i,e){function t(){let N=!1,ue=new Et,Z=null,te=new Et(0,0,0,0);return{setMask:function(me){Z!==me&&!N&&(i.colorMask(me,me,me,me),Z=me)},setLocked:function(me){N=me},setClear:function(me,fe,He,gt,At){At===!0&&(me*=gt,fe*=gt,He*=gt),ue.set(me,fe,He,gt),te.equals(ue)===!1&&(i.clearColor(me,fe,He,gt),te.copy(ue))},reset:function(){N=!1,Z=null,te.set(-1,0,0,0)}}}function n(){let N=!1,ue=!1,Z=null,te=null,me=null;return{setReversed:function(fe){if(ue!==fe){let He=e.get("EXT_clip_control");ue?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let gt=me;me=null,this.setClear(gt)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?se(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(fe){Z!==fe&&!N&&(i.depthMask(fe),Z=fe)},setFunc:function(fe){if(ue&&(fe=tg[fe]),te!==fe){switch(fe){case $o:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case ta:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=fe}},setLocked:function(fe){N=fe},setClear:function(fe){me!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),me=fe)},reset:function(){N=!1,Z=null,te=null,me=null,ue=!1}}}function s(){let N=!1,ue=null,Z=null,te=null,me=null,fe=null,He=null,gt=null,At=null;return{setTest:function(nt){N||(nt?se(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(nt){ue!==nt&&!N&&(i.stencilMask(nt),ue=nt)},setFunc:function(nt,Jt,dn){(Z!==nt||te!==Jt||me!==dn)&&(i.stencilFunc(nt,Jt,dn),Z=nt,te=Jt,me=dn)},setOp:function(nt,Jt,dn){(fe!==nt||He!==Jt||gt!==dn)&&(i.stencilOp(nt,Jt,dn),fe=nt,He=Jt,gt=dn)},setLocked:function(nt){N=nt},setClear:function(nt){At!==nt&&(i.clearStencil(nt),At=nt)},reset:function(){N=!1,ue=null,Z=null,te=null,me=null,fe=null,He=null,gt=null,At=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,m=[],E=null,_=!1,p=null,u=null,g=null,b=null,y=null,I=null,T=null,A=new We(0,0,0),L=0,M=!1,v=null,O=null,X=null,z=null,$=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ne=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=ne>=2);let le=null,he={},be=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),je=new Et().fromArray(be),J=new Et().fromArray(De);function re(N,ue,Z,te){let me=new Uint8Array(4),fe=i.createTexture();i.bindTexture(N,fe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Z;He++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ue+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return fe}let ge={};ge[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Wi),Ue(!1),Ke(ql),se(i.CULL_FACE),D(Gn);function se(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Te(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Pe(N,ue){return d[N]!==ue?(i.bindFramebuffer(N,ue),d[N]=ue,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ie(N,ue){let Z=m,te=!1;if(N){Z=f.get(ue),Z===void 0&&(Z=[],f.set(ue,Z));let me=N.textures;if(Z.length!==me.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,He=me.length;fe<He;fe++)Z[fe]=i.COLOR_ATTACHMENT0+fe;Z.length=me.length,te=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,te=!0);te&&i.drawBuffers(Z)}function st(N){return E!==N?(i.useProgram(N),E=N,!0):!1}let Oe={[oi]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};Oe[Eu]=i.MIN,Oe[_u]=i.MAX;let Fe={[xu]:i.ZERO,[yu]:i.ONE,[bu]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Su]:i.DST_ALPHA,[vu]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[wu]:i.CONSTANT_COLOR,[Iu]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(N,ue,Z,te,me,fe,He,gt,At,nt){if(N===Gn){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),N!==pu){if(N!==p||nt!==M){if((u!==oi||y!==oi)&&(i.blendEquation(i.FUNC_ADD),u=oi,y=oi),nt)switch(N){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}g=null,b=null,I=null,T=null,A.set(0,0,0),L=0,p=N,M=nt}return}me=me||ue,fe=fe||Z,He=He||te,(ue!==u||me!==y)&&(i.blendEquationSeparate(Oe[ue],Oe[me]),u=ue,y=me),(Z!==g||te!==b||fe!==I||He!==T)&&(i.blendFuncSeparate(Fe[Z],Fe[te],Fe[fe],Fe[He]),g=Z,b=te,I=fe,T=He),(gt.equals(A)===!1||At!==L)&&(i.blendColor(gt.r,gt.g,gt.b,At),A.copy(gt),L=At),p=N,M=!1}function _t(N,ue){N.side===nn?Te(i.CULL_FACE):se(i.CULL_FACE);let Z=N.side===Ht;ue&&(Z=!Z),Ue(Z),N.blending===Fi&&N.transparent===!1?D(Gn):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let te=N.stencilWrite;a.setTest(te),te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function Ke(N){N!==uu?(se(i.CULL_FACE),N!==O&&(N===ql?i.cullFace(i.BACK):N===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),O=N}function Ce(N){N!==X&&(K&&i.lineWidth(N),X=N)}function rt(N,ue,Z){N?(se(i.POLYGON_OFFSET_FILL),(z!==ue||$!==Z)&&(i.polygonOffset(ue,Z),z=ue,$=Z)):Te(i.POLYGON_OFFSET_FILL)}function Le(N){N?se(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function w(N){N===void 0&&(N=i.TEXTURE0+j-1),le!==N&&(i.activeTexture(N),le=N)}function S(N,ue,Z){Z===void 0&&(le===null?Z=i.TEXTURE0+j-1:Z=le);let te=he[Z];te===void 0&&(te={type:void 0,texture:void 0},he[Z]=te),(te.type!==N||te.texture!==ue)&&(le!==Z&&(i.activeTexture(Z),le=Z),i.bindTexture(N,ue||ge[N]),te.type=N,te.texture=ue)}function H(){let N=he[le];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $e(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(N){je.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),je.copy(N))}function xe(N){J.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function Ze(N,ue){let Z=c.get(ue);Z===void 0&&(Z=new WeakMap,c.set(ue,Z));let te=Z.get(N);te===void 0&&(te=i.getUniformBlockIndex(ue,N.name),Z.set(N,te))}function Ye(N,ue){let te=c.get(ue).get(N);l.get(ue)!==te&&(i.uniformBlockBinding(ue,te,N.__bindingPointIndex),l.set(ue,te))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,he={},d={},f=new WeakMap,m=[],E=null,_=!1,p=null,u=null,g=null,b=null,y=null,I=null,T=null,A=new We(0,0,0),L=0,M=!1,v=null,O=null,X=null,z=null,$=null,je.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Te,bindFramebuffer:Pe,drawBuffers:Ie,useProgram:st,setBlending:D,setMaterial:_t,setFlipSided:Ue,setCullFace:Ke,setLineWidth:Ce,setPolygonOffset:rt,setScissorTest:Le,activeTexture:w,bindTexture:S,unbindTexture:H,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:_e,texImage3D:Be,updateUBOMapping:Ze,uniformBlockBinding:Ye,texStorage2D:$e,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Ae,compressedTexSubImage2D:de,compressedTexSubImage3D:Ee,scissor:Ne,viewport:xe,reset:ct}}function Yc(i,e,t,n){let s=ig(n);switch(t){case oh:return i*e;case lh:return i*e;case ch:return i*e*2;case hh:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case uh:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case ah:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(e,8)/4;case oa:case la:return Math.max(i,8)*Math.max(e,8)/2;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fr:case Aa:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dh:case Ia:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(i){switch(i){case Tn:case ih:return{byteLength:1,components:1};case _s:case sh:case Ms:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case hi:case fl:case vn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(w,S){return m?new OffscreenCanvas(w,S):gr("canvas")}function _(w,S,H){let ee=1,ie=Le(w);if((ie.width>H||ie.height>H)&&(ee=H/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Q=Math.floor(ee*ie.width),Ae=Math.floor(ee*ie.height);d===void 0&&(d=E(Q,Ae));let de=S?E(Q,Ae):d;return de.width=Q,de.height=Ae,de.getContext("2d").drawImage(w,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Ae+")."),de}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),w;return w}function p(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function g(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,S,H,ee,ie=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=S;if(S===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),S===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){let Ae=ie?Nr:Je.getTransfer(ee);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Ae===ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(w,S){let H;return w?S===null||S===hi||S===qi?H=i.DEPTH24_STENCIL8:S===vn?H=i.DEPTH32F_STENCIL8:S===_s&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===hi||S===qi?H=i.DEPTH_COMPONENT24:S===vn?H=i.DEPTH_COMPONENT32F:S===_s&&(H=i.DEPTH_COMPONENT16),H}function I(w,S){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==yt&&w.minFilter!==cn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function T(w){let S=w.target;S.removeEventListener("dispose",T),L(S),S.isVideoTexture&&h.delete(S)}function A(w){let S=w.target;S.removeEventListener("dispose",A),v(S)}function L(w){let S=n.get(w);if(S.__webglInit===void 0)return;let H=w.source,ee=f.get(H);if(ee){let ie=ee[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(w),Object.keys(ee).length===0&&f.delete(H)}n.remove(w)}function M(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let H=w.source,ee=f.get(H);delete ee[S.__cacheKey],o.memory.textures--}function v(w){let S=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ie=0;ie<S.__webglFramebuffer[ee].length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ee][ie]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=w.textures;for(let ee=0,ie=H.length;ee<ie;ee++){let Q=n.get(H[ee]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(H[ee])}n.remove(w)}let O=0;function X(){O=0}function z(){let w=O;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function $(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function j(w,S){let H=n.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){let ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,w,S);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function K(w,S){let H=n.get(w);if(w.version>0&&H.__version!==w.version){J(H,w,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function ne(w,S){let H=n.get(w);if(w.version>0&&H.__version!==w.version){J(H,w,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function Y(w,S){let H=n.get(w);if(w.version>0&&H.__version!==w.version){re(H,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let le={[Yi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},he={[yt]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[go]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},be={[Ku]:i.NEVER,[Ju]:i.ALWAYS,[Yu]:i.LESS,[ph]:i.LEQUAL,[qu]:i.EQUAL,[$u]:i.GEQUAL,[Xu]:i.GREATER,[Zu]:i.NOTEQUAL};function De(w,S){if(S.type===vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===cn||S.magFilter===go||S.magFilter===Ps||S.magFilter===ci||S.minFilter===cn||S.minFilter===go||S.minFilter===Ps||S.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,le[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,le[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,le[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,he[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yt||S.minFilter!==Ps&&S.minFilter!==ci||S.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function je(w,S){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",T));let ee=S.source,ie=f.get(ee);ie===void 0&&(ie={},f.set(ee,ie));let Q=$(S);if(Q!==w.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[Q].usedTimes++;let Ae=ie[w.__cacheKey];Ae!==void 0&&(ie[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(S)),w.__cacheKey=Q,w.__webglTexture=ie[Q].texture}return H}function J(w,S,H){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);let ie=je(w,S),Q=S.source;t.bindTexture(ee,w.__webglTexture,i.TEXTURE0+H);let Ae=n.get(Q);if(Q.version!==Ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);let de=Je.getPrimaries(Je.workingColorSpace),Ee=S.colorSpace===Hn?null:Je.getPrimaries(S.colorSpace),$e=S.colorSpace===Hn||de===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let oe=_(S.image,!1,s.maxTextureSize);oe=rt(S,oe);let _e=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),Ne=b(S.internalFormat,_e,Be,S.colorSpace,S.isVideoTexture);De(ee,S);let xe,Ze=S.mipmaps,Ye=S.isVideoTexture!==!0,ct=Ae.__version===void 0||ie===!0,N=Q.dataReady,ue=I(S,oe);if(S.isDepthTexture)Ne=y(S.format===Xi,S.type),ct&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,Ne,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ne,oe.width,oe.height,0,_e,Be,null));else if(S.isDataTexture)if(Ze.length>0){Ye&&ct&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,Ze[0].width,Ze[0].height);for(let Z=0,te=Ze.length;Z<te;Z++)xe=Ze[Z],Ye?N&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,xe.width,xe.height,_e,Be,xe.data):t.texImage2D(i.TEXTURE_2D,Z,Ne,xe.width,xe.height,0,_e,Be,xe.data);S.generateMipmaps=!1}else Ye?(ct&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,oe.width,oe.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,_e,Be,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ne,oe.width,oe.height,0,_e,Be,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ye&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ne,Ze[0].width,Ze[0].height,oe.depth);for(let Z=0,te=Ze.length;Z<te;Z++)if(xe=Ze[Z],S.format!==rn)if(_e!==null)if(Ye){if(N)if(S.layerUpdates.size>0){let me=Yc(xe.width,xe.height,S.format,S.type);for(let fe of S.layerUpdates){let He=xe.data.subarray(fe*me/xe.data.BYTES_PER_ELEMENT,(fe+1)*me/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,fe,xe.width,xe.height,1,_e,He)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xe.width,xe.height,oe.depth,_e,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ne,xe.width,xe.height,oe.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,xe.width,xe.height,oe.depth,_e,Be,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ne,xe.width,xe.height,oe.depth,0,_e,Be,xe.data)}else{Ye&&ct&&t.texStorage2D(i.TEXTURE_2D,ue,Ne,Ze[0].width,Ze[0].height);for(let Z=0,te=Ze.length;Z<te;Z++)xe=Ze[Z],S.format!==rn?_e!==null?Ye?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,Ne,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?N&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,xe.width,xe.height,_e,Be,xe.data):t.texImage2D(i.TEXTURE_2D,Z,Ne,xe.width,xe.height,0,_e,Be,xe.data)}else if(S.isDataArrayTexture)if(Ye){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ne,oe.width,oe.height,oe.depth),N)if(S.layerUpdates.size>0){let Z=Yc(oe.width,oe.height,S.format,S.type);for(let te of S.layerUpdates){let me=oe.data.subarray(te*Z/oe.data.BYTES_PER_ELEMENT,(te+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,_e,Be,me)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Be,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ne,oe.width,oe.height,oe.depth,0,_e,Be,oe.data);else if(S.isData3DTexture)Ye?(ct&&t.texStorage3D(i.TEXTURE_3D,ue,Ne,oe.width,oe.height,oe.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Be,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ne,oe.width,oe.height,oe.depth,0,_e,Be,oe.data);else if(S.isFramebufferTexture){if(ct)if(Ye)t.texStorage2D(i.TEXTURE_2D,ue,Ne,oe.width,oe.height);else{let Z=oe.width,te=oe.height;for(let me=0;me<ue;me++)t.texImage2D(i.TEXTURE_2D,me,Ne,Z,te,0,_e,Be,null),Z>>=1,te>>=1}}else if(Ze.length>0){if(Ye&&ct){let Z=Le(Ze[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ne,Z.width,Z.height)}for(let Z=0,te=Ze.length;Z<te;Z++)xe=Ze[Z],Ye?N&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,_e,Be,xe):t.texImage2D(i.TEXTURE_2D,Z,Ne,_e,Be,xe);S.generateMipmaps=!1}else if(Ye){if(ct){let Z=Le(oe);t.texStorage2D(i.TEXTURE_2D,ue,Ne,Z.width,Z.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Be,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ne,_e,Be,oe);p(S)&&u(ee),Ae.__version=Q.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function re(w,S,H){if(S.image.length!==6)return;let ee=je(w,S),ie=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);let Q=n.get(ie);if(ie.version!==Q.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);let Ae=Je.getPrimaries(Je.workingColorSpace),de=S.colorSpace===Hn?null:Je.getPrimaries(S.colorSpace),Ee=S.colorSpace===Hn||Ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let $e=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let te=0;te<6;te++)!$e&&!oe?_e[te]=_(S.image[te],!0,s.maxCubemapSize):_e[te]=oe?S.image[te].image:S.image[te],_e[te]=rt(S,_e[te]);let Be=_e[0],Ne=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),Ze=b(S.internalFormat,Ne,xe,S.colorSpace),Ye=S.isVideoTexture!==!0,ct=Q.__version===void 0||ee===!0,N=ie.dataReady,ue=I(S,Be);De(i.TEXTURE_CUBE_MAP,S);let Z;if($e){Ye&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,Be.width,Be.height);for(let te=0;te<6;te++){Z=_e[te].mipmaps;for(let me=0;me<Z.length;me++){let fe=Z[me];S.format!==rn?Ne!==null?Ye?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,0,0,fe.width,fe.height,Ne,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,Ze,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,0,0,fe.width,fe.height,Ne,xe,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me,Ze,fe.width,fe.height,0,Ne,xe,fe.data)}}}else{if(Z=S.mipmaps,Ye&&ct){Z.length>0&&ue++;let te=Le(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Ze,te.width,te.height)}for(let te=0;te<6;te++)if(oe){Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,_e[te].width,_e[te].height,Ne,xe,_e[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ze,_e[te].width,_e[te].height,0,Ne,xe,_e[te].data);for(let me=0;me<Z.length;me++){let He=Z[me].image[te].image;Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,0,0,He.width,He.height,Ne,xe,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,Ze,He.width,He.height,0,Ne,xe,He.data)}}else{Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ne,xe,_e[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ze,Ne,xe,_e[te]);for(let me=0;me<Z.length;me++){let fe=Z[me];Ye?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,0,0,Ne,xe,fe.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,me+1,Ze,Ne,xe,fe.image[te])}}}p(S)&&u(i.TEXTURE_CUBE_MAP),Q.__version=ie.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ge(w,S,H,ee,ie,Q){let Ae=r.convert(H.format,H.colorSpace),de=r.convert(H.type),Ee=b(H.internalFormat,Ae,de,H.colorSpace),$e=n.get(S),oe=n.get(H);if(oe.__renderTarget=S,!$e.__hasExternalTextures){let _e=Math.max(1,S.width>>Q),Be=Math.max(1,S.height>>Q);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,Ee,_e,Be,S.depth,0,Ae,de,null):t.texImage2D(ie,Q,Ee,_e,Be,0,Ae,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ke(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ie,oe.__webglTexture,0,Ue(S)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ie,oe.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(w,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let ee=S.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,Q=y(S.stencilBuffer,ie),Ae=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Ue(S);Ke(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,Q,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,w)}else{let ee=S.textures;for(let ie=0;ie<ee.length;ie++){let Q=ee[ie],Ae=r.convert(Q.format,Q.colorSpace),de=r.convert(Q.type),Ee=b(Q.internalFormat,Ae,de,Q.colorSpace),$e=Ue(S);H&&Ke(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e,Ee,S.width,S.height):Ke(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e,Ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(w,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let ie=ee.__webglTexture,Q=Ue(S);if(S.depthTexture.format===Ui)Ke(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(S.depthTexture.format===Xi)Ke(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Pe(w){let S=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let ee=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=ee}if(w.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Te(S.__webglFramebuffer,w)}else if(H){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),se(S.__webglDepthbuffer[ee],w,!1);else{let ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),se(S.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(w,S,H){let ee=n.get(w);S!==void 0&&ge(ee.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Pe(w)}function st(w){let S=w.texture,H=n.get(w),ee=n.get(S);w.addEventListener("dispose",A);let ie=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)H.__webglFramebuffer[de][Ee]=i.createFramebuffer()}else H.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)H.__webglFramebuffer[de]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let de=0,Ee=ie.length;de<Ee;de++){let $e=n.get(ie[de]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ke(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){let Ee=ie[de];H.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[de]);let $e=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),_e=b(Ee.internalFormat,$e,oe,Ee.colorSpace,w.isXRRenderTarget===!0),Be=Ue(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,_e,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,H.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),se(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)ge(H.__webglFramebuffer[de][Ee],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ee);else ge(H.__webglFramebuffer[de],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(S)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let de=0,Ee=ie.length;de<Ee;de++){let $e=ie[de],oe=n.get($e);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),De(i.TEXTURE_2D,$e),ge(H.__webglFramebuffer,w,$e,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),p($e)&&u(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(de=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),De(de,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)ge(H.__webglFramebuffer[Ee],w,S,i.COLOR_ATTACHMENT0,de,Ee);else ge(H.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,de,0);p(S)&&u(de),t.unbindTexture()}w.depthBuffer&&Pe(w)}function Oe(w){let S=w.textures;for(let H=0,ee=S.length;H<ee;H++){let ie=S[H];if(p(ie)){let Q=g(w),Ae=n.get(ie).__webglTexture;t.bindTexture(Q,Ae),u(Q),t.unbindTexture()}}}let Fe=[],D=[];function _t(w){if(w.samples>0){if(Ke(w)===!1){let S=w.textures,H=w.width,ee=w.height,ie=i.COLOR_BUFFER_BIT,Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(w),de=S.length>1;if(de)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let $e=n.get(S[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$e,0)}i.blitFramebuffer(0,0,H,ee,0,0,H,ee,ie,i.NEAREST),l===!0&&(Fe.length=0,D.length=0,Fe.push(i.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Fe.push(Q),D.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ee]);let $e=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,$e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ue(w){return Math.min(s.maxSamples,w.samples)}function Ke(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ce(w){let S=o.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function rt(w,S){let H=w.colorSpace,ee=w.format,ie=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==es&&H!==Hn&&(Je.getTransfer(H)===ot?(ee!==rn||ie!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=ne,this.setTextureCube=Y,this.rebindTextures=Ie,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ke}function rg(i,e){function t(n,s=Hn){let r,o=Je.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===_s)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===rn)return i.RGBA;if(n===lh)return i.LUMINANCE;if(n===ch)return i.LUMINANCE_ALPHA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===El)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===dr)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===ua||n===da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ha||n===ua)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===Ea||n===_a||n===xa||n===ya||n===ba||n===va||n===Sa||n===Ma||n===Ra||n===Ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===Aa||n===wa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dh||n===Ia||n===Ca||n===La)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qa=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ye=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),u=this._getHandJoint(c,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,E=.005;c.inputState.pinching&&f>m+E?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-E&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(og)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`,Xa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Dt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:ag,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Za=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,E=null,_=new Xa,p=t.getContextAttributes(),u=null,g=null,b=[],y=[],I=new Ve,T=null,A=new Ct;A.viewport=new Et;let L=new Ct;L.viewport=new Et;let M=[A,L],v=new qa,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=b[J];return re===void 0&&(re=new Es,b[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=b[J];return re===void 0&&(re=new Es,b[J]=re),re.getGripSpace()},this.getHand=function(J){let re=b[J];return re===void 0&&(re=new Es,b[J]=re),re.getHandSpace()};function z(J){let re=y.indexOf(J.inputSource);if(re===-1)return;let ge=b[re];ge!==void 0&&(ge.update(J.inputSource,J.frame,c||o),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function $(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let re=y[J];re!==null&&(y[J]=null,b[J].disconnect(re))}O=null,X=null,_.reset(),e.setRenderTarget(u),m=null,f=null,d=null,s=null,g=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let re={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new An(m.framebufferWidth,m.framebufferHeight,{format:rn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let re=null,ge=null,se=null;p.depth&&(se=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=p.stencil?Xi:Ui,ge=p.stencil?qi:hi);let Te={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new An(f.textureWidth,f.textureHeight,{format:rn,type:Tn,depthTexture:new Ar(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(J){for(let re=0;re<J.removed.length;re++){let ge=J.removed[re],se=y.indexOf(ge);se>=0&&(y[se]=null,b[se].disconnect(ge))}for(let re=0;re<J.added.length;re++){let ge=J.added[re],se=y.indexOf(ge);if(se===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=y.length){y.push(ge),se=Pe;break}else if(y[Pe]===null){y[Pe]=ge,se=Pe;break}if(se===-1)break}let Te=b[se];Te&&Te.connect(ge)}}let K=new B,ne=new B;function Y(J,re,ge){K.setFromMatrixPosition(re.matrixWorld),ne.setFromMatrixPosition(ge.matrixWorld);let se=K.distanceTo(ne),Te=re.projectionMatrix.elements,Pe=ge.projectionMatrix.elements,Ie=Te[14]/(Te[10]-1),st=Te[14]/(Te[10]+1),Oe=(Te[9]+1)/Te[5],Fe=(Te[9]-1)/Te[5],D=(Te[8]-1)/Te[0],_t=(Pe[8]+1)/Pe[0],Ue=Ie*D,Ke=Ie*_t,Ce=se/(-D+_t),rt=Ce*-D;if(re.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(rt),J.translateZ(Ce),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Le=Ie+Ce,w=st+Ce,S=Ue-rt,H=Ke+(se-rt),ee=Oe*st/w*Le,ie=Fe*st/w*Le;J.projectionMatrix.makePerspective(S,H,ee,ie,Le,w),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function le(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let re=J.near,ge=J.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),v.near=L.near=A.near=re,v.far=L.far=A.far=ge,(O!==v.near||X!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),O=v.near,X=v.far),A.layers.mask=J.layers.mask|2,L.layers.mask=J.layers.mask|4,v.layers.mask=A.layers.mask|L.layers.mask;let se=J.parent,Te=v.cameras;le(v,se);for(let Pe=0;Pe<Te.length;Pe++)le(Te[Pe],se);Te.length===2?Y(v,A,L):v.projectionMatrix.copy(A.projectionMatrix),he(J,v,se)};function he(J,re,ge){ge===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=xs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let be=null;function De(J,re){if(h=re.getViewerPose(c||o),E=re,h!==null){let ge=h.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let se=!1;ge.length!==v.cameras.length&&(v.cameras.length=0,se=!0);for(let Pe=0;Pe<ge.length;Pe++){let Ie=ge[Pe],st=null;if(m!==null)st=m.getViewport(Ie);else{let Fe=d.getViewSubImage(f,Ie);st=Fe.viewport,Pe===0&&(e.setRenderTargetTextures(g,Fe.colorTexture,f.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(g))}let Oe=M[Pe];Oe===void 0&&(Oe=new Ct,Oe.layers.enable(Pe),Oe.viewport=new Et,M[Pe]=Oe),Oe.matrix.fromArray(Ie.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ie.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(st.x,st.y,st.width,st.height),Pe===0&&(v.matrix.copy(Oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),se===!0&&v.cameras.push(Oe)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){let Pe=d.getDepthInformation(ge[0]);Pe&&Pe.isValid&&Pe.texture&&_.init(e,Pe,s.renderState)}}for(let ge=0;ge<b.length;ge++){let se=y[ge],Te=b[ge];se!==null&&Te!==void 0&&Te.update(se,re,c||o)}be&&be(J,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),E=null}let je=new xh;je.setAnimationLoop(De),this.setAnimationLoop=function(J){be=J},this.dispose=function(){}}},si=new hn,cg=new mt;function hg(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,_h(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,g,b,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(r(p,u),E(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,g,b):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ht&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ht&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let g=e.get(u),b=g.envMap,y=g.envMapRotation;b&&(p.envMap.value=b,si.copy(y),si.x*=-1,si.y*=-1,si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),p.envMapRotation.value.setFromMatrix4(cg.makeRotationFromEuler(si)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,g,b){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*g,p.scale.value=b*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,g){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ht&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=g.texture,p.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function E(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let g=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(g.matrixWorld),p.nearDistance.value=g.shadow.camera.near,p.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ug(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,b){let y=b.program;n.uniformBlockBinding(g,y)}function c(g,b){let y=s[g.id];y===void 0&&(E(g),y=h(g),s[g.id]=y,g.addEventListener("dispose",p));let I=b.program;n.updateUBOMapping(g,I);let T=e.render.frame;r[g.id]!==T&&(f(g),r[g.id]=T)}function h(g){let b=d();g.__bindingPointIndex=b;let y=i.createBuffer(),I=g.__size,T=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let b=s[g.id],y=g.uniforms,I=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=y.length;T<A;T++){let L=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,v=L.length;M<v;M++){let O=L[M];if(m(O,T,M,I)===!0){let X=O.__offset,z=Array.isArray(O.value)?O.value:[O.value],$=0;for(let j=0;j<z.length;j++){let K=z[j],ne=_(K);typeof K=="number"||typeof K=="boolean"?(O.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,X+$,O.__data)):K.isMatrix3?(O.__data[0]=K.elements[0],O.__data[1]=K.elements[1],O.__data[2]=K.elements[2],O.__data[3]=0,O.__data[4]=K.elements[3],O.__data[5]=K.elements[4],O.__data[6]=K.elements[5],O.__data[7]=0,O.__data[8]=K.elements[6],O.__data[9]=K.elements[7],O.__data[10]=K.elements[8],O.__data[11]=0):(K.toArray(O.__data,$),$+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(g,b,y,I){let T=g.value,A=b+"_"+y;if(I[A]===void 0)return typeof T=="number"||typeof T=="boolean"?I[A]=T:I[A]=T.clone(),!0;{let L=I[A];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return I[A]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function E(g){let b=g.uniforms,y=0,I=16;for(let A=0,L=b.length;A<L;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let v=0,O=M.length;v<O;v++){let X=M[v],z=Array.isArray(X.value)?X.value:[X.value];for(let $=0,j=z.length;$<j;$++){let K=z[$],ne=_(K),Y=y%I,le=Y%ne.boundary,he=Y+le;y+=le,he!==0&&I-he<ne.storage&&(y+=I-he),X.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=ne.storage}}}let T=y%I;return T>0&&(y+=I-T),g.__size=y,g.__cache={},this}function _(g){let b={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(b.boundary=4,b.storage=4):g.isVector2?(b.boundary=8,b.storage=8):g.isVector3||g.isColor?(b.boundary=16,b.storage=12):g.isVector4?(b.boundary=16,b.storage=16):g.isMatrix3?(b.boundary=48,b.storage=48):g.isMatrix4?(b.boundary=64,b.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),b}function p(g){let b=g.target;b.removeEventListener("dispose",p);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function u(){for(let g in s)i.deleteBuffer(s[g]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var wr=class{constructor(e={}){let{canvas:t=pd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let E=new Uint32Array(4),_=new Int32Array(4),p=null,u=null,g=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this.toneMapping=zn,this.toneMappingExposure=1;let y=this,I=!1,T=0,A=0,L=null,M=-1,v=null,O=new Et,X=new Et,z=null,$=new We(0),j=0,K=t.width,ne=t.height,Y=1,le=null,he=null,be=new Et(0,0,K,ne),De=new Et(0,0,K,ne),je=!1,J=new ys,re=!1,ge=!1,se=new mt,Te=new mt,Pe=new B,Ie=new Et,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Fe(){return L===null?Y:1}let D=n;function _t(R,k){return t.getContext(R,k)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ul}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),D===null){let k="webgl2";if(D=_t(k,R),D===null)throw _t(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ue,Ke,Ce,rt,Le,w,S,H,ee,ie,Q,Ae,de,Ee,$e,oe,_e,Be,Ne,xe,Ze,Ye,ct,N;function ue(){Ue=new Am(D),Ue.init(),Ye=new rg(D,Ue),Ke=new bm(D,Ue,e,Ye),Ce=new ng(D,Ue),Ke.reverseDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),rt=new Cm(D),Le=new W0,w=new sg(D,Ue,Ce,Le,Ke,Ye,rt),S=new Sm(y),H=new Tm(y),ee=new Nd(D),ct=new xm(D,ee),ie=new wm(D,ee,rt,ct),Q=new Om(D,ie,ee,rt),Ne=new Lm(D,Ke,w),oe=new vm(Le),Ae=new z0(y,S,H,Ue,Ke,ct,oe),de=new hg(y,Le),Ee=new K0,$e=new J0(Ue),Be=new _m(y,S,H,Ce,Q,m,l),_e=new eg(y,Q,Ke),N=new ug(D,rt,Ke,Ce),xe=new ym(D,Ue,rt),Ze=new Im(D,Ue,rt),rt.programs=Ae.programs,y.capabilities=Ke,y.extensions=Ue,y.properties=Le,y.renderLists=Ee,y.shadowMap=_e,y.state=Ce,y.info=rt}ue();let Z=new Za(y,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(K,ne,!1))},this.getSize=function(R){return R.set(K,ne)},this.setSize=function(R,k,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,ne=k,t.width=Math.floor(R*Y),t.height=Math.floor(k*Y),W===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(K*Y,ne*Y).floor()},this.setDrawingBufferSize=function(R,k,W){K=R,ne=k,Y=W,t.width=Math.floor(R*W),t.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(be)},this.setViewport=function(R,k,W,V){R.isVector4?be.set(R.x,R.y,R.z,R.w):be.set(R,k,W,V),Ce.viewport(O.copy(be).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(De)},this.setScissor=function(R,k,W,V){R.isVector4?De.set(R.x,R.y,R.z,R.w):De.set(R,k,W,V),Ce.scissor(X.copy(De).multiplyScalar(Y).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(R){Ce.setScissorTest(je=R)},this.setOpaqueSort=function(R){le=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(R=!0,k=!0,W=!0){let V=0;if(R){let F=!1;if(L!==null){let ae=L.texture.format;F=ae===_l||ae===El||ae===gl}if(F){let ae=L.texture.type,pe=ae===Tn||ae===hi||ae===_s||ae===qi||ae===pl||ae===ml,Se=Be.getClearColor(),Me=Be.getClearAlpha(),ke=Se.r,Ge=Se.g,Re=Se.b;pe?(E[0]=ke,E[1]=Ge,E[2]=Re,E[3]=Me,D.clearBufferuiv(D.COLOR,0,E)):(_[0]=ke,_[1]=Ge,_[2]=Re,_[3]=Me,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}k&&(V|=D.DEPTH_BUFFER_BIT),W&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ee.dispose(),$e.dispose(),Le.dispose(),S.dispose(),H.dispose(),Q.dispose(),ct.dispose(),N.dispose(),Ae.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ul),Z.removeEventListener("sessionend",Hl),jn.stop()};function te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=rt.autoReset,k=_e.enabled,W=_e.autoUpdate,V=_e.needsUpdate,F=_e.type;ue(),rt.autoReset=R,_e.enabled=k,_e.autoUpdate=W,_e.needsUpdate=V,_e.type=F}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function He(R){let k=R.target;k.removeEventListener("dispose",He),gt(k)}function gt(R){At(R),Le.remove(R)}function At(R){let k=Le.get(R).programs;k!==void 0&&(k.forEach(function(W){Ae.releaseProgram(W)}),R.isShaderMaterial&&Ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,V,F,ae){k===null&&(k=st);let pe=F.isMesh&&F.matrixWorld.determinant()<0,Se=ou(R,k,W,V,F);Ce.setMaterial(V,pe);let Me=W.index,ke=1;if(V.wireframe===!0){if(Me=ie.getWireframeAttribute(W),Me===void 0)return;ke=2}let Ge=W.drawRange,Re=W.attributes.position,Qe=Ge.start*ke,ht=(Ge.start+Ge.count)*ke;ae!==null&&(Qe=Math.max(Qe,ae.start*ke),ht=Math.min(ht,(ae.start+ae.count)*ke)),Me!==null?(Qe=Math.max(Qe,0),ht=Math.min(ht,Me.count)):Re!=null&&(Qe=Math.max(Qe,0),ht=Math.min(ht,Re.count));let dt=ht-Qe;if(dt<0||dt===1/0)return;ct.setup(F,V,Se,W,Me);let Ut,et=xe;if(Me!==null&&(Ut=ee.get(Me),et=Ze,et.setIndex(Ut)),F.isMesh)V.wireframe===!0?(Ce.setLineWidth(V.wireframeLinewidth*Fe()),et.setMode(D.LINES)):et.setMode(D.TRIANGLES);else if(F.isLine){let we=V.linewidth;we===void 0&&(we=1),Ce.setLineWidth(we*Fe()),F.isLineSegments?et.setMode(D.LINES):F.isLineLoop?et.setMode(D.LINE_LOOP):et.setMode(D.LINE_STRIP)}else F.isPoints?et.setMode(D.POINTS):F.isSprite&&et.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)et.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))et.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let we=F._multiDrawStarts,fn=F._multiDrawCounts,tt=F._multiDrawCount,jt=Me?ee.get(Me).bytesPerElement:1,_i=Le.get(V).currentProgram.getUniforms();for(let zt=0;zt<tt;zt++)_i.setValue(D,"_gl_DrawID",zt),et.render(we[zt]/jt,fn[zt])}else if(F.isInstancedMesh)et.renderInstances(Qe,dt,F.count);else if(W.isInstancedBufferGeometry){let we=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fn=Math.min(W.instanceCount,we);et.renderInstances(Qe,dt,fn)}else et.render(Qe,dt)};function nt(R,k,W){R.transparent===!0&&R.side===nn&&R.forceSinglePass===!1?(R.side=Ht,R.needsUpdate=!0,Os(R,k,W),R.side=Wn,R.needsUpdate=!0,Os(R,k,W),R.side=nn):Os(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),u=$e.get(W),u.init(k),b.push(u),W.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),R!==W&&R.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let V=new Set;return R.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ae=F.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){let Se=ae[pe];nt(Se,W,F),V.add(Se)}else nt(ae,W,F),V.add(ae)}),b.pop(),u=null,V},this.compileAsync=function(R,k,W=null){let V=this.compile(R,k,W);return new Promise(F=>{function ae(){if(V.forEach(function(pe){Le.get(pe).currentProgram.isReady()&&V.delete(pe)}),V.size===0){F(R);return}setTimeout(ae,10)}Ue.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Jt=null;function dn(R){Jt&&Jt(R)}function Ul(){jn.stop()}function Hl(){jn.start()}let jn=new xh;jn.setAnimationLoop(dn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(R){Jt=R,Z.setAnimationLoop(R),R===null?jn.stop():jn.start()},Z.addEventListener("sessionstart",Ul),Z.addEventListener("sessionend",Hl),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,k,L),u=$e.get(R,b.length),u.init(k),b.push(u),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),J.setFromProjectionMatrix(Te),ge=this.localClippingEnabled,re=oe.init(this.clippingPlanes,ge),p=Ee.get(R,g.length),p.init(),g.push(p),Z.enabled===!0&&Z.isPresenting===!0){let ae=y.xr.getDepthSensingMesh();ae!==null&&mo(ae,k,-1/0,y.sortObjects)}mo(R,k,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(le,he),Oe=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Oe&&Be.addToRenderList(p,R),this.info.render.frame++,re===!0&&oe.beginShadows();let W=u.state.shadowsArray;_e.render(W,R,k),re===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=p.opaque,F=p.transmissive;if(u.setupLights(),k.isArrayCamera){let ae=k.cameras;if(F.length>0)for(let pe=0,Se=ae.length;pe<Se;pe++){let Me=ae[pe];zl(V,F,R,Me)}Oe&&Be.render(R);for(let pe=0,Se=ae.length;pe<Se;pe++){let Me=ae[pe];Gl(p,R,Me,Me.viewport)}}else F.length>0&&zl(V,F,R,k),Oe&&Be.render(R),Gl(p,R,k);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(y,R,k),ct.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(u=b[b.length-1],re===!0&&oe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?p=g[g.length-1]:p=null};function mo(R,k,W,V){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){V&&Ie.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);let pe=Q.update(R),Se=R.material;Se.visible&&p.push(R,pe,Se,W,Ie.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){let pe=Q.update(R),Se=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ie.copy(R.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ie.copy(pe.boundingSphere.center)),Ie.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(Se)){let Me=pe.groups;for(let ke=0,Ge=Me.length;ke<Ge;ke++){let Re=Me[ke],Qe=Se[Re.materialIndex];Qe&&Qe.visible&&p.push(R,pe,Qe,W,Ie.z,Re)}}else Se.visible&&p.push(R,pe,Se,W,Ie.z,null)}}let ae=R.children;for(let pe=0,Se=ae.length;pe<Se;pe++)mo(ae[pe],k,W,V)}function Gl(R,k,W,V){let F=R.opaque,ae=R.transmissive,pe=R.transparent;u.setupLightsView(W),re===!0&&oe.setGlobalState(y.clippingPlanes,W),V&&Ce.viewport(O.copy(V)),F.length>0&&Ls(F,k,W),ae.length>0&&Ls(ae,k,W),pe.length>0&&Ls(pe,k,W),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function zl(R,k,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new An(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Ms:Tn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let ae=u.state.transmissionRenderTarget[V.id],pe=V.viewport||O;ae.setSize(pe.z,pe.w);let Se=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor($),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Oe&&Be.render(W);let Me=y.toneMapping;y.toneMapping=zn;let ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),re===!0&&oe.setGlobalState(y.clippingPlanes,V),Ls(R,W,V),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Re=0,Qe=k.length;Re<Qe;Re++){let ht=k[Re],dt=ht.object,Ut=ht.geometry,et=ht.material,we=ht.group;if(et.side===nn&&dt.layers.test(V.layers)){let fn=et.side;et.side=Ht,et.needsUpdate=!0,Wl(dt,W,V,Ut,et,we),et.side=fn,et.needsUpdate=!0,Ge=!0}}Ge===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}y.setRenderTarget(Se),y.setClearColor($,j),ke!==void 0&&(V.viewport=ke),y.toneMapping=Me}function Ls(R,k,W){let V=k.isScene===!0?k.overrideMaterial:null;for(let F=0,ae=R.length;F<ae;F++){let pe=R[F],Se=pe.object,Me=pe.geometry,ke=V===null?pe.material:V,Ge=pe.group;Se.layers.test(W.layers)&&Wl(Se,k,W,Me,ke,Ge)}}function Wl(R,k,W,V,F,ae){R.onBeforeRender(y,k,W,V,F,ae),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),F.onBeforeRender(y,k,W,V,R,ae),F.transparent===!0&&F.side===nn&&F.forceSinglePass===!1?(F.side=Ht,F.needsUpdate=!0,y.renderBufferDirect(W,k,V,F,R,ae),F.side=Wn,F.needsUpdate=!0,y.renderBufferDirect(W,k,V,F,R,ae),F.side=nn):y.renderBufferDirect(W,k,V,F,R,ae),R.onAfterRender(y,k,W,V,F,ae)}function Os(R,k,W){k.isScene!==!0&&(k=st);let V=Le.get(R),F=u.state.lights,ae=u.state.shadowsArray,pe=F.state.version,Se=Ae.getParameters(R,F.state,ae,k,W),Me=Ae.getProgramCacheKey(Se),ke=V.programs;V.environment=R.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(R.isMeshStandardMaterial?H:S).get(R.envMap||V.environment),V.envMapRotation=V.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",He),ke=new Map,V.programs=ke);let Ge=ke.get(Me);if(Ge!==void 0){if(V.currentProgram===Ge&&V.lightsStateVersion===pe)return Kl(R,Se),Ge}else Se.uniforms=Ae.getUniforms(R),R.onBeforeCompile(Se,y),Ge=Ae.acquireProgram(Se,Me),ke.set(Me,Ge),V.uniforms=Se.uniforms;let Re=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Re.clippingPlanes=oe.uniform),Kl(R,Se),V.needsLights=lu(R),V.lightsStateVersion=pe,V.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.directionalShadowMap.value=F.state.directionalShadowMap,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotShadowMap.value=F.state.spotShadowMap,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMap.value=F.state.pointShadowMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ge,V.uniformsList=null,Ge}function Vl(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=zi.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function Kl(R,k){let W=Le.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function ou(R,k,W,V,F){k.isScene!==!0&&(k=st),w.resetTextureUnits();let ae=k.fog,pe=V.isMeshStandardMaterial?k.environment:null,Se=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:es,Me=(V.isMeshStandardMaterial?H:S).get(V.envMap||pe),ke=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!W.morphAttributes.position,Qe=!!W.morphAttributes.normal,ht=!!W.morphAttributes.color,dt=zn;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(dt=y.toneMapping);let Ut=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,et=Ut!==void 0?Ut.length:0,we=Le.get(V),fn=u.state.lights;if(re===!0&&(ge===!0||R!==v)){let Xt=R===v&&V.id===M;oe.setState(V,R,Xt)}let tt=!1;V.version===we.__version?(we.needsLights&&we.lightsStateVersion!==fn.state.version||we.outputColorSpace!==Se||F.isBatchedMesh&&we.batching===!1||!F.isBatchedMesh&&we.batching===!0||F.isBatchedMesh&&we.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&we.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&we.instancing===!1||!F.isInstancedMesh&&we.instancing===!0||F.isSkinnedMesh&&we.skinning===!1||!F.isSkinnedMesh&&we.skinning===!0||F.isInstancedMesh&&we.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&we.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&we.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&we.instancingMorph===!1&&F.morphTexture!==null||we.envMap!==Me||V.fog===!0&&we.fog!==ae||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==oe.numPlanes||we.numIntersection!==oe.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==Ge||we.morphTargets!==Re||we.morphNormals!==Qe||we.morphColors!==ht||we.toneMapping!==dt||we.morphTargetsCount!==et)&&(tt=!0):(tt=!0,we.__version=V.version);let jt=we.currentProgram;tt===!0&&(jt=Os(V,k,F));let _i=!1,zt=!1,ss=!1,ft=jt.getUniforms(),an=we.uniforms;if(Ce.useProgram(jt.program)&&(_i=!0,zt=!0,ss=!0),V.id!==M&&(M=V.id,zt=!0),_i||v!==R){Ce.buffers.depth.getReversed()?(se.copy(R.projectionMatrix),gd(se),Ed(se),ft.setValue(D,"projectionMatrix",se)):ft.setValue(D,"projectionMatrix",R.projectionMatrix),ft.setValue(D,"viewMatrix",R.matrixWorldInverse);let On=ft.map.cameraPosition;On!==void 0&&On.setValue(D,Pe.setFromMatrixPosition(R.matrixWorld)),Ke.logarithmicDepthBuffer&&ft.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ft.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,zt=!0,ss=!0)}if(F.isSkinnedMesh){ft.setOptional(D,F,"bindMatrix"),ft.setOptional(D,F,"bindMatrixInverse");let Xt=F.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ft.setValue(D,"boneTexture",Xt.boneTexture,w))}F.isBatchedMesh&&(ft.setOptional(D,F,"batchingTexture"),ft.setValue(D,"batchingTexture",F._matricesTexture,w),ft.setOptional(D,F,"batchingIdTexture"),ft.setValue(D,"batchingIdTexture",F._indirectTexture,w),ft.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&ft.setValue(D,"batchingColorTexture",F._colorsTexture,w));let rs=W.morphAttributes;if((rs.position!==void 0||rs.normal!==void 0||rs.color!==void 0)&&Ne.update(F,W,jt),(zt||we.receiveShadow!==F.receiveShadow)&&(we.receiveShadow=F.receiveShadow,ft.setValue(D,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(an.envMap.value=Me,an.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(an.envMapIntensity.value=k.environmentIntensity),zt&&(ft.setValue(D,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&au(an,ss),ae&&V.fog===!0&&de.refreshFogUniforms(an,ae),de.refreshMaterialUniforms(an,V,Y,ne,u.state.transmissionRenderTarget[R.id]),zi.upload(D,Vl(we),an,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(zi.upload(D,Vl(we),an,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ft.setValue(D,"center",F.center),ft.setValue(D,"modelViewMatrix",F.modelViewMatrix),ft.setValue(D,"normalMatrix",F.normalMatrix),ft.setValue(D,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Xt=V.uniformsGroups;for(let On=0,Pn=Xt.length;On<Pn;On++){let Yl=Xt[On];N.update(Yl,jt),N.bind(Yl,jt)}}return jt}function au(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function lu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,k,W){Le.get(R.texture).__webglTexture=k,Le.get(R.depthTexture).__webglTexture=W;let V=Le.get(R);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=W===void 0,V.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,k){let W=Le.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,W=0){L=R,T=k,A=W;let V=!0,F=null,ae=!1,pe=!1;if(R){let Me=Le.get(R);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)w.setupRenderTarget(R);else if(Me.__hasExternalTextures)w.rebindTextures(R,Le.get(R.texture).__webglTexture,Le.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Re=R.depthTexture;if(Me.__boundDepthTexture!==Re){if(Re!==null&&Le.has(Re)&&(R.width!==Re.image.width||R.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(R)}}let ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(pe=!0);let Ge=Le.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?F=Ge[k][W]:F=Ge[k],ae=!0):R.samples>0&&w.useMultisampledRTT(R)===!1?F=Le.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[W]:F=Ge,O.copy(R.viewport),X.copy(R.scissor),z=R.scissorTest}else O.copy(be).multiplyScalar(Y).floor(),X.copy(De).multiplyScalar(Y).floor(),z=je;if(Ce.bindFramebuffer(D.FRAMEBUFFER,F)&&V&&Ce.drawBuffers(R,F),Ce.viewport(O),Ce.scissor(X),Ce.setScissorTest(z),ae){let Me=Le.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,W)}else if(pe){let Me=Le.get(R.texture),ke=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.__webglTexture,W||0,ke)}M=-1},this.readRenderTargetPixels=function(R,k,W,V,F,ae,pe){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){Ce.bindFramebuffer(D.FRAMEBUFFER,Se);try{let Me=R.texture,ke=Me.format,Ge=Me.type;if(!Ke.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-V&&W>=0&&W<=R.height-F&&D.readPixels(k,W,V,F,Ye.convert(ke),Ye.convert(Ge),ae)}finally{let Me=L!==null?Le.get(L).__webglFramebuffer:null;Ce.bindFramebuffer(D.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(R,k,W,V,F,ae,pe){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Le.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&pe!==void 0&&(Se=Se[pe]),Se){let Me=R.texture,ke=Me.format,Ge=Me.type;if(!Ke.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=R.width-V&&W>=0&&W<=R.height-F){Ce.bindFramebuffer(D.FRAMEBUFFER,Se);let Re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.bufferData(D.PIXEL_PACK_BUFFER,ae.byteLength,D.STREAM_READ),D.readPixels(k,W,V,F,Ye.convert(ke),Ye.convert(Ge),0);let Qe=L!==null?Le.get(L).__webglFramebuffer:null;Ce.bindFramebuffer(D.FRAMEBUFFER,Qe);let ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await md(D,ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ae),D.deleteBuffer(Re),D.deleteSync(ht),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,k=null,W=0){R.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,R=arguments[1]);let V=Math.pow(2,-W),F=Math.floor(R.image.width*V),ae=Math.floor(R.image.height*V),pe=k!==null?k.x:0,Se=k!==null?k.y:0;w.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,pe,Se,F,ae),Ce.unbindTexture()},this.copyTextureToTexture=function(R,k,W=null,V=null,F=0){R.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1],k=arguments[2],F=arguments[3]||0,W=null);let ae,pe,Se,Me,ke,Ge,Re,Qe,ht,dt=R.isCompressedTexture?R.mipmaps[F]:R.image;W!==null?(ae=W.max.x-W.min.x,pe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Me=W.min.x,ke=W.min.y,Ge=W.isBox3?W.min.z:0):(ae=dt.width,pe=dt.height,Se=dt.depth||1,Me=0,ke=0,Ge=0),V!==null?(Re=V.x,Qe=V.y,ht=V.z):(Re=0,Qe=0,ht=0);let Ut=Ye.convert(k.format),et=Ye.convert(k.type),we;k.isData3DTexture?(w.setTexture3D(k,0),we=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(w.setTexture2DArray(k,0),we=D.TEXTURE_2D_ARRAY):(w.setTexture2D(k,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let fn=D.getParameter(D.UNPACK_ROW_LENGTH),tt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),jt=D.getParameter(D.UNPACK_SKIP_PIXELS),_i=D.getParameter(D.UNPACK_SKIP_ROWS),zt=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Me),D.pixelStorei(D.UNPACK_SKIP_ROWS,ke),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ge);let ss=R.isDataArrayTexture||R.isData3DTexture,ft=k.isDataArrayTexture||k.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let an=Le.get(R),rs=Le.get(k),Xt=Le.get(an.__renderTarget),On=Le.get(rs.__renderTarget);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Pn=0;Pn<Se;Pn++)ss&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(R).__webglTexture,F,Ge+Pn),R.isDepthTexture?(ft&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(k).__webglTexture,F,ht+Pn),D.blitFramebuffer(Me,ke,ae,pe,Re,Qe,ae,pe,D.DEPTH_BUFFER_BIT,D.NEAREST)):ft?D.copyTexSubImage3D(we,F,Re,Qe,ht+Pn,Me,ke,ae,pe):D.copyTexSubImage2D(we,F,Re,Qe,ht+Pn,Me,ke,ae,pe);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ft?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(we,F,Re,Qe,ht,ae,pe,Se,Ut,et,dt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(we,F,Re,Qe,ht,ae,pe,Se,Ut,dt.data):D.texSubImage3D(we,F,Re,Qe,ht,ae,pe,Se,Ut,et,dt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,F,Re,Qe,ae,pe,Ut,et,dt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,F,Re,Qe,dt.width,dt.height,Ut,dt.data):D.texSubImage2D(D.TEXTURE_2D,F,Re,Qe,ae,pe,Ut,et,dt);D.pixelStorei(D.UNPACK_ROW_LENGTH,fn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,tt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,_i),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt),F===0&&k.generateMipmaps&&D.generateMipmap(we),Ce.unbindTexture()},this.copyTextureToTexture3D=function(R,k,W=null,V=null,F=0){return R.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,V=arguments[1]||null,R=arguments[2],k=arguments[3],F=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,k,W,V,F)},this.initRenderTarget=function(R){Le.get(R).__webglFramebuffer===void 0&&w.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?w.setTextureCube(R,0):R.isData3DTexture?w.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?w.setTexture2DArray(R,0):w.setTexture2D(R,0),Ce.unbindTexture()},this.resetState=function(){T=0,A=0,L=null,Ce.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}};var ji=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$a=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new B,Ir=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),s=it(s,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},In=class extends wn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pi,hs=new B,Bi=new B,Di=new B,Ni=new Ve,us=new Ve,Mh=new mt,er=new B,ds=new B,tr=new B,qc=new Ve,Vo=new Ve,Xc=new Ve,Cn=class extends Lt{constructor(e=new In){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(t,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new Ir(n,3,0,!1)),Pi.setAttribute("uv",new Ir(n,2,3,!1))}this.geometry=Pi,this.material=e,this.center=new Ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bi.setFromMatrixScale(this.matrixWorld),Mh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bi.multiplyScalar(-Di.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;nr(er.set(-.5,-.5,0),Di,o,Bi,s,r),nr(ds.set(.5,-.5,0),Di,o,Bi,s,r),nr(tr.set(.5,.5,0),Di,o,Bi,s,r),qc.set(0,0),Vo.set(1,0),Xc.set(1,1);let a=e.ray.intersectTriangle(er,ds,tr,!1,hs);if(a===null&&(nr(ds.set(-.5,.5,0),Di,o,Bi,s,r),Vo.set(0,1),a=e.ray.intersectTriangle(er,tr,ds,!1,hs),a===null))return;let l=e.ray.origin.distanceTo(hs);l<e.near||l>e.far||t.push({distance:l,point:hs.clone(),uv:bn.getInterpolation(hs,er,ds,tr,qc,Vo,Xc,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function nr(i,e,t,n,s,r){Ni.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(us.x=r*Ni.x-s*Ni.y,us.y=s*Ni.x+r*Ni.y):us.copy(Ni),i.copy(e),i.x+=us.x,i.y+=us.y,i.applyMatrix4(Mh)}var Ln=class extends wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cr=new B,Lr=new B,Zc=new mt,fs=new xr,ir=new Zi,Ko=new B,$c=new B,Ja=class extends Lt{constructor(e=new Rt,t=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Cr.fromBufferAttribute(t,s-1),Lr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Cr.distanceTo(Lr);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,e.ray.intersectsSphere(ir)===!1)return;Zc.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Zc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),E=Math.min(h.count,o.start+o.count);for(let _=m,p=E-1;_<p;_+=c){let u=h.getX(_),g=h.getX(_+1),b=sr(this,e,fs,l,u,g);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(E-1),p=h.getX(m),u=sr(this,e,fs,l,_,p);u&&t.push(u)}}else{let m=Math.max(0,o.start),E=Math.min(f.count,o.start+o.count);for(let _=m,p=E-1;_<p;_+=c){let u=sr(this,e,fs,l,_,_+1);u&&t.push(u)}if(this.isLineLoop){let _=sr(this,e,fs,l,E-1,m);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sr(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Cr.fromBufferAttribute(o,s),Lr.fromBufferAttribute(o,r),t.distanceSqToSegment(Cr,Lr,Ko,$c)>n)return;Ko.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ko);if(!(l<e.near||l>e.far))return{distance:l,point:$c.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Jc=new B,jc=new B,Yn=class extends Ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Jc.fromBufferAttribute(t,s),jc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jc.distanceTo(jc);e.setAttribute("lineDistance",new at(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gt=class extends Dt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new B,h=new Ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ja=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let b=new B,y=new B,I=new B;for(let T=0;T<t.length;T+=3)m(t[T+0],b),m(t[T+1],y),m(t[T+2],I),l(b,y,I,g)}function l(g,b,y,I){let T=I+1,A=[];for(let L=0;L<=T;L++){A[L]=[];let M=g.clone().lerp(y,L/T),v=b.clone().lerp(y,L/T),O=T-L;for(let X=0;X<=O;X++)X===0&&L===T?A[L][X]=M:A[L][X]=M.clone().lerp(v,X/O)}for(let L=0;L<T;L++)for(let M=0;M<2*(T-L)-1;M++){let v=Math.floor(M/2);M%2===0?(f(A[L][v+1]),f(A[L+1][v]),f(A[L][v])):(f(A[L][v+1]),f(A[L+1][v+1]),f(A[L+1][v]))}}function c(g){let b=new B;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(g),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let g=new B;for(let b=0;b<r.length;b+=3){g.x=r[b+0],g.y=r[b+1],g.z=r[b+2];let y=p(g)/2/Math.PI+.5,I=u(g)/Math.PI+.5;o.push(y,1-I)}E(),d()}function d(){for(let g=0;g<o.length;g+=6){let b=o[g+0],y=o[g+2],I=o[g+4],T=Math.max(b,y,I),A=Math.min(b,y,I);T>.9&&A<.1&&(b<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),I<.2&&(o[g+4]+=1))}}function f(g){r.push(g.x,g.y,g.z)}function m(g,b){let y=g*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function E(){let g=new B,b=new B,y=new B,I=new B,T=new Ve,A=new Ve,L=new Ve;for(let M=0,v=0;M<r.length;M+=9,v+=6){g.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),T.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),I.copy(g).add(b).add(y).divideScalar(3);let O=p(I);_(T,v+0,g,O),_(A,v+2,b,O),_(L,v+4,y,O)}}function _(g,b,y,I){I<0&&g.x===1&&(o[b]=g.x-1),y.x===0&&y.z===0&&(o[b]=I/2/Math.PI+.5)}function p(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var rr=new B,or=new B,Yo=new B,ar=new bn,qn=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Hi*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},m=[];for(let E=0;E<l;E+=3){o?(c[0]=o.getX(E),c[1]=o.getX(E+1),c[2]=o.getX(E+2)):(c[0]=E,c[1]=E+1,c[2]=E+2);let{a:_,b:p,c:u}=ar;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),u.fromBufferAttribute(a,c[2]),ar.getNormal(Yo),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let g=0;g<3;g++){let b=(g+1)%3,y=d[g],I=d[b],T=ar[h[g]],A=ar[h[b]],L=`${y}_${I}`,M=`${I}_${y}`;M in f&&f[M]?(Yo.dot(f[M].normal)<=r&&(m.push(T.x,T.y,T.z),m.push(A.x,A.y,A.z)),f[M]=null):L in f||(f[L]={index0:c[g],index1:c[b],normal:Yo.clone()})}}for(let E in f)if(f[E]){let{index0:_,index1:p}=f[E];rr.fromBufferAttribute(a,_),or.fromBufferAttribute(a,p),m.push(rr.x,rr.y,rr.z),m.push(or.x,or.y,or.z)}this.setAttribute("position",new at(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var di=class i extends ja{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ve=class extends wn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function lr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qa=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jl:r=e,a=2*t-n;break;case Ql:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jl:o=e,l=2*n-t;break;case Ql:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,E=(n-t)/(s-t),_=E*E,p=_*E,u=-f*p+2*f*_-f*E,g=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*E+1,b=(-1-m)*p+(1.5+m)*_+.5*E,y=m*p-m*_;for(let I=0;I!==a;++I)r[I]=u*o[h+I]+g*o[c+I]+b*o[l+I]+y*o[d+I];return r}},el=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},tl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&dg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let E=0;E!==n;++E){let _=t[d+E];if(_!==t[f+E]||_!==t[m+E]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Oa;var fi=class extends on{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=pr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends on{};nl.prototype.ValueTypeName="color";var il=class extends on{};il.prototype.ValueTypeName="number";var sl=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pr=class extends on{InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends on{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=pr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends on{};rl.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],E=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return E}return null}}},fg=new ol,al=class{constructor(e){this.manager=e!==void 0?e:fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var qo=new mt,Qc=new B,eh=new B,ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qc),eh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eh),t.updateMatrixWorld(),qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var cl=class extends ll{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new cl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ss=class extends Br{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var bl="\\[\\]\\.:\\/",pg=new RegExp("["+bl+"]","g"),vl="[^"+bl+"]",mg="[^"+bl.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",vl),Eg=/(WCOD+)?/.source.replace("WCOD",mg),_g=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),yg=new RegExp("^"+gg+Eg+_g+xg+"$"),bg=["material","materials","bones","map"],hl=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=hl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);var P={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87,FIRE:88},Fr={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.GRASS_TOP,P.GRASS_SIDE,P.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.DIRT,P.DIRT,P.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.STONE,P.STONE,P.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.COBBLESTONE,P.COBBLESTONE,P.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.STONE_BRICK,P.STONE_BRICK,P.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.OAK_LOG_TOP,P.OAK_LOG_SIDE,P.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.OAK_PLANKS,P.OAK_PLANKS,P.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.LEAVES,P.LEAVES,P.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.SAND,P.SAND,P.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[P.WATER,P.WATER,P.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[P.GLASS,P.GLASS,P.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.BRICK,P.BRICK,P.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.GOLD,P.GOLD,P.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.DIAMOND,P.DIAMOND,P.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.EMERALD_SAFE,P.EMERALD_SAFE,P.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.LAVA,P.LAVA,P.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[P.SLIME,P.SLIME,P.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.GLOWSTONE,P.GLOWSTONE,P.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.OAK_PLANKS,P.BOOKSHELF,P.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.TNT_TOP,P.TNT_SIDE,P.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PITCH_LIGHT,P.GRASS_SIDE,P.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PITCH_DARK,P.GRASS_SIDE,P.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PITCH_LINE,P.GRASS_SIDE,P.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[P.GOAL_NET,P.GOAL_NET,P.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.LEEDS_WHITE,P.LEEDS_WHITE,P.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.LEEDS_BLUE,P.LEEDS_BLUE,P.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.LEEDS_YELLOW,P.LEEDS_YELLOW,P.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.LEEDS_YELLOW,P.LEEDS_CREST,P.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.GOLD,P.HARVEY_9,P.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[P.LEGO_RED_TOP,P.LEGO_RED_SIDE,P.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[P.LEGO_BLUE_TOP,P.LEGO_BLUE_SIDE,P.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[P.LEGO_YELLOW_TOP,P.LEGO_YELLOW_SIDE,P.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[P.LEGO_GREEN_TOP,P.LEGO_GREEN_SIDE,P.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[P.LEGO_ORANGE_TOP,P.LEGO_ORANGE_SIDE,P.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[P.LEGO_WHITE_TOP,P.LEGO_WHITE_SIDE,P.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[P.LEGO_PURPLE_TOP,P.LEGO_PURPLE_SIDE,P.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[P.BEDROCK,P.BEDROCK,P.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.FLOWER_GRASS_TOP,P.GRASS_SIDE,P.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PEARL_MARBLE,P.PEARL_MARBLE,P.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.CASTLE_PINK_BRICK,P.CASTLE_PINK_BRICK,P.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.ROSE_QUARTZ,P.ROSE_QUARTZ,P.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.LAVENDER_BLOCK,P.LAVENDER_BLOCK,P.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.MAGENTA_SPIRE,P.MAGENTA_SPIRE,P.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.ROYAL_CARPET,P.ROYAL_CARPET,P.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.GOLD,P.ROSIE_CROWN,P.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[P.PINK_GLASS,P.PINK_GLASS,P.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PURE_SNOW,P.SNOW_GRASS_SIDE,P.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PURE_SNOW,P.PURE_SNOW,P.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PACKED_ICE,P.PACKED_ICE,P.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.FROZEN_CRYSTAL_ICE,P.FROZEN_CRYSTAL_ICE,P.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.AURORA_GLOW,P.AURORA_GLOW,P.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.FROST_BRICK,P.FROST_BRICK,P.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.PURE_SNOW,P.SNOWMAN_FACE,P.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.BIRCH_TOP,P.BIRCH_SIDE,P.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.CHERRY_BLOSSOM,P.CHERRY_BLOSSOM,P.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[P.CLOUD_BOUNCE,P.CLOUD_BOUNCE,P.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.RAINBOW_PRISM,P.RAINBOW_PRISM,P.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[P.BRICK_PINK_TOP,P.BRICK_PINK_SIDE,P.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[P.BRICK_SKY_TOP,P.BRICK_SKY_SIDE,P.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[P.BRICK_MINT_TOP,P.BRICK_MINT_SIDE,P.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[P.PORTAL_ROSIE,P.PORTAL_ROSIE,P.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[P.PORTAL_HARVEY,P.PORTAL_HARVEY,P.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[P.DEEPSLATE,P.DEEPSLATE,P.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[P.OBSIDIAN,P.OBSIDIAN,P.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[P.COAL_ORE,P.COAL_ORE,P.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[P.DEEP_GOLD_ORE,P.DEEP_GOLD_ORE,P.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[P.EMERALD_ORE,P.EMERALD_ORE,P.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[P.DEEP_DIAMOND_ORE,P.DEEP_DIAMOND_ORE,P.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[P.DINO_FOSSIL,P.DINO_FOSSIL,P.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[P.IRON_ORE,P.IRON_ORE,P.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[P.CANDY_CANE,P.CANDY_CANE,P.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[P.PINE_NEEDLES,P.PINE_NEEDLES,P.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[P.XMAS_PRESENT,P.XMAS_PRESENT,P.XMAS_PRESENT]},75:{id:75,name:"Tree Flame",category:"nature",sound:"grass",solid:!1,opaque:!1,cutout:!0,emissive:!0,breakable:!0,inInventory:!1,tiles:[P.FIRE,P.FIRE,P.FIRE]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[P.PORTAL_XMAS,P.PORTAL_XMAS,P.PORTAL_XMAS]}};var Xn=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],Ur=i=>i===6||i===8||i===54||i===55||i===72,Rs=i=>i===10||i===16,Ts=class{constructor(e,t,n,s){this.world=e;this.width=t;this.depth=n;this.minY=s;C(this,"active",new Set);C(this,"levels",new Map)}hasActive(){return this.active.size>0}snapshot(){return{active:[...this.active],levels:[...this.levels]}}restore(e){let t=n=>Number.isInteger(n)&&n>=0&&n<this.world.data.length;this.active=new Set(e.active.filter(t)),this.levels=new Map(e.levels.filter(n=>Array.isArray(n)&&t(n[0])&&Number.isInteger(n[1])&&n[1]>=1&&n[1]<=6))}clear(){this.active.clear(),this.levels.clear()}coords(e){let t=this.width*this.depth,n=Math.floor(e/t),s=Math.floor(e%t/this.width);return[e%this.width,n+this.minY,s]}wake(e,t,n){if(!this.world.inBounds(e,t,n))return;let s=this.world.getBlock(e,t,n);(Rs(s)||s===9||s===75||Ur(s))&&this.active.add(this.world.index(e,t,n))}changed(e,t,n,s){let r=this.world.index(e,t,n);Rs(s)?this.levels.has(r)||this.levels.set(r,s===10?6:4):this.levels.delete(r),this.active.delete(r),this.wake(e,t,n);for(let[o,a,l]of Xn)this.wake(e+o,t+a,n+l);for(let[o,a,l]of Xn){let c=e+o,h=t+a,d=n+l;if(Ur(this.world.getBlock(c,h,d)))for(let[f,m,E]of Xn)this.wake(c+f,h+m,d+E)}}step(e){let t=this.world,n=0,s=(l,c,h,d)=>{t.setBlock(l,c,h,d,!0)&&(n++,e?.(l,c,h,d))},r=(l,c,h,d)=>Xn.some(([f,m,E])=>d(t.getBlock(l+f,c+m,h+E))),o=(l,c,h)=>Ur(t.getBlock(l,c,h))&&r(l,c,h,d=>d===16),a=[];for(let l of this.active)if(a.push(l),a.length===96)break;for(let l of a)this.active.delete(l);for(let l of a){let[c,h,d]=this.coords(l),f=t.getBlock(c,h,d);if(f===9){if(h<=this.minY)continue;let u=t.getBlock(c,h-1,d);(u===0||u===10||u===75)&&(s(c,h,d,u===10?10:0),s(c,h-1,d,9));continue}if(f===75){(!Xn.some(([g,b,y])=>o(c+g,h+b,d+y))||r(c,h,d,g=>g===10))&&s(c,h,d,0);continue}if(Ur(f)){if(o(c,h,d))for(let[u,g,b]of Xn){let y=c+u,I=h+g,T=d+b;t.getBlock(y,I,T)===0&&t.inBounds(y,I,T)&&!r(y,I,T,A=>A===10)&&s(y,I,T,75)}continue}if(!Rs(f))continue;let m=!1;for(let[u,g,b]of Xn){let y=c+u,I=h+g,T=d+b,A=t.getBlock(y,I,T);if(!(!Rs(A)||A===f))if(f===16)if(g===-1)s(y,I,T,3);else{s(c,h,d,g===1?64:4),m=!0;break}else if(g===1){s(c,h,d,3),m=!0;break}else s(y,I,T,g===-1?64:4)}if(m)continue;let E=f===10?6:4,_=this.levels.get(l)??E,p=t.getBlock(c,h-1,d);if(h>this.minY&&(p===0||p===75)){this.levels.set(t.index(c,h-1,d),E-1),s(c,h-1,d,f),this.active.add(l);continue}if(!(_<=1||!(t.isSolid(c,h-1,d)||Rs(p)&&t.isSolid(c,h-2,d))))for(let[u,g,b]of Xn){if(g!==0)continue;let y=c+u,I=d+b;if(!t.inBounds(y,h,I))continue;let T=t.getBlock(y,h,I);if(T!==0&&T!==75)continue;let A=h>this.minY&&t.getBlock(y,h-1,I)===0;this.levels.set(t.index(y,h,I),A?Math.max(_-1,3):_-1),s(y,h,I,f)}}return n}};var Th=16,vg=-20,Sg=48,aE=Sg-vg,Mg=8,Rg=8,Sl=Mg*Th,Ml=Rg*Th;var Hr=60;function Ah(i){return Math.hypot(i.x-64.5,i.z-101.5)<28?new B(64.5,20.2,101.5):new B(Math.max(14,Math.min(114,Math.round(i.x+6)))+.5,13.2,Math.max(20,Math.min(110,Math.round(i.z-6)))+.5)}var Gr=class{constructor(e){this.identity=e;C(this,"counter",0);C(this,"sessionId");C(this,"worlds",new Map);let t=globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;this.sessionId=`${e}:${t}`}start(e,t){let n=Ah(t);this.worlds.set(e,{packet:{id:[++this.counter,this.sessionId],t:[n.x,n.y,n.z],a:0},receivedAt:performance.now()})}stop(e){let t=this.snapshot(e);!t||t.end||(t.end={at:t.a,why:"stop",by:this.identity},this.worlds.set(e,{packet:t,receivedAt:performance.now()}))}receive(e,t){let n=this.parse(t);if(!n)return;this.counter=Math.max(this.counter,n.id[0]);let s=this.snapshot(e),r=s?this.compareId(n.id,s.id):1;r<0||(r===0&&s&&(n.a=Math.max(n.a,s.a),n.t=s.t,s.end&&(!n.end||this.compareEnd(s.end,n.end)<=0)&&(n.end=s.end)),this.worlds.set(e,{packet:n,receivedAt:performance.now()}))}snapshot(e){let t=this.worlds.get(e);if(!t)return;let n=t.packet,s=Math.min(Hr,n.a+Math.max(0,performance.now()-t.receivedAt)/1e3);return s>=Hr&&!n.end&&(n.end={at:Hr,why:"stop",by:""}),{id:[...n.id],t:[...n.t],a:s,...n.end?{end:{...n.end}}:{}}}view(e){let t=this.snapshot(e);if(!t)return;let n=o=>o<5?5.8:Math.min(10.85,8.22+(o-5)*.42),s=t.a<5?"countdown":"rising",r=n(t.a);return t.end&&(r=Math.max(5.2,n(t.end.at)-Math.max(0,t.a-t.end.at)*3.5),s=t.end.why==="stop"||r<=5.2?"idle":"victory"),{key:JSON.stringify(t.id),age:t.a,phase:s,countdown:Math.max(0,5-t.a),timeRemaining:Math.max(0,29-t.a),lavaHeight:r,trophyPos:new B(...t.t)}}update(e,t,n,s,r,o){let a=this.view(t),l=e.updateShared(a,n,s,r,o);if(a?.phase==="rising"&&l.phase==="victory"){let c=this.snapshot(t);c.end={at:a.age,why:"win",by:this.identity},this.worlds.set(t,{packet:c,receivedAt:performance.now()})}return l}compareId(e,t){return e[0]-t[0]||(e[1]<t[1]?-1:e[1]>t[1]?1:0)}compareEnd(e,t){return e.at-t.at||(e.why<t.why?-1:e.why>t.why?1:0)||(e.by<t.by?-1:e.by>t.by?1:0)}parse(e){if(!e||typeof e!="object")return;let t=e;if(!(!Array.isArray(t.id)||t.id.length!==2||!Number.isSafeInteger(t.id[0])||t.id[0]<1||typeof t.id[1]!="string"||t.id[1].length<1||t.id[1].length>200||!Array.isArray(t.t)||t.t.length!==3||!t.t.every(n=>typeof n=="number"&&Number.isFinite(n)&&Math.abs(n)<=1024)||typeof t.a!="number"||!Number.isFinite(t.a)||t.a<0||t.a>Hr)&&!(t.end&&(typeof t.end!="object"||!Number.isFinite(t.end.at)||t.end.at<0||t.end.at>t.a||t.end.why!=="win"&&t.end.why!=="stop"||typeof t.end.by!="string"||t.end.by.length>200)))return{id:[...t.id],t:[...t.t],a:t.a,...t.end?{end:{...t.end}}:{}}}},zr=class{constructor(){C(this,"group",new ye);C(this,"phase","idle");C(this,"countdown",0);C(this,"timeRemaining",0);C(this,"lavaHeight",6.5);C(this,"targetLavaHeight",10.85);C(this,"lavaMesh");C(this,"lavaTex");C(this,"trophyBeacon",new ye);C(this,"trophySpinMesh");C(this,"bounceGrace",0);C(this,"lastSpokenSecond",-1);C(this,"sharedRoundKey");C(this,"onCountdownTick");C(this,"onLavaStart");C(this,"onHotToesBounce");C(this,"onVictory");this.lavaTex=this.createAnimatedLavaTexture();let e=new Ji(Sl,Ml,1,1);e.rotateX(-Math.PI/2);let t=new Xe({map:this.lavaTex,transparent:!0,opacity:.93,side:nn});this.lavaMesh=new G(e,t),this.lavaMesh.position.set(Sl/2,this.lavaHeight,Ml/2),this.lavaMesh.visible=!1,this.group.add(this.lavaMesh),this.trophySpinMesh=new G(new q(.95,.95,.95),new ve({color:16766720,emissive:6702080}));let n=new G(new q(1.25,.25,1.25),new Xe({color:2347360}));n.position.y=-.55;let s=new G(new q(.28,18,.28),new Xe({color:16772693,transparent:!0,opacity:.42}));s.position.y=8,this.trophyBeacon.add(this.trophySpinMesh,n,s),this.trophyBeacon.visible=!1,this.group.add(this.trophyBeacon)}createAnimatedLavaTexture(){let e=document.createElement("canvas");e.width=32,e.height=32;let t=e.getContext("2d"),n=["#ff4800","#ff6d00","#e02f00","#ff9e00","#ffd000"];for(let r=0;r<32;r++)for(let o=0;o<32;o++)t.fillStyle=n[(o*7+r*13)%n.length],t.fillRect(o,r,1,1);t.fillStyle="#ffee66",t.fillRect(4,6,6,3),t.fillRect(18,20,7,3),t.fillRect(22,7,4,4);let s=new Gt(e);return s.wrapS=Yi,s.wrapT=Yi,s.repeat.set(36,36),s.magFilter=yt,s.minFilter=yt,s.colorSpace=ut,s}startRound(e){this.phase="countdown",this.countdown=5,this.timeRemaining=24,this.lavaHeight=5.8,this.bounceGrace=0,this.lastSpokenSecond=6,this.lavaMesh.visible=!0,this.lavaMesh.position.y=this.lavaHeight,this.trophyBeacon.position.copy(Ah(e)),this.trophyBeacon.visible=!0}stopRound(){this.phase="idle",this.lavaMesh.visible=!1,this.trophyBeacon.visible=!1}updateShared(e,t,n,s,r){let o=Math.max(0,Math.min(t,.05)),a=this.phase;if(e?.key!==this.sharedRoundKey&&(this.sharedRoundKey=e?.key,this.bounceGrace=0,this.lastSpokenSecond=6),this.phase=e?.phase??"idle",this.countdown=e?.countdown??0,this.timeRemaining=e?.timeRemaining??0,this.lavaHeight=e?.lavaHeight??5.8,e&&this.trophyBeacon.position.copy(e.trophyPos),this.lavaMesh.visible=this.phase!=="idle",this.trophyBeacon.visible=this.phase==="countdown"||this.phase==="rising",this.lavaMesh.position.y=this.lavaHeight,this.bounceGrace=Math.max(0,this.bounceGrace-o),this.phase!=="idle"&&(this.lavaTex.offset.x=(this.lavaTex.offset.x+o*.18)%1,this.lavaTex.offset.y=(this.lavaTex.offset.y+o*.12)%1,this.trophySpinMesh.rotation.y+=o*2.4,this.trophySpinMesh.position.y=Math.sin(performance.now()*.004)*.22),this.phase==="countdown"){r();let l=Math.ceil(this.countdown);l<this.lastSpokenSecond&&l>=1&&(this.lastSpokenSecond=l,this.onCountdownTick?.(l))}else this.phase==="rising"&&(r(),a!=="rising"&&this.onLavaStart?.(),this.lavaMesh.position.y+=Math.sin((e?.age??0)*5)*.06,n.distanceTo(this.trophyBeacon.position)<2.2?this.triggerWin():n.y<this.lavaHeight-.05&&this.bounceGrace<=0?(this.bounceGrace=1.6,s.y=15.6,n.y=this.lavaHeight+.45,this.onHotToesBounce?.()):this.timeRemaining<=0&&n.y>=this.lavaHeight-.1&&this.triggerWin());return{phase:this.phase,countdown:Math.max(0,Math.ceil(this.countdown)),timeRemaining:Math.max(0,Math.ceil(this.timeRemaining)),lavaHeight:this.lavaHeight,playerSafe:n.y>=this.lavaHeight,trophyPos:this.trophyBeacon.position}}update(e,t,n,s){let r=Math.min(e,.05);if(this.phase!=="idle"&&(this.lavaTex.offset.x=(this.lavaTex.offset.x+r*.18)%1,this.lavaTex.offset.y=(this.lavaTex.offset.y+r*.12)%1,this.trophySpinMesh.rotation.y+=r*2.4,this.trophySpinMesh.position.y=Math.sin(performance.now()*.004)*.22),this.bounceGrace>0&&(this.bounceGrace-=r),this.phase==="countdown"){s(),this.countdown-=r;let o=Math.ceil(this.countdown);o<this.lastSpokenSecond&&o>=1&&(this.lastSpokenSecond=o,this.onCountdownTick?.(o)),this.countdown<=0&&(this.phase="rising",this.lavaHeight=8.22,this.lavaMesh.position.y=this.lavaHeight,this.onLavaStart?.())}else this.phase==="rising"?(s(),this.timeRemaining-=r,this.lavaHeight=Math.min(this.targetLavaHeight,this.lavaHeight+r*.42),this.lavaMesh.position.y=this.lavaHeight+Math.sin(performance.now()*.005)*.06,t.distanceTo(this.trophyBeacon.position)<2.2?this.triggerWin():t.y<this.lavaHeight-.05&&this.bounceGrace<=0?(this.bounceGrace=1.6,n.y=15.6,t.y=this.lavaHeight+.45,this.onHotToesBounce?.()):this.timeRemaining<=0&&(t.y>=this.lavaHeight-.1?this.triggerWin():this.timeRemaining=4)):this.phase==="victory"&&(this.lavaHeight-=r*3.5,this.lavaMesh.position.y=this.lavaHeight,this.lavaHeight<=5.2&&this.stopRound());return{phase:this.phase,countdown:Math.max(0,Math.ceil(this.countdown)),timeRemaining:Math.max(0,Math.ceil(this.timeRemaining)),lavaHeight:this.lavaHeight,playerSafe:t.y>=this.lavaHeight,trophyPos:this.trophyBeacon.position}}triggerWin(){this.phase="victory",this.trophyBeacon.visible=!1,this.onVictory?.()}};var Vr=[{key:"ironOre",bar:"ironBar",name:"Iron",id:70},{key:"goldOre",bar:"goldBar",name:"Gold",id:13},{key:"diamondGem",bar:"diamondBar",name:"Diamond",id:14},{key:"emeraldGem",bar:"emeraldBar",name:"Emerald",id:67},{key:"coal",bar:null,name:"Coal",id:65},{key:"dinoFossil",bar:null,name:"Fossil",id:69}];function Tl(i,e,t){let n=Vr.find(r=>r.id===e||r.id===14&&e===68||r.id===13&&e===66);if(!n)return;let s=document.createElement("b");s.className="item-count",s.dataset.resource=n.key,s.textContent=String(t[n.key]),s.title="Collected "+n.name.toLowerCase(),i.append(s)}function wh(i){document.querySelectorAll(".item-count").forEach(e=>{e.textContent=String(i[e.dataset.resource])})}function Rl(i,e){return i&&i.x===e.x&&i.y===e.y&&i.z===e.z}var Wr=class{constructor(e,t,n,s){this.player=e;this.world=t;C(this,"resource");C(this,"goal");C(this,"generation",0);C(this,"last",0);C(this,"allowed",new Set);C(this,"panel",document.createElement("div"));C(this,"text",document.createElement("span"));C(this,"aim",document.createElement("button"));C(this,"outline",new Yn(new qn(new q(1.055,1.055,1.055)),new Ln({color:16771894,depthTest:!1,transparent:!0})));this.outline.visible=!1,this.outline.renderOrder=50,n.add(this.outline),this.panel.id="find-ore",this.panel.hidden=!0,this.aim.textContent="Aim",this.aim.onclick=()=>this.look();let r=document.createElement("button");r.textContent="Forge",r.onclick=s;let o=document.createElement("button");o.textContent="\xD7",o.ariaLabel="Stop finding",o.onclick=()=>this.cancel(),this.panel.append(this.text,this.aim,r,o),document.getElementById("hud").append(this.panel)}cancel(){this.generation++,this.goal=void 0,this.resource=void 0,this.panel.hidden=!0,this.outline.visible=!1}eye(){let e=this.player,t=e.position.clone();return t.y+=e.eyeHeight*(e.avatarScale??1)+(e.isRidingUnicorn?.45:0),t}delta(e){return new B(e.x+.5,e.y+.5,e.z+.5).sub(this.eye())}look(){if(!this.goal)return;let e=this.delta(this.goal);this.player.yaw=Math.atan2(-e.x,-e.z),this.player.pitch=mh.clamp(Math.atan2(e.y,Math.hypot(e.x,e.z)),-1.47,1.47)}find(e,t){if(this.cancel(),this.resource=e,this.panel.hidden=!1,this.aim.hidden=!0,this.allowed=new Set([e.id]),(e.key==="diamondGem"||e.key==="goldOre")&&(this.allowed.add(73),t&&this.allowed.add(e.key==="diamondGem"?68:66)),!t&&(e.key==="emeraldGem"||e.key==="dinoFossil")){this.text.textContent="Make a diamond pickaxe first";return}this.search(!0)}search(e){let t=this.resource,n=++this.generation;this.goal=void 0,this.outline.visible=!1,this.aim.hidden=!0,this.text.textContent="Looking for "+t.name+"\u2026";let s=this.world.data,r=this.eye(),o=[],a=0,l=()=>{if(n!==this.generation)return;let c=Math.min(s.length,a+131072);for(;a<c;a++){if(!this.allowed.has(s[a]))continue;let f=a%128,m=(a>>7)%128,E=(a>>14)-20,_=(f+.5-r.x)**2+(E+.5-r.y)**2+(m+.5-r.z)**2;if(o.length===24&&_>=o[23].cost)continue;let p=s[a+16384]===0||s[a-16384]===0||s[a+1]===0||s[a-1]===0||s[a+128]===0||s[a-128]===0,u=_+(p?0:100);o.length===24&&u>=o[23].cost||(o.push({x:f,y:E,z:m,cost:u}),o.sort((g,b)=>g.cost-b.cost),o.length>24&&o.pop())}if(a<s.length){requestAnimationFrame(l);return}let h=o.filter(f=>this.allowed.has(this.world.getBlock(f.x,f.y,f.z))),d=h.find(f=>{let m=this.delta(f),E=m.length();return Rl(this.world.raycast(this.eye(),m.normalize(),E+.01),f)})??h[0];if(!d){this.text.textContent=t.key==="ironOre"?"Break stone for iron":"No "+t.name+" here. Try another world.";return}this.goal=d,this.aim.hidden=!1,this.outline.position.set(d.x+.5,d.y+.5,d.z+.5),this.outline.visible=!0,e&&this.look()};l()}update(e){let t=this.goal;if(!t||!this.resource||performance.now()-this.last<120)return;this.last=performance.now();let n=this.world.getBlock(t.x,t.y,t.z);if(!this.allowed.has(n)){this.search(!1);return}let s=this.delta(t),r=n===73?"Present":this.resource.name,o=Math.round(s.y),a=Math.ceil(s.length()),l=Rl(e,t)?"Tap Break":a<7?"Aim or clear the way":a+" blocks";this.text.textContent=r+" \xB7 "+l+(!Rl(e,t)&&Math.abs(o)>1?" \xB7 "+Math.abs(o)+(o>0?" up":" down"):"")}};function Al(){return{coal:0,ironOre:0,goldOre:0,emeraldGem:0,diamondGem:0,dinoFossil:0,ironBar:0,goldBar:0,emeraldBar:0,diamondBar:0}}function Kr(i){return{...Al(),...i||{}}}function Ih(i){return(i.ironBar||0)+(i.goldBar||0)+(i.emeraldBar||0)+(i.diamondBar||0)}function Ch(i){return(i.coal||0)+(i.ironOre||0)+(i.goldOre||0)+(i.emeraldGem||0)+(i.diamondGem||0)+(i.dinoFossil||0)}function wl(i,e,t=0){let n=Fr[e];if(!n)return null;switch(n.oreDrop){case"coal":return i.coal++,{banner:`\u26CF\uFE0F +1 \u26AB COAL (Pouch: ${i.coal})`,stars:1};case"ironOre":return i.ironOre++,{banner:`\u26CF\uFE0F +1 \u{1FAA8} RAW IRON ORE (Pouch: ${i.ironOre})`,stars:1};case"goldOre":return i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} RAW GOLD ORE (Pouch: ${i.goldOre})`,stars:2};case"emeraldGem":return i.emeraldGem++,{banner:`\u26CF\uFE0F +1 \u{1F49A} EMERALD GEM (Pouch: ${i.emeraldGem})`,stars:2};case"diamondGem":return i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:3};case"dinoFossil":return i.dinoFossil++,{banner:`\u{1F9B4} +1 DINO FOSSIL BONE (Pouch: ${i.dinoFossil})`,stars:4};case"xmasPresent":return i.goldBar++,i.diamondGem++,i.coal++,{banner:"\u{1F381} XMAS PRESENT! +1 \u{1F947} GOLD BAR & +1 \u{1F4A0} DIAMOND!",stars:3}}return e===13?(i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} GOLD NUGGET (Pouch: ${i.goldOre})`,stars:0}):e===14?(i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:0}):(e===3||e===4||e===63)&&t>0&&t%4===0?(i.ironOre++,{banner:`\u26CF\uFE0F FOUND +1 \u{1FAA8} IRON ORE IN ROCK! (Pouch: ${i.ironOre})`,stars:0}):null}var Lh=[{id:"smelt-iron-blast",title:"\u{1F525} Blast-Smelt 2x Iron Bars",costLabel:"1x \u{1FAA8} Iron Ore + 1x \u26AB Coal",resultLabel:"\u{1F948} +2 Iron Bars!",canSmelt:i=>i.ironOre>=1&&i.coal>=1,smelt:i=>(i.ironOre--,i.coal--,i.ironBar+=2,`\u{1F525} BLAST FURNACE! +2 \u{1F948} IRON BARS (Now: ${i.ironBar})!`)},{id:"smelt-iron",title:"\u{1F948} Smelt Iron Bar",costLabel:"1x \u{1FAA8} Raw Iron Ore",resultLabel:"\u{1F948} +1 Iron Bar",canSmelt:i=>i.ironOre>=1,smelt:i=>(i.ironOre--,i.ironBar++,`\u{1F525} SMELTED +1 \u{1F948} IRON BAR (Now: ${i.ironBar})!`)},{id:"smelt-gold",title:"\u{1F947} Smelt Gold Bar",costLabel:"1x \u{1F315} Raw Gold Ore",resultLabel:"\u{1F947} +1 Gold Bar",canSmelt:i=>i.goldOre>=1,smelt:i=>(i.goldOre--,i.goldBar++,`\u{1F525} SMELTED +1 \u{1F947} GOLD BAR (Now: ${i.goldBar})!`)},{id:"smelt-emerald",title:"\u2747\uFE0F Polish Emerald Bar",costLabel:"1x \u{1F49A} Emerald Gem",resultLabel:"\u2747\uFE0F +1 Emerald Bar",canSmelt:i=>i.emeraldGem>=1,smelt:i=>(i.emeraldGem--,i.emeraldBar++,`\u2728 FORGED +1 \u2747\uFE0F EMERALD BAR (Now: ${i.emeraldBar})!`)},{id:"smelt-diamond",title:"\u{1F48E} Forge Diamond Bar",costLabel:"1x \u{1F4A0} Diamond Gem",resultLabel:"\u{1F48E} +1 Diamond Bar",canSmelt:i=>i.diamondGem>=1,smelt:i=>(i.diamondGem--,i.diamondBar++,`\u{1F48E} FORGED +1 \u{1F48E} DIAMOND BAR (Now: ${i.diamondBar})!`)}];function Oh(i){let e=0;for(;i.ironOre>0&&i.coal>0;)i.ironOre--,i.coal--,i.ironBar+=2,e+=2;return i.ironOre>0&&(e+=i.ironOre,i.ironBar+=i.ironOre,i.ironOre=0),i.goldOre>0&&(e+=i.goldOre,i.goldBar+=i.goldOre,i.goldOre=0),i.emeraldGem>0&&(e+=i.emeraldGem,i.emeraldBar+=i.emeraldGem,i.emeraldGem=0),i.diamondGem>0&&(e+=i.diamondGem,i.diamondBar+=i.diamondGem,i.diamondGem=0),e}var Ph=[{id:"tnt_pack",emoji:"\u{1F9E8}",title:"Explosive TNT & Mining Pack",costLabel:"1x \u{1F948} Iron Bar + 1x \u26AB Coal",desc:"Equips real Explosive TNT that blows 3D craters through rock & ores!",canCraft:i=>i.ironBar>=1&&i.coal>=1,spend:i=>{i.ironBar-=1,i.coal-=1}},{id:"fluid_pack",emoji:"\u{1F30A}",title:"Flowing Water & Lava Buckets",costLabel:"1x \u{1F948} Iron Bar",desc:"Equips Flowing Water & Lava blocks to pour waterfalls & fill craters!",canCraft:i=>i.ironBar>=1,spend:i=>{i.ironBar-=1}},{id:"gold_blocks",emoji:"\u{1F9F1}",title:"Golden & Candy Castle Blocks",costLabel:"2x \u{1F947} Gold Bars",desc:"Forges shiny Gold Blocks & Candy Cane blocks into your hotbar!",canCraft:i=>i.goldBar>=2,spend:i=>{i.goldBar-=2}},{id:"armour",emoji:"\u{1F6E1}\uFE0F",title:"Forge Diamond Knight Armour",costLabel:"2x \u{1F948} Iron Bars + 1x \u{1F48E} Diamond Bar",desc:"Hammers your bars into full 3D Diamond Knight Armour & Shield!",canCraft:i=>i.ironBar>=2&&i.diamondBar>=1,spend:i=>{i.ironBar-=2,i.diamondBar-=1}},{id:"car",emoji:"\u{1F3CE}\uFE0F",title:"Build Turbo Race Car",costLabel:"3x \u{1F948} Iron Bars + 1x \u{1F947} Gold Bar",desc:"Builds & spawns your drivable 3D Leeds #9 Turbo Sports Car!",canCraft:i=>i.ironBar>=3&&i.goldBar>=1,spend:i=>{i.ironBar-=3,i.goldBar-=1}},{id:"trex",emoji:"\u{1F996}",title:"Revive Rideable T-Rex!",costLabel:"2x \u{1F9B4} Dino Fossils + 1x \u2747\uFE0F Emerald Bar",desc:"Brings ancient Dinosaur Fossils to life as a giant Rideable T-Rex!",canCraft:i=>i.dinoFossil>=2&&i.emeraldBar>=1,spend:i=>{i.dinoFossil-=2,i.emeraldBar-=1}},{id:"pickaxe",emoji:"\u{1F48E}",title:"Forge Diamond Pickaxe",costLabel:"2x \u{1F48E} Diamond Bars + 1x \u{1F947} Gold Bar",desc:"Forges the Legendary 3D Diamond Pickaxe to dig into deep caves!",canCraft:i=>i.diamondBar>=2&&i.goldBar>=1,spend:i=>{i.diamondBar-=2,i.goldBar-=1}}];var Bh={x:"#172239",w:"#f8ffff",i:"#acd0dc",s:"#5685a3",a:"#22dccc",t:"#168992",g:"#ffc340",y:"#fff29b",b:"#b75c25",h:"#6d311a",p:"#6afdf8",v:"#4362b0"},Dh={axe:["    xxx      ","   xgygx     ","  xwwigxxx   "," xwiisbgwwx  "," xwissbhiiix ","xwiisxbhsisx ","xissx xbhxx  ","xsxx  xbhx   ","xx    xbhx   ","      xbhx   ","      xbhx   ","      xggx   ","      xhhx   ","       xx    "],pickaxe:["     xxx     ","   xxgygxx   ","  xwpppppax  "," xpatgggtatx ","xptxxgbgxxatx","xtx  xbhx xtx","xx   xbhx  xx","     xbhx    ","     xbhx    ","     xbhx    ","     xbhx    ","     xggx    ","     xttx    ","      xx     "],armour:["  xxx   xxx  "," xwpaxtxapwx ","xwppaaaatapwx","xpagggggggapx","xtaagyyygattx","xxxatgygtaxxx","  xaatgtaax  ","  xapaaaatx  ","  xapaaaatx  ","  xtaaataax  ","  xttataatx  ","  xgggygggx  ","  xatttttax  ","   xxxxxxx   "],shield:["     xxx     ","  xxxgygxxx  ","xxgyywwwyygxx","xggpattttaggx","xgwpaaaatatgx","xgaaatwtattgx","xgaatwywtatgx","xgattgygtttgx","xgattgygtttgx"," xgtttgtttgx "," xggtttttggx ","  xxggtggxx  ","    xgggx    ","     xxx     "]};function Il(i){let e=document.createElement("canvas");e.width=14,e.height=14,e.className="gear-icon",e.setAttribute("aria-hidden","true");let t=e.getContext("2d");return Dh[i].forEach((n,s)=>[...n].forEach((r,o)=>{r!==" "&&(t.fillStyle=Bh[r],t.fillRect(o,s,1,1))})),e}function Yr(i,e,t){let n=[],s=[],r=[],o=new q(e,e,e*1.8).toNonIndexed(),{position:a,normal:l}=o.attributes;Dh[i].forEach((d,f)=>[...d].forEach((m,E)=>{if(m===" ")return;let _=new We(Bh[m]);for(let p=0;p<a.count;p++)n.push(a.getX(p)+(E-6)*e,a.getY(p)+(t-f)*e,a.getZ(p)),s.push(l.getX(p),l.getY(p),l.getZ(p)),r.push(_.r,_.g,_.b)})),o.dispose();let c=new Rt;for(let[d,f]of[["position",n],["normal",s],["color",r]])c.setAttribute(d,new at(f,3));let h=new G(c,new ve({vertexColors:!0}));return h.name="family-"+i,h}function Nh(i){let e=new ye;return e.add(Yr("axe",i,10),Yr("pickaxe",i,10)),e.visible=!1,e}function qr(i,e){i.visible=e==="pickaxe"||e==="axe",i.children[0].visible=e==="axe",i.children[1].visible=e==="pickaxe"}function Tg(){let i=new ye,e=2349522,t=16763462;function n(r,o,a,l,c,h,d){let f=new G(new q(r,o,a),new ve({color:d}));f.position.set(l,c,h),i.add(f)}n(.54,.19,.56,0,1.7,0,e),n(.55,.04,.57,0,1.62,0,t),n(.09,.12,.57,0,1.83,0,t),n(.51,.47,.34,0,1,0,e),n(.52,.065,.355,0,.78,0,t),n(.15,.15,.36,0,1.08,0,t);for(let r of[-1,1])n(.24,.21,.29,r*.365,1.2,0,4780533);let s=Yr("shield",.035,6.5);return s.position.set(-.46,.91,-.19),s.rotation.y=.72,i.add(s),i.name="family-armour",i.visible=!1,i}function Cl(i,e){let t=Nh(.042);t.position.set(0,-.47,-.21),t.rotation.set(-.62,-.36,-.26);let n=Tg();return i.add(n),e.add(t),{tools:t,suit:n}}var Xr=class{constructor(e,t,n){C(this,"held",Nh(.033));C(this,"shield",Yr("shield",.021,6.5));C(this,"gear");this.gear=Cl(t,n),this.shield.visible=!1,e.add(this.held,this.shield)}update(e,t,n,s,r){this.gear.suit.visible=t,qr(this.gear.tools,e),qr(this.held,e),this.shield.visible=t;let o=Math.min(1,Math.max(.61,n*.86)),a=Math.min(.53,n*.265);this.held.scale.setScalar(o),this.held.position.set(a-.09*s,-.231+r-.035*s,-.68),this.held.rotation.set(-.12-s*.92,-.27,.35+s*.38),this.shield.scale.setScalar(o),this.shield.position.set(-a,-.21+r,-.66),this.shield.rotation.set(-.04,.35,.09)}};var Ag={pickaxe:"Diamond pickaxe",armour:"Diamond armour",car:"Race car",trex:"T-Rex",gold_blocks:"Castle blocks",tnt_pack:"TNT pack",fluid_pack:"Water & lava"};function kh(i,e){let t=Al();e.spend(t);let n={...i},s=[];for(let o of Vr){let a=-t[o.bar??o.key];if(a){if(o.bar){let l=a-n[o.bar];if(o.bar==="ironBar")for(;l>=2&&n.ironOre>0&&n.coal>-t.coal;)n.ironOre--,n.coal--,n.ironBar+=2,l-=2;let c=Math.max(0,Math.min(n[o.key],l));n[o.key]-=c,n[o.bar]+=c}s.push({r:o,need:a,have:n[o.bar??o.key]})}}let r=e.canCraft(n);return r&&e.spend(n),{ready:r,next:n,parts:s}}function Zn(i,e,t=""){let n=document.createElement("button");return n.type="button",n.className="work-btn "+t,n.textContent=i,n.onclick=e,n}function Fh(i,e){let t=document.createElement("img");return t.alt="",t.src=e.icon(i.id),t}function Uh(i,e,t){i.replaceChildren();let n=document.createElement("nav"),s=document.createElement("div");s.className="work-body",i.append(n,s);let r=o=>{if(i.dataset.tab=o,s.replaceChildren(),s.scrollTop=0,n.querySelectorAll("button").forEach(h=>h.setAttribute("aria-pressed",String(h.dataset.tab===o))),o==="smelt"){let h=Zn("Smelt all ores",()=>{let d=Oh(e);d>0&&t.onSmelt("Made "+d+" bars")},"make");h.disabled=!(e.ironOre+e.goldOre+e.emeraldGem+e.diamondGem),s.append(h);for(let d of Lh){let f=Zn(d.costLabel+" \u2192 "+d.resultLabel,()=>{d.canSmelt(e)&&t.onSmelt(d.smelt(e))});f.disabled=!d.canSmelt(e),s.append(f)}return}if(o==="bag"){for(let h of Vr){let d=Zn("",()=>t.find(h),"bag-row"),f=document.createElement("span");f.innerHTML="<strong>"+h.name+" \xD7 "+e[h.key]+"</strong>"+(h.bar?"<small>"+e[h.bar]+" bars</small>":""),d.append(Fh(h,t),f,"Find \u203A"),d.dataset.find=h.key,s.append(d)}return}let a=document.createElement("div");a.className="work-tip",a.textContent="Tap Find for missing materials. Crafting turns ore into bars for you.",s.append(a);let l=document.createElement("article");l.dataset.item="axe";let c=document.createElement("div");c.innerHTML="<h3>Wood axe</h3><small>Chop logs for charcoal</small>",l.append(Il("axe"),c,Zn(t.tool==="axe"?"Put away":"Equip",()=>t.equip("axe"),"make")),s.append(l);for(let h of["pickaxe","armour","fluid_pack","tnt_pack","gold_blocks","car","trex"]){if(t.allowedCrafts&&!t.allowedCrafts.includes(h))continue;let d=Ph.find(g=>g.id===h),{ready:f,parts:m}=kh(e,d),E=t.owned(h),_=document.createElement("article");_.dataset.item=h;let p=document.createElement("div"),u=document.createElement("h3");if(u.textContent=Ag[h],p.append(u),h==="pickaxe"||h==="armour")_.append(Il(h));else{let g=document.createElement("span");g.className="work-symbol",g.textContent=d.emoji,_.append(g)}if(_.append(p),E){let g=h==="armour"?t.armoured:t.tool===h,b=document.createElement("small");b.textContent=g?"Equipped":"Already yours",p.append(b),_.append(Zn(g?"Put away":"Equip",()=>{h==="pickaxe"||h==="armour"?t.equip(h):t.onCraft(h,d)},"make"))}else{let g=document.createElement("div");g.className="work-needs";for(let{r:y,need:I,have:T}of m){let A=document.createElement("span");A.className=T>=I?"enough":"short",A.append(Fh(y,t),y.name+" "+Math.min(I,T)+"/"+I),g.append(A)}p.append(g);let b=m.find(y=>y.need>y.have);if(b){let y=Zn("Find "+b.r.name,()=>t.find(b.r),"find");y.dataset.find=b.r.key,_.append(y)}else if(f){let y=Zn("Craft",()=>{if(y.disabled||!_.isConnected||t.owned(h))return;let I=kh(e,d);I.ready&&(y.disabled=!0,Object.assign(e,I.next),t.onCraft(h,d))},"make");_.append(y)}}s.append(_)}};for(let[o,a]of[["make","Make & equip"],["bag","My materials"],["smelt","Smelt"]]){let l=Zn(a,()=>r(o));l.dataset.tab=o,n.append(l)}r(i.dataset.tab||"make")}var Zr=class{constructor(){C(this,"ctx",null);C(this,"soundEnabled",!0);C(this,"musicEnabled",!0);C(this,"voiceEnabled",!0);C(this,"musicTimer",null);C(this,"noteIdx",0);C(this,"melody",[523.25,659.25,783.99,1046.5,987.77,783.99,659.25,587.33,659.25,783.99,880,1046.5,783.99,659.25,587.33,523.25])}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.syncMusicLoop()}syncMusicLoop(){this.musicEnabled&&this.ctx?this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(!this.musicEnabled||!this.ctx||this.ctx.state!=="running")return;let e=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,this.playCelestaNote(e,.04,2),this.noteIdx%4===1&&this.playCelestaNote(e*.5,.03,2.6)},1550)):this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}playCelestaNote(e,t,n){if(!this.ctx)return;let s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,s),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.04),o.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(o),o.connect(this.ctx.destination),r.start(s),r.stop(s+n+.05)}playBlockSound(e,t){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let n=this.ctx.currentTime,s=t==="step"?.05:.16;if(e==="lego"){for(let[l,c]of[[0,t==="break"?1850:2450],[.03,t==="break"?1400:3300]]){let h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(c,n+l),h.frequency.exponentialRampToValueAtTime(c*.7,n+l+.035),d.gain.setValueAtTime(s,n+l),d.gain.exponentialRampToValueAtTime(.001,n+l+.04),h.connect(d),d.connect(this.ctx.destination),h.start(n+l),h.stop(n+l+.045)}return}if(e==="slime"){this.playCloudBounce(s);return}if(e==="crystal"||e==="glass"){let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine";let h=t==="place"?1174.66:t==="break"?880:659.25;l.frequency.setValueAtTime(h,n),l.frequency.exponentialRampToValueAtTime(h*1.25,n+.11),c.gain.setValueAtTime(s*.85,n),c.gain.exponentialRampToValueAtTime(.001,n+.14),l.connect(c),c.connect(this.ctx.destination),l.start(n),l.stop(n+.15);return}let r=e==="wood"?240:e==="snow"||e==="sand"?380:e==="stone"?155:210,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(r*(t==="place"?1.25:.9),n),o.frequency.exponentialRampToValueAtTime(r*.55,n+.075),a.gain.setValueAtTime(s*.75,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+.09)}playCloudBounce(e=.22){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(780,t+.24),s.gain.setValueAtTime(e,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.3)}playUnicornHarp(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[523.25,659.25,783.99,987.77,1174.66,1567.98].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";let a=e+s*.055;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.14,a),o.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.45)})}playFrozenMagicChime(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[1046.5,1318.51,1567.98,2093].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";let a=e+s*.045;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.13,a),o.gain.exponentialRampToValueAtTime(.001,a+.5),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.52)})}playRoyalFanfare(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.51].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";let a=e+s*.085;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.18,a),o.gain.exponentialRampToValueAtTime(.001,a+.52),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.55)})}playThunderSmash(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(38,e+.42),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.46)}playPortalWhoosh(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[392,523.25,659.25,783.99,1046.5].forEach((t,n)=>{if(!this.ctx)return;let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine";let o=e+n*.055;s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(t*1.35,o+.34),r.gain.setValueAtTime(.13,o),r.gain.exponentialRampToValueAtTime(.001,o+.38),s.connect(r),r.connect(this.ctx.destination),s.start(o),s.stop(o+.4)})}playBunnyHop(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;for(let[t,n,s]of[[0,440,740],[.13,554.37,987.77],[.27,1046.5,1318.5]]){let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,e+t),r.frequency.exponentialRampToValueAtTime(s,e+t+.12),o.gain.setValueAtTime(.16,e+t),o.gain.exponentialRampToValueAtTime(.001,e+t+.18),r.connect(o),o.connect(this.ctx.destination),r.start(e+t),r.stop(e+t+.2)}}speak(e){if(!(!this.voiceEnabled||!this.soundEnabled)&&!(typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="en-GB",t.rate=1.02,t.pitch=1.18,t.volume=.9,window.speechSynthesis.speak(t)}catch{}}};var x={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87,FIRE:88},lt={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.GRASS_TOP,x.GRASS_SIDE,x.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.DIRT,x.DIRT,x.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.STONE,x.STONE,x.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.COBBLESTONE,x.COBBLESTONE,x.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.STONE_BRICK,x.STONE_BRICK,x.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.OAK_LOG_TOP,x.OAK_LOG_SIDE,x.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.OAK_PLANKS,x.OAK_PLANKS,x.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEAVES,x.LEAVES,x.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.SAND,x.SAND,x.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[x.WATER,x.WATER,x.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[x.GLASS,x.GLASS,x.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.BRICK,x.BRICK,x.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.GOLD,x.GOLD,x.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.DIAMOND,x.DIAMOND,x.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.EMERALD_SAFE,x.EMERALD_SAFE,x.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.LAVA,x.LAVA,x.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[x.SLIME,x.SLIME,x.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.GLOWSTONE,x.GLOWSTONE,x.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.OAK_PLANKS,x.BOOKSHELF,x.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.TNT_TOP,x.TNT_SIDE,x.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PITCH_LIGHT,x.GRASS_SIDE,x.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PITCH_DARK,x.GRASS_SIDE,x.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PITCH_LINE,x.GRASS_SIDE,x.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[x.GOAL_NET,x.GOAL_NET,x.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_WHITE,x.LEEDS_WHITE,x.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_BLUE,x.LEEDS_BLUE,x.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_YELLOW,x.LEEDS_YELLOW,x.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LEEDS_YELLOW,x.LEEDS_CREST,x.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.GOLD,x.HARVEY_9,x.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[x.LEGO_RED_TOP,x.LEGO_RED_SIDE,x.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[x.LEGO_BLUE_TOP,x.LEGO_BLUE_SIDE,x.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[x.LEGO_YELLOW_TOP,x.LEGO_YELLOW_SIDE,x.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[x.LEGO_GREEN_TOP,x.LEGO_GREEN_SIDE,x.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[x.LEGO_ORANGE_TOP,x.LEGO_ORANGE_SIDE,x.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[x.LEGO_WHITE_TOP,x.LEGO_WHITE_SIDE,x.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[x.LEGO_PURPLE_TOP,x.LEGO_PURPLE_SIDE,x.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[x.BEDROCK,x.BEDROCK,x.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.FLOWER_GRASS_TOP,x.GRASS_SIDE,x.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PEARL_MARBLE,x.PEARL_MARBLE,x.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.CASTLE_PINK_BRICK,x.CASTLE_PINK_BRICK,x.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.ROSE_QUARTZ,x.ROSE_QUARTZ,x.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.LAVENDER_BLOCK,x.LAVENDER_BLOCK,x.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.MAGENTA_SPIRE,x.MAGENTA_SPIRE,x.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.ROYAL_CARPET,x.ROYAL_CARPET,x.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.GOLD,x.ROSIE_CROWN,x.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[x.PINK_GLASS,x.PINK_GLASS,x.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PURE_SNOW,x.SNOW_GRASS_SIDE,x.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PURE_SNOW,x.PURE_SNOW,x.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PACKED_ICE,x.PACKED_ICE,x.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.FROZEN_CRYSTAL_ICE,x.FROZEN_CRYSTAL_ICE,x.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.AURORA_GLOW,x.AURORA_GLOW,x.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.FROST_BRICK,x.FROST_BRICK,x.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.PURE_SNOW,x.SNOWMAN_FACE,x.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.BIRCH_TOP,x.BIRCH_SIDE,x.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.CHERRY_BLOSSOM,x.CHERRY_BLOSSOM,x.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[x.CLOUD_BOUNCE,x.CLOUD_BOUNCE,x.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.RAINBOW_PRISM,x.RAINBOW_PRISM,x.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[x.BRICK_PINK_TOP,x.BRICK_PINK_SIDE,x.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[x.BRICK_SKY_TOP,x.BRICK_SKY_SIDE,x.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[x.BRICK_MINT_TOP,x.BRICK_MINT_SIDE,x.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[x.PORTAL_ROSIE,x.PORTAL_ROSIE,x.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[x.PORTAL_HARVEY,x.PORTAL_HARVEY,x.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[x.DEEPSLATE,x.DEEPSLATE,x.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[x.OBSIDIAN,x.OBSIDIAN,x.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[x.COAL_ORE,x.COAL_ORE,x.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[x.DEEP_GOLD_ORE,x.DEEP_GOLD_ORE,x.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[x.EMERALD_ORE,x.EMERALD_ORE,x.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[x.DEEP_DIAMOND_ORE,x.DEEP_DIAMOND_ORE,x.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[x.DINO_FOSSIL,x.DINO_FOSSIL,x.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[x.IRON_ORE,x.IRON_ORE,x.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[x.CANDY_CANE,x.CANDY_CANE,x.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[x.PINE_NEEDLES,x.PINE_NEEDLES,x.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[x.XMAS_PRESENT,x.XMAS_PRESENT,x.XMAS_PRESENT]},75:{id:75,name:"Tree Flame",category:"nature",sound:"grass",solid:!1,opaque:!1,cutout:!0,emissive:!0,breakable:!0,inInventory:!1,tiles:[x.FIRE,x.FIRE,x.FIRE]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[x.PORTAL_XMAS,x.PORTAL_XMAS,x.PORTAL_XMAS]}};var Hh=[40,50,57,58,59,45,56,55,13];function Gh(i){return Object.values(lt).filter(e=>e.inInventory&&e.category===i)}var Nt=8,As=12,$n=16;function wg(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $r(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,Math.round((t>>16&255)*e))),s=Math.min(255,Math.max(0,Math.round((t>>8&255)*e))),r=Math.min(255,Math.max(0,Math.round((t&255)*e)));return`rgb(${n},${s},${r})`}function zh(){let i=document.createElement("canvas");i.width=Nt*$n,i.height=As*$n;let e=i.getContext("2d");e.imageSmoothingEnabled=!1;let t=wg(20261225),n=u=>{let g=u%Nt,b=Math.floor(u/Nt);return[g*$n,b*$n]},s=(u,g)=>{let[b,y]=n(u);for(let I=0;I<$n;I++)for(let T=0;T<$n;T++)e.fillStyle=g[Math.floor(t()*g.length)],e.fillRect(b+T,y+I,1,1)},r=(u,g,b,y,I=1,T=1)=>{let[A,L]=n(u);e.fillStyle=y,e.fillRect(A+g,L+b,I,T)},o=(u,g,b,y)=>{s(u,[g,$r(g,1.06),$r(g,.94)]),r(u,0,0,b,16,1),r(u,0,0,b,1,16),r(u,0,15,y,16,1),r(u,15,0,y,1,16),r(u,2,2,b,4,2),r(u,2,4,b,2,2)};s(x.GRASS_TOP,["#59a83c","#63b543","#4f9934","#6ec24c","#55a138"]),s(x.DIRT,["#866043","#79553a","#946b4b","#6d4c33","#8c6547"]),s(x.GRASS_SIDE,["#866043","#79553a","#946b4b","#6d4c33"]);let a=[3,4,3,5,4,2,3,4,5,3,2,4,3,5,3,3];for(let u=0;u<16;u++){let g=a[u];for(let b=0;b<g;b++)r(x.GRASS_SIDE,u,b,b===g-1?"#45872d":"#63b844")}s(x.STONE,["#7d7d7d","#868686","#737373","#8f8f8f","#6d6d6d"]),s(x.COBBLESTONE,["#6a6a6a","#7c7c7c","#585858","#8a8a8a"]);for(let[u,g,b,y]of[[1,1,5,4],[7,1,4,3],[12,1,3,5],[1,6,4,4],[6,5,5,5],[12,7,3,4],[1,11,6,4],[8,11,7,4]])r(x.COBBLESTONE,u,g,"#929292",b,1),r(x.COBBLESTONE,u,g+y-1,"#4b4b4b",b,1),r(x.COBBLESTONE,u-1,g,"#454545",1,y);s(x.STONE_BRICK,["#7b7b7b","#848484","#757575"]),r(x.STONE_BRICK,0,0,"#969696",16,1),r(x.STONE_BRICK,0,7,"#525252",16,1),r(x.STONE_BRICK,0,8,"#969696",16,1),r(x.STONE_BRICK,0,15,"#525252",16,1),r(x.STONE_BRICK,7,0,"#525252",1,8),r(x.STONE_BRICK,15,8,"#525252",1,8),s(x.OAK_LOG_SIDE,["#665033","#57432a","#735b3b","#4d3b24"]);for(let u=1;u<16;u+=3)r(x.OAK_LOG_SIDE,u,0,"#473620",1,16);s(x.OAK_LOG_TOP,["#b5945f","#a68653","#c2a069"]),r(x.OAK_LOG_TOP,0,0,"#614c30",16,2),r(x.OAK_LOG_TOP,0,14,"#614c30",16,2),r(x.OAK_LOG_TOP,0,0,"#614c30",2,16),r(x.OAK_LOG_TOP,14,0,"#614c30",2,16),s(x.OAK_PLANKS,["#b8945f","#ad8a55","#c49f68","#a3814e"]);for(let u of[3,7,11,15])r(x.OAK_PLANKS,0,u,"#7d623b",16,1);s(x.LEAVES,["#3c8527","#499c30","#2f6e1d","#54ad39","#347821"]),s(x.SAND,["#dfd39c","#e8dca6","#d4c78e","#eee3b0"]),s(x.WATER,["#2f89e8","#3e9bfa","#2678d4","#56adff"]);for(let u=2;u<16;u+=4)r(x.WATER,u*3%10,u,"#99ceff",5,1);{let[u,g]=n(x.GLASS);e.clearRect(u,g,16,16),r(x.GLASS,0,0,"#d8f3ff",16,1),r(x.GLASS,0,15,"#9ad1ea",16,1),r(x.GLASS,0,0,"#d8f3ff",1,16),r(x.GLASS,15,0,"#9ad1ea",1,16),r(x.GLASS,3,3,"#ffffff",2,1)}s(x.BRICK,["#9e493b","#ad5344","#8f4033"]);for(let u of[3,7,11,15])r(x.BRICK,0,u,"#cbbfb3",16,1);o(x.GOLD,"#f7c622","#fff08a","#c28f08"),o(x.DIAMOND,"#4eedd9","#b8fff6","#22a898"),o(x.EMERALD_SAFE,"#23d160","#9effbe","#128a3c"),r(x.EMERALD_SAFE,6,4,"#ffffff",4,8),r(x.EMERALD_SAFE,4,6,"#ffffff",8,4),s(x.LAVA,["#ff5500","#ff7700","#e63900","#ffaa00","#ffcc22"]),r(x.LAVA,2,3,"#ffee55",5,2),r(x.LAVA,9,10,"#ffee55",4,3),s(x.SLIME,["#68d84b","#77e858","#5cc740"]),r(x.SLIME,0,0,"#9dff85",16,2),r(x.SLIME,3,3,"#48b02e",10,10),r(x.SLIME,5,5,"#8eff73",6,6),s(x.GLOWSTONE,["#ffe57f","#ffd54f","#fff8c9","#f0ad28"]),r(x.GLOWSTONE,4,4,"#ffffff",8,8),s(x.BOOKSHELF,["#b8945f","#ad8a55"]),r(x.BOOKSHELF,1,2,"#3d2c19",14,5),r(x.BOOKSHELF,1,9,"#3d2c19",14,5);let l=["#d93829","#266dd3","#f2c12e","#2ea84e","#9b4dca","#e87a24"];for(let u=2;u<14;u+=2)r(x.BOOKSHELF,u,3,l[u*3%l.length],2,4),r(x.BOOKSHELF,u,10,l[(u*5+1)%l.length],2,4);s(x.TNT_SIDE,["#d93426","#c72a1c"]),r(x.TNT_SIDE,0,5,"#f2f2f2",16,6),r(x.TNT_SIDE,3,6,"#111111",10,4),s(x.TNT_TOP,["#a8281d","#8c2017","#c73224"]),r(x.TNT_TOP,6,6,"#f0f0f0",4,4),s(x.PITCH_LIGHT,["#47b839","#50c441","#42ad34"]),s(x.PITCH_DARK,["#37992b","#3ea632","#318c26"]),s(x.PITCH_LINE,["#f4f7f5","#ffffff","#e8ede9"]);{let[u,g]=n(x.GOAL_NET);e.clearRect(u,g,16,16);for(let b=0;b<16;b+=4)r(x.GOAL_NET,b,0,"#f4f6f9",1,16),r(x.GOAL_NET,0,b,"#f4f6f9",16,1)}o(x.LEEDS_WHITE,"#f5f7fa","#ffffff","#cfd8e3"),o(x.LEEDS_BLUE,"#1D428A","#3965bd","#112959"),o(x.LEEDS_YELLOW,"#FFCD00","#ffe566","#cc9f00"),s(x.LEEDS_CREST,["#1D428A","#183978"]),r(x.LEEDS_CREST,0,0,"#FFCD00",16,2),r(x.LEEDS_CREST,0,14,"#FFCD00",16,2),r(x.LEEDS_CREST,0,0,"#FFCD00",2,16),r(x.LEEDS_CREST,14,0,"#FFCD00",2,16),r(x.LEEDS_CREST,5,4,"#ffffff",6,8),r(x.LEEDS_CREST,6,6,"#FFCD00",4,4),s(x.HARVEY_9,["#ffffff","#f3f6fb"]),r(x.HARVEY_9,0,0,"#1D428A",16,2),r(x.HARVEY_9,0,2,"#FFCD00",16,1),r(x.HARVEY_9,0,14,"#1D428A",16,2),r(x.HARVEY_9,5,4,"#1D428A",6,2),r(x.HARVEY_9,5,4,"#1D428A",2,5),r(x.HARVEY_9,9,4,"#1D428A",2,9),r(x.HARVEY_9,5,8,"#1D428A",6,2),r(x.HARVEY_9,5,11,"#1D428A",6,2),s(x.BEDROCK,["#333333","#4a4a4a","#222222","#5c5c5c"]),s(x.FLOWER_GRASS_TOP,["#5ec449","#67cf51","#54b840","#73db5c"]),r(x.FLOWER_GRASS_TOP,3,4,"#ff7eb9",2,2),r(x.FLOWER_GRASS_TOP,11,10,"#fff066",2,2),r(x.FLOWER_GRASS_TOP,9,3,"#ffffff",1,1),o(x.PEARL_MARBLE,"#f7f4fa","#ffffff","#dcd3e6"),s(x.CASTLE_PINK_BRICK,["#f788be","#ff99ca","#eb78b0"]);for(let u of[3,7,11,15])r(x.CASTLE_PINK_BRICK,0,u,"#ffe6f2",16,1);r(x.CASTLE_PINK_BRICK,7,0,"#ffe6f2",1,4),r(x.CASTLE_PINK_BRICK,3,4,"#ffe6f2",1,4),r(x.CASTLE_PINK_BRICK,11,4,"#ffe6f2",1,4),r(x.CASTLE_PINK_BRICK,7,8,"#ffe6f2",1,4),o(x.ROSE_QUARTZ,"#ffb3d9","#ffe6f3","#d97aa8"),o(x.LAVENDER_BLOCK,"#c490ff","#e5ccff","#8f59cc"),s(x.MAGENTA_SPIRE,["#d63384","#e34493","#c22574"]);for(let u=3;u<16;u+=4)r(x.MAGENTA_SPIRE,0,u,"#ff85c0",16,1);s(x.ROYAL_CARPET,["#d62865","#e0316e","#c4215a"]),r(x.ROYAL_CARPET,0,0,"#ffd43b",16,2),r(x.ROYAL_CARPET,0,14,"#ffd43b",16,2),s(x.ROSIE_CROWN,["#fff0f7","#ffe3f1"]),r(x.ROSIE_CROWN,0,0,"#ffd43b",16,2),r(x.ROSIE_CROWN,0,14,"#ffd43b",16,2),r(x.ROSIE_CROWN,0,0,"#ffd43b",2,16),r(x.ROSIE_CROWN,14,0,"#ffd43b",2,16),r(x.ROSIE_CROWN,4,4,"#ffb700",8,2),r(x.ROSIE_CROWN,7,2,"#ffb700",2,2),r(x.ROSIE_CROWN,5,7,"#d62872",2,6),r(x.ROSIE_CROWN,7,7,"#d62872",3,1),r(x.ROSIE_CROWN,10,8,"#d62872",1,2),r(x.ROSIE_CROWN,7,10,"#d62872",3,1),r(x.ROSIE_CROWN,9,11,"#d62872",2,2);{let[u,g]=n(x.PINK_GLASS);e.clearRect(u,g,16,16),r(x.PINK_GLASS,0,0,"#ffc2e2",16,2),r(x.PINK_GLASS,0,14,"#e68ab8",16,2),r(x.PINK_GLASS,0,0,"#ffc2e2",2,16),r(x.PINK_GLASS,14,0,"#e68ab8",2,16)}s(x.PURE_SNOW,["#f7fbff","#ffffff","#eaf4fc"]),s(x.SNOW_GRASS_SIDE,["#8c6547","#7d593e"]);for(let u=0;u<16;u++)for(let g=0;g<a[u];g++)r(x.SNOW_GRASS_SIDE,u,g,"#ffffff");o(x.PACKED_ICE,"#7cc6fe","#c9e9ff","#4da3e8"),o(x.FROZEN_CRYSTAL_ICE,"#9be8ff","#ffffff","#4cc3f7"),r(x.FROZEN_CRYSTAL_ICE,7,3,"#ffffff",2,10),r(x.FROZEN_CRYSTAL_ICE,3,7,"#ffffff",10,2);for(let u=0;u<16;u++){let g=u<4?"#69f0ae":u<8?"#40c4ff":u<12?"#b388ff":"#ff80ab";r(x.AURORA_GLOW,0,u,g,16,1)}s(x.FROST_BRICK,["#8bd3f7","#9ddcf9","#77c2eb"]);for(let u of[3,7,11,15])r(x.FROST_BRICK,0,u,"#e1f6ff",16,1);s(x.SNOWMAN_FACE,["#ffffff","#f2f9ff"]),r(x.SNOWMAN_FACE,4,4,"#222831",2,2),r(x.SNOWMAN_FACE,10,4,"#222831",2,2),r(x.SNOWMAN_FACE,7,7,"#ff7b00",4,2),r(x.SNOWMAN_FACE,4,11,"#222831",8,1),s(x.BIRCH_SIDE,["#f4f4f0","#eaeae4","#ffffff"]),r(x.BIRCH_SIDE,2,3,"#4a4a48",3,1),r(x.BIRCH_SIDE,10,8,"#4a4a48",4,1),s(x.BIRCH_TOP,["#d9c69e","#cfb98e"]),s(x.CHERRY_BLOSSOM,["#ff85c1","#ff9ece","#f26ca7","#ffb8dc"]),s(x.CLOUD_BOUNCE,["#ffbde6","#ffc9ec","#ffaadf"]),r(x.CLOUD_BOUNCE,4,5,"#ffffff",8,6);let c=["#ff4f79","#ff4f79","#ff9233","#ff9233","#ffe047","#ffe047","#4ee69d","#4ee69d","#4dc4ff","#4dc4ff","#8c66ff","#8c66ff","#e066ff","#e066ff","#ff85c1","#ff85c1"];for(let u=0;u<16;u++)r(x.RAINBOW_PRISM,0,u,c[u],16,1);s(x.PORTAL_ROSIE,["#d633ff","#ff66cc","#9933ff","#ffb3ff"]),r(x.PORTAL_ROSIE,4,4,"#ffffff",8,2),r(x.PORTAL_ROSIE,5,10,"#ffe066",6,2),s(x.PORTAL_HARVEY,["#1d62d9","#38b6ff","#ffcd00","#70d6ff"]),r(x.PORTAL_HARVEY,4,4,"#ffffff",8,2),r(x.PORTAL_HARVEY,5,10,"#ffcd00",6,2);let h=[[x.LEGO_RED_TOP,x.LEGO_RED_SIDE,"#e32619"],[x.LEGO_BLUE_TOP,x.LEGO_BLUE_SIDE,"#0057a8"],[x.LEGO_YELLOW_TOP,x.LEGO_YELLOW_SIDE,"#f7d117"],[x.LEGO_GREEN_TOP,x.LEGO_GREEN_SIDE,"#28a745"],[x.LEGO_ORANGE_TOP,x.LEGO_ORANGE_SIDE,"#ff7b00"],[x.LEGO_WHITE_TOP,x.LEGO_WHITE_SIDE,"#f0f3f7"],[x.LEGO_PURPLE_TOP,x.LEGO_PURPLE_SIDE,"#8b3dff"],[x.BRICK_PINK_TOP,x.BRICK_PINK_SIDE,"#ff66b3"],[x.BRICK_SKY_TOP,x.BRICK_SKY_SIDE,"#5cc8ff"],[x.BRICK_MINT_TOP,x.BRICK_MINT_SIDE,"#4ee69d"]];for(let[u,g,b]of h){let y=$r(b,1.22),I=$r(b,.76);r(g,0,0,b,16,16),r(g,0,0,y,16,1),r(g,0,0,y,1,16),r(g,0,15,I,16,1),r(g,15,0,I,1,16),r(g,2,2,y,1,11),r(u,0,0,b,16,16),r(u,0,0,y,16,1),r(u,0,15,I,16,1);for(let T of[2,10])for(let A of[2,10])r(u,T,A,y,4,1),r(u,T,A+1,b,4,2),r(u,T,A+3,I,4,1)}let d=u=>{s(u,["#323741","#292d36","#3c424f","#23262e"]);for(let g of[3,7,11,15])r(u,0,g,"#1d2027",16,1),r(u,g*3%11,g-1,"#484f5e",5,1)};d(x.DEEPSLATE),s(x.OBSIDIAN,["#161024","#211636","#100b1c","#2c1d47"]);for(let[u,g]of[[2,3],[9,2],[5,8],[12,10],[3,13],[10,14]])r(x.OBSIDIAN,u,g,"#4e3180",3,1),r(x.OBSIDIAN,u+1,g+1,"#6c46ab",1,1);let f=(u,g,b,y)=>{d(u);for(let[I,T]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(u,I,T,g,3,3),r(u,I,T,b,2,1),r(u,I+2,T+2,y,1,1)};f(x.COAL_ORE,"#15171c","#2c3038","#090a0c"),f(x.DEEP_GOLD_ORE,"#f5b800","#fff28c","#b57b00"),f(x.EMERALD_ORE,"#17dd62","#82ffad","#0b8f3c"),f(x.DEEP_DIAMOND_ORE,"#4eedd9","#bdfff6","#199e8d"),d(x.DINO_FOSSIL),r(x.DINO_FOSSIL,7,1,"#f4eedc",2,14);for(let u of[3,7,11])r(x.DINO_FOSSIL,2,u,"#f4eedc",12,2),r(x.DINO_FOSSIL,3,u,"#ffffff",10,1),r(x.DINO_FOSSIL,2,u+2,"#cfc4a9",2,1),r(x.DINO_FOSSIL,12,u+2,"#cfc4a9",2,1);s(x.IRON_ORE,["#7d7d7d","#868686","#737373","#8f8f8f"]);for(let[u,g]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(x.IRON_ORE,u,g,"#d8af93",3,3),r(x.IRON_ORE,u,g,"#f7decb",2,1),r(x.IRON_ORE,u+2,g+2,"#996d51",1,1);for(let u=0;u<16;u++)for(let g=0;g<16;g++){let b=(g+u)%8,y=b<4?b===0?"#f0f5fa":"#ffffff":b===4?"#ff3b47":"#d91925";r(x.CANDY_CANE,g,u,y)}s(x.PINE_NEEDLES,["#144d29","#1c6336","#0f3b1f","#227540"]);for(let[u,g,b]of[[3,3,"#ff2a38"],[11,4,"#ffe600"],[7,8,"#4eedd9"],[3,12,"#ffe600"],[12,11,"#ff5cb8"]])r(x.PINE_NEEDLES,u,g,b,2,2),r(x.PINE_NEEDLES,u,g,"#ffffff",1,1);s(x.XMAS_PRESENT,["#d91e2a","#c41622","#e82c38"]),r(x.XMAS_PRESENT,6,0,"#ffd700",4,16),r(x.XMAS_PRESENT,0,6,"#ffd700",16,4),r(x.XMAS_PRESENT,7,0,"#fff49c",2,16),r(x.XMAS_PRESENT,0,7,"#fff49c",16,2),r(x.XMAS_PRESENT,5,5,"#ffae00",6,6),r(x.XMAS_PRESENT,6,6,"#fff8bf",4,4),s(x.PORTAL_XMAS,["#16823e","#d91e2a","#1fa650","#ff3b47","#ffd700"]);for(let[u,g]of[[3,3],[11,4],[7,8],[4,12],[11,12]])r(x.PORTAL_XMAS,u,g,"#fff8bf",2,2);let[m,E]=n(x.FIRE);e.clearRect(m,E,$n,$n);for(let u=1;u<15;u++){let g=5+u*7%10;for(let b=16-g;b<16;b++)r(x.FIRE,u,b,b>11?"#fff29c":b>7?"#ffc328":"#ff651f")}let _=new Gt(i);_.magFilter=yt,_.minFilter=yt,_.colorSpace=ut,_.generateMipmaps=!1,_.needsUpdate=!0;let p=new Map;for(let u of Object.values(lt))u.inInventory&&p.set(u.id,Ig(i,u.tiles,!!u.isLego));return{atlasCanvas:i,texture:_,iconDataUrls:p}}function Ig(i,e,t){let s=document.createElement("canvas");s.width=64,s.height=64;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let o=(h,d)=>{let f=document.createElement("canvas");f.width=16,f.height=16;let m=f.getContext("2d");m.imageSmoothingEnabled=!1;let E=h%Nt*16,_=Math.floor(h/Nt)*16;return m.drawImage(i,E,_,16,16,0,0,16,16),d<1&&(m.fillStyle=`rgba(0,0,0,${1-d})`,m.globalCompositeOperation="source-atop",m.fillRect(0,0,16,16)),f},a=o(e[0],1),l=o(e[1],.82),c=o(e[1],.65);if(r.save(),r.translate(32,10),r.transform(1.4,.7,-1.4,.7,0,0),r.drawImage(a,0,0),r.restore(),r.save(),r.translate(9.6,21.2),r.transform(1.4,.7,0,1.55,0,0),r.drawImage(l,0,0),r.restore(),r.save(),r.translate(32,32.4),r.transform(1.4,-.7,0,1.55,0,0),r.drawImage(c,0,0),r.restore(),t)for(let[h,d]of[[32,15],[22,20],[42,20],[32,25]])r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(h-4,d-1,8,5),r.drawImage(a,1,1,4,4,h-4,d-4,8,5),r.fillStyle="rgba(255,255,255,0.35)",r.fillRect(h-3,d-4,6,2);return s.toDataURL()}var $t=16,kt=-20,Jr=48,Cg=Jr-kt,jr=8,Qr=8,Mt=jr*$t,Tt=Qr*$t,Lg=[{dir:[0,1,0],shade:1,tileSlot:0,corners:[{pos:[0,1,1],uv:[0,1],aoOffsets:[[-1,1,0],[0,1,1],[-1,1,1]]},{pos:[1,1,1],uv:[1,1],aoOffsets:[[1,1,0],[0,1,1],[1,1,1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,1,0],[0,1,-1],[1,1,-1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,1,0],[0,1,-1],[-1,1,-1]]}]},{dir:[0,-1,0],shade:.52,tileSlot:2,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,-1,0],[0,-1,-1],[-1,-1,-1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,-1,0],[0,-1,-1],[1,-1,-1]]},{pos:[1,0,1],uv:[1,0],aoOffsets:[[1,-1,0],[0,-1,1],[1,-1,1]]},{pos:[0,0,1],uv:[0,0],aoOffsets:[[-1,-1,0],[0,-1,1],[-1,-1,1]]}]},{dir:[0,0,1],shade:.84,tileSlot:1,corners:[{pos:[0,0,1],uv:[0,1],aoOffsets:[[-1,0,1],[0,-1,1],[-1,-1,1]]},{pos:[1,0,1],uv:[1,1],aoOffsets:[[1,0,1],[0,-1,1],[1,-1,1]]},{pos:[1,1,1],uv:[1,0],aoOffsets:[[1,0,1],[0,1,1],[1,1,1]]},{pos:[0,1,1],uv:[0,0],aoOffsets:[[-1,0,1],[0,1,1],[-1,1,1]]}]},{dir:[0,0,-1],shade:.8,tileSlot:1,corners:[{pos:[1,0,0],uv:[0,1],aoOffsets:[[1,0,-1],[0,-1,-1],[1,-1,-1]]},{pos:[0,0,0],uv:[1,1],aoOffsets:[[-1,0,-1],[0,-1,-1],[-1,-1,-1]]},{pos:[0,1,0],uv:[1,0],aoOffsets:[[-1,0,-1],[0,1,-1],[-1,1,-1]]},{pos:[1,1,0],uv:[0,0],aoOffsets:[[1,0,-1],[0,1,-1],[1,1,-1]]}]},{dir:[1,0,0],shade:.7,tileSlot:1,corners:[{pos:[1,0,1],uv:[0,1],aoOffsets:[[1,0,1],[1,-1,0],[1,-1,1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,0,-1],[1,-1,0],[1,-1,-1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,0,-1],[1,1,0],[1,1,-1]]},{pos:[1,1,1],uv:[0,0],aoOffsets:[[1,0,1],[1,1,0],[1,1,1]]}]},{dir:[-1,0,0],shade:.68,tileSlot:1,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,0,-1],[-1,-1,0],[-1,-1,-1]]},{pos:[0,0,1],uv:[1,1],aoOffsets:[[-1,0,1],[-1,-1,0],[-1,-1,1]]},{pos:[0,1,1],uv:[1,0],aoOffsets:[[-1,0,1],[-1,1,0],[-1,1,1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,0,-1],[-1,1,0],[-1,1,-1]]}]}],Og=[.46,.66,.83,1],eo=class{constructor(e){C(this,"data",new Uint8Array(Mt*Cg*Tt));C(this,"userDeltas",new Map);C(this,"group",new ye);C(this,"opaqueMat");C(this,"waterMat");C(this,"chunkMeshes",new Map);C(this,"dirtyChunks",new Set);C(this,"physics",new Ts(this,Mt,Tt,kt));C(this,"onRecordedCell");C(this,"simulateFluids",!0);this.opaqueMat=new Xe({map:e,vertexColors:!0,alphaTest:.4}),this.waterMat=new Xe({map:e,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1})}hasActiveFluids(){return this.physics.hasActive()}snapshotFluidState(){return this.physics.snapshot()}restoreFluidState(e){this.physics.restore(e)}clearFluidState(){this.physics.clear()}index(e,t,n){return(t-kt)*(Mt*Tt)+n*Mt+e}inBounds(e,t,n){return e>=0&&e<Mt&&t>=kt&&t<Jr&&n>=0&&n<Tt}getBlock(e,t,n){return this.inBounds(e,t,n)?this.data[this.index(e,t,n)]:0}setBlock(e,t,n,s,r=!1){if(!this.inBounds(e,t,n))return!1;let o=this.index(e,t,n);if(this.data[o]===s)return!1;this.data[o]=s,r&&(this.userDeltas.set(o,s),this.onRecordedCell?.(o,s)),this.simulateFluids&&this.physics.changed(e,t,n,s);let l=Math.floor(e/$t),c=Math.floor(n/$t);this.markChunkDirty(l,c);let h=e%$t,d=n%$t;return h===0&&l>0&&this.markChunkDirty(l-1,c),h===$t-1&&l<jr-1&&this.markChunkDirty(l+1,c),d===0&&c>0&&this.markChunkDirty(l,c-1),d===$t-1&&c<Qr-1&&this.markChunkDirty(l,c+1),!0}isSolid(e,t,n){if(t<kt)return!0;if(!this.inBounds(e,t,n))return e<0||e>=Mt||n<0||n>=Tt;let s=this.data[this.index(e,t,n)];return lt[s]?.solid??!1}isOpaqueForAO(e,t,n){if(!this.inBounds(e,t,n))return!1;let s=this.data[this.index(e,t,n)];return lt[s]?.opaque??!1}markAllChunksDirty(){for(let e=0;e<Qr;e++)for(let t=0;t<jr;t++)this.markChunkDirty(t,e)}markChunkDirty(e,t){e<0||e>=jr||t<0||t>=Qr||this.dirtyChunks.add(`${e},${t}`)}rebuildDirtyChunks(e=64){let t=0;for(let n of Array.from(this.dirtyChunks)){this.dirtyChunks.delete(n);let[s,r]=n.split(",").map(Number);if(this.rebuildChunk(s,r),t++,t>=e)break}}rebuildChunk(e,t){let n=`${e},${t}`,s=this.chunkMeshes.get(n);s?.opaque&&(this.group.remove(s.opaque),s.opaque.geometry.dispose()),s?.water&&(this.group.remove(s.water),s.water.geometry.dispose());let r=[],o=[],a=[],l=[],c=[],h=[],d=[],f=[],m=e*$t,E=t*$t,_=1/Nt,p=1/As,u=8e-4;for(let b=kt;b<Jr;b++)for(let y=E;y<E+$t;y++)for(let I=m;I<m+$t;I++){let T=this.getBlock(I,b,y);if(T===0)continue;let A=lt[T];if(!A)continue;let L=!!A.translucent,M=L?c:r,v=L?h:o,O=L?d:a,X=L?f:l;for(let z=0;z<6;z++){let $=Lg[z],j=I+$.dir[0],K=b+$.dir[1],ne=y+$.dir[2],Y=this.getBlock(j,K,ne),le=lt[Y];if(L){if(Y===T||le?.opaque)continue}else if(A.cutout){if(le?.opaque)continue}else if(le?.opaque)continue;let he=A.tiles[$.tileSlot],be=he%Nt,De=Math.floor(he/Nt),je=be*_+u,J=(be+1)*_-u,re=1-De*p-u,ge=1-(De+1)*p+u,se=M.length/3,Te=[];for(let Pe=0;Pe<4;Pe++){let Ie=$.corners[Pe];M.push(I+Ie.pos[0],b+Ie.pos[1]-((T===10||T===16)&&$.dir[1]===1?.12:0),y+Ie.pos[2]);let st=Ie.uv[0]===0?je:J,Oe=Ie.uv[1]===0?re:ge;v.push(st,Oe);let Fe=$.shade;if(A.emissive)Te.push(3),Fe=1;else{let D=this.isOpaqueForAO(I+Ie.aoOffsets[0][0],b+Ie.aoOffsets[0][1],y+Ie.aoOffsets[0][2])?1:0,_t=this.isOpaqueForAO(I+Ie.aoOffsets[1][0],b+Ie.aoOffsets[1][1],y+Ie.aoOffsets[1][2])?1:0,Ue=this.isOpaqueForAO(I+Ie.aoOffsets[2][0],b+Ie.aoOffsets[2][1],y+Ie.aoOffsets[2][2])?1:0,Ke=D&&_t?0:3-(D+_t+Ue);Te.push(Ke),Fe*=Og[Ke]}O.push(Fe,Fe,Fe)}Te[0]+Te[2]>Te[1]+Te[3]?X.push(se,se+1,se+2,se,se+2,se+3):X.push(se+1,se+2,se+3,se+1,se+3,se),A.isLego&&z===0&&Y===0&&this.appendLegoStuds(I,b+1,y,A.tiles[0],_,p,u,r,o,a,l)}}let g={};if(l.length>0){let b=new Rt;b.setAttribute("position",new at(r,3)),b.setAttribute("uv",new at(o,2)),b.setAttribute("color",new at(a,3)),b.setIndex(l),b.computeBoundingSphere();let y=new G(b,this.opaqueMat);this.group.add(y),g.opaque=y}if(f.length>0){let b=new Rt;b.setAttribute("position",new at(c,3)),b.setAttribute("uv",new at(h,2)),b.setAttribute("color",new at(d,3)),b.setIndex(f),b.computeBoundingSphere();let y=new G(b,this.waterMat);y.renderOrder=2,this.group.add(y),g.water=y}this.chunkMeshes.set(n,g)}appendLegoStuds(e,t,n,s,r,o,a,l,c,h,d){let f=s%Nt,m=Math.floor(s/Nt),E=(f+.5)*r,_=1-(m+.5)*o,p=.14,u=.13,g=[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],b=(y,I,T,A,L)=>{let M=l.length/3;l.push(...y,...I,...T,...A),c.push(E,_,E+a,_,E+a,_+a,E,_+a);for(let v=0;v<4;v++)h.push(L,L,L);d.push(M,M+1,M+2,M,M+2,M+3)};for(let[y,I]of g){let T=e+y-u,A=e+y+u,L=n+I-u,M=n+I+u,v=t,O=t+p;b([T,O,M],[A,O,M],[A,O,L],[T,O,L],1.05),b([T,v,M],[A,v,M],[A,O,M],[T,O,M],.88),b([A,v,L],[T,v,L],[T,O,L],[A,O,L],.78),b([A,v,M],[A,v,L],[A,O,L],[A,O,M],.72),b([T,v,L],[T,v,M],[T,O,M],[T,O,L],.72)}}raycast(e,t,n=7.5,s=!1){let r=t.x,o=t.y,a=t.z,l=Math.hypot(r,o,a);if(l<1e-6)return null;let c=r/l,h=o/l,d=a/l,f=Math.floor(e.x),m=Math.floor(e.y),E=Math.floor(e.z),_=c>0?1:-1,p=h>0?1:-1,u=d>0?1:-1,g=c===0?1/0:Math.abs(1/c),b=h===0?1/0:Math.abs(1/h),y=d===0?1/0:Math.abs(1/d),I=c===0?1/0:(c>0?f+1-e.x:e.x-f)*g,T=h===0?1/0:(h>0?m+1-e.y:e.y-m)*b,A=d===0?1/0:(d>0?E+1-e.z:e.z-E)*y,L=0,M=0,v=0,O=0;for(;L<=n;){if(this.inBounds(f,m,E)){let X=this.getBlock(f,m,E);if(!(X===0||X===75||X===61||X===62||X===74||!s&&(X===10||X===16)))return{x:f,y:m,z:E,nx:M,ny:v,nz:O,placeX:f+M,placeY:m+v,placeZ:E+O,blockId:X,distance:L}}I<T?I<A?(f+=_,L=I,I+=g,M=-_,v=0,O=0):(E+=u,L=A,A+=y,M=0,v=0,O=-u):T<A?(m+=p,L=T,T+=b,M=0,v=-p,O=0):(E+=u,L=A,A+=y,M=0,v=0,O=-u)}return null}getHighestSolidY(e,t){let n=Math.max(0,Math.min(Mt-1,Math.floor(e))),s=Math.max(0,Math.min(Tt-1,Math.floor(t)));for(let r=Jr-1;r>=kt;r--)if(this.isSolid(n,r,s))return r+1;return kt+1}serializeDeltas(){return Array.from(this.userDeltas.entries())}applyDeltas(e){this.userDeltas.clear();for(let[t,n]of e)t>=0&&t<this.data.length&&(this.data[t]=n,this.userDeltas.set(t,n));this.markAllChunksDirty()}detonateTNT(e,t,n,s=2.6,r,o){let a=[];this.inBounds(e,t,n)&&(this.setBlock(e,t,n,0,!0),a.push([e,t,n]));let l=Math.ceil(s),c=s*s;for(let h=-l;h<=l;h++)for(let d=-l;d<=l;d++)for(let f=-l;f<=l;f++){if(f===0&&h===0&&d===0||f*f+h*h*1.15+d*d>c)continue;let m=e+f,E=t+h,_=n+d;if(!this.inBounds(m,E,_)||E<=kt)continue;let p=this.getBlock(m,E,_);if(p===0||p===64)continue;if(p===20){this.setBlock(m,E,_,0,!0),a.push([m,E,_]),o?.(m,E,_);continue}let u=lt[p];!u||!u.breakable||this.setBlock(m,E,_,0,!0)&&(a.push([m,E,_]),r?.(p,m,E,_))}return a}stepFluids(e){return this.simulateFluids?this.physics.step(e):0}};var gi={targetWorld:"rosie",label:"\u{1F451} ROSIE'S CASTLE PORTAL",x:76.5,y:9.5,z:51.5,arrivalX:33.5,arrivalY:9.5,arrivalZ:61.5,arrivalYaw:0},Ei={targetWorld:"harvey",label:"\u26BD HARVEY'S STADIUM PORTAL",x:45.5,y:9.5,z:58.5,arrivalX:68.5,arrivalY:10.5,arrivalZ:58.5,arrivalYaw:0},Vh=[{name:"North Stand Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:23.2,maxZ:26.2},{name:"South Kop Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:61.8,maxZ:64.8}],io=[{id:"home",label:"Home",emoji:"\u{1F3E0}",x:68.5,y:10.5,z:58.5,yaw:0,pitch:.09},{id:"stadium",label:"Pitch",emoji:"\u26BD",x:33.5,y:9.5,z:46.8,yaw:0,pitch:-.05},{id:"lego",label:"LEGO",emoji:"\u{1F9F1}",x:92.5,y:9.5,z:56.5,yaw:0,pitch:.05},{id:"mine",label:"Mine",emoji:"\u26CF\uFE0F",x:96.5,y:9.2,z:76.2,yaw:Math.PI,pitch:-.05},{id:"lava",label:"Arena",emoji:"\u{1F30B}",x:64.5,y:9.5,z:79.5,yaw:Math.PI,pitch:.1},{id:"obby",label:"Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}];var is={targetWorld:"christmas",label:"\u{1F384}\u2728 SECRET CHRISTMAS PORTAL!",x:80.5,y:-14.5,z:77.5,arrivalX:64.5,arrivalY:9.5,arrivalZ:62.5,arrivalYaw:0},so=[{id:"tree",label:"Xmas Tree",emoji:"\u{1F384}",x:64.5,y:9.5,z:61.5,yaw:0,pitch:.14},{id:"santa",label:"Workshop",emoji:"\u{1F385}",x:34.5,y:9.5,z:55.5,yaw:0,pitch:.08},{id:"rink",label:"Ice Rink",emoji:"\u26F8\uFE0F",x:96.5,y:9.5,z:65.5,yaw:0,pitch:.05},{id:"gifts",label:"Presents",emoji:"\u{1F381}",x:64.5,y:9.5,z:53.5,yaw:0,pitch:.1}],Is=[{id:"castle",label:"Castle",emoji:"\u{1F3F0}",x:33.5,y:9.5,z:61.5,yaw:0,pitch:.1},{id:"frozen",label:"Frozen",emoji:"\u2744\uFE0F",x:94.5,y:9.5,z:59.5,yaw:0,pitch:.12},{id:"meadow",label:"Unicorns",emoji:"\u{1F984}",x:64.5,y:9.5,z:78.5,yaw:Math.PI,pitch:.1},{id:"pool",label:"Lagoon",emoji:"\u{1F3CA}\u200D\u2640\uFE0F",x:64.5,y:9.5,z:58.5,yaw:0,pitch:.1},{id:"obby",label:"Sky Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}];var Pg={H:["10001","10001","10001","11111","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],V:["10001","10001","10001","10001","10001","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],Y:["10001","10001","01010","00100","00100","00100","00100"],O:["01110","10001","10001","10001","10001","10001","01110"],S:["01111","10000","10000","01110","00001","00001","11110"],I:["11111","00100","00100","00100","00100","00100","11111"],X:["10001","10001","01010","00100","01010","10001","10001"],M:["10001","11011","10101","10101","10001","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"]};function U(i,e,t,n,s,r,o,a){let l=Math.max(0,Math.min(e,s)),c=Math.min(Mt-1,Math.max(e,s)),h=Math.max(kt,Math.min(t,r)),d=Math.min(47,Math.max(t,r)),f=Math.max(0,Math.min(n,o)),m=Math.min(Tt-1,Math.max(n,o));for(let E=h;E<=d;E++)for(let _=f;_<=m;_++)for(let p=l;p<=c;p++)i.data[i.index(p,E,_)]=a}function ns(i,e,t,n,s=7){let r=n==="to-christmas"?71:n==="to-rosie"?40:26,o=n==="to-christmas"?13:n==="to-rosie"?13:27,a=n==="to-christmas"?48:n==="to-rosie"?44:25,l=n==="to-christmas"?73:n==="to-rosie"?45:29,c=n==="to-christmas"?74:n==="to-rosie"?61:62;U(i,e-4,s,t-3,e+4,s,t+4,o),U(i,e-2,s,t-3,e+2,s,t+4,a),U(i,e-4,s+1,t-3,e+4,s+8,t+4,0),U(i,e-3,s+1,t,e-3,s+6,t+1,r),U(i,e+3,s+1,t,e+3,s+6,t+1,r),U(i,e-3,s+6,t,e+3,s+6,t+1,r),U(i,e-2,s+1,t,e+2,s+5,t+1,c);for(let h of[t,t+1])i.data[i.index(e-3,s+6,h)]=18,i.data[i.index(e+3,s+6,h)]=18;U(i,e-2,s+7,t,e+2,s+7,t+1,o),i.data[i.index(e,s+8,t)]=l,i.data[i.index(e,s+8,t+1)]=l}function Kh(i,e){let t=[[45,9,77,17],[41,12,81,e?58:30],[37,14,84,e?59:31],[34,16,88,e?56:17],[34,20,93,e?57:32],[38,22,97,e?60:33],[42,24,99,e?56:17]];for(let[n,s,r,o]of t)U(i,n-1,s,r-1,n+1,s,r+1,o);U(i,38,27,101,46,27,109,e?56:39),U(i,39,28,102,45,28,108,13),i.data[i.index(42,29,105)]=e?45:29,i.data[i.index(39,29,102)]=14,i.data[i.index(45,29,102)]=14,i.data[i.index(39,29,108)]=18,i.data[i.index(45,29,108)]=18}function Ll(i,e="harvey"){if(i.userDeltas.clear(),i.clearFluidState(),i.data.fill(0),e==="christmas"){zg(i),i.markAllChunksDirty();return}if(e==="rosie"||e==="frozen"||e==="rainbow"){Fg(i,e),i.markAllChunksDirty();return}if(e==="lego"){no(i);for(let t=0;t<Tt;t++)for(let n=0;n<Mt;n++){for(let r=2;r<=6;r++)i.data[i.index(n,r,t)]=2;let s=(Math.floor(n/16)+Math.floor(t/16))%2===0;i.data[i.index(n,7,t)]=s?33:1}to(i,"HARVEY",52,!1),Wh(i),ns(i,76,51,"to-rosie"),i.markAllChunksDirty();return}no(i);for(let t=0;t<Tt;t++)for(let n=0;n<Mt;n++){let s=Math.sin(n*.075)*2.1+Math.cos(t*.07)*2.1+Math.sin((n+t)*.045)*1.6,r=Math.round(7.5+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35)));let o=n>=11&&n<=55&&t>=18&&t<=70,a=n>=55&&n<=80&&t>=46&&t<=76,l=n>=78&&n<=112&&t>=26&&t<=64,c=n>=46&&n<=84&&t>=75&&t<=112,h=n>=84&&n<=105&&t>=74&&t<=97;(o||a||l||c||h)&&(r=7);let d=!o&&!a&&!l&&!c&&!h&&t>66&&t<74&&n>84&&n<118;d&&(r=5);for(let f=2;f<=r;f++){let m=3;if(f===r)m=r<=5?9:1;else if(f>=r-2)m=2;else{let _=((n*26544357^f*19349663^t*83492791)>>>0)%100;_<9?m=70:_>=9&&_<16&&(m=65)}i.data[i.index(n,f,t)]=m}d&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}to(i,e==="daddy"?"DADDY":"HARVEY",52,!1),Bg(i),Dg(i),Wh(i),Ng(i),Kh(i,!1),kg(i),ns(i,76,51,"to-rosie");for(let[t,n]of[[8,18],[6,40],[8,66],[18,82],[108,80],[114,48],[116,26],[92,18],[38,14]])Yh(i,t,i.getHighestSolidY(t,n),n,6,8);i.markAllChunksDirty()}function Yh(i,e,t,n,s,r){U(i,e,t,n,e,t+4,n,s),U(i,e-2,t+3,n-2,e+2,t+4,n+2,r),U(i,e-1,t+5,n-1,e+1,t+6,n+1,r),U(i,e,t,n,e,t+4,n,s)}function to(i,e,t,n){let o=n?42:26,a=n?13:27;U(i,t-2,12,14,t+e.length*6+1,14,16,o),U(i,t-2,14,16,t+e.length*6+1,14,16,a);for(let l=0;l<e.length;l++){let c=Pg[e[l]];if(!c)continue;let h=t+l*6,d=n?l%2===0?41:50:25,f=n?43:26;for(let m=0;m<7;m++)for(let E=0;E<5;E++)if(c[m][E]==="1"){let _=15+(6-m);i.data[i.index(h+E,_,16)]=m===0?13:d,i.data[i.index(h+E,_,15)]=f}}for(let l=t;l<=t+e.length*6-2;l+=6)i.data[i.index(l,14,17)]=18}function Bg(i){for(let l=24;l<=64;l++){let c=Math.floor((l-26)/3)%2===0;for(let h=17;h<=49;h++){i.data[i.index(h,7,l)]=c?21:22;for(let d=8;d<=24;d++)i.data[i.index(h,d,l)]=0}}for(let l=19;l<=47;l++)i.data[i.index(l,7,26)]=23,i.data[i.index(l,7,62)]=23,i.data[i.index(l,7,44)]=23;for(let l=26;l<=62;l++)i.data[i.index(19,7,l)]=23,i.data[i.index(47,7,l)]=23;for(let l=-4;l<=4;l++)for(let c=-4;c<=4;c++)Math.round(Math.hypot(c,l))===4&&(i.data[i.index(33+c,7,44+l)]=23);i.data[i.index(33,7,44)]=23;for(let l=26;l<=40;l++)i.data[i.index(l,7,32)]=23,i.data[i.index(l,7,56)]=23;for(let l=0;l<=6;l++)i.data[i.index(26,7,26+l)]=23,i.data[i.index(40,7,26+l)]=23,i.data[i.index(26,7,62-l)]=23,i.data[i.index(40,7,62-l)]=23;let a=(l,c)=>{let h=l+c*3,d=Math.min(l,h),f=Math.max(l,h);U(i,29,8,h,37,12,h,24),U(i,29,12,d,37,12,f,24),U(i,29,8,d,29,12,f,24),U(i,37,8,d,37,12,f,24),U(i,29,8,l,29,12,l,25),U(i,37,8,l,37,12,l,25),U(i,29,12,l,37,12,l,25),U(i,30,8,Math.min(l,l+c*2),36,11,Math.max(l,l+c*2),0)};a(26,-1),a(62,1);for(let l=0;l<5;l++){let c=8+l,h=l%3===0?26:l%3===1?25:27;U(i,16-l,8,24,16-l,c,64,h),U(i,50+l,8,24,50+l,c,41,h),U(i,50+l,8,47,50+l,c,64,h)}U(i,11,14,24,12,15,64,26),U(i,12,15,24,12,15,64,27);for(let l=28;l<=60;l+=8)i.data[i.index(12,14,l)]=28,i.data[i.index(54,14,l)]=29;U(i,54,14,24,55,15,41,26),U(i,54,14,47,55,15,64,26),U(i,50,12,41,55,13,47,26),i.data[i.index(55,13,44)]=29,i.data[i.index(55,13,43)]=28,i.data[i.index(55,13,45)]=28;for(let[l,c]of[[15,21],[51,21],[15,67],[51,67]])U(i,l,8,c,l,21,c,5),U(i,l-1,22,c-1,l+1,24,c+1,18),U(i,l-1,25,c-1,l+1,25,c+1,26)}function Dg(i){U(i,50,7,43,66,7,45,5),U(i,63,7,43,65,7,79,5),U(i,65,7,54,86,7,56,5);let e=67,t=73,n=60,s=66;U(i,e,7,n,t,11,s,7),U(i,e+1,8,n+1,t-1,11,s-1,0);for(let r of[e,t])for(let o of[n,s])U(i,r,8,o,r,11,o,6);U(i,e,8,n+2,e,10,n+4,0),U(i,e+2,9,n,e+4,10,n,11),U(i,t,9,n+2,t,10,n+4,11),U(i,t-1,8,s-1,t-1,9,s-1,19),i.data[i.index(e+3,11,n+3)]=18,i.data[i.index(e,11,n+3)]=29,U(i,e-1,12,n-1,t+1,12,s+1,30),U(i,e,13,n,t,13,s,32),U(i,60,8,52,61,8,53,17)}function Wh(i){U(i,84,7,38,100,7,54,33);let e=[30,32,31,34,36];for(let t=0;t<=16;t++){let n=e[t%e.length];i.data[i.index(84+t,7,38)]=n,i.data[i.index(84+t,7,54)]=n,i.data[i.index(84,7,38+t)]=n,i.data[i.index(100,7,38+t)]=n}U(i,88,8,32,89,13,34,30),U(i,95,8,32,96,13,34,31),U(i,88,14,32,96,15,34,32),U(i,90,16,32,94,16,34,34),U(i,103,8,42,106,9,47,31),U(i,103,10,43,106,11,48,30),U(i,103,12,42,106,13,46,32),U(i,80,8,45,82,8,47,17)}function Ng(i){let e=[[64,8,83,15],[64,9,86,30],[61,10,89,32],[58,11,91,17],[58,14,95,15],[62,15,97,31],[66,16,97,34],[70,17,95,7],[68,8,84,31],[71,9,86,33],[73,10,89,32],[74,11,92,17]];for(let[t,n,s,r]of e)U(i,t-1,8,s-1,t+1,n-1,s+1,5),U(i,t-1,n,s-1,t+1,n,s+1,r);U(i,63,8,100,65,17,102,5),U(i,61,18,98,67,18,104,13),U(i,62,18,99,66,18,103,15),i.data[i.index(64,19,101)]=29,i.data[i.index(61,19,98)]=18,i.data[i.index(67,19,98)]=18,i.data[i.index(61,19,104)]=18,i.data[i.index(67,19,104)]=18}function no(i){for(let n=0;n<Tt;n++)for(let s=0;s<Mt;s++){i.data[i.index(s,kt,n)]=37;let r=s===0||s===Mt-1||n===0||n===Tt-1;for(let o=kt+1;o<=1;o++){if(r){i.data[i.index(s,o,n)]=37;continue}let a=o<=-18&&(s*7+n*11)%5===0?64:63,c=((s*73856093^o*19349663^n*83492791)>>>0)%100;o<=-10&&c<4?a=68:o<=-9&&c>=4&&c<7?a=69:o<=-5&&c>=7&&c<12?a=66:o<=-4&&c>=12&&c<17?a=67:c>=17&&c<23?a=70:c>=23&&c<29&&(a=65),i.data[i.index(s,o,n)]=a}}let e=(n,s,r,o,a,l)=>{for(let c=a;c<=l;c++){let h=(c-a)/Math.max(1,l-a),d=h>.55?1-(h-.55)*.95:1,f=r*d,m=o*d;for(let E=Math.max(2,Math.floor(s-m));E<=Math.min(Tt-3,Math.ceil(s+m));E++)for(let _=Math.max(2,Math.floor(n-f));_<=Math.min(Mt-3,Math.ceil(n+f));_++){let p=(_-n)/Math.max(1,f),u=(E-s)/Math.max(1,m);p*p+u*u<=1&&(i.data[i.index(_,c,E)]=0)}}for(let c=0;c<16;c++){let h=c/16*Math.PI*2,d=Math.round(n+Math.cos(h)*(r-1.5)),f=Math.round(s+Math.sin(h)*(o-1.5));if(i.inBounds(d,a-1,f)){let _=c%4===0?68:c%4===1?66:c%4===2?67:18;i.data[i.index(d,a,f)]=_}let m=Math.round(n+Math.cos(h)*(r*.55)),E=Math.round(s+Math.sin(h)*(o*.55));c%2===0&&i.inBounds(m,l,E)&&(i.data[i.index(m,l,E)]=c%4===0?51:18)}};e(94,90,13,12,-15,-3),e(66,64,13,12,-15,-4),e(34,44,13,12,-15,-4);let t=(n,s,r,o)=>{let a=Math.max(Math.abs(r-n),Math.abs(o-s));for(let l=0;l<=a;l++){let c=a===0?0:l/a,h=Math.round(n+(r-n)*c),d=Math.round(s+(o-s)*c);U(i,h-2,-15,d-2,h+2,-11,d+2,0),U(i,h-2,-16,d-2,h+2,-16,d+2,63),l%5===0&&(i.data[i.index(h,-11,d)]=18,i.data[i.index(h-2,-14,d)]=66,i.data[i.index(h+2,-14,d)]=68)}};t(86,84,73,69),t(59,59,41,49),U(i,95,-4,91,97,0,93,0),U(i,94,-16,90,98,-16,94,15),U(i,95,-15,91,97,-15,93,17),U(i,91,-9,89,93,-9,91,17),U(i,91,-10,89,93,-10,91,13),U(i,86,-15,86,88,-12,88,68),i.data[i.index(87,-11,87)]=14,i.data[i.index(87,-10,87)]=51,U(i,61,-12,64,71,-12,64,69);for(let n of[62,65,68])U(i,n,-15,61,n,-12,61,69),U(i,n,-15,67,n,-12,67,69),U(i,n,-12,61,n,-12,67,69);U(i,72,-13,62,74,-10,66,69),i.data[i.index(74,-11,63)]=18,i.data[i.index(74,-11,65)]=18,U(i,65,-15,58,67,-15,60,17),U(i,31,-15,41,37,-15,47,66),U(i,32,-14,42,36,-14,46,68),U(i,33,-13,43,35,-13,45,14),i.data[i.index(34,-12,44)]=29,i.data[i.index(34,-11,44)]=18,U(i,39,-15,43,41,-15,45,17),e(80,77,9,9,-15,-4),U(i,73,-16,70,87,-16,84,47),ns(i,80,77,"to-christmas",-16);for(let[n,s]of[[75,73],[85,73],[75,82],[85,82]])U(i,n,-15,s,n,-12,s,71),i.data[i.index(n,-11,s)]=18;i.data[i.index(76,-15,75)]=73,i.data[i.index(84,-15,75)]=73}function kg(i){U(i,65,7,75,98,7,77,5),U(i,92,7,75,100,7,81,5),U(i,91,8,75,101,16,80,0),U(i,91,8,82,101,11,96,3),U(i,91,12,82,101,12,96,1),U(i,92,13,83,100,13,95,1),U(i,92,1,81,100,11,95,37),U(i,93,2,82,99,10,94,5),U(i,94,3,87,98,9,93,0);for(let e=0;e<5;e++){let t=82+e,n=7-e;U(i,94,2,t,98,n,t,5),U(i,94,n+1,t,98,Math.min(10,n+4),t,0),e%2===0&&(i.data[i.index(94,Math.min(10,n+3),t)]=18,i.data[i.index(98,Math.min(10,n+3),t)]=18)}for(let[e,t]of[[94,87],[98,87],[94,93],[98,93]])U(i,e,3,t,e,6,t,26),i.data[i.index(e,7,t)]=18;U(i,95,2,88,97,2,90,13),i.data[i.index(96,3,89)]=14,U(i,95,1,91,97,2,93,63),U(i,92,8,80,93,13,81,6),U(i,99,8,80,100,13,81,6),U(i,92,12,80,100,13,81,7),U(i,94,8,80,98,11,80,0),i.data[i.index(93,11,79)]=18,i.data[i.index(99,11,79)]=18,U(i,94,14,80,98,14,81,13),U(i,95,15,80,97,15,80,14),i.data[i.index(96,16,80)]=29,U(i,94,8,81,98,11,81,64),i.data[i.index(96,9,81)]=13,i.data[i.index(96,10,81)]=14}function Fg(i,e){no(i);for(let t=0;t<Tt;t++)for(let n=0;n<Mt;n++){let s=e==="frozen"||e==="rosie"&&n>=76&&t<=68,r=e==="rainbow"?0:Math.sin(n*.07)*1.8+Math.cos(t*.07)*1.8+Math.sin((n+t)*.04)*1.3,o=Math.round(7.4+r);t<18&&(o=Math.max(o,11+Math.round((18-t)*.35)));let a=n>=14&&n<=53&&t>=22&&t<=65,l=n>=53&&n<=77&&t>=38&&t<=74,c=n>=77&&n<=112&&t>=22&&t<=64,h=n>=44&&n<=86&&t>=74&&t<=112;(a||l||c||h||e==="rainbow")&&(o=7);let d=e==="rosie"&&n>=17&&n<=49&&t>=25&&t<=55&&(n<=19||n>=47||t<=27||t>=53)&&!(n>=31&&n<=35&&t>=52),f=e==="rosie"&&n>=57&&n<=71&&t>=42&&t<=51;(d||f)&&(o=5);for(let m=2;m<=o;m++){let E=m<=o-2?3:2;if(m<=o-2){let p=((n*26544357^m*19349663^t*83492791)>>>0)%100;p<9?E=70:p>=9&&p<16&&(E=65)}m===o&&(o<=5?E=s?49:39:s?E=47:E=38),i.data[i.index(n,m,t)]=E}(d||f)&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}if(to(i,"ROSIE",50,!0),e!=="frozen"&&Ug(i),e!=="rainbow"&&Hg(i,e==="frozen"?48:94),Gg(i),Kh(i,!0),e==="rosie"){U(i,35,7,57,94,7,59,39),U(i,63,7,52,65,7,81,39),U(i,63,7,41,72,7,52,41);for(let t=42;t<=51;t++)for(let n=57;n<=71;n++)i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10;U(i,64,8,51,64,8,52,13),i.data[i.index(64,8,50)]=56}ns(i,45,58,"to-harvey");for(let[t,n,s]of[[10,32,!1],[10,56,!1],[24,74,!1],[88,82,!1],[104,74,!1],[82,20,!0],[114,34,!0],[114,54,!0],[42,16,!1]]){let r=s||e==="frozen";Yh(i,t,i.getHighestSolidY(t,n),n,r?49:54,r?50:55)}}function ws(i,e,t,n){for(let s=8;s<=n;s++){let r=s%4===0?39:40;U(i,e-2,s,t-2,e+2,s,t+2,r),i.data[i.index(e-2,s,t-2)]=0,i.data[i.index(e+2,s,t-2)]=0,i.data[i.index(e-2,s,t+2)]=0,i.data[i.index(e+2,s,t+2)]=0}U(i,e-3,n+1,t-3,e+3,n+1,t+3,43),U(i,e-2,n+2,t-2,e+2,n+3,t+2,43),U(i,e-1,n+4,t-1,e+1,n+5,t+1,42),U(i,e,n+6,t,e,n+8,t,13),i.data[i.index(e,n+9,t)]=18}function Ug(i){U(i,20,7,28,46,7,52,39),U(i,22,8,30,44,13,50,40),U(i,23,8,31,43,13,49,0);for(let e=22;e<=44;e+=2)i.data[i.index(e,14,30)]=13,i.data[i.index(e,14,50)]=13;for(let e=30;e<=50;e+=2)i.data[i.index(22,14,e)]=13,i.data[i.index(44,14,e)]=13;for(let e of[26,39])U(i,e,10,50,e+1,12,50,46),U(i,e,10,30,e+1,12,30,46);U(i,28,14,31,38,18,41,41),U(i,29,14,32,37,17,40,0),U(i,31,15,41,35,17,41,46),i.data[i.index(33,16,41)]=45,ws(i,22,30,16),ws(i,44,30,16),ws(i,22,50,16),ws(i,44,50,16),ws(i,33,35,22),U(i,31,8,50,35,12,50,0),U(i,30,12,50,36,13,50,13),i.data[i.index(33,13,50)]=45,U(i,31,7,33,35,7,60,39),U(i,32,7,33,34,7,60,44),U(i,31,8,32,35,8,34,13),U(i,32,9,32,34,11,32,13),i.data[i.index(33,9,33)]=44,i.data[i.index(32,9,33)]=13,i.data[i.index(34,9,33)]=13,i.data[i.index(33,10,32)]=45,i.data[i.index(33,12,32)]=14,U(i,26,8,57,27,8,58,56)}function Hg(i,e){U(i,e-12,7,28,e+12,7,56,48),U(i,e-9,7,31,e+9,7,49,49),U(i,e-8,8,32,e+8,14,48,52),U(i,e-7,8,33,e+7,14,47,0);for(let n=0;n<5;n++){let s=8+n,r=54-n;U(i,e-2,8,r,e+2,s,r,50),i.data[i.index(e-3,s+1,r)]=14,i.data[i.index(e+3,s+1,r)]=14}U(i,e-2,8,48,e+2,11,48,0),U(i,e-4,12,47,e+4,12,50,50),U(i,e-2,13,48,e+2,15,48,0);for(let[n,s,r]of[[e-8,32,20],[e+8,32,20],[e-8,48,20],[e+8,48,20],[e,40,27]])U(i,n-2,8,s-2,n+2,r-5,s+2,49),U(i,n-1,r-4,s-1,n+1,r-2,s+1,50),U(i,n,r-1,s,n,r,s,14),i.data[i.index(n,r+1,s)]=51;U(i,e-6,8,34,e+6,15,46,0),U(i,e-1,8,38,e+1,9,40,14),i.data[i.index(e,10,39)]=51;for(let[n,s]of[[e-6,53],[e+6,53],[e+9,51]])i.data[i.index(n,8,s)]=48,i.data[i.index(n,9,s)]=48,i.data[i.index(n,10,s)]=53}function Gg(i){let e=[58,32,60,59,36];for(let n=82;n<=90;n++)for(let s=58;s<=70;s++){let r=s===58||s===70||n===82||n===90;i.data[i.index(s,7,n)]=r?e[(s+n)%e.length]:35}let t=[30,58,32,60,59,36,57];for(let n=0;n<t.length;n++){let s=14-n*.85;for(let r=0;r<=180;r+=4){let o=r*Math.PI/180,a=Math.round(64+Math.cos(o)*s),l=Math.round(8+Math.sin(o)*s*.95);i.inBounds(a,l,98)&&(i.data[i.index(a,l,98)]=t[n],i.data[i.index(a,l,99)]=t[n])}}U(i,49,8,97,52,9,100,56),U(i,76,8,97,79,9,100,56)}function zg(i){no(i);for(let t=0;t<Tt;t++)for(let n=0;n<Mt;n++){let s=Math.sin(n*.065)*1.6+Math.cos(t*.065)*1.6+Math.sin((n+t)*.04)*1.2,r=Math.round(7.4+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35))),n>=20&&n<=112&&t>=26&&t<=78&&(r=7);for(let o=2;o<=r;o++){let a=3;o===r?a=47:o>=r-1&&(a=48),i.data[i.index(n,o,t)]=a}}to(i,"XMAS",53,!0),U(i,34,7,56,98,7,60,39),U(i,62,7,38,66,7,70,39),U(i,62,8,45,66,13,49,6);let e=[[11,13,8],[14,17,7],[18,21,5],[22,25,4],[26,28,3],[29,30,1]];for(let[t,n,s]of e)for(let r=t;r<=n;r++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)if(a*a+o*o<=s*s+1){let l=a*a+o*o>=(s-1)*(s-1),c=72;if(l&&(Math.abs(a)+Math.abs(o)+r)%5===0){let h=a*3+o*7+r&3;c=h===0?30:h===1?13:h===2?14:18}i.data[i.index(64+a,r,47+o)]=c}U(i,64,31,47,64,34,47,13),U(i,62,32,47,66,32,47,13),i.data[i.index(64,32,47)]=18;for(let[t,n,s]of[[59,51,2],[61,52,1],[67,52,2],[69,51,1],[58,46,2],[70,46,2],[60,42,1],[68,42,1]])U(i,t,8,n,t+1,7+s,n+1,73);U(i,26,7,36,42,7,50,7),U(i,27,8,37,41,13,49,6),U(i,28,8,38,40,12,48,0),U(i,32,8,49,36,11,49,0);for(let t of[27,31,37,41])U(i,t,8,50,t,13,50,71);for(let t=0;t<4;t++)U(i,26+t,14+t,36+t,42-t,14+t,50-t,t%2===0?30:48);U(i,29,8,38,31,19,40,12),i.data[i.index(30,9,40)]=18,U(i,33,8,41,38,9,43,73),U(i,84,7,34,108,7,60,49);for(let t=84;t<=108;t++)i.data[i.index(t,8,34)]=71,i.data[i.index(t,8,60)]=71;for(let t=34;t<=60;t++)i.data[i.index(84,8,t)]=71,i.data[i.index(108,8,t)]=71;for(let t of[36,58])U(i,93,8,t,93,11,t,71),U(i,99,8,t,99,11,t,71),U(i,93,11,t,99,11,t,71);for(let[t,n]of[[48,54],[80,54],[60,62],[68,62]])i.data[i.index(t,8,n)]=48,i.data[i.index(t,9,n)]=48,i.data[i.index(t,10,n)]=53;ns(i,50,65,"to-harvey",7),ns(i,78,65,"to-rosie",7)}var ro=class{constructor(){C(this,"group",new ye);C(this,"position",new B(33.5,8.5,44.5));C(this,"velocity",new B(0,0,0));C(this,"radius",.42);C(this,"goldenMode",!1);C(this,"ballMesh");C(this,"shadowMesh");C(this,"goalCooldown",0);C(this,"onGoalScored");C(this,"onBallKick");this.ballMesh=this.createVoxelBallMesh(!1),this.group.add(this.ballMesh);let e=new Or(.42,12);e.rotateX(-Math.PI/2),this.shadowMesh=new G(e,new Xe({color:0,transparent:!0,opacity:.28})),this.group.add(this.shadowMesh)}setGoldenMode(e){this.goldenMode!==e&&(this.goldenMode=e,this.group.remove(this.ballMesh),this.ballMesh.geometry.dispose(),this.ballMesh=this.createVoxelBallMesh(e),this.group.add(this.ballMesh))}createVoxelBallMesh(e){let t=o=>{let a=document.createElement("canvas");a.width=16,a.height=16;let l=a.getContext("2d");l.fillStyle=e?"#ffd633":"#f7f9fc",l.fillRect(0,0,16,16),l.fillStyle=e?"#1D428A":"#1b1f26",o?(l.fillRect(6,0,4,4),l.fillRect(6,12,4,4),l.fillRect(0,6,4,4),l.fillRect(12,6,4,4)):(l.fillRect(5,4,6,7),l.fillRect(4,5,8,5),l.fillRect(0,0,3,3),l.fillRect(13,0,3,3),l.fillRect(0,13,3,3),l.fillRect(13,13,3,3)),l.fillStyle=e?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",l.fillRect(0,0,16,1),l.fillRect(0,0,1,16);let c=new Gt(a);return c.magFilter=yt,c.minFilter=yt,c.colorSpace=ut,new ve({map:c})},n=t(!1),s=t(!0),r=new q(.72,.72,.72);return new G(r,[n,n,s,s,n,n])}resetToCentreSpot(){this.position.set(33.5,8.6,44.5),this.velocity.set(0,2.5,0)}summonInFrontOfPlayer(e,t,n){let s=e.x-Math.sin(t)*1.65,r=e.z-Math.cos(t)*1.65,o=n.getHighestSolidY(s,r);this.position.set(s,Math.max(e.y+.55,o+.55),r),this.velocity.set(0,2.4,0)}superKick(e,t=18.5){let n=new B(e.x,0,e.z);n.lengthSq()<.001&&n.set(0,0,-1),n.normalize(),this.velocity.x=n.x*t,this.velocity.z=n.z*t,this.velocity.y=Math.max(5.8,e.y*11.5+6.4),this.onBallKick?.(1)}update(e,t,n,s,r){let o=Math.min(e,.05);this.goalCooldown>0&&(this.goalCooldown-=o),this.velocity.y-=21*o;let a=this.position.x-n.x,l=this.position.z-n.z,c=this.position.y-(n.y+.55),h=Math.hypot(a,l);if(h<.88&&Math.abs(c)<1.15){let p=h>.01?a/h:0,u=h>.01?l/h:-1,g=Math.max(5.5,Math.hypot(s.x,s.z)*1.45);this.velocity.x=p*g,this.velocity.z=u*g,this.velocity.y<2.2&&(this.velocity.y=2.6),this.position.x=n.x+p*.9,this.position.z=n.z+u*.9,this.onBallKick?.(.45)}r&&Math.hypot(this.position.x-r.x,this.position.z-r.z)<.85&&this.position.y<r.y+1.85&&(this.velocity.z=Math.abs(this.velocity.z)*.75+4.5,this.velocity.x+=(this.position.x-r.x)*6,this.velocity.y=4.2,this.onBallKick?.(.6)),this.position.y+=this.velocity.y*o,t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y-this.radius),Math.floor(this.position.z))?(this.position.y=Math.floor(this.position.y-this.radius)+1+this.radius,Math.abs(this.velocity.y)>1.6?this.velocity.y=-this.velocity.y*.64:this.velocity.y=0,this.velocity.x*=Math.pow(.22,o),this.velocity.z*=Math.pow(.22,o)):(this.velocity.x*=Math.pow(.75,o),this.velocity.z*=Math.pow(.75,o)),this.velocity.y>0&&t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y+this.radius),Math.floor(this.position.z))&&(this.velocity.y=-this.velocity.y*.6);let d=this.position.x+this.velocity.x*o;t.isSolid(Math.floor(d+Math.sign(this.velocity.x)*this.radius),Math.floor(this.position.y),Math.floor(this.position.z))?this.velocity.x=-this.velocity.x*.68:this.position.x=d;let f=this.position.z+this.velocity.z*o;if(t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(f+Math.sign(this.velocity.z)*this.radius))){let u=t.getBlock(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(f+Math.sign(this.velocity.z)*this.radius))===24?.2:.68;this.velocity.z=-this.velocity.z*u}else this.position.z=f;this.ballMesh.position.copy(this.position),this.ballMesh.rotation.x+=this.velocity.z*o*1.9,this.ballMesh.rotation.z-=this.velocity.x*o*1.9;let m=t.getHighestSolidY(this.position.x,this.position.z);this.shadowMesh.position.set(this.position.x,m+.02,this.position.z);let E=Math.max(0,this.position.y-m),_=Math.max(.35,1-E*.08);if(this.shadowMesh.scale.set(_,_,_),this.goalCooldown<=0){for(let u of Vh)if(this.position.x>=u.minX&&this.position.x<=u.maxX&&this.position.y>=u.minY&&this.position.y<=u.maxY&&this.position.z>=u.minZ&&this.position.z<=u.maxZ){this.goalCooldown=2.6,this.onGoalScored?.(u.name,this.position.clone());return}if(this.velocity.length()>3){let u=Math.floor(this.position.x),g=Math.floor(this.position.y),b=Math.floor(this.position.z);for(let[y,I]of[[1,0],[-1,0],[0,1],[0,-1]])if(t.getBlock(u+y,g,b+I)===24&&(b<22||b>66||u<27||u>39)){this.goalCooldown=2.6,this.onGoalScored?.("Harvey's Custom Goal",this.position.clone());return}}}}};var oo=class{constructor(e){C(this,"position",new B(33.5,9.5,61.5));C(this,"velocity",new B(0,0,0));C(this,"yaw",0);C(this,"pitch",.08);C(this,"isGrounded",!1);C(this,"isFlying",!1);C(this,"isRidingUnicorn",!1);C(this,"iceWalkEnabled",!1);C(this,"thirdPerson",!1);C(this,"armourEquipped",!1);C(this,"avatarScale",1);C(this,"speedMultiplier",1);C(this,"selectedBlock",40);C(this,"halfWidth",.3);C(this,"height",1.72);C(this,"eyeHeight",1.52);C(this,"tool","block");C(this,"equipment");C(this,"fpGroup",new ye);C(this,"fpHeldMesh");C(this,"fpArmMesh");C(this,"fpUnicornHead",new ye);C(this,"atlasTexture");C(this,"avatarGroup",new ye);C(this,"princessBody",new ye);C(this,"mountGroup",new ye);C(this,"leftWingPivot",new ye);C(this,"rightWingPivot",new ye);C(this,"leftArmPivot",new ye);C(this,"rightArmPivot",new ye);C(this,"leftLegPivot",new ye);C(this,"rightLegPivot",new ye);C(this,"headGroup",new ye);C(this,"walkPhase",0);C(this,"swingTimer",0);C(this,"stepSoundAccum",0);C(this,"sparkleAccum",0);C(this,"onFootstep");C(this,"onCloudBounce");C(this,"onUnicornSparkle");C(this,"onIceStepFreeze");this.atlasTexture=e;let t=new q(.15,.44,.15);this.fpArmMesh=new G(t,new ve({color:8378623})),this.fpArmMesh.position.set(.46,-.44,-.56),this.fpArmMesh.rotation.set(.45,-.3,-.25);let n=new G(new q(.16,.07,.16),new ve({color:16744121}));n.position.y=.18,this.fpArmMesh.add(n);let s=new G(new q(.14,.12,.14),new ve({color:16173480}));s.position.y=.25,this.fpArmMesh.add(s),this.fpHeldMesh=this.buildHeldBlockMesh(this.selectedBlock),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.buildFpUnicornHead(),this.fpUnicornHead.visible=!1,this.fpGroup.add(this.fpArmMesh,this.fpHeldMesh,this.fpUnicornHead),this.buildPrincessRosieAndUnicorn(),this.equipment=new Xr(this.fpGroup,this.princessBody,this.rightArmPivot),this.avatarGroup.visible=!1}get pickaxeEquipped(){return this.tool==="pickaxe"}set pickaxeEquipped(e){this.tool=e?"pickaxe":"block"}buildFpUnicornHead(){let e=new ve({color:16777215}),t=new ve({color:16745921}),n=new ve({color:16766720}),s=new ve({color:6551023}),r=new G(new q(.24,.34,.26),e);r.position.set(0,-.46,-.72),r.rotation.x=.3;let o=new G(new q(.26,.22,.34),e);o.position.set(0,-.28,-.82);let a=new G(new q(.06,.24,.06),n);a.position.set(0,-.1,-.84),a.rotation.x=-.25;let l=new G(new q(.06,.1,.05),t);l.position.set(-.09,-.15,-.74);let c=l.clone();c.position.x=.09;let h=new G(new q(.08,.14,.12),t);h.position.set(0,-.22,-.66);let d=new G(new q(.08,.14,.12),s);d.position.set(0,-.34,-.62),this.fpUnicornHead.add(r,o,a,l,c,h,d)}setSelectedBlock(e){this.selectedBlock!==e&&(this.selectedBlock=e,this.fpGroup.remove(this.fpHeldMesh),this.fpHeldMesh.geometry.dispose(),this.fpHeldMesh=this.buildHeldBlockMesh(e),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.fpGroup.add(this.fpHeldMesh),this.triggerSwing())}triggerSwing(){this.swingTimer=.24}buildHeldBlockMesh(e){let t=lt[e]??lt[40],n=new q(.28,.28,.28),s=n.getAttribute("uv"),r=1/Nt,o=1/As,a=.001,l=[t.tiles[1],t.tiles[1],t.tiles[0],t.tiles[2],t.tiles[1],t.tiles[1]];for(let h=0;h<6;h++){let d=l[h],f=d%Nt,m=Math.floor(d/Nt),E=f*r+a,_=(f+1)*r-a,p=1-m*o-a,u=1-(m+1)*o+a,g=h*4;s.setXY(g+0,E,p),s.setXY(g+1,_,p),s.setXY(g+2,E,u),s.setXY(g+3,_,u)}s.needsUpdate=!0;let c=new G(n,new ve({map:this.atlasTexture,alphaTest:.3}));if(t.isLego){let h=new ve({color:t.studColor??16737971});for(let d of[-.065,.065])for(let f of[-.065,.065]){let m=new G(new q(.065,.045,.065),h);m.position.set(d,.16,f),c.add(m)}}return c}buildPrincessRosieAndUnicorn(){let e=new ve({color:16239536}),t=new ve({color:13208139}),n=new ve({color:16744121}),s=new ve({color:8378623}),r=new ve({color:16766720}),o=new G(new q(.45,.45,.45),e);o.position.y=.22;let a=new G(new q(.48,.14,.48),t);a.position.y=.41;let l=new G(new q(.48,.56,.14),t);l.position.set(0,.15,.2);let c=new G(new q(.38,.09,.38),r);c.position.set(0,.5,0);let h=new G(new q(.16,.15,.08),r);h.position.set(0,.56,-.16);let d=new G(new q(.08,.08,.1),new Xe({color:16727450}));d.position.set(0,.55,-.17);let f=new Xe({color:2781147}),m=new G(new q(.07,.07,.02),f);m.position.set(-.1,.24,-.23);let E=m.clone();E.position.x=.1;let _=new G(new q(.14,.04,.02),new Xe({color:14701192}));_.position.set(0,.13,-.23),this.headGroup.add(o,a,l,c,h,d,m,E,_),this.headGroup.position.set(0,1.24,0);let p=new G(new q(.44,.52,.24),n);p.position.set(0,.98,0);let u=new G(new q(.56,.38,.38),n);u.position.set(0,.55,0);let g=new G(new q(.46,.72,.05),new ve({color:10217727,transparent:!0,opacity:.85}));g.position.set(0,.82,.16),g.rotation.x=.12;let b=()=>{let j=new ye,K=new G(new q(.2,.22,.2),s);K.position.y=-.11;let ne=new G(new q(.17,.34,.17),e);return ne.position.y=-.36,j.add(K,ne),j};this.leftArmPivot=b(),this.leftArmPivot.position.set(-.32,1.22,0),this.rightArmPivot=b(),this.rightArmPivot.position.set(.32,1.22,0);let y=()=>{let j=new ye,K=new G(new q(.18,.34,.18),e);K.position.y=-.18;let ne=new G(new q(.2,.12,.24),s);return ne.position.set(0,-.4,-.02),j.add(K,ne),j};this.leftLegPivot=y(),this.leftLegPivot.position.set(-.11,.46,0),this.rightLegPivot=y(),this.rightLegPivot.position.set(.11,.46,0),this.princessBody.add(this.headGroup,p,u,g,this.leftArmPivot,this.rightArmPivot,this.leftLegPivot,this.rightLegPivot);let I=new ve({color:16777215}),T=new G(new q(.62,.56,1.22),I);T.position.set(0,.72,0);let A=new G(new q(.66,.12,.54),n);A.position.set(0,.98,.04);let L=new G(new q(.32,.52,.34),I);L.position.set(0,1.08,-.52),L.rotation.x=.25;let M=new G(new q(.36,.32,.48),I);M.position.set(0,1.32,-.72);let v=new G(new q(.08,.34,.08),r);v.position.set(0,1.58,-.82),v.rotation.x=-.3,[16737971,16769095,6080767,12021503].forEach((j,K)=>{let ne=new G(new q(.12,.13,.16),new ve({color:j}));ne.position.set(0,1.32-K*.11,-.44+K*.03);let Y=ne.clone();Y.position.set(0,.84-K*.12,.68+K*.05),this.mountGroup.add(ne,Y)});for(let[j,K]of[[-.2,-.42],[.2,-.42],[-.2,.42],[.2,.42]]){let ne=new G(new q(.18,.46,.18),I);ne.position.set(j,.26,K);let Y=new G(new q(.19,.09,.19),r);Y.position.set(j,.05,K),this.mountGroup.add(ne,Y)}let X=new ve({color:16054783}),z=new G(new q(.68,.1,.44),X);z.position.x=-.34,this.leftWingPivot.add(z),this.leftWingPivot.position.set(-.3,.96,-.05);let $=new G(new q(.68,.1,.44),X);$.position.x=.34,this.rightWingPivot.add($),this.rightWingPivot.position.set(.3,.96,-.05),this.mountGroup.add(T,A,L,M,v,this.leftWingPivot,this.rightWingPivot),this.mountGroup.visible=!1,this.avatarGroup.add(this.mountGroup,this.princessBody)}update(e,t,n,s){let r=Math.min(e,.05);if(this.iceWalkEnabled){let g=Math.floor(this.position.x),b=Math.floor(this.position.y-.2),y=Math.floor(this.position.z),I=!1;for(let T=-1;T<=1;T++)for(let A=-1;A<=1;A++)for(let L of[b,b-1])n.getBlock(g+A,L,y+T)===10&&(n.setBlock(g+A,L,y+T,50,!0),I=!0);I&&this.onIceStepFreeze?.(this.position.clone())}let o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=-Math.sin(this.yaw),h=l*t.moveX+o*t.moveZ,d=c*t.moveX+a*t.moveZ,f=Math.hypot(h,d);f>1&&(h/=f,d/=f);let m=(this.isFlying?11.2:this.isRidingUnicorn?8.8:6.3)*this.speedMultiplier;this.velocity.x=h*m,this.velocity.z=d*m;let E=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.4),Math.floor(this.position.z))===10,_=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.25),Math.floor(this.position.z))===16;if(this.isFlying){let g=0;t.jump&&(g+=8),t.descend&&(g-=8),this.velocity.y=g}else this.isRidingUnicorn?t.jump?(this.velocity.y=7.4,this.isGrounded=!1):(this.velocity.y-=13*r,this.velocity.y=Math.max(this.velocity.y,-4.5)):_?(this.velocity.y=11.5,this.isGrounded=!1):E?(this.velocity.y-=8.5*r,this.velocity.y=Math.max(this.velocity.y,-3.2),t.jump&&(this.velocity.y=5.4)):(this.velocity.y-=24*r,t.jump&&this.isGrounded&&(this.velocity.y=8.9,this.isGrounded=!1));this.moveWithCollision(n,r,!this.isFlying&&f>.15),this.position.x=Math.max(1.4,Math.min(Mt-1.4,this.position.x)),this.position.z=Math.max(1.4,Math.min(Tt-1.4,this.position.z)),this.position.y>128&&(this.position.y=128,this.velocity.y=Math.min(0,this.velocity.y)),this.position.y<kt+1.1&&(this.position.y=n.getHighestSolidY(this.position.x,this.position.z)+.1,this.velocity.y=0);let p=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.08),Math.floor(this.position.z));(p===56||p===17)&&this.isGrounded&&!this.isFlying&&(this.velocity.y=lt[p].bounce??15.5,this.isGrounded=!1,this.onCloudBounce?.());let u=Math.hypot(this.velocity.x,this.velocity.z);u>.4?(this.walkPhase+=r*u*1.65,this.isGrounded&&(this.stepSoundAccum+=r*u,this.stepSoundAccum>2.2&&(this.stepSoundAccum=0,this.onFootstep?.(p||38))),this.isRidingUnicorn&&(this.sparkleAccum+=r,this.sparkleAccum>.16&&(this.sparkleAccum=0,this.onUnicornSparkle?.(this.position.clone())))):this.walkPhase*=.85,this.swingTimer>0&&(this.swingTimer=Math.max(0,this.swingTimer-r)),this.syncCameraAndModels(s,n,u)}moveWithCollision(e,t,n){let s=this.velocity.y*t;this.position.y+=s,this.collides(e,this.position.x,this.position.y,this.position.z)?(this.position.y-=s,s<0&&(this.isGrounded=!0),this.velocity.y=0):s!==0&&(this.isGrounded=!1);let r=this.velocity.x*t;this.position.x+=r,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.x-=r,this.velocity.x=0));let o=this.velocity.z*t;this.position.z+=o,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.z-=o,this.velocity.z=0))}collides(e,t,n,s){let r=Math.floor(t-this.halfWidth),o=Math.floor(t+this.halfWidth),a=Math.floor(n),l=Math.floor(n+this.height),c=Math.floor(s-this.halfWidth),h=Math.floor(s+this.halfWidth);for(let d=a;d<=l;d++)for(let f=c;f<=h;f++)for(let m=r;m<=o;m++)if(e.isSolid(m,d,f))return!0;return!1}overlapsBlock(e,t,n){return this.position.x+this.halfWidth>e&&this.position.x-this.halfWidth<e+1&&this.position.y+this.height>t&&this.position.y<t+1&&this.position.z+this.halfWidth>n&&this.position.z-this.halfWidth<n+1}syncCameraAndModels(e,t,n){let s=this.isRidingUnicorn?.45:0,r=new B(this.position.x,this.position.y+this.eyeHeight*this.avatarScale+s,this.position.z),o=this.swingTimer>0?Math.sin(this.swingTimer/.24*Math.PI):0,a=n>.3&&this.isGrounded?Math.sin(this.walkPhase)*.025:0;if(this.avatarGroup.visible=this.thirdPerson,this.avatarGroup.position.copy(this.position),this.avatarGroup.rotation.y=this.yaw,this.avatarGroup.scale.setScalar(this.avatarScale),this.headGroup.rotation.x=this.pitch*.65,this.mountGroup.visible=this.isRidingUnicorn,this.princessBody.position.y=this.isRidingUnicorn?.58:0,this.isRidingUnicorn){let c=Math.sin(performance.now()*.012)*.45;this.leftWingPivot.rotation.z=c,this.rightWingPivot.rotation.z=-c}let l=!this.isRidingUnicorn&&n>.3?Math.sin(this.walkPhase)*.68:0;if(this.leftLegPivot.rotation.x=l,this.rightLegPivot.rotation.x=-l,this.leftArmPivot.rotation.x=-l*.7,this.rightArmPivot.rotation.x=l*.7-o*1.4,this.fpGroup.visible=!this.thirdPerson,this.equipment.update(this.tool,this.armourEquipped,e.aspect,o,a),this.fpHeldMesh.visible=this.tool==="block",this.fpUnicornHead.visible=this.isRidingUnicorn,this.fpUnicornHead.position.y=Math.sin(this.walkPhase*.8)*.02,this.fpHeldMesh.position.set(.44-o*.14,-.34+a-o*.1,-.62-o*.15),this.fpHeldMesh.rotation.set(.22-o*.8,-.65+o*.3,.05),this.fpArmMesh.position.set(.46,-.44+a-o*.08,-.56-o*.1),e.rotation.set(this.pitch,this.yaw,0,"YXZ"),!this.thirdPerson)e.position.set(r.x,r.y+a*1.2,r.z);else{let h=new B(0,0,-1).applyEuler(e.rotation).clone().negate(),d=this.isRidingUnicorn?4.5:3.8,f=t.raycast(r,h,d);f&&f.distance>.6&&(d=Math.max(.9,f.distance-.35)),e.position.copy(r).addScaledVector(h,d),e.position.y+=.35}}};function Wg(i=!0){let e=new ye,t=new ve({color:16777215}),n=new ve({color:16754377}),s=new ve({color:16766720}),r=new ve({color:16735400}),o=new Xe({color:2495539}),a=new G(new q(.48,.42,.68),t);a.position.set(0,.36,.04);let l=new G(new q(.36,.12,.52),n);l.position.set(0,.2,.02);let c=new G(new q(.44,.38,.42),t);c.position.set(0,.64,-.32);let h=new G(new q(.1,.08,.06),r);h.position.set(0,.62,-.55);for(let b of[-.15,.15]){let y=new G(new q(.08,.1,.05),o);y.position.set(b,.68,-.53);let I=new G(new q(.1,.06,.05),n);I.position.set(b*1.15,.58,-.53),e.add(y,I)}let d=new ye;d.position.set(0,.82,-.3);for(let b of[-.12,.12]){let y=new G(new q(.13,.42,.09),t);y.position.set(b,.2,0),y.rotation.z=b<0?.08:-.08;let I=new G(new q(.07,.32,.04),n);I.position.set(b,.2,-.04),I.rotation.z=y.rotation.z,d.add(y,I)}let f=new G(new q(.18,.1,.14),s);f.position.set(0,.06,-.04);let m=new G(new q(.22,.08,.06),r);m.position.set(0,.05,-.12),d.add(f,m);let E=new G(new q(.2,.2,.2),t);E.position.set(0,.42,.44);for(let[b,y,I,T]of[[-.15,-.2,.13,.16],[.15,-.2,.13,.16],[-.17,.22,.15,.24],[.17,.22,.15,.24]]){let A=new G(new q(I,.16,T),t);A.position.set(b,.08,y),e.add(A)}let _=new ye,p=new G(new q(.12,.12,.34),new ve({color:16754176})),u=new G(new q(.08,.08,.14),s);u.position.z=-.14;let g=new G(new q(.16,.14,.1),new ve({color:3787096}));if(g.position.z=.18,_.add(p,u,g),_.position.set(0,.48,-.68),_.rotation.y=.35,_.visible=!1,e.add(a,l,c,h,d,E,_),i&&typeof document<"u"){let b=document.createElement("canvas");b.width=340,b.height=88;let y=b.getContext("2d");y.fillStyle="rgba(214, 51, 132, 0.92)",y.strokeStyle="#FFD700",y.lineWidth=7,y.beginPath(),y.roundRect(8,8,324,72,20),y.fill(),y.stroke(),y.fillStyle="#FFFFFF",y.font='900 28px "Trebuchet MS", Arial, sans-serif',y.textAlign="center",y.textBaseline="middle",y.fillText("\u{1F430} FLOPSY",170,44);let I=new Gt(b);I.colorSpace=ut;let T=new Cn(new In({map:I,transparent:!0}));T.name="pet-label",T.scale.set(1.9,.5,1),T.position.set(0,1.56,-.15),e.add(T)}return{root:e,earsPivot:d,carrotGroup:_}}var ao=class{constructor(){C(this,"group",new ye);C(this,"snowingEnabled",!0);C(this,"goldenRainbowTrail",!1);C(this,"bunnyCompanionActive",!0);C(this,"flopsyRig");C(this,"bunnyHopPhase",0);C(this,"bunnyTrickTimer",0);C(this,"unicorns",[]);C(this,"snowflakes",[]);C(this,"cloudsGroup",new ye);C(this,"particles",[]);C(this,"magicCastCount",0);this.buildMeadowUnicorns(),this.buildFlopsyRoyalBunny(),this.buildSnowfall(),this.buildPastelClouds()}buildFlopsyRoyalBunny(){this.flopsyRig=Wg(!0),this.flopsyRig.root.position.set(35,9,60.5),this.group.add(this.flopsyRig.root)}cuddleAndFeedBunny(e,t,n){this.bunnyCompanionActive=!0;let s=e.x-Math.sin(t)*1.9,r=e.z-Math.cos(t)*1.9,o=n.getHighestSolidY(s,r),a=e.y>o+2?e.y:o;this.flopsyRig.root.position.set(s,a,r),this.flopsyRig.root.rotation.y=t+Math.PI,this.bunnyTrickTimer=2.2,this.flopsyRig.carrotGroup.visible=!0;let l=new B(s,a+.85,r);return this.spawnParticles(l,[16737971,16766720,16754377,16777215,16747520],34,6.8),l}buildMeadowUnicorns(){let e=[[39,57,16777215,16737971],[58,72,16770804,12021503],[69,86,16777215,6080767],[55,92,15918847,16745921],[88,56,14677759,6551023],[72,54,16777215,16766720]],t=new ve({color:16766720}),n=new Xe({color:3874388});for(let[s,r,o,a]of e){let l=new ye,c=new ve({color:o}),h=new ve({color:a}),d=new G(new q(.58,.52,1.12),c);d.position.y=.68;let f=new G(new q(.3,.48,.32),c);f.position.set(0,1,-.46),f.rotation.x=.22;let m=new G(new q(.34,.3,.44),c);m.position.set(0,1.24,-.66);let E=new G(new q(.08,.34,.08),t);E.position.set(0,1.48,-.76),E.rotation.x=-.28;let _=new G(new q(.05,.06,.05),n);_.position.set(-.16,1.26,-.72);let p=_.clone();p.position.x=.16;let u=new G(new q(.12,.44,.16),h);u.position.set(0,1.06,-.34);let g=new G(new q(.14,.46,.18),h);g.position.set(0,.64,.64),g.rotation.x=.3;for(let[L,M]of[[-.18,-.38],[.18,-.38],[-.18,.38],[.18,.38]]){let v=new G(new q(.16,.44,.16),c);v.position.set(L,.24,M);let O=new G(new q(.17,.08,.17),t);O.position.set(L,.04,M),l.add(v,O)}let b=new ve({color:16777215}),y=new ye,I=new G(new q(.54,.08,.38),b);I.position.x=-.27,y.add(I),y.position.set(-.26,.9,-.05);let T=new ye,A=new G(new q(.54,.08,.38),b);A.position.x=.27,T.add(A),T.position.set(.26,.9,-.05),l.add(d,f,m,E,_,p,u,g,y,T),this.group.add(l),this.unicorns.push({mesh:l,leftWing:y,rightWing:T,x:s,z:r,dir:Math.random()*Math.PI*2,timer:2})}}buildSnowfall(){let e=new q(.13,.13,.13),t=new Xe({color:16777215,transparent:!0,opacity:.88});for(let n=0;n<110;n++){let s=new G(e,t);s.position.set(20+Math.random()*92,8+Math.random()*22,20+Math.random()*92),this.snowflakes.push(s),this.group.add(s)}}buildPastelClouds(){let e=new Xe({color:16774651,transparent:!0,opacity:.86});for(let t=0;t<14;t++){let n=6+t%4*3,s=4+t*3%4*2,r=new G(new q(n,1.4,s),e);r.position.set(t*23%128,34+t%3*2,t*31%128),this.cloudsGroup.add(r)}this.group.add(this.cloudsGroup)}spawnParticles(e,t,n=20,s=5.5){let r=new q(.16,.16,.16);for(let o=0;o<n;o++){let a=new Xe({color:t[o%t.length]}),l=new G(r,a);l.position.copy(e);let c=Math.random()*Math.PI*2,h=(.35+Math.random()*.75)*s;this.group.add(l),this.particles.push({mesh:l,vx:Math.cos(c)*h,vy:2.2+Math.random()*s,vz:Math.sin(c)*h,life:.7+Math.random()*.55})}}spawnRainbowFireworks(e){let t=[16737971,16766720,6551023,12021503,16777215,5170845];this.spawnParticles(e.clone().add(new B(0,1.4,0)),t,44,8.2)}castFrozenIceMagic(e,t,n){this.magicCastCount++;let s=[10217727,16777215,6551023,12882175];for(let a=1.2;a<=6.2;a+=.7){let l=e.clone().addScaledVector(t,a);this.spawnParticles(l,s,4,2.4)}let r=n.raycast(e,t,9.5,!0);if(!r){let a=e.clone().addScaledVector(t,5.5);return this.spawnParticles(a,s,28,6.5),{frozeWater:!1,builtSnowman:!1,targetPos:a}}let o=new B(r.x+.5,r.y+1,r.z+.5);if(this.spawnParticles(o,s,32,7),r.blockId===10){for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++)n.getBlock(r.x+l,r.y,r.z+a)===10&&n.setBlock(r.x+l,r.y,r.z+a,l===0&&a===0?14:50,!0);return{frozeWater:!0,builtSnowman:!1,targetPos:o}}if(this.magicCastCount%3===0&&n.inBounds(r.placeX,r.placeY+2,r.placeZ))return n.setBlock(r.placeX,r.placeY,r.placeZ,48,!0),n.setBlock(r.placeX,r.placeY+1,r.placeZ,53,!0),{frozeWater:!1,builtSnowman:!0,targetPos:o};for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=n.getBlock(r.x+l,r.y,r.z+a);(c===38||c===2)&&n.setBlock(r.x+l,r.y,r.z+a,47,!0)}if(n.inBounds(r.placeX,r.placeY,r.placeZ)){let a=this.magicCastCount%2===0?50:14;n.setBlock(r.placeX,r.placeY,r.placeZ,a,!0)}return{frozeWater:!1,builtSnowman:!1,targetPos:o}}update(e,t,n,s=0){let r=Math.min(e,.05),o=performance.now()*.008;this.updateFlopsyBunny(r,t,n,s);for(let a=0;a<this.unicorns.length;a++){let l=this.unicorns[a];l.timer-=r,l.timer<=0&&(l.dir+=(Math.random()-.5)*2,l.timer=2.5+Math.random()*3);let c=l.x-Math.sin(l.dir)*r*.9,h=l.z-Math.cos(l.dir)*r*.9,d=t.getHighestSolidY(l.x,l.z),f=t.getHighestSolidY(c,h),m=t.getBlock(Math.floor(c),f-1,Math.floor(h));Math.abs(f-d)<=1&&m!==10&&c>8&&c<120&&h>18&&h<118?(l.x=c,l.z=h):l.dir+=Math.PI*.7;let E=Math.sin(o+a)*.32;l.leftWing.rotation.z=E,l.rightWing.rotation.z=-E,l.mesh.position.set(l.x,t.getHighestSolidY(l.x,l.z)+Math.abs(Math.sin(o*.7+a))*.08,l.z),l.mesh.rotation.y=l.dir}for(let a=0;a<this.snowflakes.length;a++){let l=this.snowflakes[a];l.visible=this.snowingEnabled,this.snowingEnabled&&(l.position.y-=r*1.9,l.position.x+=Math.sin(o*.3+a)*r*.5,l.position.y<7.5&&l.position.set(n.x+(Math.random()-.5)*42,n.y+12+Math.random()*10,n.z+(Math.random()-.5)*42))}for(let a of this.cloudsGroup.children)a.position.x+=r*.8,a.position.x>136&&(a.position.x=-8);for(let a=this.particles.length-1;a>=0;a--){let l=this.particles[a];if(l.life-=r,l.life<=0){this.group.remove(l.mesh),l.mesh.material.dispose(),this.particles.splice(a,1);continue}l.vy-=12.5*r,l.mesh.position.x+=l.vx*r,l.mesh.position.y+=l.vy*r,l.mesh.position.z+=l.vz*r,l.mesh.rotation.x+=r*5,l.mesh.rotation.y+=r*4}}updateFlopsyBunny(e,t,n,s){if(!this.flopsyRig)return;let r=this.flopsyRig.root,o=r.getObjectByName("pet-label");if(o&&(o.visible=r.position.distanceTo(n)>3),r.visible=this.bunnyCompanionActive,!this.bunnyCompanionActive)return;if(this.bunnyTrickTimer>0){this.bunnyTrickTimer=Math.max(0,this.bunnyTrickTimer-e);let _=t.getHighestSolidY(r.position.x,r.position.z),p=n.y>_+2?n.y:_,u=Math.abs(Math.sin(this.bunnyTrickTimer*9.5))*.82;r.position.y=p+u,r.rotation.y+=e*5.8,this.flopsyRig.earsPivot.rotation.x=Math.sin(this.bunnyTrickTimer*16)*.35,this.flopsyRig.carrotGroup.visible=this.bunnyTrickTimer>.15;return}this.flopsyRig.carrotGroup.visible=!1;let a=n.x+Math.cos(s)*1.55-Math.sin(s)*1.15,l=n.z-Math.sin(s)*1.55-Math.cos(s)*1.15,c=a-r.position.x,h=l-r.position.z,d=Math.hypot(c,h);if(d>26)r.position.set(a,n.y,l);else if(d>.22){let _=Math.min(1,e*6);r.position.x+=c*_,r.position.z+=h*_,r.rotation.y=Math.atan2(-c,-h),this.bunnyHopPhase+=e*11.5}else r.rotation.y=s,this.bunnyHopPhase+=e*3.2;let f=t.getHighestSolidY(r.position.x,r.position.z),m=n.y>f+2.2?n.y:f,E=d>.22?Math.abs(Math.sin(this.bunnyHopPhase))*.42:Math.abs(Math.sin(this.bunnyHopPhase))*.07;r.position.y+=(m+E-r.position.y)*Math.min(1,e*14),this.flopsyRig.earsPivot.rotation.x=Math.sin(this.bunnyHopPhase*1.2)*.22}};var lo=class{constructor(){C(this,"group",new ye);C(this,"active",!1);C(this,"crystals",[]);C(this,"collectedCount",0);C(this,"onCrystalCollected");C(this,"onHuntCompleted")}startHunt(e){this.stopHunt(),this.active=!0,this.collectedCount=0;let t=[["Pink Castle Crystal",16737971,33.5,45.5],["Royal Bridge Crystal",16766720,48.5,58.5],["Crystal Lagoon Star",6551023,64.5,54.5],["Frozen Palace Gem",8378623,94.5,53.5],["Unicorn Rainbow Heart",12882175,64.5,85.5]];for(let[n,s,r,o]of t){let a=e.getHighestSolidY(r,o),l=new B(r,a+1.15,o),c=new ye;c.position.copy(l);let h=new G(new di(.68,0),new ve({color:s,emissive:s,emissiveIntensity:.35})),d=new G(new q(1.1,.18,1.1),new Xe({color:16777215}));d.position.y=-.75;let f=new G(new q(.24,22,.24),new Xe({color:s,transparent:!0,opacity:.42}));f.position.y=10,c.add(h,d,f),this.group.add(c),this.crystals.push({name:n,color:s,position:l,collected:!1,mesh:c,gem:h})}}stopHunt(){this.active=!1;for(let e of this.crystals)this.group.remove(e.mesh);this.crystals=[]}update(e,t){if(!this.active)return;let n=performance.now()*.004;for(let s of this.crystals)if(!s.collected&&(s.gem.rotation.y+=e*2.4,s.gem.position.y=Math.sin(n+s.position.x)*.25,t.distanceTo(s.position)<2.6&&(s.collected=!0,s.mesh.visible=!1,this.collectedCount++,this.onCrystalCollected?.(this.collectedCount,this.crystals.length,s.position.clone()),this.collectedCount>=this.crystals.length))){let r=s.position.clone();this.stopHunt(),this.onHuntCompleted?.(r);return}}};var ho=[{id:"starwand",emoji:"\u{1FA84}",label:"STAR WAND",color:"#e03e8d"},{id:"freezeray",emoji:"\u2744\uFE0F",label:"FREEZE RAY",color:"#2298d6"},{id:"potion",emoji:"\u{1F9EA}",label:"MAGIC POTION",color:"#9146e8"},{id:"pets",emoji:"\u{1F43E}",label:"PET PARADE",color:"#d99b00"}],co=class{constructor(){C(this,"group",new ye);C(this,"jetpackActive",!1);C(this,"iceBridgeActive",!1);C(this,"potionStage","normal");C(this,"petsActive",!1);C(this,"slimeWaveActive",!1);C(this,"slimes",[]);C(this,"slimesRemaining",0);C(this,"projectiles",[]);C(this,"beams",[]);C(this,"petMeshes",[]);C(this,"portalSignSprites",[]);C(this,"portalCooldown",.45);C(this,"nextSlimeId",1);C(this,"wandShotCounter",0);C(this,"onSpawnParticles");C(this,"onSlimePopped");C(this,"onSlimeWaveCleared");C(this,"onSlimeBoingPlayer");C(this,"onEnterPortal");C(this,"onBlockChanged");C(this,"onHitTntBlock");this.buildPetSquad()}syncPortalSignForWorld(e){for(let n of this.portalSignSprites)this.group.remove(n),n.material.map?.dispose(),n.material.dispose();this.portalSignSprites=[];let t=(n,s,r,o,a)=>{let l=document.createElement("canvas");l.width=512,l.height=128;let c=l.getContext("2d");c.fillStyle=s,c.strokeStyle="#FFD700",c.lineWidth=10,c.beginPath(),c.roundRect(12,12,488,104,24),c.fill(),c.stroke(),c.fillStyle="#FFFFFF",c.font='900 34px "Trebuchet MS", Arial, sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(n,256,64);let h=new Gt(l);h.colorSpace=ut;let d=new Cn(new In({map:h,transparent:!0}));d.scale.set(5.6,1.4,1),d.position.set(r,o,a),this.group.add(d),this.portalSignSprites.push(d)};if(e==="christmas")t("\u26BD HARVEY'S STADIUM PORTAL","rgba(29, 66, 138, 0.94)",50.5,17.2,65.5),t("\u{1F451} ROSIE'S CASTLE PORTAL","rgba(186, 38, 128, 0.94)",78.5,17.2,65.5);else{let n=e==="rosie"||e==="frozen"||e==="rainbow",s=n?Ei:gi;t(s.label,n?"rgba(29, 66, 138, 0.92)":"rgba(186, 38, 128, 0.92)",s.x,17.2,s.z+.5),t(is.label,"rgba(180, 22, 36, 0.95)",is.x,-6.6,is.z+.5)}this.portalCooldown=Math.max(this.portalCooldown,.45)}buildPetSquad(){let e=[{body:16761570,accent:16766720,ears:"unicorn"},{body:15247432,accent:7028249,ears:"puppy"},{body:16777215,accent:16752334,ears:"bunny"}];for(let t of e){let n=new ye,s=new ve({color:t.body}),r=new ve({color:t.accent}),o=new Xe({color:1973028}),a=new G(new q(.38,.32,.56),s);a.position.y=.32;let l=new G(new q(.32,.28,.32),s);l.position.set(0,.52,-.26);let c=new G(new q(.05,.05,.03),o);c.position.set(-.09,.54,-.43);let h=c.clone();if(h.position.x=.09,t.ears==="unicorn"){let f=new G(new q(.06,.2,.06),r);f.position.set(0,.72,-.32),n.add(f)}else if(t.ears==="bunny"){let f=new G(new q(.08,.24,.06),r);f.position.set(-.08,.74,-.24);let m=f.clone();m.position.x=.08,n.add(f,m)}else{let f=new G(new q(.08,.14,.1),r);f.position.set(-.16,.54,-.24);let m=f.clone();m.position.x=.16,n.add(f,m)}for(let[f,m]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]]){let E=new G(new q(.1,.2,.1),s);E.position.set(f,.1,m),n.add(E)}let d=new G(new q(.1,.14,.14),r);d.position.set(0,.42,.32),n.add(a,l,c,h,d),n.visible=!1,this.group.add(n),this.petMeshes.push(n)}}startSlimeWave(e,t){this.stopSlimeWave(),this.slimeWaveActive=!0;let n=[6871115,16735416,3716863,16764928,10639871,3073691,16743209,6087142];for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=6.5+s%2*3,a=Math.max(8,Math.min(120,e.x+Math.cos(r)*o)),l=Math.max(18,Math.min(116,e.z+Math.sin(r)*o)),c=t.getHighestSolidY(a,l)+.6,h=new ye,d=n[s%n.length],f=new G(new q(1.05,1.05,1.05),new ve({color:d,transparent:!0,opacity:.82}));f.position.y=.52;let m=new G(new q(.62,.62,.62),new ve({color:d}));m.position.y=.52;let E=new Xe({color:16777215}),_=new Xe({color:1118481});for(let g of[-.22,.22]){let b=new G(new q(.22,.22,.06),E);b.position.set(g,.66,-.52);let y=new G(new q(.11,.11,.08),_);y.position.set(g,.65,-.53),h.add(b,y)}let p=new G(new q(.24,.09,.06),_);p.position.set(0,.36,-.52),h.add(f,m,p);let u=new G(new q(1.32,1.32,1.32),new ve({color:10217727,transparent:!0,opacity:.62,emissive:2254472}));u.position.y=.64,u.visible=!1,h.add(u),h.position.set(a,c,l),this.group.add(h),this.slimes.push({id:this.nextSlimeId++,group:h,iceShell:u,pos:new B(a,c,l),vel:new B,color:d,frozen:!1,hopTimer:.3+s%4*.25})}this.slimesRemaining=this.slimes.length}clearProjectiles(){for(let e of this.projectiles)this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.projectiles.length=0;for(let e of this.beams)this.group.remove(e.mesh);this.beams.length=0}stopSlimeWave(){this.slimeWaveActive=!1;for(let e of this.slimes)this.group.remove(e.group);this.slimes=[],this.slimesRemaining=0}usePower(e,t,n,s,r,o){switch(e){case"blaster":{let a=[[30,14886425],[32,16240919],[31,22440],[33,2664261],[34,16743168]],[l,c]=a[Math.floor(Math.random()*a.length)],h=new G(new q(.36,.36,.36),new ve({color:c})),d=t.clone().addScaledVector(n,.8);return h.position.copy(d),this.group.add(h),this.projectiles.push({kind:"lego",mesh:h,pos:d,vel:n.clone().normalize().multiplyScalar(29),life:1.6,blockId:l}),"\u{1F52B} LEGO BRICK BLASTER!"}case"lightning":{let a=o.raycast(t,n,22,!0),l=a?new B(a.x+.5,a.y+1,a.z+.5):t.clone().addScaledVector(n,8);this.spawnLightningBolt(l);for(let c=this.slimes.length-1;c>=0;c--)this.slimes[c].pos.distanceTo(l)<6.2&&this.popSlimeAtIndex(c,!1);if(a)for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let d=a.x+h,f=a.y,m=a.z+c,E=o.getBlock(d,f,m);f>1&&lt[E]?.breakable&&!lt[E]?.requiresDiamondPickaxe&&o.setBlock(d,f,m,0,!0)&&this.onBlockChanged?.(d,f,m,0)}return this.onSpawnParticles?.(l,[16771584,6551023,16777215,1917578],38,9.5),"\u26A1 THOR LIGHTNING SMASH!"}case"jetpack":return this.jetpackActive=!this.jetpackActive,this.jetpackActive&&(r.y=11.5),this.jetpackActive?"\u{1F680} TURBO JETPACK ON! HOLD JUMP TO ROCKET!":"\u{1F680} JETPACK OFF";case"grapple":{let a=o.raycast(t,n,32,!1);if(!a)return r.x=n.x*16,r.z=n.z*16,r.y=Math.max(10,n.y*16+7),"\u{1F578}\uFE0F SUPER LEAP!";let l=new B(a.x+.5,a.y+1.25,a.z+.5);return this.spawnBeamLine(t,l,3800938,.35),s.set(l.x,Math.max(l.y,o.getHighestSolidY(l.x,l.z)+.2),l.z),r.set(0,5.5,0),o.inBounds(a.x,a.y+1,a.z)&&o.getBlock(a.x,a.y+1,a.z)===0&&(o.setBlock(a.x,a.y+1,a.z,17,!0),this.onBlockChanged?.(a.x,a.y+1,a.z,17),s.y=a.y+2.2),this.onSpawnParticles?.(l,[6871115,16777215,16771584],22,6),"\u{1F578}\uFE0F SLIME GRAPPLE ZIP!"}case"starwand":{let a=new G(new di(.32,0),new Xe({color:16737996})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"star",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(27),life:1.7,blockId:41}),"\u{1FA84} RAINBOW STAR WAND! \u2728"}case"freezeray":{this.iceBridgeActive=!0;let a=new G(new di(.3,0),new Xe({color:7399679})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"freeze",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(28),life:1.6,blockId:50}),"\u2744\uFE0F ELSA FREEZE-RAY & ICE BRIDGE!"}case"potion":return this.potionStage=this.potionStage==="normal"?"giant":this.potionStage==="giant"?"fairy":"normal",this.onSpawnParticles?.(s,[16737971,12021503,16766720,6551023],28,6.5),this.potionStage==="giant"?"\u{1F9EA} GIANT PRINCESS POTION!":this.potionStage==="fairy"?"\u{1F9EA} SUPER FAIRY SPEED POTION!":"\u{1F9EA} NORMAL SIZE!";case"pets":{this.petsActive=!this.petsActive;for(let a of this.petMeshes)a.visible=this.petsActive,a.position.copy(s);return this.petsActive&&this.onSpawnParticles?.(s,[16745921,16766720,16777215],24,5.5),this.petsActive?"\u{1F43E} ROYAL PET PARADE HERE!":"\u{1F43E} PETS RESTING!"}}}spawnRemoteEffect(e,t,n){e==="lightning"?(this.spawnLightningBolt(n),this.onSpawnParticles?.(n,[16771584,6551023,16777215],24,7.5)):e==="grapple"?this.spawnBeamLine(t,n,3800938,.35):e==="freezeray"?(this.spawnBeamLine(t,n,7399679,.32),this.onSpawnParticles?.(n,[10217727,16777215],18,5)):(this.spawnBeamLine(t,n,16737996,.28),this.onSpawnParticles?.(n,[16737971,16766720,6551023],18,5))}spawnLightningBolt(e){let t=new ye,n=new Xe({color:16773197}),s=new Xe({color:8451583});for(let r=0;r<7;r++){let o=new G(new q(.38,3.6,.38),r%2===0?n:s);o.position.set(e.x+(r%2===0?.25:-.25),e.y+r*3.2+1.5,e.z),o.rotation.z=r%2===0?.16:-.16,t.add(o)}this.group.add(t),this.beams.push({mesh:t,life:.32})}spawnBeamLine(e,t,n,s){let r=e.distanceTo(t),o=e.clone().add(t).multiplyScalar(.5),a=new G(new q(.14,.14,r),new Xe({color:n}));a.position.copy(o),a.lookAt(t),this.group.add(a),this.beams.push({mesh:a,life:s})}popSlimeAtIndex(e,t){let n=this.slimes[e];if(!n)return;let s=n.pos.clone();this.group.remove(n.group),this.slimes.splice(e,1),this.slimesRemaining=this.slimes.length;let r=t?[10217727,16777215,5172697,16766720]:[n.color,16766720,16777215,16737971];this.onSpawnParticles?.(s.add(new B(0,.6,0)),r,34,8.2),this.onSlimePopped?.(this.slimesRemaining,8,s,t),this.slimeWaveActive&&this.slimes.length===0&&(this.slimeWaveActive=!1,this.onSlimeWaveCleared?.(s))}update(e,t,n,s,r,o){let a=Math.min(e,.05);if(this.portalCooldown>0)this.portalCooldown-=a;else{let l=null;for(let c of[.25,.9,1.5]){for(let h of[-.42,0,.42]){for(let d of[-.42,0,.42]){let f=t.getBlock(Math.floor(n.x+h),Math.floor(n.y+c),Math.floor(n.z+d));if(f===61){l="rosie";break}if(f===62){l="harvey";break}if(f===74){l="christmas";break}}if(l)break}if(l)break}if(l){this.portalCooldown=2.6,this.onEnterPortal?.(l);return}}if(this.jetpackActive&&o&&(s.y=Math.min(11.5,s.y+38*a),Math.random()<.65&&this.onSpawnParticles?.(n.clone().add(new B(0,.2,0)),[16737792,16764160,1917578],2,2.8)),this.iceBridgeActive){let l=Math.floor(n.x-Math.sin(r)*.85),c=Math.floor(n.z-Math.cos(r)*.85),h=Math.floor(n.y-.15);for(let[d,f]of[[Math.floor(n.x),Math.floor(n.z)],[l,c]])t.getBlock(d,h,f)===10&&(t.setBlock(d,h,f,50,!0),this.onBlockChanged?.(d,h,f,50))}for(let l=this.projectiles.length-1;l>=0;l--){let c=this.projectiles[l];if(c.life-=a,c.pos.addScaledVector(c.vel,a),c.mesh.position.copy(c.pos),c.mesh.rotation.x+=a*10,c.mesh.rotation.y+=a*12,Math.random()<.55){let p=c.kind==="freeze"?[10217727,16777215]:c.kind==="star"?[16737971,16766720,6551023]:[16766720,16777215];this.onSpawnParticles?.(c.pos,p,1,1.5)}let h=!1;for(let p=this.slimes.length-1;p>=0;p--){let u=this.slimes[p];if(c.pos.distanceTo(u.pos.clone().add(new B(0,.55,0)))<1.65){h=!0,c.kind==="freeze"&&!u.frozen?(u.frozen=!0,u.iceShell.visible=!0,u.vel.set(0,0,0),this.onSpawnParticles?.(u.pos,[10217727,16777215],20,5)):this.popSlimeAtIndex(p,u.frozen);break}}let d=Math.floor(c.pos.x),f=Math.floor(c.pos.y),m=Math.floor(c.pos.z),E=t.getBlock(d,f,m),_=!h&&t.inBounds(d,f,m)&&(lt[E]?.solid||c.kind==="freeze"&&E===10);if(h||_||c.life<=0){if(_&&E===20)this.onHitTntBlock?.(d,f,m);else if(_){if(c.kind==="lego"){let p=c.pos.clone().addScaledVector(c.vel,-a*1.2),u=Math.floor(p.x),g=Math.floor(p.y),b=Math.floor(p.z);t.inBounds(u,g,b)&&t.getBlock(u,g,b)===0&&(t.setBlock(u,g,b,c.blockId,!0),this.onBlockChanged?.(u,g,b,c.blockId)),this.onSpawnParticles?.(c.pos,[14886425,16240919,22440],12,4.5)}else if(c.kind==="star"){if(this.wandShotCounter++,this.wandShotCounter%3===0&&(E===1||E===38)&&t.inBounds(d,f+5,m)){for(let p=1;p<=3;p++)t.setBlock(d,f+p,m,54,!0),this.onBlockChanged?.(d,f+p,m,54);for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++)t.setBlock(d+p,f+4,m+u,55,!0),this.onBlockChanged?.(d+p,f+4,m+u,55)}else if(lt[E]?.breakable&&f>1){let p=this.wandShotCounter%2===0?13:41;t.setBlock(d,f,m,p,!0),this.onBlockChanged?.(d,f,m,p)}this.onSpawnParticles?.(c.pos,[16737971,16766720,6551023,16777215],18,5.5)}else if(c.kind==="freeze"){for(let p=-1;p<=1;p++)for(let u=-1;u<=1;u++){let g=t.getBlock(d+u,f,m+p);if(g===10||g===1||g===38){let b=g===10?50:47;t.setBlock(d+u,f,m+p,b,!0),this.onBlockChanged?.(d+u,f,m+p,b)}}this.onSpawnParticles?.(c.pos,[10217727,16777215,5172697],18,5.5)}}this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),this.projectiles.splice(l,1)}}for(let l=this.beams.length-1;l>=0;l--)this.beams[l].life-=a,this.beams[l].life<=0&&(this.group.remove(this.beams[l].mesh),this.beams.splice(l,1));for(let l of this.slimes){if(l.frozen){l.group.position.copy(l.pos);continue}l.vel.y-=20*a,l.hopTimer-=a;let c=t.getHighestSolidY(l.pos.x,l.pos.z);if(l.pos.y<=c+.02&&(l.pos.y=c,l.vel.y=0,l.vel.x*=.8,l.vel.z*=.8,l.hopTimer<=0)){l.hopTimer=.85+Math.random()*.7;let d=new B(n.x-l.pos.x,0,n.z-l.pos.z);d.lengthSq()>.1&&d.normalize(),l.vel.x=d.x*3.4,l.vel.z=d.z*3.4,l.vel.y=7.6,l.group.rotation.y=Math.atan2(-d.x,-d.z)}l.pos.x=Math.max(6,Math.min(122,l.pos.x+l.vel.x*a)),l.pos.z=Math.max(18,Math.min(118,l.pos.z+l.vel.z*a)),l.pos.y+=l.vel.y*a,l.pos.y<c&&(l.pos.y=c);let h=l.vel.y>1?1.18:l.pos.y<=c+.05?.86:1;if(l.group.scale.set(1/Math.sqrt(h),h,1/Math.sqrt(h)),l.group.position.copy(l.pos),l.pos.distanceTo(n)<1.25){let d=n.clone().sub(l.pos).setY(0).normalize();s.y=Math.max(s.y,9.5),l.vel.x=-d.x*5,l.vel.z=-d.z*5,l.vel.y=5,this.onSlimeBoingPlayer?.()}}if(this.petsActive){let l=performance.now()*.008;this.petMeshes.forEach((c,h)=>{c.visible=!0;let d=1.6+h*1.15,f=(h-1)*.75,m=n.x+Math.sin(r)*d+Math.cos(r)*f,E=n.z+Math.cos(r)*d-Math.sin(r)*f;c.position.x+=(m-c.position.x)*Math.min(1,a*5.5),c.position.z+=(E-c.position.z)*Math.min(1,a*5.5);let _=t.getHighestSolidY(c.position.x,c.position.z);c.position.y=_+Math.abs(Math.sin(l+h*1.5))*.16,c.rotation.y=r})}}};var Jn=typeof location<"u"&&location.origin==="https://schofield90.github.io"&&/^\/(harvey|rosie|daddy)craft\/(index\.html)?$/.test(location.pathname),qt=Jn&&history.state?.familyPlay===!0,Vg=qt&&history.state?.manual===!0;qt&&history.replaceState(null,"");function Cs(i=!1){history.replaceState({familyPlay:!0,manual:i},""),location.reload()}var Ol=Jn?"family-pair-v2:"+location.pathname.split("/")[1]:"",Kg=Jn?location.pathname.split("/")[1].replace(/craft$/,""):"";function Pl(){try{localStorage.removeItem(Ol)}catch{}}function qh(i){if(!i||!Number.isSafeInteger(i.until)||i.until<=Date.now()||typeof i.token!="string"||!/^[a-f0-9]{64}$/.test(i.token)||typeof i.host!="string"||!/^([0-9]{1,3}\.){3}[0-9]{1,3}:4177$/.test(i.host))return!1;let e=i.host.split(":")[0].split(".").map(t=>t.padStart(3,"0")).join("");return Zh(e+"000000")?.host===i.host}function Yg(){try{let i=JSON.parse(localStorage.getItem(Ol)||"null");if(qh(i))return{host:i.host,token:i.token,until:i.until}}catch{}}function Xh(i,e,t){let n={host:i,token:e,until:t};if(!(!Jn||!qh(n))){try{localStorage.setItem(Ol,JSON.stringify(n))}catch{}return n}}function qg(i,e){if(!confirm("Forget this game on this browser? Your solo world will stay saved."))return;Pl(),e.disabled=!0,e.textContent="Forgetting\u2026";let t,n=()=>{t&&(t.onclose=null),t?.close(),location.reload()},s=window.setTimeout(n,3e3);try{t=new WebSocket("ws://"+i.host+"/pages-v1/"+Kg),t.onopen=()=>t.send(JSON.stringify({token:i.token,forget:!0})),t.onclose=()=>{clearTimeout(s),location.reload()}}catch{clearTimeout(s),location.reload()}}function Zh(i){let e=i.replace(/[\s-]/g,"");if(!/^\d{8,9}$/.test(e)&&!/^\d{18}$/.test(e))return;let t=e.slice(0,-6),n=t.length===12?t.match(/.{3}/g).map(Number):[192,168,1,Number(t)];if(n.some(o=>o>255)||n[3]===0||n[3]===255)return;let[s,r]=n;if(!(s!==10&&!(s===192&&r===168)&&!(s===172&&r>=16&&r<=31)))return{host:n.join(".")+":4177",pin:e.slice(-6)}}function $h(i){if(!Jn)return;let e=Yg();if(!qt){let s=document.getElementById("btn-play-main"),r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px;";let o=document.createElement("button");if(o.id="play-together",o.className="mc-btn mc-btn-green mc-btn-hero",o.textContent="\u{1F44B} PLAY TOGETHER",o.onclick=()=>Cs(),s.textContent="\u25B6 PLAY SOLO",s.before(r),r.append(s,o),e){let a=document.createElement("button");a.id="forget-pairing",a.className="mc-btn",a.style.cssText="grid-column:1/-1;font-size:13px;padding:6px",a.textContent="Forget this device",a.onclick=()=>qg(e,a),r.append(a)}return}if(e&&!Vg){window.setTimeout(()=>i(e),0);return}let t=document.createElement("div");t.id="family-code",t.style.cssText="position:fixed;inset:0;z-index:99998;display:grid;place-items:center;background:#10253be8;overflow:auto;touch-action:pan-y;color:white;text-align:center;font:700 16px system-ui;padding:10px",t.innerHTML=`<form style="width:min(94vw,430px);display:grid;gap:12px;padding:16px">
    <label for="join-digits" style="font-size:24px;color:#ffda62;font-weight:900">Play together</label>
    <div id="join-message" role="status">Enter the full Family Play code from the Mac. Allow local network access if asked.</div>
    <input id="join-digits" inputmode="numeric" autocomplete="off" type="text" aria-label="Family Play code" maxlength="21" required placeholder="Family Play code"
      style="width:100%;min-width:0;font:800 24px system-ui;text-align:center;padding:10px;border-radius:8px;border:3px solid #ffd700;color:#15294a;background:white;user-select:text;-webkit-user-select:text">
    <button class="mc-btn mc-btn-green" type="submit">JOIN GAME</button>
    <button class="mc-btn" id="cancel-join" type="button">Back to solo</button>
  </form>`,document.body.append(t);let n=t.querySelector("input");t.querySelector("#cancel-join").onclick=()=>location.reload(),t.querySelector("form").onsubmit=s=>{s.preventDefault();let r=Zh(n.value);if(!r){document.getElementById("join-message").textContent="Use the longer Family Play code from the Mac. Include the digits before the six-digit PIN.";return}n.value="",n.blur(),t.remove(),i(r)}}var uo=[{id:"unicorn-rider",title:"Unicorn Princess!",emoji:"\u{1F984}",desc:"Ride Sparkle your Magic Winged Unicorn!",check:i=>i.unicornRides>=1},{id:"ice-queen",title:"Frozen Ice Queen!",emoji:"\u2744\uFE0F",desc:"Cast Frozen Ice Magic 3 times!",check:i=>i.iceMagicCasts>=3},{id:"crystal-1",title:"Crystal Finder!",emoji:"\u{1F48E}",desc:"Find your first Magic Frozen Crystal!",check:i=>i.crystalsCollected>=1},{id:"crystal-hunt",title:"Frozen Hero Rosie!",emoji:"\u{1F31F}",desc:"Collect all 5 Frozen Crystals in a Hunt!",check:i=>i.crystalHuntsWon>=1},{id:"royal-set",title:"Crown Builder!",emoji:"\u{1F451}",desc:"Finish a Guided Royal or Frozen Set!",check:i=>i.setsCompleted>=1},{id:"castle-builder",title:"Castle Architect!",emoji:"\u{1F3F0}",desc:"Build 25 blocks in your Kingdom!",check:i=>i.blocksPlaced>=25},{id:"rainbow-maker",title:"Rainbow Maker!",emoji:"\u{1F308}",desc:"Place 10 Rainbow or Pastel Bricks!",check:i=>i.rainbowPlaced>=10},{id:"cloud-bouncer",title:"Cloud Bouncer!",emoji:"\u2601\uFE0F",desc:"Bounce 5 times on Pink Bounce Clouds!",check:i=>i.cloudBounces>=5},{id:"pegasus-sky",title:"Sky Pegasus!",emoji:"\u{1FABD}",desc:"Fly high into the fairy clouds!",check:i=>i.flewHigh},{id:"aurora-star",title:"Starlight Princess!",emoji:"\u{1F30C}",desc:"Turn on the Magical Aurora Night Sky!",check:i=>i.visitedAurora},{id:"ice-master",title:"Elsa Magic Master!",emoji:"\u26C4",desc:"Cast Frozen Ice Magic 10 times!",check:i=>i.iceMagicCasts>=10},{id:"bunny-bestie",title:"Best Bunny Friends!",emoji:"\u{1F430}",desc:"Feed Flopsy your Royal Bunny a Golden Carrot!",check:i=>(i.bunnyCuddles??0)>=1},{id:"queen-rosie",title:"Queen Rosie!",emoji:"\u{1F496}",desc:"Unlock 6 Royal Stickers!",check:i=>i.unlockedStickers.length>=6}],Jh=(qt?"family:":"")+"rosiecraft_stats_v1",Bl=(qt?"family:":"")+"rosiecraft_world_v4_";function jh(){let i={unicornRides:0,iceMagicCasts:0,crystalsCollected:0,crystalHuntsWon:0,setsCompleted:0,blocksPlaced:0,rainbowPlaced:0,cloudBounces:0,flewHigh:!1,visitedAurora:!1,unlockedStickers:[],soundEnabled:!0,musicEnabled:!0,voiceEnabled:!0,auroraNightMode:!1,snowingEnabled:!0};try{let e=localStorage.getItem(Jh);return e?{...i,...JSON.parse(e)}:i}catch{return i}}function Ft(i){try{localStorage.setItem(Jh,JSON.stringify(i))}catch{}}function Qh(i){let e=[];for(let t of uo)!i.unlockedStickers.includes(t.id)&&t.check(i)&&(i.unlockedStickers.push(t.id),e.push(t));return e.length>0&&Ft(i),e}function eu(i,e){try{let t=localStorage.getItem(Bl+i);return t?JSON.parse(t):{preset:e,deltas:[]}}catch{return{preset:e,deltas:[]}}}function tu(i,e){try{localStorage.setItem(Bl+i,JSON.stringify(e))}catch{}}function nu(i){try{localStorage.removeItem(Bl+i)}catch{}}var iu=[{id:"princess-tiara",name:"Rosie's Golden Tiara",emoji:"\u{1F451}",description:"Build a sparkling Gold and Pink Crystal Crown!",steps:[{dx:-2,dy:0,dz:0,block:13},{dx:-1,dy:0,dz:0,block:13},{dx:0,dy:0,dz:0,block:45},{dx:1,dy:0,dz:0,block:13},{dx:2,dy:0,dz:0,block:13},{dx:-2,dy:1,dz:0,block:41},{dx:-1,dy:1,dz:0,block:13},{dx:0,dy:1,dz:0,block:14},{dx:1,dy:1,dz:0,block:13},{dx:2,dy:1,dz:0,block:41},{dx:-2,dy:2,dz:0,block:13},{dx:0,dy:2,dz:0,block:13},{dx:2,dy:2,dz:0,block:13}]},{id:"frozen-throne",name:"Frozen Ice Throne",emoji:"\u2744\uFE0F",description:"Sparkling Elsa-style Crystal Ice & Diamond Throne!",steps:[{dx:-1,dy:0,dz:0,block:49},{dx:0,dy:0,dz:0,block:50},{dx:1,dy:0,dz:0,block:49},{dx:-1,dy:1,dz:0,block:14},{dx:1,dy:1,dz:0,block:14},{dx:-1,dy:1,dz:-1,block:50},{dx:0,dy:1,dz:-1,block:50},{dx:1,dy:1,dz:-1,block:50},{dx:-1,dy:2,dz:-1,block:14},{dx:0,dy:2,dz:-1,block:51},{dx:1,dy:2,dz:-1,block:14},{dx:0,dy:3,dz:-1,block:14}]},{id:"princess-turret",name:"Pink Castle Tower",emoji:"\u{1F3F0}",description:"Pink Castle Tower with a Bouncy Cloud top!",steps:[{dx:-1,dy:0,dz:0,block:40},{dx:0,dy:0,dz:0,block:39},{dx:1,dy:0,dz:0,block:40},{dx:-1,dy:1,dz:0,block:40},{dx:0,dy:1,dz:0,block:45},{dx:1,dy:1,dz:0,block:40},{dx:-1,dy:2,dz:0,block:43},{dx:0,dy:2,dz:0,block:43},{dx:1,dy:2,dz:0,block:43},{dx:0,dy:3,dz:0,block:13},{dx:0,dy:4,dz:0,block:56}]},{id:"rainbow-gate",name:"Unicorn Rainbow Arch",emoji:"\u{1F308}",description:"Pastel studded Rainbow Arch for your Unicorn!",steps:[{dx:-2,dy:0,dz:0,block:58},{dx:-2,dy:1,dz:0,block:32},{dx:-2,dy:2,dz:0,block:60},{dx:2,dy:0,dz:0,block:58},{dx:2,dy:1,dz:0,block:32},{dx:2,dy:2,dz:0,block:60},{dx:-1,dy:3,dz:0,block:59},{dx:0,dy:3,dz:0,block:57},{dx:1,dy:3,dz:0,block:36}]},{id:"snowman-buddy",name:"Friendly Snowman",emoji:"\u26C4",description:"Build a happy Frozen Snowman friend!",steps:[{dx:-1,dy:0,dz:0,block:48},{dx:1,dy:0,dz:0,block:48},{dx:0,dy:0,dz:0,block:48},{dx:0,dy:1,dz:0,block:48},{dx:-1,dy:1,dz:0,block:50},{dx:1,dy:1,dz:0,block:50},{dx:0,dy:2,dz:0,block:53},{dx:0,dy:3,dz:0,block:13}]}],fo=class{constructor(){C(this,"group",new ye);C(this,"activeBlueprint",null);C(this,"stepIndex",0);C(this,"origin",new B);C(this,"ghostMesh");C(this,"onStepPlaced");C(this,"onBlueprintCompleted");let e=new q(1.03,1.03,1.03);this.ghostMesh=new G(e,new Xe({color:16745944,transparent:!0,opacity:.48,depthWrite:!1}));let t=new Yn(new qn(e),new Ln({color:16777215}));this.ghostMesh.add(t),this.ghostMesh.visible=!1,this.group.add(this.ghostMesh)}startBlueprint(e,t,n,s){this.activeBlueprint=e,this.stepIndex=0;let r=Math.round(t.x-Math.sin(n)*3.4),o=Math.round(t.z-Math.cos(n)*3.4),a=s.getHighestSolidY(r,o);return this.origin.set(r,a,o),this.syncGhost(),e.steps[0].block}cancel(){this.activeBlueprint=null,this.ghostMesh.visible=!1}getCurrentTarget(){if(!this.activeBlueprint||this.stepIndex>=this.activeBlueprint.steps.length)return null;let e=this.activeBlueprint.steps[this.stepIndex];return{x:this.origin.x+e.dx,y:this.origin.y+e.dy,z:this.origin.z+e.dz,block:e.block}}snapNextStep(e){let t=this.getCurrentTarget();if(!t||!this.activeBlueprint)return null;e.setBlock(t.x,t.y,t.z,t.block,!0);let n=new B(t.x+.5,t.y+.5,t.z+.5);if(this.stepIndex++,this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,t.block,n),this.stepIndex>=this.activeBlueprint.steps.length){let s=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(s,this.origin.clone().add(new B(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}checkManualPlacement(e,t,n){let s=this.getCurrentTarget();if(!s||!this.activeBlueprint)return null;if(s.x===e&&s.y===t&&s.z===n){this.stepIndex++;let r=new B(e+.5,t+.5,n+.5);if(this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,s.block,r),this.stepIndex>=this.activeBlueprint.steps.length){let o=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(o,this.origin.clone().add(new B(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}return s.block}syncGhost(){let e=this.getCurrentTarget();if(!e){this.ghostMesh.visible=!1;return}this.ghostMesh.visible=!0,this.ghostMesh.position.set(e.x+.5,e.y+.5,e.z+.5)}update(){if(this.ghostMesh.visible){let e=this.ghostMesh.material;e.opacity=.36+Math.sin(performance.now()*.007)*.16}}};function Dl(i){return i==="daddy"?"\u{1F451} Daddy's World":i==="lego"?"Brick Park":i==="stadium"?"Stadium":i==="frozen"?"Ice Palace":i==="rainbow"?"Rainbow World":i==="christmas"?"\u{1F384} Secret Xmas World":i==="rosie"?"\u{1F451} Rosie's Castle":"\u26BD Harvey's World"}function Nl(i){return i==="daddy"?{emoji:"\u{1F9D4}\u200D\u2642\uFE0F",name:"Daddy"}:i==="rosie"?{emoji:"\u{1F451}",name:"Rosie"}:{emoji:"\u26BD",name:"Harvey"}}var po=class{constructor(e){C(this,"group",new ye);C(this,"uid",`${Math.random().toString(36).slice(2,9)}`);C(this,"myIdentity");C(this,"rounds");C(this,"tool","block");C(this,"armour",!1);C(this,"connection");C(this,"connectedOnce",!1);C(this,"localFamily",qt||!!document.querySelector('meta[name="family-host"]'));C(this,"socket");C(this,"ready",!1);C(this,"playing",!1);C(this,"stopped",!1);C(this,"retry");C(this,"lastReply",0);C(this,"pending",0);C(this,"interrupted",!1);C(this,"terrain",new Map);C(this,"changes",new Map);C(this,"onSnapshot");C(this,"onCells");C(this,"remotes",new Map);C(this,"seenEventKeys",new Set);C(this,"seenEventQueue",[]);C(this,"outSeq",0);C(this,"stateSendAccum",0);C(this,"lastPresenceKey","");C(this,"onRemoteTnt");C(this,"onRemoteBall");C(this,"onRemotePower");C(this,"onRemoteWave");C(this,"onPresenceChanged");this.myIdentity=e,this.rounds=new Gr(e),$h(t=>{this.connection=t,document.getElementById("btn-play-main").click()}),this.localFamily&&(window.addEventListener("pagehide",()=>this.disconnect()),window.addEventListener("pageshow",()=>this.connect()),document.addEventListener("visibilitychange",()=>{document.hidden?this.disconnect():this.connect()}),window.setInterval(()=>{this.socket&&performance.now()-this.lastReply>13e3&&(this.disconnect(),qt&&!this.connectedOnce?(this.stopped=!0,this.showStatus("The Mac did not respond. Check Wi-Fi and local network access.")):this.connect())},3e3))}savingLabel(){let e=document.getElementById("family-saving")??document.createElement("div");e.id="family-saving",e.style.cssText="position:fixed;left:50%;top:16%;transform:translateX(-50%);pointer-events:none;z-index:9998;background:#10253b;color:white;border-radius:6px;padding:5px;font:bold 13px system-ui;",this.pending?(e.textContent="Saving\u2026",document.body.append(e)):e.remove()}setPlaying(e){this.playing=e,this.localFamily&&(e?this.connect():(this.disconnect(),qt&&location.reload()))}showStatus(e){if(document.getElementById("family-status")?.remove(),!e)return;let t=document.createElement("div");t.id="family-status",t.style.cssText="position:fixed;inset:0;z-index:99999;background:#10253bef;color:white;display:grid;align-content:center;justify-items:center;text-align:center;padding:24px;font:bold 20px system-ui;",t.textContent=e;let n=document.createElement("a");if(n.href="/",n.style.cssText="margin-top:24px;padding:14px;background:white;color:#10253b;border-radius:8px;",n.textContent="Choose a player",qt){if(n.href=location.pathname,n.textContent="Back to title",this.stopped){let s=document.createElement("button");s.className="mc-btn mc-btn-green",s.style.marginTop="18px",s.textContent="Enter code again",s.onclick=()=>Cs(!0),t.append(s)}if(this.stopped&&this.connection){let s=document.createElement("a");s.href="http://"+this.connection.host+"/",s.style.cssText="margin-top:20px;color:#ffdf6c;",s.textContent="Open the Mac on home Wi-Fi instead",s.referrerPolicy="no-referrer",t.append(s)}}t.append(n),document.body.append(t)}removePeer(e){let t=this.remotes.get(e);t&&(this.group.remove(t.root),this.remotes.delete(e),t.root.traverse(n=>{if(n instanceof G&&n.geometry.dispose(),n instanceof G||n instanceof Cn)for(let s of[n.material].flat())"map"in s&&s.map instanceof Dt&&s.map.dispose(),s.dispose()}))}disconnect(){clearTimeout(this.retry),this.flush();let e=this.socket;this.socket=void 0,e?.close(),this.interrupted||(this.interrupted=this.pending>0),this.pending=0,this.savingLabel(),this.ready=!1;for(let t of this.remotes.keys())this.removePeer(t);this.stopped||this.showStatus()}connect(){if(this.socket||!this.playing||this.stopped||document.hidden)return;clearTimeout(this.retry),this.showStatus("Connecting to the family Mac\u2026 Keep it awake on the same Wi-Fi."),this.lastReply=performance.now();let e=this.connection;if(qt&&!e){this.stopped=!0,this.showStatus("Enter a family code to connect.");return}let t;try{t=new WebSocket("ws://"+(e?.host??location.host)+(e?"/pages-v1/":"/family-v1/")+this.myIdentity)}catch{this.stopped=!0,this.showStatus("This browser cannot connect directly to the Mac. Check local network permissions with a parent.");return}e&&(t.onopen=()=>{t===this.socket&&t.send(JSON.stringify("token"in e?{token:e.token}:{pin:e.pin}))}),this.socket=t,t.onmessage=n=>{if(t!==this.socket)return;this.lastReply=performance.now();let s=JSON.parse(n.data);if(s.type==="paired"&&e&&"pin"in e){let r=Xh(e.host,s.token,s.until);r&&(this.connection=r);return}if(s.type==="snapshot"){e&&"pin"in e&&t.send(JSON.stringify({type:"remember"})),this.terrain.clear();for(let[r,o]of Object.entries(s.worlds))this.terrain.set(r,new Map(o));if(this.onSnapshot?.(),this.ready=!0,this.connectedOnce=!0,this.showStatus(),this.interrupted){this.interrupted=!1;let r=document.createElement("div");r.style.cssText="position:fixed;left:10%;top:20%;width:80%;padding:14px;z-index:9999;pointer-events:none;background:#10253b;color:white;text-align:center;font:bold 16px system-ui;",r.textContent="Back online. Check your last blocks. They may not have saved.",document.body.append(r),window.setTimeout(()=>r.remove(),5e3)}}else if(s.type==="saved")this.pending=Math.max(0,this.pending-1),this.savingLabel();else if(s.type==="cells"){let r=this.terrain.get(s.worldId)??new Map;for(let[o,a]of s.cells)r.set(o,a);this.terrain.set(s.worldId,r),this.onCells?.(s.worldId,s.cells)}else s.type==="left"?this.removePeer(s.uid):s.type!=="pulse"&&this.handlePacket(s)},t.onclose=n=>{if(t===this.socket){if(this.disconnect(),qt&&(n.code===4003||n.code===4008||!this.connectedOnce)){if(this.stopped=!0,n.code===4003&&e&&"token"in e){Pl(),this.showStatus("Pair this browser again with the Family Play code from your Mac.");return}this.showStatus(n.code===4003?"Check the Family Play code on the Mac.":n.code===4008?"Too many tries. Wait a minute before entering the code again.":"Cannot reach the Mac. Check the code, Wi-Fi and local network permission. Some browsers block this connection.");return}if(n.code===4009||n.code===4010){this.stopped=!0,this.showStatus(n.code===4009?"This player is on another screen.":"The Mac could not save. Check the Mac before playing again.");return}this.showStatus("Play paused. Reconnecting to the family Mac\u2026"),this.retry=window.setTimeout(()=>this.connect(),1500)}}}get paused(){return this.localFamily&&this.playing&&!this.ready}getDiagnostics(){return{anyConnected:this.ready,localFamily:this.localFamily}}savedCells(e){return Array.from(this.terrain.get(e)?.entries()??[])}recordCell(e,t,n){if(!this.ready)return;this.changes.size||queueMicrotask(()=>this.flush());let s=this.changes.get(e)??new Map;s.set(t,n),this.changes.set(e,s)}flush(){for(let[e,t]of this.changes){let n=Array.from(t);for(let s=0;s<n.length;s+=2048)this.pending++,this.savingLabel(),this.send({type:"cells",worldId:e,cells:n.slice(s,s+2048)})}this.changes.clear()}send(e){this.ready&&this.socket?.readyState===WebSocket.OPEN&&this.socket.send(JSON.stringify(e))}broadcast(e){e.seq=++this.outSeq,this.send(e)}sendTntExplosion(e,t,n,s,r=2.6){this.broadcast({type:"tnt",uid:this.uid,worldId:e,x:t,y:n,z:s,radius:r})}sendBallSync(e,t,n){this.broadcast({type:"ball",uid:this.uid,worldId:e,x:t.x,y:t.y,z:t.z,vx:n.x,vy:n.y,vz:n.z})}sendPowerEffect(e,t,n,s){this.broadcast({type:"power",uid:this.uid,worldId:e,power:t,ox:n.x,oy:n.y,oz:n.z,tx:s.x,ty:s.y,tz:s.z})}sendWave(e,t){this.broadcast({type:"wave",uid:this.uid,identity:this.myIdentity,worldId:e,x:t.x,y:t.y,z:t.z})}handlePacket(e){if(!(!e||e.uid===this.uid)){if(e.type==="state"){let t=this.remotes.get(e.uid);if(t||(t=this.createRemoteSiblingAvatar(e.uid,e.identity),this.remotes.set(e.uid,t),this.group.add(t.root)),e.seq&&e.seq<t.lastStateSeq)return;e.seq&&(t.lastStateSeq=e.seq),e.lava&&this.rounds.receive(e.worldId,e.lava),t.gear.suit.visible=e.armour===!0,qr(t.gear.tools,e.tool==="axe"||e.tool==="pickaxe"?e.tool:"block"),t.worldId=e.worldId,t.targetPos.set(e.x,e.y,e.z),t.root.position.lengthSq()<.01&&t.root.position.copy(t.targetPos),t.targetYaw=e.yaw,t.moving=e.moving,t.ridingUnicorn=e.ridingUnicorn,t.ridingLion=!!e.ridingLion,t.hasLionCompanion=!!e.hasLionCompanion,t.hasBunnyCompanion=!!e.hasBunnyCompanion,t.scale=e.scale||(e.identity==="daddy"?1.12:1),t.lastSeen=performance.now();return}if(e.seq){let t=`${e.uid}:${e.type}:${e.seq}`;if(this.seenEventKeys.has(t))return;if(this.seenEventKeys.add(t),this.seenEventQueue.push(t),this.seenEventQueue.length>220){let n=this.seenEventQueue.shift();n&&this.seenEventKeys.delete(n)}}e.type==="tnt"?this.onRemoteTnt?.(e.worldId,e.x,e.y,e.z,e.radius):e.type==="ball"?this.onRemoteBall?.(e.worldId,new B(e.x,e.y,e.z),new B(e.vx,e.vy,e.vz)):e.type==="power"?this.onRemotePower?.(e.worldId,e.power,new B(e.ox,e.oy,e.oz),new B(e.tx,e.ty,e.tz)):e.type==="wave"&&this.onRemoteWave?.(e.worldId,e.identity,new B(e.x,e.y,e.z))}}getAllOnlineFamily(){let e=new Map;for(let t of this.remotes.values()){let n=t.identity!==this.myIdentity?t.identity:t.uid,s=e.get(n);(!s||t.lastSeen>s.lastSeen)&&e.set(n,t)}return Array.from(e.values()).map(t=>{let n=Nl(t.identity);return{uid:t.uid,identity:t.identity,displayName:n.name,emoji:n.emoji,worldId:t.worldId,worldLabel:Dl(t.worldId),pos:t.targetPos.clone(),yaw:t.targetYaw}})}getPrimarySibling(){let e=this.getAllOnlineFamily();return e.length===0?null:e.find(t=>t.identity!==this.myIdentity)??e[0]}getMemberByIdentity(e){return this.getAllOnlineFamily().find(t=>t.identity===e)??null}update(e,t,n,s,r,o,a,l=1,c=!1,h=!1,d=!1){let f=Math.min(e,.05);this.stateSendAccum+=f,this.stateSendAccum>=.09&&(this.stateSendAccum=0,this.broadcast({type:"state",tool:this.tool,armour:this.armour,lava:this.rounds.snapshot(t),uid:this.uid,identity:this.myIdentity,worldId:t,x:Number(n.x.toFixed(2)),y:Number(n.y.toFixed(2)),z:Number(n.z.toFixed(2)),yaw:Number(s.toFixed(3)),pitch:Number(r.toFixed(3)),moving:o,ridingUnicorn:a,ridingLion:c,hasLionCompanion:h,hasBunnyCompanion:d,scale:l}));let m=performance.now(),E=new Map;for(let u of this.remotes.values()){if(u.identity===this.myIdentity)continue;let g=E.get(u.identity);(!g||u.lastSeen>g.lastSeen)&&E.set(u.identity,u)}for(let[u,g]of Array.from(this.remotes.entries())){if(m-g.lastSeen>7e3){this.removePeer(u);continue}let y=(g.identity===this.myIdentity||E.get(g.identity)===g)&&g.worldId===t;if(g.root.visible=y,!y)continue;g.root.position.distanceTo(g.targetPos)>30?g.root.position.copy(g.targetPos):g.root.position.lerp(g.targetPos,Math.min(1,f*14)),g.root.rotation.y=g.targetYaw,g.root.scale.setScalar(g.scale);let I=g.root.position.distanceTo(n),T=Math.min(5.4,Math.max(1.25,1.1+I*.15));g.tagSprite.scale.set(T,T*.25,1);let A=g.beaconBeam.material;if(A.opacity=I<5.5?.1:Math.min(.46,.15+(I-5.5)*.015),g.unicornMount.visible=g.ridingUnicorn,g.lionMount.visible=!g.ridingUnicorn&&g.ridingLion,g.companionLion.visible=!g.ridingLion&&g.hasLionCompanion&&I>3,g.companionBunny.visible=g.hasBunnyCompanion,g.companionBunny.position.y=g.hasBunnyCompanion?Math.abs(Math.sin(m*.009))*.32:0,g.bodyGroup.position.y=g.ridingUnicorn?.58:g.ridingLion?.62:0,g.ridingUnicorn){let L=Math.sin(m*.012)*.45;g.leftWing.rotation.z=L,g.rightWing.rotation.z=-L}if(g.moving&&!g.ridingUnicorn&&!g.ridingLion){g.walkPhase+=f*10;let L=Math.sin(g.walkPhase)*.7;g.leftLeg.rotation.x=L,g.rightLeg.rotation.x=-L,g.leftArm.rotation.x=-L*.8,g.rightArm.rotation.x=L*.8}else g.leftLeg.rotation.x*=.8,g.rightLeg.rotation.x*=.8,g.leftArm.rotation.x*=.8,g.rightArm.rotation.x*=.8}let _=this.getAllOnlineFamily(),p=_.length===0?`offline:${this.getDiagnostics().anyConnected?"ready":"wait"}`:_.map(u=>`${u.identity}:${u.worldId}`).sort().join("|");p!==this.lastPresenceKey&&(this.lastPresenceKey=p,this.onPresenceChanged?.(_))}createRemoteSiblingAvatar(e,t){let n=new ye,s=new ye,r=new ye,o=t==="rosie",a=t==="daddy",l=new ve({color:16107168}),c=new ve({color:o?13208139:a?3876372:6044704}),h=new ve({color:o?16744121:a?1256540:16185596}),d=new ve({color:o?8378623:a?2242639:1917578}),f=new ve({color:16766720}),m=new G(new q(.46,.46,.46),l);m.position.set(0,1.48,0);let E=new G(new q(.48,.16,.48),c);E.position.set(0,1.66,0);let _=new Xe({color:1917578}),p=new G(new q(.07,.07,.03),_);p.position.set(-.1,1.5,-.23);let u=p.clone();if(u.position.x=.1,s.add(m,E,p,u),o){let Oe=new G(new q(.48,.52,.14),c);Oe.position.set(0,1.4,.2);let Fe=new G(new q(.36,.12,.36),f);Fe.position.set(0,1.76,0);let D=new G(new q(.56,.38,.38),h);D.position.set(0,.56,0),s.add(Oe,Fe,D)}else if(a){let Oe=new G(new q(.47,.17,.47),c);Oe.position.set(0,1.33,-.01);let Fe=new G(new q(.38,.11,.38),f);Fe.position.set(0,1.78,0);let D=new G(new q(.47,.1,.25),f);D.position.set(0,1.1,0),s.add(Oe,Fe,D)}let g=new G(new q(.46,.6,.24),h);g.position.set(0,.96,0),s.add(g);let b=(Oe,Fe)=>{let D=new ye,_t=new G(new q(.2,.28,.2),Oe);_t.position.y=-.14;let Ue=new G(new q(.19,.28,.19),Fe);return Ue.position.y=-.42,D.add(_t,Ue),D},y=b(o?d:h,l);y.position.set(-.33,1.24,0);let I=b(o?d:h,l);I.position.set(.33,1.24,0);let T=b(d,f);T.position.set(-.12,.62,0);let A=b(d,f);A.position.set(.12,.62,0),s.add(y,I,T,A);let L=o?16737996:a?5172697:16764160,M=new G(new q(.32,24,.32),new Xe({color:L,transparent:!0,opacity:.32,depthWrite:!1}));M.position.set(0,14.5,0),n.add(M);let v=document.createElement("canvas");v.width=420,v.height=104;let O=v.getContext("2d");O.fillStyle=o?"rgba(196, 36, 130, 0.95)":a?"rgba(15, 92, 110, 0.95)":"rgba(29, 66, 138, 0.95)",O.strokeStyle="#FFD700",O.lineWidth=9,O.beginPath(),O.roundRect(8,8,404,88,22),O.fill(),O.stroke(),O.fillStyle="#FFFFFF",O.font='900 34px "Trebuchet MS", Arial, sans-serif',O.textAlign="center",O.textBaseline="middle";let X=o?"\u{1F451} PRINCESS ROSIE":a?"\u{1F9D4}\u200D\u2642\uFE0F DADDY #1":"\u26BD HARVEY #9";O.fillText(X,210,52);let z=new Gt(v);z.colorSpace=ut;let $=new In({map:z,transparent:!0,depthTest:!1,depthWrite:!1}),j=new Cn($);j.renderOrder=12,j.scale.set(2.6,.65,1),j.position.set(0,2.38,0),s.add(j);let K=new ve({color:16777215}),ne=new G(new q(.6,.54,1.18),K);ne.position.set(0,.7,0);let Y=new G(new q(.36,.32,.46),K);Y.position.set(0,1.28,-.68);let le=new G(new q(.08,.34,.08),f);le.position.set(0,1.54,-.78);let he=new ye,be=new G(new q(.62,.09,.4),K);be.position.x=-.31,he.add(be),he.position.set(-.28,.94,0);let De=new ye,je=new G(new q(.62,.09,.4),K);je.position.x=.31,De.add(je),De.position.set(.28,.94,0),r.add(ne,Y,le,he,De),r.visible=!1;let J=()=>{let Oe=new ye,Fe=new ve({color:14916644}),D=new ve({color:8206856}),_t=new ve({color:16244904}),Ue=new G(new q(.76,.66,1.44),Fe);Ue.position.set(0,.76,.05);let Ke=new G(new q(1.04,1.02,.72),D);Ke.position.set(0,1.12,-.64);let Ce=new G(new q(.6,.54,.6),Fe);Ce.position.set(0,1.14,-.96);let rt=new G(new q(.4,.22,.3),_t);rt.position.set(0,1.04,-1.32);for(let[Le,w]of[[-.24,-.45],[.24,-.45],[-.24,.52],[.24,.52]]){let S=new G(new q(.22,.56,.22),Fe);S.position.set(Le,.28,w),Oe.add(S)}return Oe.add(Ue,Ke,Ce,rt),Oe},re=J();re.visible=!1;let ge=J();ge.position.set(-1.55,0,1.65),ge.visible=!1;let se=new ye,Te=new ve({color:16754377}),Pe=new G(new q(.46,.4,.66),K);Pe.position.set(0,.34,0);let Ie=new G(new q(.42,.36,.4),K);Ie.position.set(0,.62,-.32);for(let Oe of[-.12,.12]){let Fe=new G(new q(.12,.4,.08),K);Fe.position.set(Oe,1,-.3);let D=new G(new q(.06,.3,.04),Te);D.position.set(Oe,1,-.34),se.add(Fe,D)}let st=new G(new q(.16,.09,.12),f);return st.position.set(0,.86,-.32),se.add(Pe,Ie,st),se.position.set(1.4,0,1.25),se.visible=!1,n.add(r,re,ge,se,s),{uid:e,identity:t,worldId:"harvey",targetPos:new B,targetYaw:0,moving:!1,ridingUnicorn:!1,ridingLion:!1,hasLionCompanion:!1,hasBunnyCompanion:!1,scale:a?1.12:1,lastSeen:performance.now(),lastStateSeq:0,root:n,unicornMount:r,lionMount:re,companionLion:ge,companionBunny:se,beaconBeam:M,tagSprite:j,bodyGroup:s,leftLeg:T,rightLeg:A,leftArm:y,rightArm:I,gear:Cl(s,I),leftWing:he,rightWing:De,walkPhase:0}}};function su(i,e,t,n,s){i.innerHTML="";let r=e.getDiagnostics(),o=e.getAllOnlineFamily(),a=document.createElement("div"),l=r.anyConnected?"#165b33":r.localFamily?"#2c3e59":"#8a2520";if(a.style.cssText=`background:${l};color:#fff;border:2px solid #ffd700;padding:10px 14px;border-radius:8px;font-weight:900;font-size:14px;`,r.anyConnected)a.textContent=`\u{1F7E2} FAMILY CO-OP CONNECTED! (${o.length+1} Family Device${o.length===0?"":"s"} Active)`;else if(r.localFamily)a.textContent="\u23F3 Connecting to Family Co-Op over Wi-Fi...";else if(a.textContent=Jn?"You are playing solo. Save and join the family?":"Solo game. Open the family link shown on the Mac to play together.",Jn){let _=document.createElement("button");_.className="mc-btn mc-btn-green",_.textContent="Play together",_.onclick=()=>Cs(),a.append(_)}i.appendChild(a);let c=document.createElement("div");c.className="cards-grid",c.style.marginTop="10px";let h=["daddy","harvey","rosie"];for(let _ of h){let p=Nl(_),u=document.createElement("div");if(u.className="lego-card",_===e.myIdentity){u.innerHTML=`
        <div class="lego-card-title">${p.emoji} ${p.name} (YOU!)</div>
        <div class="lego-card-desc">\u{1F7E2} Playing in <strong>${Dl(t)}</strong></div>
      `,c.appendChild(u);continue}let g=o.find(b=>b.identity===_);if(g){u.innerHTML=`
        <div class="lego-card-title">${p.emoji} ${p.name} &bull; <span style="color:#1b8a3d;">\u{1F7E2} ONLINE!</span></div>
        <div class="lego-card-desc">Currently in <strong>${g.worldLabel}</strong></div>
      `;let b=document.createElement("button");b.className="mc-btn mc-btn-green",b.textContent=`\u{1F300} WARP RIGHT TO ${p.name.toUpperCase()}! \u{1F44B}`,b.addEventListener("click",()=>{let y=e.getMemberByIdentity(_);y&&s.onJoinMember(y)}),u.appendChild(b)}else u.innerHTML=`
        <div class="lego-card-title">${p.emoji} ${p.name}</div>
        <div class="lego-card-desc">\u26AA Offline (tap Play on the family link)</div>
      `;c.appendChild(u)}i.appendChild(c);let d=t==="christmas"||o.some(_=>_.worldId==="christmas"),f=n||d,m=document.createElement("div");m.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;";let E=(_,p,u)=>{let g=document.createElement("button");g.className=`mc-btn ${u}`,g.style.flex="1",g.textContent=p,g.addEventListener("click",()=>s.onTravelWorld(_)),m.appendChild(g)};if(E("harvey","\u26BD Harvey's World","mc-btn-leeds"),E("rosie","\u{1F451} Rosie's Castle","mc-btn-portal"),E("daddy","\u{1F451} Daddy's World","mc-btn-leeds"),f)E("christmas","\u{1F384} Secret Christmas World!","mc-btn-green");else{let _=document.createElement("div");_.style.cssText="flex:1 1 100%;background:#1e293b;color:#ffd700;padding:8px 12px;border-radius:6px;font-weight:900;font-size:13px;text-align:center;",_.textContent="\u{1F384} SECRET MYSTERY: Dig deep down into the Underground Caves to discover a hidden Christmas Portal!",m.appendChild(_)}i.appendChild(m)}var ru=["Made for Princess Rosie!","Visit Harvey via the Portal!","Rainbow Star Wand!","Elsa Freeze-Ray Magic!","Ride Your Magic Unicorn!","Royal Pet Parade!"],kl=class{constructor(){C(this,"renderer");C(this,"scene",new bs);C(this,"camera");C(this,"materialGuide");C(this,"lavaMode",new zr);C(this,"fpScene",new bs);C(this,"fpCamera",new Ct(65,1,.05,10));C(this,"world");C(this,"player");C(this,"football",new ro);C(this,"magicWorld",new ao);C(this,"crystalHunt",new lo);C(this,"royalBuilder",new fo);C(this,"powers",new co);C(this,"multiplayer",new po("rosie"));C(this,"sound",new Zr);C(this,"stats",jh());C(this,"hotbar",[...Hh]);C(this,"selectedSlot",0);C(this,"activePower","starwand");C(this,"activeSlotId","rosie");C(this,"isPlaying",!1);C(this,"worldGeneration",0);C(this,"currentHit",null);C(this,"fps",60);C(this,"iconUrls");C(this,"highlightBox");C(this,"skySunny",new We(8966911));C(this,"skyAurora",new We(2628429));C(this,"ambientLight");C(this,"dirLight");C(this,"input",{moveX:0,moveZ:0,jump:!1,descend:!1});C(this,"keyState",new Set);C(this,"activeDpadDirs",new Map);C(this,"bannerTimeout",null);C(this,"autoSaveAccum",0);C(this,"fluidAccum",0);C(this,"panoramaAngle",0);C(this,"frameCounter",0);C(this,"fpsTimer",0);let e=document.getElementById("voxel-canvas");this.renderer=new wr({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.autoClear=!1,this.renderer.outputColorSpace=ut,this.camera=new Ct(72,window.innerWidth/window.innerHeight,.1,190),this.fpCamera.aspect=window.innerWidth/window.innerHeight,this.fpCamera.updateProjectionMatrix(),this.scene.background=this.skySunny.clone(),this.scene.fog=new ji(10936831,58,128),this.ambientLight=new Ss(16777215,.92),this.dirLight=new vs(16774891,.85),this.dirLight.position.set(45,80,35),this.scene.add(this.ambientLight,this.dirLight),this.fpScene.add(new Ss(16777215,.95));let t=new vs(16774888,.75);t.position.set(2,4,3),this.fpScene.add(t);let n=zh();this.iconUrls=n.iconDataUrls,this.world=new eo(n.texture),this.player=new oo(n.texture),this.fpScene.add(this.player.fpGroup),this.stats.forge=Kr(this.stats.forge),this.materialGuide=new Wr(this.player,this.world,this.scene,()=>this.openForgeModal()),this.scene.add(this.world.group,this.player.avatarGroup,this.football.group,this.magicWorld.group,this.lavaMode.group,this.crystalHunt.group,this.royalBuilder.group,this.powers.group,this.multiplayer.group);let s=new qn(new q(1.015,1.015,1.015));this.highlightBox=new Yn(s,new Ln({color:16737971})),this.highlightBox.visible=!1,this.scene.add(this.highlightBox),this.applySavedSettings(),this.loadSlot("rosie"),this.wireCallbacks(),this.setupUI(),this.setupControls(),document.getElementById("btn-lava-toggle").onclick=()=>this.toggleFloorIsLava(),document.getElementById("btn-lava-stop").onclick=()=>this.toggleFloorIsLava(),this.lavaMode.onCountdownTick=r=>this.showBanner("\u{1F525} Lava in "+r+"\u2026 Climb!",850),this.lavaMode.onLavaStart=()=>this.showBanner("\u{1F525} The floor is lava!",1200),this.lavaMode.onHotToesBounce=()=>this.sound.playFrozenMagicChime(),this.lavaMode.onVictory=()=>{this.magicWorld.spawnRainbowFireworks(this.player.position),this.sound.playRoyalFanfare(),this.showBanner("\u{1F3C6} Rosie beat the lava!",2400)},this.multiplayer.localFamily&&(document.getElementById("btn-reset-world")?.remove(),this.world.simulateFluids=!1,this.world.onRecordedCell=(r,o)=>this.multiplayer.recordCell(this.activeSlotId,r,o),this.multiplayer.onSnapshot=()=>{this.beginWorldChange(),Ll(this.world,this.activeSlotId),this.world.applyDeltas(this.multiplayer.savedCells(this.activeSlotId)),this.world.rebuildDirtyChunks(64);let r=this.player.position;this.player.collides(this.world,r.x,r.y,r.z)&&(r.y=this.world.getHighestSolidY(r.x,r.z)+.15,this.player.velocity.set(0,0,0))},this.multiplayer.onCells=(r,o)=>{if(r===this.activeSlotId)for(let[a,l]of o)this.world.setBlock(a%128,Math.floor(a/16384)-20,Math.floor(a/128)%128,l,!1),this.world.userDeltas.set(a,l)}),window.addEventListener("pagehide",()=>{this.isPlaying&&this.saveCurrentWorld()}),window.addEventListener("resize",()=>this.onResize())}applySavedSettings(){this.player.armourEquipped=!!(this.stats.hasArmour&&this.stats.armourEquipped),this.player.pickaxeEquipped=!!this.stats.hasPickaxe&&this.stats.pickaxeEquipped!==!1,!this.player.pickaxeEquipped&&this.stats.axeEquipped&&(this.player.tool="axe"),this.syncPickaxeActionButton(),this.sound.soundEnabled=this.stats.soundEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,this.magicWorld.snowingEnabled=this.stats.snowingEnabled,this.applySkyTheme()}getForge(){return this.stats.forge?typeof this.stats.forge.ironBar!="number"&&Object.assign(this.stats.forge,Kr(this.stats.forge)):this.stats.forge=Kr(),this.stats.forge}applySkyTheme(){this.activeSlotId==="christmas"||this.stats.auroraNightMode?(this.scene.background=this.skyAurora.clone(),this.scene.fog=new ji(2628429,52,124),this.ambientLight.intensity=.85):(this.scene.background=this.skySunny.clone(),this.scene.fog=new ji(10936831,58,128),this.ambientLight.intensity=.95)}beginWorldChange(){this.materialGuide.cancel(),this.worldGeneration++,this.powers.clearProjectiles(),this.currentHit=null,this.highlightBox.visible=!1}loadSlot(e,t){this.beginWorldChange(),this.player.velocity.set(0,0,0),this.activeSlotId=e,this.lavaMode.stopRound(),document.getElementById("lava-hud")?.classList.add("hidden"),this.crystalHunt.stopHunt(),this.powers.stopSlimeWave(),document.getElementById("hunt-hud")?.classList.add("hidden"),document.getElementById("slime-hud")?.classList.add("hidden"),this.royalBuilder.cancel(),Ll(this.world,e);let n=eu(e,e);this.world.applyDeltas(this.multiplayer.localFamily?this.multiplayer.savedCells(e):n.deltas),!this.multiplayer.localFamily&&n.fluids&&Array.isArray(n.fluids.active)&&Array.isArray(n.fluids.levels)&&this.world.restoreFluidState(n.fluids),this.world.rebuildDirtyChunks(64),this.powers.syncPortalSignForWorld(e),this.applySkyTheme(),this.renderWarpBar();let s=document.getElementById("btn-portal-switch");if(s&&(s.textContent=e==="harvey"||e==="daddy"||e==="christmas"?"\u{1F300} Rosie's Castle":"\u{1F300} Harvey's World"),this.football.group.visible=e==="harvey"||e==="daddy"||e==="stadium"||e==="christmas",this.football.resetToCentreSpot(),t){let o=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,o,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0)}else if(n.player)this.player.position.set(n.player.x,n.player.y,n.player.z),this.player.yaw=n.player.yaw,this.player.pitch=n.player.pitch;else{let o=e==="frozen"?Is[1]:(e==="christmas"?so:e==="harvey"||e==="daddy"||e==="lego"||e==="stadium"?io:Is)[0];this.warpTo(o.id,!1)}this.syncCoopPillLabel()}computeFaceToFaceSpot(e){let n=["harvey","rosie","daddy"].filter(o=>o!==e.identity)[0]===this.multiplayer.myIdentity?-1:1,s=e.yaw+n*.29,r=[[-Math.sin(s)*4.1,-Math.cos(s)*4.1],[-Math.sin(e.yaw)*2.6,-Math.cos(e.yaw)*2.6],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]];for(let[o,a]of r){let l=Math.max(3,Math.min(124,e.pos.x+o)),c=Math.max(3,Math.min(124,e.pos.z+a));if(!this.player.collides(this.world,l,e.pos.y+.15,c))return{x:l,y:e.pos.y,z:c,yaw:Math.atan2(l-e.pos.x,c-e.pos.z)}}return{x:e.pos.x+2,y:e.pos.y,z:e.pos.z+2,yaw:Math.atan2(2,2)}}syncCoopPillLabel(e=!1){let t=document.getElementById("btn-coop-pill"),n=document.getElementById("coop-label");if(!t||!n)return;let s=this.multiplayer.getAllOnlineFamily();if(s.length===0){t.classList.remove("online"),n.textContent=this.multiplayer.getDiagnostics().anyConnected?"Family Co-Op":this.multiplayer.localFamily?"Connecting\u2026":"Solo play";return}if(t.classList.add("online"),s.length>=2)n.textContent=`Family (${s.length+1} Online!) \u{1F44B}`;else{let r=s[0];n.textContent=r.worldId===this.activeSlotId?`With ${r.displayName}! \u{1F44B}`:`Join ${r.displayName}! \u{1F300}`}if(e&&this.isPlaying){let r=s.map(o=>o.displayName.toUpperCase()).join(" & ");this.sound.playRoyalFanfare(),this.showBanner(`\u{1F46B} ${r} ONLINE! TAP FAMILY CO-OP TOP-LEFT!`,2800)}}warpFaceToFaceWithMember(e){e.worldId!==this.activeSlotId&&(e.worldId==="christmas"&&(this.stats.discoveredXmas=!0),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot(e.worldId));let t=this.computeFaceToFaceSpot(e),s=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,s,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.syncCoopPillLabel(),this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.magicWorld.spawnRainbowFireworks(this.player.position),this.showBanner(`\u{1F46B} RIGHT IN FRONT OF ${e.displayName.toUpperCase()}! \u{1F44B}`,2400)}openFamilyCoopModal(){let e=document.getElementById("coop-modal-body");e&&(su(e,this.multiplayer,this.activeSlotId,!!this.stats.discoveredXmas,{onJoinMember:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.warpFaceToFaceWithMember(t)},onTravelWorld:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.travelThroughPortal(t)}}),document.getElementById("modal-coop")?.classList.remove("hidden"))}travelThroughPortal(e){if(e==="daddy"){let s=this.multiplayer.getAllOnlineFamily().find(r=>r.worldId==="daddy");s?this.warpFaceToFaceWithMember(s):(this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot("daddy"),this.showBanner("\u{1F451} WELCOME TO DADDY'S WORLD!",2200));return}this.activeSlotId==="daddy"?this.player.position.set(68.5,10.5,58.5):this.activeSlotId==="christmas"?this.player.position.set(64.5,9.2,61.5):this.player.position.y<0?this.player.position.set(80.5,-14.8,81.8):this.activeSlotId==="harvey"?this.player.position.set(gi.arrivalX,gi.arrivalY,gi.arrivalZ):this.player.position.set(Ei.arrivalX,Ei.arrivalY,Ei.arrivalZ),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),e==="christmas"&&(this.stats.discoveredXmas=!0,Ft(this.stats));let t=this.multiplayer.getAllOnlineFamily().find(s=>s.worldId===e),n=e==="christmas"?is:e==="harvey"?Ei:gi;if(this.loadSlot(e,{x:n.arrivalX,y:n.arrivalY,z:n.arrivalZ,yaw:n.arrivalYaw}),t){let s=this.computeFaceToFaceSpot(t),r=!this.player.collides(this.world,s.x,s.y+.12,s.z);this.player.position.set(s.x,r?s.y+.12:this.world.getHighestSolidY(s.x,s.z)+.15,s.z),this.player.yaw=s.yaw,this.player.pitch=-.04,this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.magicWorld.spawnRainbowFireworks(this.player.position),this.sound.speak(`Whoosh! Look right ahead Rosie, there is ${t.displayName}!`),this.showBanner(`\u{1F46B} TELEPORTED RIGHT IN FRONT OF ${t.displayName.toUpperCase()}! \u{1F44B}`,2800);return}this.magicWorld.spawnRainbowFireworks(this.player.position),e==="christmas"?(this.sound.playRoyalFanfare(),this.sound.speak("Ho ho ho! Magical! Princess Rosie discovered the Secret Christmas World!"),this.showBanner("\u{1F384}\u2728 SECRET NORTH POLE CHRISTMAS WORLD DISCOVERED! \u{1F381}",3600)):e==="harvey"?(this.sound.speak("Whoosh! Welcome to Harvey's Football World, Princess Rosie!"),this.showBanner("\u26BD WELCOME TO HARVEY'S WORLD!",2600)):(this.sound.speak("Whoosh! Welcome home to Princess Rosie's Castle!"),this.showBanner("\u{1F451} WELCOME TO ROSIE'S KINGDOM!",2600))}renderWarpBar(){let e=document.getElementById("warp-bar");if(!e)return;e.innerHTML="";let t=this.activeSlotId==="christmas"?so:this.activeSlotId==="harvey"||this.activeSlotId==="daddy"||this.activeSlotId==="lego"||this.activeSlotId==="stadium"?io:Is;for(let n of t){let s=document.createElement("button");s.className="mc-chip",s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>this.warpTo(n.id,!0)),e.appendChild(s)}if(this.stats.discoveredXmas&&this.activeSlotId!=="christmas"){let n=document.createElement("button");n.className="mc-chip",n.textContent="\u{1F384} Xmas",n.addEventListener("click",()=>this.travelThroughPortal("christmas")),e.appendChild(n)}}saveCurrentWorld(){tu(this.activeSlotId,{preset:this.activeSlotId,fluids:this.multiplayer.localFamily?void 0:this.world.snapshotFluidState(),deltas:this.multiplayer.localFamily?[]:this.world.serializeDeltas(),player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch}}),Ft(this.stats)}warpTo(e,t=!0){let n=this.activeSlotId==="christmas"?so:this.activeSlotId==="harvey"||this.activeSlotId==="daddy"||this.activeSlotId==="lego"||this.activeSlotId==="stadium"?io:Is,s=n.find(o=>o.id===e)??n[0],r=Math.max(s.y,this.world.getHighestSolidY(s.x,s.z)+.15);this.player.position.set(s.x,r,s.z),this.player.velocity.set(0,0,0),this.player.yaw=s.yaw,this.player.pitch=s.pitch,t&&this.showBanner(`${s.emoji} ${s.label.toUpperCase()}!`,1600)}wireCallbacks(){this.player.onFootstep=e=>{let t=lt[e]??lt[38];this.sound.playBlockSound(t.sound,"step")},this.player.onCloudBounce=()=>{this.sound.playCloudBounce(.28),this.magicWorld.spawnParticles(this.player.position,[16745921,16777215,16766720],16,5),this.stats.cloudBounces++,this.checkStickers()},this.player.onUnicornSparkle=e=>{this.magicWorld.spawnParticles(e,[16737971,16769095,6551023,12021503,16777215],4,2.2)},this.player.onIceStepFreeze=e=>{this.sound.playFrozenMagicChime(),this.magicWorld.spawnParticles(e,[10217727,16777215,6551023],10,3.8)},this.football.onBallKick=()=>{this.sound.playCloudBounce(.2),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)},this.football.onGoalScored=(e,t)=>{this.sound.playRoyalFanfare(),this.sound.speak("Goal for Princess Rosie!"),this.magicWorld.spawnRainbowFireworks(t),this.showBanner("\u26BD\u{1F451} PRINCESS ROSIE SCORED A GOAL!",2800),window.setTimeout(()=>this.football.resetToCentreSpot(),1900)},this.powers.onSpawnParticles=(e,t,n,s)=>{this.magicWorld.spawnParticles(e,t,n,s)},this.powers.onEnterPortal=e=>{this.travelThroughPortal(e)},this.powers.onHitTntBlock=(e,t,n)=>{this.triggerTntFuse(e,t,n,250)},this.powers.onSlimeBoingPlayer=()=>{this.sound.playCloudBounce(.2)},this.powers.onSlimePopped=(e,t,n,s)=>{s?this.sound.playFrozenMagicChime():this.sound.playUnicornHarp();let r=document.getElementById("slime-hud-text");r&&(r.textContent=`\u{1F47E} FREEZE OR POP SLIMES: ${e} LEFT!`)},this.powers.onSlimeWaveCleared=e=>{this.sound.playRoyalFanfare(),this.sound.speak("Hooray! Princess Rosie popped all the cheeky slimes!"),this.magicWorld.spawnRainbowFireworks(e),document.getElementById("slime-hud")?.classList.add("hidden"),this.showBanner("\u{1F451} PRINCESS SLIME CHAMPION!",3e3)},this.multiplayer.onRemoteTnt=(e,t,n,s,r)=>{e===this.activeSlotId&&(this.sound.playThunderSmash(),this.magicWorld.spawnRainbowFireworks(new B(t+.5,n+.5,s+.5)))},this.multiplayer.onRemoteBall=(e,t,n)=>{e===this.activeSlotId&&(this.football.position.copy(t),this.football.velocity.copy(n))},this.multiplayer.onRemotePower=(e,t,n,s)=>{e===this.activeSlotId&&this.powers.spawnRemoteEffect(t,n,s)},this.multiplayer.onRemoteWave=(e,t,n)=>{if(e!==this.activeSlotId)return;this.sound.playRoyalFanfare(),this.magicWorld.spawnRainbowFireworks(n);let s=t==="harvey"?"HARVEY #9":t==="daddy"?"DADDY #1":"PRINCESS ROSIE";this.showBanner(`\u{1F44B} ${s} SAYS HI!`,2200)},this.multiplayer.onPresenceChanged=e=>{this.syncCoopPillLabel(e.length>0),document.getElementById("modal-coop")?.classList.contains("hidden")===!1&&this.openFamilyCoopModal()},this.crystalHunt.onCrystalCollected=(e,t,n)=>{this.stats.crystalsCollected++,this.updateTopCounters(),this.sound.playFrozenMagicChime(),this.magicWorld.spawnRainbowFireworks(n);let s=document.getElementById("hunt-hud-text");s&&(s.textContent=`\u{1F48E} MAGIC CRYSTALS FOUND: ${e}/${t}`),this.showBanner(`\u{1F48E} CRYSTAL ${e} OF ${t}! SPARKLE!`,1800),this.checkStickers()},this.crystalHunt.onHuntCompleted=e=>{this.stats.crystalHuntsWon++,this.updateTopCounters(),this.sound.playRoyalFanfare(),this.sound.speak("Hooray! Princess Rosie found all five magic Frozen crystals!"),this.magicWorld.spawnRainbowFireworks(e),document.getElementById("hunt-hud")?.classList.add("hidden"),this.showBanner("\u{1F451} PRINCESS ROSIE FOUND ALL 5 CRYSTALS!",3200),this.checkStickers(),this.saveCurrentWorld()},this.royalBuilder.onStepPlaced=(e,t,n,s)=>{this.sound.playBlockSound("crystal","place"),this.magicWorld.spawnParticles(s,[16745921,16766720,6551023],10,3.5),this.stats.blocksPlaced++,lt[n]?.category==="rainbow"&&this.stats.rainbowPlaced++,this.updateRoyalGuideBar(e,t),this.checkStickers()},this.royalBuilder.onBlueprintCompleted=(e,t)=>{this.stats.setsCompleted++,this.sound.playRoyalFanfare(),this.sound.speak(`Magical! Princess Rosie built the ${e.name}!`),this.magicWorld.spawnRainbowFireworks(t),document.getElementById("royal-guide-bar")?.classList.add("hidden"),this.showBanner(`${e.emoji} ${e.name.toUpperCase()} COMPLETE!`,3e3),this.checkStickers(),this.saveCurrentWorld()}}checkStickers(){let e=Qh(this.stats);if(this.updateTopCounters(),e.length>0){let t=e[0];this.sound.playRoyalFanfare(),window.setTimeout(()=>{this.showBanner(`\u{1F496} NEW STICKER: ${t.emoji} ${t.title}`,2800)},850)}}cuddleRoyalBunny(){let e=this.magicWorld.cuddleAndFeedBunny(this.player.position,this.player.yaw,this.world);this.stats.bunnyCuddles=(this.stats.bunnyCuddles??0)+1,this.sound.playBunnyHop(),this.magicWorld.spawnRainbowFireworks(e),this.sound.speak("Boing boing! Flopsy your royal bunny loves her golden carrot, Princess Rosie!"),this.showBanner("\u{1F430}\u{1F496} FLOPSY LOVES HER GOLDEN CARROT! \u{1F955}\u2728",2500),this.checkStickers(),this.saveCurrentWorld()}toggleUnicornRide(){this.player.isRidingUnicorn=!this.player.isRidingUnicorn,document.getElementById("btn-unicorn")?.classList.toggle("active",this.player.isRidingUnicorn),this.sound.playUnicornHarp(),this.magicWorld.spawnRainbowFireworks(this.player.position),this.player.isRidingUnicorn?(this.stats.unicornRides++,this.sound.speak("Hop on Sparkle your magic unicorn!"),this.showBanner("\u{1F984} RIDING SPARKLE! HOLD JUMP TO FLY!",2400),this.checkStickers()):this.showBanner("\u{1F984} SPARKLE IS WAITING NEARBY!",1500)}castEquippedMagic(){if(!this.isPlaying||this.multiplayer.paused)return;this.player.triggerSwing();let e=new B(this.player.position.x,this.player.position.y+this.player.eyeHeight*this.player.avatarScale+(this.player.isRidingUnicorn?.45:0),this.player.position.z),t=new B;this.camera.getWorldDirection(t),this.activePower==="freezeray"?(this.player.iceWalkEnabled=!0,this.magicWorld.castFrozenIceMagic(e,t,this.world),this.stats.iceMagicCasts++):this.activePower==="starwand"&&this.stats.iceMagicCasts++;let n=this.powers.usePower(this.activePower,e,t,this.player.position,this.player.velocity,this.world);this.player.avatarScale=this.powers.potionStage==="giant"?1.85:1,this.player.speedMultiplier=this.powers.potionStage==="fairy"?1.75:1,this.activePower==="freezeray"?this.sound.playFrozenMagicChime():this.sound.playUnicornHarp();let s=this.currentHit?new B(this.currentHit.x+.5,this.currentHit.y+1,this.currentHit.z+.5):e.clone().addScaledVector(t,8);this.multiplayer.sendPowerEffect(this.activeSlotId,this.activePower,e,s),this.renderPowerBelt(),this.syncSettingsLabels(),this.checkStickers(),this.showBanner(n,1400)}renderPowerBelt(){let e=document.getElementById("power-belt");if(e){e.innerHTML="";for(let t of ho){let n=document.createElement("button"),s=t.id==="pets"&&this.powers.petsActive||t.id==="potion"&&this.powers.potionStage!=="normal";n.className=`power-chip${this.activePower===t.id?" active":""}`,(this.activePower===t.id||s)&&(n.style.background=t.color),n.innerHTML=`<span>${t.emoji}</span><span>${t.label}</span>`,n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.activePower=t.id,this.syncPowerActionButton(),this.castEquippedMagic()}),e.appendChild(n)}this.syncPowerActionButton()}}syncPowerActionButton(){let e=ho.find(s=>s.id===this.activePower)??ho[0],t=document.getElementById("power-fire-icon"),n=document.getElementById("power-fire-lbl");t&&(t.textContent=e.emoji),n&&(n.textContent=e.id==="starwand"?"WAND!":e.id==="freezeray"?"FREEZE!":e.id==="potion"?"POTION!":"PETS!")}placeBlockAction(){if(!this.isPlaying||this.multiplayer.paused)return!1;if(this.player.triggerSwing(),this.royalBuilder.activeBlueprint){let r=this.royalBuilder.getCurrentTarget();if(r&&this.player.position.distanceTo(new B(r.x+.5,r.y+.5,r.z+.5))<8&&(!this.currentHit||this.currentHit.placeX===r.x&&this.currentHit.placeY===r.y&&this.currentHit.placeZ===r.z)){let a=this.royalBuilder.snapNextStep(this.world);return a&&this.equipBlockInHotbar(a),!0}}if(!this.currentHit)return!1;let{placeX:e,placeY:t,placeZ:n}=this.currentHit;if(!this.world.inBounds(e,t,n))return!1;let s=this.hotbar[this.selectedSlot];if(this.player.overlapsBlock(e,t,n))if(t<=Math.floor(this.player.position.y+.35))this.player.position.y=t+1.02,this.player.velocity.y=Math.max(0,this.player.velocity.y);else return!1;if(this.world.setBlock(e,t,n,s,!0)){let r=lt[s];this.sound.playBlockSound(r.sound,"place"),this.stats.blocksPlaced++,r.category==="rainbow"&&this.stats.rainbowPlaced++,s===20&&(this.showBanner("\u{1F9E8} TNT FUSE LIT! STAND BACK! \u{1F4A5}",1100),this.triggerTntFuse(e,t,n,1100));let o=this.royalBuilder.checkManualPlacement(e,t,n);return o&&this.equipBlockInHotbar(o),this.checkStickers(),!0}return!1}triggerTntFuse(e,t,n,s=1100){let r=this.worldGeneration;window.setTimeout(()=>{if(r!==this.worldGeneration||!this.isPlaying||this.multiplayer.paused||this.world.getBlock(e,t,n)!==20&&s>300)return;let o=this.getForge(),a=0;this.world.detonateTNT(e,t,n,2.6,h=>{this.stats.blocksBroken=(this.stats.blocksBroken||0)+1,wl(o,h,this.stats.blocksBroken)&&a++},(h,d,f)=>{this.triggerTntFuse(h,d,f,220)}),this.multiplayer.sendTntExplosion(this.activeSlotId,e,t,n,2.6);let l=new B(e+.5,t+.5,n+.5);this.sound.playThunderSmash(),this.magicWorld.spawnRainbowFireworks(l),this.player.position.distanceTo(l)<5&&!this.player.isFlying&&(this.player.velocity.y=Math.max(this.player.velocity.y,10.2)),this.updateTopCounters(),Ft(this.stats),this.showBanner(a>0?`\u{1F4A5} KABOOM! +${a} GEMS & ORES IN FORGE!`:"\u{1F4A5} KABOOM! CRATER BLASTED!",2e3)},s)}breakBlockAction(){if(!this.isPlaying||this.multiplayer.paused||(this.player.triggerSwing(),!this.currentHit))return!1;let{x:e,y:t,z:n,blockId:s}=this.currentHit,r=lt[s];if(!r||!r.breakable)return!1;if(r.requiresDiamondPickaxe&&!this.stats.hasPickaxe)return this.sound.playBlockSound("crystal","place"),this.showBanner("\u{1F48E} FORGE A DIAMOND PICKAXE (\u2692\uFE0F FORGE) OR USE TNT TO DIG DEEP!",2400),!1;if(r.requiresDiamondPickaxe&&this.stats.hasPickaxe&&!this.player.pickaxeEquipped&&(this.player.pickaxeEquipped=!0,this.syncPickaxeActionButton(),Ft(this.stats)),this.world.setBlock(e,t,n,0,!0)){this.sound.playBlockSound(r.sound,"break"),this.magicWorld.spawnParticles(new B(e+.5,t+.5,n+.5),[16745921,10217727,16766720],14,4.5),this.stats.blocksBroken=(this.stats.blocksBroken||0)+1;let a=(s===6||s===54)&&this.player.tool==="axe"?{stars:0,banner:"Charcoal +1 \xB7 Coal \xD7 "+ ++this.getForge().coal}:wl(this.getForge(),s,this.stats.blocksBroken);return a&&(this.updateTopCounters(),this.showBanner(a.banner,2200),Ft(this.stats)),!0}return!1}toggleCrystalHunt(){if(this.crystalHunt.active)this.crystalHunt.stopHunt(),document.getElementById("hunt-hud")?.classList.add("hidden");else{this.crystalHunt.startHunt(this.world),this.magicWorld.snowingEnabled=!0,document.getElementById("hunt-hud")?.classList.remove("hidden");let e=document.getElementById("hunt-hud-text");e&&(e.textContent="\u{1F48E} FIND THE 5 GLOWING CRYSTALS: 0/5"),this.sound.playUnicornHarp(),this.sound.speak("Princess Rosie! Find the five glowing Frozen crystals!"),this.showBanner("\u{1F48E} FOLLOW THE RAINBOW BEAMS!",2400)}}updateLava(e){let t=()=>{this.player.isFlying=!1,document.getElementById("btn-fly")?.classList.remove("active"),document.getElementById("btn-down")?.classList.add("hidden")},{position:n,velocity:s}=this.player,r=this.multiplayer.localFamily?this.multiplayer.rounds.update(this.lavaMode,this.activeSlotId,e,n,s,t):this.lavaMode.update(e,n,s,t),o=document.getElementById("lava-hud"),a=r.phase==="rising"||r.phase==="countdown";if(o.classList.toggle("hidden",!a),a){let l=r.phase==="countdown"?"\u{1F525} Lava in "+r.countdown+"s":"\u{1F525} "+r.timeRemaining+"s \xB7 "+(r.playerSafe?"Safe":"Jump!"),c=document.getElementById("lava-hud-text");c.textContent!==l&&(c.textContent=l)}}toggleFloorIsLava(){if(this.multiplayer.localFamily){let e=this.multiplayer.rounds,t=e.view(this.activeSlotId)?.phase;!t||t==="idle"?e.start(this.activeSlotId,this.player.position):e.stop(this.activeSlotId);return}this.lavaMode.phase==="idle"?this.lavaMode.startRound(this.player.position):(this.lavaMode.stopRound(),document.getElementById("lava-hud")?.classList.add("hidden"))}syncPickaxeActionButton(){this.stats.axeEquipped=this.player.tool==="axe",this.stats.pickaxeEquipped=this.player.pickaxeEquipped;let e=document.getElementById("break-btn-icon");e&&(e.textContent=this.stats.axeEquipped?"\u{1FA93}":this.player.pickaxeEquipped?"\u{1F48E}":"\u26CF\uFE0F")}toggleSlimeWave(){if(this.powers.slimeWaveActive)this.powers.stopSlimeWave(),document.getElementById("slime-hud")?.classList.add("hidden");else{this.powers.startSlimeWave(this.player.position,this.world),document.getElementById("slime-hud")?.classList.remove("hidden");let e=document.getElementById("slime-hud-text");e&&(e.textContent="\u{1F47E} FREEZE OR POP SLIMES: 8 LEFT!"),this.sound.playUnicornHarp(),this.sound.speak("Cheeky jelly slimes! Freeze them into ice cubes or use your Rainbow Star Wand!"),this.showBanner("\u{1F47E} 8 CHEEKY SLIMES! USE WAND OR FREEZE! \u2728",2400)}}equipBlockInHotbar(e){let t=this.hotbar.indexOf(e);t!==-1?this.selectHotbarSlot(t):(this.hotbar[this.selectedSlot]=e,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot))}selectHotbarSlot(e){this.selectedSlot=Math.max(0,Math.min(8,e));let t=this.hotbar[this.selectedSlot];this.player.setSelectedBlock(t);let n=document.getElementById("block-toast");n&&(n.textContent=lt[t]?.name??"Block"),document.querySelectorAll(".hotbar-slot").forEach((s,r)=>{s.classList.toggle("selected",r===this.selectedSlot)})}setupUI(){let e=document.getElementById("splash-text"),t=0;window.setInterval(()=>{!this.isPlaying&&e&&(t=(t+1)%ru.length,e.textContent=ru[t])},3200);let n=()=>{try{let r=document.documentElement;document.fullscreenElement||(r.requestFullscreen?r.requestFullscreen().catch(()=>{}):r.webkitRequestFullscreen&&r.webkitRequestFullscreen()),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}},s=r=>{n(),this.sound.unlock(),this.isPlaying=!0,this.multiplayer.setPlaying(!0),document.getElementById("title-screen")?.classList.add("hidden"),document.getElementById("hud")?.classList.remove("hidden"),document.getElementById("crosshair")?.classList.remove("hidden"),r==="harvey"?this.travelThroughPortal("harvey"):r==="frozen"?(this.loadSlot("rosie"),this.warpTo("frozen",!1),this.player.iceWalkEnabled=!0,this.sound.speak("Welcome to the Frozen Ice Palace, Princess Rosie!"),this.showBanner("\u2744\uFE0F WELCOME TO THE FROZEN ICE PALACE!",2400)):r==="unicorn"?(this.loadSlot("rosie"),this.warpTo("meadow",!1),this.player.thirdPerson=!0,this.player.isRidingUnicorn||this.toggleUnicornRide()):(this.activeSlotId!=="rosie"&&this.loadSlot("rosie"),this.sound.speak("Welcome to RosieCraft, Princess Rosie!"),this.showBanner("\u{1F451} WELCOME PRINCESS ROSIE!",2400))};document.getElementById("btn-play-main")?.addEventListener("click",()=>s("main")),document.getElementById("btn-play-frozen")?.addEventListener("click",()=>s("frozen")),document.getElementById("btn-play-unicorn")?.addEventListener("click",()=>s("unicorn")),document.getElementById("btn-play-harvey")?.addEventListener("click",()=>s("harvey")),document.getElementById("btn-portal-switch")?.addEventListener("click",()=>{this.travelThroughPortal(this.activeSlotId==="harvey"||this.activeSlotId==="daddy"||this.activeSlotId==="christmas"?"rosie":"harvey")}),document.getElementById("btn-coop-pill")?.addEventListener("click",()=>{this.openFamilyCoopModal()}),document.getElementById("btn-bunny")?.addEventListener("click",()=>this.cuddleRoyalBunny()),document.getElementById("btn-forge")?.addEventListener("click",()=>this.openForgeModal()),document.getElementById("btn-hunt-toggle")?.addEventListener("click",()=>this.toggleCrystalHunt()),document.getElementById("btn-hunt-stop")?.addEventListener("click",()=>this.toggleCrystalHunt()),document.getElementById("btn-slimes-toggle")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-slime-stop")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-camera")?.addEventListener("click",()=>{this.player.thirdPerson=!this.player.thirdPerson,this.showBanner(this.player.thirdPerson?"\u{1F451} PRINCESS ROSIE VIEW!":"\u{1F441}\uFE0F FIRST-PERSON VIEW!",1400)}),document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):n()}),document.getElementById("btn-inventory")?.addEventListener("click",()=>{this.renderInventoryGrid("castle"),document.getElementById("modal-inventory")?.classList.remove("hidden")}),document.querySelectorAll(".mc-tab").forEach(r=>{r.addEventListener("click",()=>{document.querySelectorAll(".mc-tab").forEach(o=>o.classList.remove("active")),r.classList.add("active"),this.renderInventoryGrid(r.dataset.cat||"castle")})}),document.getElementById("btn-royal-sets")?.addEventListener("click",()=>{this.renderRoyalSetsModal(),document.getElementById("modal-sets")?.classList.remove("hidden")}),document.getElementById("btn-royal-snap")?.addEventListener("click",()=>{let r=this.royalBuilder.snapNextStep(this.world);r&&this.equipBlockInHotbar(r)}),document.getElementById("btn-royal-cancel")?.addEventListener("click",()=>{this.royalBuilder.cancel(),document.getElementById("royal-guide-bar")?.classList.add("hidden")}),document.getElementById("btn-stickers")?.addEventListener("click",()=>{this.renderStickersModal(),document.getElementById("modal-stickers")?.classList.remove("hidden")}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.syncSettingsLabels(),document.getElementById("modal-settings")?.classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(r=>{r.addEventListener("click",()=>{document.getElementById(r.dataset.close)?.classList.add("hidden")})}),this.setupSettingsButtons(),this.renderPowerBelt(),this.renderHotbar(),this.selectHotbarSlot(0),this.updateTopCounters()}setupSettingsButtons(){document.getElementById("tog-sound")?.addEventListener("click",()=>{this.stats.soundEnabled=!this.stats.soundEnabled,this.sound.soundEnabled=this.stats.soundEnabled,Ft(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-music")?.addEventListener("click",()=>{this.stats.musicEnabled=!this.stats.musicEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.syncMusicLoop(),Ft(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-voice")?.addEventListener("click",()=>{this.stats.voiceEnabled=!this.stats.voiceEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,Ft(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-snow")?.addEventListener("click",()=>{this.stats.snowingEnabled=!this.stats.snowingEnabled,this.magicWorld.snowingEnabled=this.stats.snowingEnabled,Ft(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-icewalk")?.addEventListener("click",()=>{this.player.iceWalkEnabled=!this.player.iceWalkEnabled,this.syncSettingsLabels()}),document.getElementById("tog-aurora")?.addEventListener("click",()=>{this.stats.auroraNightMode=!this.stats.auroraNightMode,this.stats.auroraNightMode&&(this.stats.visitedAurora=!0,this.checkStickers()),this.applySkyTheme(),Ft(this.stats),this.syncSettingsLabels()}),document.querySelectorAll("[data-slot]").forEach(s=>{s.addEventListener("click",()=>{this.saveCurrentWorld();let r=s.dataset.slot;this.loadSlot(r),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner(`\u2728 LOADED ${r.toUpperCase()} KINGDOM!`,1800)})}),document.getElementById("btn-home-title")?.addEventListener("click",()=>{this.saveCurrentWorld(),this.isPlaying=!1,this.multiplayer.setPlaying(!1),document.getElementById("modal-settings")?.classList.add("hidden"),document.getElementById("hud")?.classList.add("hidden"),document.getElementById("crosshair")?.classList.add("hidden"),document.getElementById("title-screen")?.classList.remove("hidden")});let e=null,t=document.getElementById("btn-reset-world"),n=()=>{e!==null&&(clearTimeout(e),e=null),t&&(t.textContent="\u{1F504} Hold 2s to Reset Kingdom")};t?.addEventListener("pointerdown",()=>{t.textContent="\u23F3 Keep Holding...",e=window.setTimeout(()=>{nu(this.activeSlotId),this.loadSlot(this.activeSlotId),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner("\u2728 FRESH SPARKLING KINGDOM READY!",2e3),n()},1800)}),t?.addEventListener("pointerup",n),t?.addEventListener("pointercancel",n),t?.addEventListener("pointerleave",n)}syncSettingsLabels(){let e=(t,n)=>{let s=document.getElementById(t);s&&(s.textContent=n)};e("tog-sound",`\u{1F50A} Sound: ${this.stats.soundEnabled?"ON":"OFF"}`),e("tog-music",`\u{1F3B5} Music: ${this.stats.musicEnabled?"ON":"OFF"}`),e("tog-voice",`\u{1F5E3}\uFE0F Voice: ${this.stats.voiceEnabled?"ON":"OFF"}`),e("tog-snow",`\u2744\uFE0F Snowflakes: ${this.stats.snowingEnabled?"ON":"OFF"}`),e("tog-icewalk",`\u{1F463} Elsa Ice-Walk: ${this.player.iceWalkEnabled?"ON":"OFF"}`),e("tog-aurora",`\u{1F30C} Sky: ${this.stats.auroraNightMode?"AURORA STARS":"SUNNY FAIRY"}`)}renderHotbar(){let e=document.getElementById("hotbar-slots");e&&(e.innerHTML="",this.hotbar.forEach((t,n)=>{let s=document.createElement("button");s.className=`hotbar-slot${n===this.selectedSlot?" selected":""}`,s.title=lt[t]?.name??"";let r=document.createElement("img");r.src=this.iconUrls.get(t)??"",r.alt=lt[t]?.name??"",s.appendChild(r),Tl(s,t,this.getForge()),s.addEventListener("pointerdown",o=>{o.stopPropagation(),this.selectHotbarSlot(n)}),e.appendChild(s)}))}renderInventoryGrid(e){let t=document.getElementById("inventory-grid");if(t){t.innerHTML="";for(let n of Gh(e)){let s=document.createElement("button");s.className="inv-item";let r=document.createElement("img");r.src=this.iconUrls.get(n.id)??"",r.alt=n.name;let o=document.createElement("span");o.textContent=n.name,s.append(r,o),Tl(s,n.id,this.getForge()),s.addEventListener("click",()=>{this.hotbar[this.selectedSlot]=n.id,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot),this.sound.playBlockSound(n.sound,"place"),document.getElementById("modal-inventory")?.classList.add("hidden")}),t.appendChild(s)}}}renderRoyalSetsModal(){let e=document.getElementById("royal-sets-grid");if(e){e.innerHTML="";for(let t of iu){let n=document.createElement("div");n.className="lego-card",n.innerHTML=`
        <div class="lego-card-title">${t.emoji} ${t.name}</div>
        <div class="lego-card-desc">${t.description} (${t.steps.length} blocks)</div>
      `;let s=document.createElement("button");s.className="mc-btn mc-btn-pink",s.textContent="\u25B6 START MAGIC BUILD",s.addEventListener("click",()=>{let r=this.royalBuilder.startBlueprint(t,this.player.position,this.player.yaw,this.world);this.equipBlockInHotbar(r),this.updateRoyalGuideBar(0,t.steps.length),document.getElementById("royal-guide-bar")?.classList.remove("hidden"),document.getElementById("modal-sets")?.classList.add("hidden"),this.showBanner(`${t.emoji} TAP MAGIC SNAP TO BUILD!`,2200)}),n.appendChild(s),e.appendChild(n)}}}updateRoyalGuideBar(e,t){let n=document.getElementById("royal-guide-label");n&&this.royalBuilder.activeBlueprint&&(n.textContent=`${this.royalBuilder.activeBlueprint.emoji} ${this.royalBuilder.activeBlueprint.name}: ${e}/${t}`)}renderStickersModal(){let e=document.getElementById("stickers-grid");if(e){e.innerHTML="";for(let t of uo){let n=this.stats.unlockedStickers.includes(t.id),s=document.createElement("div");s.className=`trophy-card${n?" unlocked":""}`,s.innerHTML=`
        <div class="trophy-emoji">${n?t.emoji:"\u{1F512}"}</div>
        <div class="trophy-title">${t.title}</div>
        <div class="trophy-desc">${t.desc}</div>
      `,e.appendChild(s)}}}updateTopCounters(){let e=document.getElementById("crystal-count");e&&(e.textContent=String(this.stats.crystalsCollected));let t=document.getElementById("sticker-count");t&&(t.textContent=`${this.stats.unlockedStickers.length}/${uo.length}`),wh(this.getForge());let n=document.getElementById("bar-count");n&&(n.textContent=String(Ih(this.getForge())+Ch(this.getForge())))}openForgeModal(){let e=document.getElementById("forge-body");if(!e)return;let t=this.getForge();this.materialGuide.cancel(),e.dataset.tab="make",document.getElementById("modal-forge").classList.remove("hidden");let n=()=>{this.updateTopCounters(),Ft(this.stats),Uh(e,t,{owned:s=>s==="pickaxe"?!!this.stats.hasPickaxe:s==="armour"?!!this.stats.hasArmour:!1,tool:this.player.tool,armoured:this.player.armourEquipped,icon:s=>this.iconUrls.get(s)??"",equip:s=>{s==="armour"?this.stats.armourEquipped=this.player.armourEquipped=!this.player.armourEquipped:this.player.tool=this.player.tool===s?"block":s,this.syncPickaxeActionButton(),Ft(this.stats),document.getElementById("modal-forge").classList.add("hidden"),this.showBanner(s==="armour"?this.player.armourEquipped?"Armour on":"Armour off":this.player.tool==="block"?"Tool put away":s==="axe"?"Axe ready \xB7 Break a log for charcoal":"Pickaxe ready \xB7 Break deep rock",1900)},find:s=>{document.getElementById("modal-forge").classList.add("hidden"),this.materialGuide.find(s,!!this.stats.hasPickaxe)},allowedCrafts:["tnt_pack","fluid_pack","gold_blocks","pickaxe","armour"],onSmelt:s=>{this.sound.playFrozenMagicChime(),this.showBanner(s,2200),n()},onCraft:(s,r)=>{s==="tnt_pack"?this.equipBlockInHotbar(20):s==="fluid_pack"?(this.hotbar[7]=10,this.hotbar[8]=16,this.renderHotbar(),this.equipBlockInHotbar(10)):s==="gold_blocks"?(this.hotbar[5]=13,this.hotbar[6]=71,this.renderHotbar(),this.equipBlockInHotbar(13)):s==="pickaxe"?(this.stats.hasPickaxe=!0,this.player.pickaxeEquipped=!0,this.syncPickaxeActionButton()):s==="armour"&&(this.stats.hasArmour=!0,this.stats.armourEquipped=this.player.armourEquipped=!0),Ft(this.stats),this.updateTopCounters(),this.sound.playRoyalFanfare(),this.magicWorld.spawnRainbowFireworks(this.player.position),document.getElementById("modal-forge")?.classList.add("hidden"),this.showBanner(s==="armour"?"Diamond armour equipped":s==="pickaxe"?"Diamond pickaxe equipped":`\u2692\uFE0F ${r.title.toUpperCase()}!`,2800)}})};n(),document.getElementById("modal-forge")?.classList.remove("hidden")}showBanner(e,t=2e3){let n=document.getElementById("banner-toast");n&&(n.textContent=e,n.classList.remove("hidden"),this.bannerTimeout!==null&&clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{n.classList.add("hidden")},t))}setupControls(){let e=document.getElementById("left-dpad"),t=(p,u,g)=>{let b=e.getBoundingClientRect(),y=b.left+b.width/2,I=b.top+b.height/2,T=(u-y)/(b.width/2),A=(g-I)/(b.height/2),L="";(Math.abs(T)>.2||Math.abs(A)>.2)&&(Math.abs(A)>=Math.abs(T)*.7&&(L+=A<0?"up":"down"),Math.abs(T)>=Math.abs(A)*.7&&(L+=T<0?"left":"right")),this.activeDpadDirs.set(p,L),this.recomputeMoveInput()};e.addEventListener("pointerdown",p=>{p.preventDefault(),e.setPointerCapture(p.pointerId),t(p.pointerId,p.clientX,p.clientY)}),e.addEventListener("pointermove",p=>{this.activeDpadDirs.has(p.pointerId)&&t(p.pointerId,p.clientX,p.clientY)});let n=p=>{this.activeDpadDirs.delete(p.pointerId)&&this.recomputeMoveInput()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n);let s=document.getElementById("look-zone"),r=null,o=0,a=0,l=0,c=0;s.addEventListener("pointerdown",p=>{r===null&&(r=p.pointerId,o=p.clientX,a=p.clientY,l=0,c=performance.now(),s.setPointerCapture(p.pointerId))}),s.addEventListener("pointermove",p=>{if(p.pointerId!==r)return;let u=p.clientX-o,g=p.clientY-a;o=p.clientX,a=p.clientY,l+=Math.hypot(u,g),this.player.yaw-=u*.0052,this.player.pitch=Math.max(-Math.PI*.47,Math.min(Math.PI*.47,this.player.pitch-g*.0046))});let h=p=>{if(p.pointerId!==r)return;let u=performance.now()-c;r=null,p.type==="pointerup"&&l<10&&u<230&&this.placeBlockAction()};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h),document.getElementById("btn-build")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.placeBlockAction()}),document.getElementById("btn-break")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.breakBlockAction()}),document.getElementById("btn-magic")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.castEquippedMagic()}),document.getElementById("btn-unicorn")?.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),this.toggleUnicornRide()});let d=document.getElementById("btn-fly"),f=document.getElementById("btn-down");d.addEventListener("pointerdown",p=>{this.lavaMode.phase==="countdown"||this.lavaMode.phase==="rising"||(p.preventDefault(),p.stopPropagation(),this.player.isFlying=!this.player.isFlying,d.classList.toggle("active",this.player.isFlying),f.classList.toggle("hidden",!this.player.isFlying),this.player.isFlying&&(this.player.position.y+=.4,this.showBanner("\u{1FABD} FAIRY FLIGHT ON! HOLD JUMP TO RISE!",1500)))});let m=document.getElementById("btn-jump");m.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),m.setPointerCapture(p.pointerId),this.input.jump=!0});let E=()=>{this.input.jump=!1};m.addEventListener("pointerup",E),m.addEventListener("pointercancel",E),f.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),f.setPointerCapture(p.pointerId),this.input.descend=!0});let _=()=>{this.input.descend=!1};f.addEventListener("pointerup",_),f.addEventListener("pointercancel",_),window.addEventListener("keydown",p=>{if(!(!this.isPlaying||this.multiplayer.paused)&&(this.keyState.add(p.code),this.recomputeMoveInput(),p.code==="Space"&&(this.input.jump=!0),p.code==="ShiftLeft"&&(this.input.descend=!0),p.code==="KeyU"&&this.toggleUnicornRide(),p.code==="KeyM"&&this.castEquippedMagic(),p.code==="KeyE"&&this.placeBlockAction(),p.code==="KeyQ"&&this.breakBlockAction(),p.code==="KeyF"&&d.dispatchEvent(new PointerEvent("pointerdown")),p.code.startsWith("Digit"))){let u=Number(p.code.replace("Digit",""));u>=1&&u<=9&&this.selectHotbarSlot(u-1)}}),window.addEventListener("keyup",p=>{this.keyState.delete(p.code),this.recomputeMoveInput(),p.code==="Space"&&(this.input.jump=!1),p.code==="ShiftLeft"&&(this.input.descend=!1)})}recomputeMoveInput(){let e=0,t=0;for(let n of this.activeDpadDirs.values())n.includes("up")&&(t+=1),n.includes("down")&&(t-=1),n.includes("left")&&(e-=1),n.includes("right")&&(e+=1);(this.keyState.has("KeyW")||this.keyState.has("ArrowUp"))&&(t+=1),(this.keyState.has("KeyS")||this.keyState.has("ArrowDown"))&&(t-=1),(this.keyState.has("KeyA")||this.keyState.has("ArrowLeft"))&&(e-=1),(this.keyState.has("KeyD")||this.keyState.has("ArrowRight"))&&(e+=1),this.input.moveX=Math.max(-1,Math.min(1,e)),this.input.moveZ=Math.max(-1,Math.min(1,t)),document.querySelector(".dpad-up")?.classList.toggle("active",this.input.moveZ>0),document.querySelector(".dpad-down")?.classList.toggle("active",this.input.moveZ<0),document.querySelector(".dpad-left")?.classList.toggle("active",this.input.moveX<0),document.querySelector(".dpad-right")?.classList.toggle("active",this.input.moveX>0)}onResize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fpCamera.aspect=e/t,this.fpCamera.updateProjectionMatrix()}start(){let e=performance.now(),t=n=>{let s=(n-e)/1e3;e=n,this.update(s),this.render(),requestAnimationFrame(t)};requestAnimationFrame(t)}update(e){if(this.multiplayer.paused)return;this.frameCounter++,this.fpsTimer+=e,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCounter/this.fpsTimer),this.frameCounter=0,this.fpsTimer=0),this.world.rebuildDirtyChunks(8),this.fluidAccum+=e,!this.multiplayer.localFamily&&this.fluidAccum>=.2&&(this.fluidAccum=0,this.world.stepFluids()),this.magicWorld.update(e,this.world,this.player.position,this.player.yaw);let t=Math.hypot(this.player.velocity.x,this.player.velocity.z)>.35;if(this.multiplayer.tool=this.player.tool,this.multiplayer.armour=this.player.armourEquipped,this.multiplayer.update(e,this.activeSlotId,this.player.position,this.player.yaw,this.player.pitch,t,this.player.isRidingUnicorn,this.player.avatarScale,!1,!1,this.magicWorld.bunnyCompanionActive),!this.isPlaying){this.panoramaAngle+=e*.14;let r=60+Math.cos(this.panoramaAngle)*20,o=58+Math.sin(this.panoramaAngle)*16;this.camera.position.set(r,21.5,o),this.camera.lookAt(58,13,30),this.highlightBox.visible=!1;return}this.player.update(e,this.input,this.world,this.camera),this.powers.update(e,this.world,this.player.position,this.player.velocity,this.player.yaw,this.input.jump),this.football.group.visible&&this.football.update(e,this.world,this.player.position,this.player.velocity),(this.player.isFlying||this.player.isRidingUnicorn)&&this.player.position.y>25&&!this.stats.flewHigh&&(this.stats.flewHigh=!0,this.checkStickers()),this.updateLava(e),this.crystalHunt.update(e,this.player.position),this.royalBuilder.update();let n=new B(this.player.position.x,this.player.position.y+this.player.eyeHeight*this.player.avatarScale+(this.player.isRidingUnicorn?.45:0),this.player.position.z),s=new B;this.camera.getWorldDirection(s),this.currentHit=this.world.raycast(n,s,7.5),this.materialGuide.update(this.currentHit),this.currentHit?(this.highlightBox.visible=!0,this.highlightBox.position.set(this.currentHit.x+.5,this.currentHit.y+.5,this.currentHit.z+.5)):this.highlightBox.visible=!1,this.autoSaveAccum+=e,this.autoSaveAccum>5&&(this.autoSaveAccum=0,this.saveCurrentWorld())}render(){this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.isPlaying&&!this.player.thirdPerson&&(this.renderer.clearDepth(),this.renderer.render(this.fpScene,this.fpCamera))}},Fl=new kl;Fl.start();window.__ROSIECRAFT__=Fl;!Fl.multiplayer.localFamily&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(i=>i.update()).catch(()=>{})});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
