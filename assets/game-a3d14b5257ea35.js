var Rh=Object.defineProperty;var Ah=(i,e,t)=>e in i?Rh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var O=(i,e,t)=>Ah(i,typeof e!="symbol"?e+"":e,t);var Za="170";var wh=0,Ml=1,Ch=2;var Lc=1,Ih=2,xn=3,zn=0,Ft=1,_n=2,Fn=0,Pi=1,Tl=2,Rl=3,Al=4,Lh=5,ei=100,Ph=101,Oh=102,Bh=103,Dh=104,Nh=200,Uh=201,Fh=202,kh=203,Io=204,Lo=205,Hh=206,zh=207,Gh=208,Vh=209,Wh=210,Xh=211,Yh=212,Kh=213,qh=214,Po=0,Oo=1,Bo=2,Ni=3,Do=4,No=5,Uo=6,Fo=7,$a=0,Zh=1,$h=2,kn=0,Jh=1,jh=2,Qh=3,eu=4,tu=5,nu=6,iu=7;var Pc=300,Ui=301,Fi=302,ko=303,Ho=304,Ar=306,zo=1e3,ni=1001,Go=1002,Mt=1003,su=1004;var Ss=1005;var on=1006,$r=1007;var ii=1008;var Mn=1009,Oc=1010,Bc=1011,us=1012,Ja=1013,si=1014,vn=1015,gs=1016,ja=1017,Qa=1018,ki=1020,Dc=35902,Nc=1021,Uc=1022,en=1023,Fc=1024,kc=1025,Oi=1026,Hi=1027,Hc=1028,el=1029,zc=1030,tl=1031;var nl=1033,Qs=33776,er=33777,tr=33778,nr=33779,Vo=35840,Wo=35841,Xo=35842,Yo=35843,Ko=36196,qo=37492,Zo=37496,$o=37808,Jo=37809,jo=37810,Qo=37811,ea=37812,ta=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,la=37820,ca=37821,ir=36492,ha=36494,ua=36495,Gc=36283,da=36284,fa=36285,pa=36286;var rr=2300,ma=2301,Jr=2302,wl=2400,Cl=2401,Il=2402;var ru=3200,ou=3201;var Vc=0,au=1,Un="",ft="srgb",Ki="srgb-linear",wr="linear",rt="srgb";var fi=7680;var Ll=519,lu=512,cu=513,hu=514,Wc=515,uu=516,du=517,fu=518,pu=519,ga=35044;var Pl="300 es",bn=2e3,or=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sr=Math.PI/180,xa=180/Math.PI;function Hn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function mu(i,e){return(i%e+e)%e}function jr(i,e,t){return(1-t)*i+t*e}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],m=n[5],x=n[8],g=s[0],u=s[3],p=s[6],_=s[1],v=s[4],E=s[7],L=s[2],R=s[5],w=s[8];return r[0]=o*g+a*_+l*L,r[3]=o*u+a*v+l*R,r[6]=o*p+a*E+l*w,r[1]=c*g+h*_+f*L,r[4]=c*u+h*v+f*R,r[7]=c*p+h*E+f*w,r[2]=d*g+m*_+x*L,r[5]=d*u+m*v+x*R,r[8]=d*p+m*E+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,m=c*r-o*l,x=t*f+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=m*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qr.makeScale(e,t)),this}rotate(e){return this.premultiply(Qr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qr=new ze;function Xc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gu(){let i=ar("canvas");return i.style.display="block",i}var Ol={};function ls(i){i in Ol||(Ol[i]=!0,console.warn(i))}function xu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _u(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var $e={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(i.r=Sn(i.r),i.g=Sn(i.g),i.b=Sn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bl=[.64,.33,.3,.6,.15,.06],Dl=[.2126,.7152,.0722],Nl=[.3127,.329],Ul=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[Ki]:{primaries:Bl,whitePoint:Nl,transfer:wr,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:Dl,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:Bl,whitePoint:Nl,transfer:rt,toXYZ:Ul,fromXYZ:Fl,luminanceCoefficients:Dl,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}});var pi,ya=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{pi===void 0&&(pi=ar("canvas")),pi.width=e.width,pi.height=e.height;let n=pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Sn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eu=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eo(s[o].image)):r.push(eo(s[o]))}else r=eo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function eo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vu=0,Ot=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=on,o=ii,a=en,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Hn(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zo:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zo:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Pc;Ot.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],x=l[9],g=l[2],u=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+u)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,E=(m+1)/2,L=(p+1)/2,R=(h+d)/4,w=(f+g)/4,C=(x+u)/4;return v>E&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=R/n,r=w/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=C/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=w/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((u-x)*(u-x)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(u-x)/_,this.y=(f-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ot(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new lr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=g;return}if(f!==g||l!==d||c!==m||h!==x){let u=1-a,p=l*d+c*m+h*x+f*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let L=Math.sqrt(v),R=Math.atan2(L,p*_);u=Math.sin(u*R)/L,a=Math.sin(a*R)/L}let E=a*_;if(l=l*u+d*E,c=c*u+m*E,h=h*u+x*E,f=f*u+g*E,u===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*f+l*m-c*d,e[t+1]=l*x+h*d+c*f-a*m,e[t+2]=c*x+h*m+a*d-l*f,e[t+3]=h*x-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*m*x,this._y=c*m*f-d*h*x,this._z=c*h*x+d*m*f,this._w=c*h*f-d*m*x;break;case"YXZ":this._x=d*h*f+c*m*x,this._y=c*m*f-d*h*x,this._z=c*h*x-d*m*f,this._w=c*h*f+d*m*x;break;case"ZXY":this._x=d*h*f-c*m*x,this._y=c*m*f+d*h*x,this._z=c*h*x+d*m*f,this._w=c*h*f-d*m*x;break;case"ZYX":this._x=d*h*f-c*m*x,this._y=c*m*f+d*h*x,this._z=c*h*x-d*m*f,this._w=c*h*f+d*m*x;break;case"YZX":this._x=d*h*f+c*m*x,this._y=c*m*f+d*h*x,this._z=c*h*x-d*m*f,this._w=c*h*f-d*m*x;break;case"XZY":this._x=d*h*f-c*m*x,this._y=c*m*f-d*h*x,this._z=c*h*x+d*m*f,this._w=c*h*f+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},to=new P,kl=new Vn,ri=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jt):Jt.fromBufferAttribute(r,o),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ms.copy(n.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Ts.subVectors(this.max,es),mi.subVectors(e.a,es),gi.subVectors(e.b,es),xi.subVectors(e.c,es),Ln.subVectors(gi,mi),Pn.subVectors(xi,gi),Kn.subVectors(mi,xi);let t=[0,-Ln.z,Ln.y,0,-Pn.z,Pn.y,0,-Kn.z,Kn.y,Ln.z,0,-Ln.x,Pn.z,0,-Pn.x,Kn.z,0,-Kn.x,-Ln.y,Ln.x,0,-Pn.y,Pn.x,0,-Kn.y,Kn.x,0];return!no(t,mi,gi,xi,Ts)||(t=[1,0,0,0,1,0,0,0,1],!no(t,mi,gi,xi,Ts))?!1:(Rs.crossVectors(Ln,Pn),t=[Rs.x,Rs.y,Rs.z],no(t,mi,gi,xi,Ts))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},dn=[new P,new P,new P,new P,new P,new P,new P,new P],Jt=new P,Ms=new ri,mi=new P,gi=new P,xi=new P,Ln=new P,Pn=new P,Kn=new P,es=new P,Ts=new P,Rs=new P,qn=new P;function no(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qn.fromArray(i,r);let a=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var bu=new ri,ts=new P,io=new P,zi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(io)),this.expandByPoint(ts.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fn=new P,so=new P,As=new P,On=new P,ro=new P,ws=new P,oo=new P,hr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fn.copy(this.origin).addScaledVector(this.direction,t),fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){so.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),On.copy(this.origin).sub(so);let r=e.distanceTo(t)*.5,o=-this.direction.dot(As),a=On.dot(this.direction),l=-On.dot(As),c=On.lengthSq(),h=Math.abs(1-o*o),f,d,m,x;if(h>0)if(f=o*l-a,d=o*a-l,x=r*h,f>=0)if(d>=-x)if(d<=x){let g=1/h;f*=g,d*=g,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(so).addScaledVector(As,d),m}intersectSphere(e,t){fn.subVectors(e.center,this.origin);let n=fn.dot(this.direction),s=fn.dot(fn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fn)!==null}intersectTriangle(e,t,n,s,r){ro.subVectors(t,e),ws.subVectors(n,e),oo.crossVectors(ro,ws);let o=this.direction.dot(oo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);let l=a*this.direction.dot(ws.crossVectors(On,ws));if(l<0)return null;let c=a*this.direction.dot(ro.cross(On));if(c<0||l+c>o)return null;let h=-a*On.dot(oo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,d,m,x,g,u){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,m,x,g,u)}set(e,t,n,s,r,o,a,l,c,h,f,d,m,x,g,u){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=m,p[7]=x,p[11]=g,p[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/yi.setFromMatrixColumn(e,0).length(),r=1/yi.setFromMatrixColumn(e,1).length(),o=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*f,x=a*h,g=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+x*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*f,x=c*h,g=c*f;t[0]=d+g*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*f,x=c*h,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*f,x=a*h,g=a*f;t[0]=l*h,t[4]=x*c-m,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-d*f,t[8]=x*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*f+x,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*l,m=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+g,t[5]=o*h,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Su,e,Mu)}lookAt(e,t,n){let s=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bn.crossVectors(n,Ht),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bn.crossVectors(n,Ht)),Bn.normalize(),Cs.crossVectors(Ht,Bn),s[0]=Bn.x,s[4]=Cs.x,s[8]=Ht.x,s[1]=Bn.y,s[5]=Cs.y,s[9]=Ht.y,s[2]=Bn.z,s[6]=Cs.z,s[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],m=n[13],x=n[2],g=n[6],u=n[10],p=n[14],_=n[3],v=n[7],E=n[11],L=n[15],R=s[0],w=s[4],C=s[8],M=s[12],b=s[1],I=s[5],Y=s[9],H=s[13],Z=s[2],J=s[6],W=s[10],te=s[14],X=s[3],ae=s[7],ce=s[11],_e=s[15];return r[0]=o*R+a*b+l*Z+c*X,r[4]=o*w+a*I+l*J+c*ae,r[8]=o*C+a*Y+l*W+c*ce,r[12]=o*M+a*H+l*te+c*_e,r[1]=h*R+f*b+d*Z+m*X,r[5]=h*w+f*I+d*J+m*ae,r[9]=h*C+f*Y+d*W+m*ce,r[13]=h*M+f*H+d*te+m*_e,r[2]=x*R+g*b+u*Z+p*X,r[6]=x*w+g*I+u*J+p*ae,r[10]=x*C+g*Y+u*W+p*ce,r[14]=x*M+g*H+u*te+p*_e,r[3]=_*R+v*b+E*Z+L*X,r[7]=_*w+v*I+E*J+L*ae,r[11]=_*C+v*Y+E*W+L*ce,r[15]=_*M+v*H+E*te+L*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],m=e[14],x=e[3],g=e[7],u=e[11],p=e[15];return x*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*m-n*l*m)+g*(+t*l*m-t*c*d+r*o*d-s*o*m+s*c*h-r*l*h)+u*(+t*c*f-t*a*m-r*o*f+n*o*m+r*a*h-n*c*h)+p*(-s*a*h-t*l*f+t*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],m=e[11],x=e[12],g=e[13],u=e[14],p=e[15],_=f*u*c-g*d*c+g*l*m-a*u*m-f*l*p+a*d*p,v=x*d*c-h*u*c-x*l*m+o*u*m+h*l*p-o*d*p,E=h*g*c-x*f*c+x*a*m-o*g*m-h*a*p+o*f*p,L=x*f*l-h*g*l-x*a*d+o*g*d+h*a*u-o*f*u,R=t*_+n*v+s*E+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=_*w,e[1]=(g*d*r-f*u*r-g*s*m+n*u*m+f*s*p-n*d*p)*w,e[2]=(a*u*r-g*l*r+g*s*c-n*u*c-a*s*p+n*l*p)*w,e[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*m-n*l*m)*w,e[4]=v*w,e[5]=(h*u*r-x*d*r+x*s*m-t*u*m-h*s*p+t*d*p)*w,e[6]=(x*l*r-o*u*r-x*s*c+t*u*c+o*s*p-t*l*p)*w,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*m+t*l*m)*w,e[8]=E*w,e[9]=(x*f*r-h*g*r-x*n*m+t*g*m+h*n*p-t*f*p)*w,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*m-t*a*m)*w,e[12]=L*w,e[13]=(h*g*s-x*f*s+x*n*d-t*g*d-h*n*u+t*f*u)*w,e[14]=(x*a*s-o*g*s-x*n*l+t*g*l+o*n*u-t*a*u)*w,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*d+t*a*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,m=r*h,x=r*f,g=o*h,u=o*f,p=a*f,_=l*c,v=l*h,E=l*f,L=n.x,R=n.y,w=n.z;return s[0]=(1-(g+p))*L,s[1]=(m+E)*L,s[2]=(x-v)*L,s[3]=0,s[4]=(m-E)*R,s[5]=(1-(d+p))*R,s[6]=(u+_)*R,s[7]=0,s[8]=(x+v)*w,s[9]=(u-_)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=yi.set(s[0],s[1],s[2]).length(),o=yi.set(s[4],s[5],s[6]).length(),a=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jt.copy(this);let c=1/r,h=1/o,f=1/a;return jt.elements[0]*=c,jt.elements[1]*=c,jt.elements[2]*=c,jt.elements[4]*=h,jt.elements[5]*=h,jt.elements[6]*=h,jt.elements[8]*=f,jt.elements[9]*=f,jt.elements[10]*=f,t.setFromRotationMatrix(jt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=bn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(a===bn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===or)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=bn){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(o-r),d=(t+e)*c,m=(n+s)*h,x,g;if(a===bn)x=(o+r)*f,g=-2*f;else if(a===or)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yi=new P,jt=new pt,Su=new P(0,0,0),Mu=new P(1,1,1),Bn=new P,Cs=new P,Ht=new P,Hl=new pt,zl=new Vn,an=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zl.setFromEuler(this),this.setFromQuaternion(zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tu=0,Gl=new P,_i=new Vn,pn=new pt,Is=new P,ns=new P,Ru=new P,Au=new Vn,Vl=new P(1,0,0),Wl=new P(0,1,0),Xl=new P(0,0,1),Yl={type:"added"},wu={type:"removed"},Ei={type:"childadded",child:null},ao={type:"childremoved",child:null},It=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new an,n=new Vn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new ze}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Vl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Gl.copy(e).applyQuaternion(this.quaternion),this.position.add(Gl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Is.copy(e):Is.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(ns,Is,this.up):pn.lookAt(Is,ns,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(pn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wu),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,Ru),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,Au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};It.DEFAULT_UP=new P(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=new P,mn=new P,lo=new P,gn=new P,vi=new P,bi=new P,Kl=new P,co=new P,ho=new P,uo=new P,fo=new gt,po=new gt,mo=new gt,En=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qt.subVectors(e,t),s.cross(Qt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qt.subVectors(s,t),mn.subVectors(n,t),lo.subVectors(e,t);let o=Qt.dot(Qt),a=Qt.dot(mn),l=Qt.dot(lo),c=mn.dot(mn),h=mn.dot(lo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(a,gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fo,r.x),o.addScaledVector(po,r.y),o.addScaledVector(mo,r.z),o}static isFrontFacing(e,t,n,s){return Qt.subVectors(n,t),mn.subVectors(e,t),Qt.cross(mn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Qt.cross(mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vi.subVectors(s,n),bi.subVectors(r,n),co.subVectors(e,n);let l=vi.dot(co),c=bi.dot(co);if(l<=0&&c<=0)return t.copy(n);ho.subVectors(e,s);let h=vi.dot(ho),f=bi.dot(ho);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(vi,o);uo.subVectors(e,r);let m=vi.dot(uo),x=bi.dot(uo);if(x>=0&&m<=x)return t.copy(r);let g=m*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(bi,a);let u=h*x-m*f;if(u<=0&&f-h>=0&&m-x>=0)return Kl.subVectors(r,s),a=(f-h)/(f-h+(m-x)),t.copy(s).addScaledVector(Kl,a);let p=1/(u+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(vi,o).addScaledVector(bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function go(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=mu(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=go(o,r,e+1/3),this.g=go(o,r,e),this.b=go(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=Yc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return $e.fromWorkingColorSpace(wt.copy(this),e),Math.round(Ut(wt.r*255,0,255))*65536+Math.round(Ut(wt.g*255,0,255))*256+Math.round(Ut(wt.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(wt.copy(this),t);let n=wt.r,s=wt.g,r=wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=ft){$e.fromWorkingColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,s=wt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Ls);let n=jr(Dn.h,Ls.h,t),s=jr(Dn.s,Ls.s,t),r=jr(Dn.l,Ls.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new Ye;Ye.NAMES=Yc;var Cu=0,Rn=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Hn(),this.name="",this.blending=Pi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Lo,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Lo&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ke=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new P,Ps=new Ge,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ga&&(e.usage=this.usage),e}};var dr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fr=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Iu=0,Yt=new pt,xo=new It,Si=new P,zt=new ri,is=new ri,bt=new P,Bt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xc(e)?fr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yt.makeRotationFromQuaternion(e),this.applyMatrix4(Yt),this}rotateX(e){return Yt.makeRotationX(e),this.applyMatrix4(Yt),this}rotateY(e){return Yt.makeRotationY(e),this.applyMatrix4(Yt),this}rotateZ(e){return Yt.makeRotationZ(e),this.applyMatrix4(Yt),this}translate(e,t,n){return Yt.makeTranslation(e,t,n),this.applyMatrix4(Yt),this}scale(e,t,n){return Yt.makeScale(e,t,n),this.applyMatrix4(Yt),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zt.setFromBufferAttribute(r),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];is.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(zt.min,is.min),zt.expandByPoint(bt),bt.addVectors(zt.max,is.max),zt.expandByPoint(bt)):(zt.expandByPoint(is.min),zt.expandByPoint(is.max))}zt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bt.fromBufferAttribute(a,c),l&&(Si.fromBufferAttribute(e,c),bt.add(Si)),s=Math.max(s,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let c=new P,h=new P,f=new P,d=new Ge,m=new Ge,x=new Ge,g=new P,u=new P;function p(C,M,b){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,M),x.fromBufferAttribute(r,b),h.sub(c),f.sub(c),m.sub(d),x.sub(d);let I=1/(m.x*x.y-x.x*m.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(I),u.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(I),a[C].add(g),a[M].add(g),a[b].add(g),l[C].add(u),l[M].add(u),l[b].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,M=_.length;C<M;++C){let b=_[C],I=b.start,Y=b.count;for(let H=I,Z=I+Y;H<Z;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let v=new P,E=new P,L=new P,R=new P;function w(C){L.fromBufferAttribute(s,C),R.copy(L);let M=a[C];v.copy(M),v.sub(L.multiplyScalar(L.dot(M))).normalize(),E.crossVectors(R,M);let I=E.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,M=_.length;C<M;++C){let b=_[C],I=b.start,Y=b.count;for(let H=I,Z=I+Y;H<Z;H+=3)w(e.getX(H+0)),w(e.getX(H+1)),w(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),g=e.getX(d+1),u=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,u),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),m=0,x=0;for(let g=0,u=l.length;g<u;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[m++]}return new Gt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=new pt,Zn=new hr,Os=new zi,Zl=new P,Bs=new P,Ds=new P,Ns=new P,yo=new P,Us=new P,$l=new P,Fs=new P,V=class extends It{constructor(e=new Bt,t=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Us.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(yo.fromBufferAttribute(f,e),o?Us.addScaledVector(yo,h):Us.addScaledVector(yo.sub(t),h))}t.add(Us)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),Zn.copy(e.ray).recast(e.near),!(Os.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Os,Zl)===null||Zn.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),Zn.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let u=d[x],p=o[u.materialIndex],_=Math.max(u.start,m.start),v=Math.min(a.count,Math.min(u.start+u.count,m.start+m.count));for(let E=_,L=v;E<L;E+=3){let R=a.getX(E),w=a.getX(E+1),C=a.getX(E+2);s=ks(this,p,e,n,c,h,f,R,w,C),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let u=x,p=g;u<p;u+=3){let _=a.getX(u),v=a.getX(u+1),E=a.getX(u+2);s=ks(this,o,e,n,c,h,f,_,v,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let u=d[x],p=o[u.materialIndex],_=Math.max(u.start,m.start),v=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let E=_,L=v;E<L;E+=3){let R=E,w=E+1,C=E+2;s=ks(this,p,e,n,c,h,f,R,w,C),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let u=x,p=g;u<p;u+=3){let _=u,v=u+1,E=u+2;s=ks(this,o,e,n,c,h,f,_,v,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Lu(i,e,t,n,s,r,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zn,a),l===null)return null;Fs.copy(a),Fs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fs);return c<t.near||c>t.far?null:{distance:c,point:Fs.clone(),object:i}}function ks(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Bs),i.getVertexPosition(l,Ds),i.getVertexPosition(c,Ns);let h=Lu(i,e,t,n,Bs,Ds,Ns,$l);if(h){let f=new P;En.getBarycoord($l,Bs,Ds,Ns,f),s&&(h.uv=En.getInterpolatedAttribute(s,a,l,c,f,new Ge)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,l,c,f,new Ge)),o&&(h.normal=En.getInterpolatedAttribute(o,a,l,c,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};En.getNormal(Bs,Ds,Ns,d.normal),h.face=d,h.barycoord=f}return h}var K=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(f,2));function x(g,u,p,_,v,E,L,R,w,C,M){let b=E/w,I=L/C,Y=E/2,H=L/2,Z=R/2,J=w+1,W=C+1,te=0,X=0,ae=new P;for(let ce=0;ce<W;ce++){let _e=ce*I-H;for(let Be=0;Be<J;Be++){let Je=Be*b-Y;ae[g]=Je*_,ae[u]=_e*v,ae[p]=Z,c.push(ae.x,ae.y,ae.z),ae[g]=0,ae[u]=0,ae[p]=R>0?1:-1,h.push(ae.x,ae.y,ae.z),f.push(Be/w),f.push(1-ce/C),te+=1}}for(let ce=0;ce<C;ce++)for(let _e=0;_e<w;_e++){let Be=d+_e+J*ce,Je=d+_e+J*(ce+1),$=d+(_e+1)+J*(ce+1),se=d+(_e+1)+J*ce;l.push(Be,Je,se),l.push(Je,$,se),X+=6}a.addGroup(m,X,M),m+=X,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Pt(i){let e={};for(let t=0;t<i.length;t++){let n=Gi(i[t]);for(let s in n)e[s]=n[s]}return e}function Pu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Ou={clone:Gi,merge:Pt},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Rn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gi(e.uniforms),this.uniformsGroups=Pu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new P,Jl=new Ge,jl=new Ge,Ct=class extends pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Jl,jl),t.subVectors(jl,Jl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mi=-90,Ti=1,va=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(Mi,Ti,e,t);s.layers=this.layers,this.add(s);let r=new Ct(Mi,Ti,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Mi,Ti,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Mi,Ti,e,t);a.layers=this.layers,this.add(a);let l=new Ct(Mi,Ti,e,t);l.layers=this.layers,this.add(l);let c=new Ct(Mi,Ti,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},mr=class extends Ot{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ui,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new K(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Fn});r.uniforms.tEquirect.value=t;let o=new V(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=on),new va(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_o=new P,Nu=new P,Uu=new ze,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_o.subVectors(n,t).cross(Nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Uu.getNormalMatrix(e),s=this.coplanarPoint(_o).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new zi,Hs=new P,ds=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],u=s[11],p=s[12],_=s[13],v=s[14],E=s[15];if(n[0].setComponents(l-r,d-c,u-m,E-p).normalize(),n[1].setComponents(l+r,d+c,u+m,E+p).normalize(),n[2].setComponents(l+o,d+h,u+x,E+_).normalize(),n[3].setComponents(l-o,d-h,u-x,E-_).normalize(),n[4].setComponents(l-a,d-f,u-g,E-v).normalize(),t===bn)n[5].setComponents(l+a,d+f,u+g,E+v).normalize();else if(t===or)n[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hs.x=s.normal.x>0?e.max.x:e.min.x,Hs.y=s.normal.y>0?e.max.y:e.min.y,Hs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Fu(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<f.length;m++){let x=f[d],g=f[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let g=f[m];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var gr=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,m=[],x=[],g=[],u=[];for(let p=0;p<h;p++){let _=p*d-o;for(let v=0;v<c;v++){let E=v*f-r;x.push(E,-_,0),g.push(0,0,1),u.push(v/a),u.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,E=_+c*(p+1),L=_+1+c*(p+1),R=_+1+c*p;m.push(v,E,R),m.push(E,L,R)}this.setIndex(m),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ku=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hu=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xu=`#ifdef USE_AOMAP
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
#endif`,Yu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ku=`#ifdef USE_BATCHING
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
#endif`,qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ju=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ju=`#ifdef USE_IRIDESCENCE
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
#endif`,Qu=`#ifdef USE_BUMPMAP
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
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ad=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ld=`#define PI 3.141592653589793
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
} // validated`,cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hd=`vec3 transformedNormal = objectNormal;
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
#endif`,ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,md="gl_FragColor = linearToOutputTexel( gl_FragColor );",gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Td=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rd=`#ifdef USE_GRADIENTMAP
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
}`,Ad=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Id=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nd=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Fd=`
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
#endif`,kd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ef=`#ifdef USE_MORPHTARGETS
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
#endif`,tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lf=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mf=`float getShadowMask() {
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
}`,Tf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rf=`#ifdef USE_SKINNING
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
#endif`,Af=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Cf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,If=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Of=`#ifdef USE_TRANSMISSION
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
#endif`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hf=`uniform sampler2D t2D;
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`#include <common>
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
}`,Yf=`#if DEPTH_PACKING == 3200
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
}`,Kf=`#define DISTANCE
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
}`,qf=`#define DISTANCE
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`uniform float scale;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,ep=`uniform vec3 diffuse;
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
}`,tp=`#define LAMBERT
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
}`,np=`#define LAMBERT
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
}`,ip=`#define MATCAP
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
}`,sp=`#define MATCAP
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
}`,rp=`#define NORMAL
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
}`,op=`#define NORMAL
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
}`,ap=`#define PHONG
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
}`,lp=`#define PHONG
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
}`,cp=`#define STANDARD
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
}`,hp=`#define STANDARD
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
}`,up=`#define TOON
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
}`,dp=`#define TOON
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
}`,fp=`uniform float size;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 color;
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
}`,xp=`uniform float rotation;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:ku,alphahash_pars_fragment:Hu,alphamap_fragment:zu,alphamap_pars_fragment:Gu,alphatest_fragment:Vu,alphatest_pars_fragment:Wu,aomap_fragment:Xu,aomap_pars_fragment:Yu,batching_pars_vertex:Ku,batching_vertex:qu,begin_vertex:Zu,beginnormal_vertex:$u,bsdfs:Ju,iridescence_fragment:ju,bumpmap_pars_fragment:Qu,clipping_planes_fragment:ed,clipping_planes_pars_fragment:td,clipping_planes_pars_vertex:nd,clipping_planes_vertex:id,color_fragment:sd,color_pars_fragment:rd,color_pars_vertex:od,color_vertex:ad,common:ld,cube_uv_reflection_fragment:cd,defaultnormal_vertex:hd,displacementmap_pars_vertex:ud,displacementmap_vertex:dd,emissivemap_fragment:fd,emissivemap_pars_fragment:pd,colorspace_fragment:md,colorspace_pars_fragment:gd,envmap_fragment:xd,envmap_common_pars_fragment:yd,envmap_pars_fragment:_d,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Ld,envmap_vertex:vd,fog_vertex:bd,fog_pars_vertex:Sd,fog_fragment:Md,fog_pars_fragment:Td,gradientmap_pars_fragment:Rd,lightmap_pars_fragment:Ad,lights_lambert_fragment:wd,lights_lambert_pars_fragment:Cd,lights_pars_begin:Id,lights_toon_fragment:Pd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:Dd,lights_physical_fragment:Nd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Fd,lights_fragment_maps:kd,lights_fragment_end:Hd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Gd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Wd,map_fragment:Xd,map_pars_fragment:Yd,map_particle_fragment:Kd,map_particle_pars_fragment:qd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:$d,morphinstance_vertex:Jd,morphcolor_vertex:jd,morphnormal_vertex:Qd,morphtarget_pars_vertex:ef,morphtarget_vertex:tf,normal_fragment_begin:nf,normal_fragment_maps:sf,normal_pars_fragment:rf,normal_pars_vertex:of,normal_vertex:af,normalmap_pars_fragment:lf,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:hf,clearcoat_pars_fragment:uf,iridescence_pars_fragment:df,opaque_fragment:ff,packing:pf,premultiplied_alpha_fragment:mf,project_vertex:gf,dithering_fragment:xf,dithering_pars_fragment:yf,roughnessmap_fragment:_f,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:vf,shadowmap_pars_vertex:bf,shadowmap_vertex:Sf,shadowmask_pars_fragment:Mf,skinbase_vertex:Tf,skinning_pars_vertex:Rf,skinning_vertex:Af,skinnormal_vertex:wf,specularmap_fragment:Cf,specularmap_pars_fragment:If,tonemapping_fragment:Lf,tonemapping_pars_fragment:Pf,transmission_fragment:Of,transmission_pars_fragment:Bf,uv_pars_fragment:Df,uv_pars_vertex:Nf,uv_vertex:Uf,worldpos_vertex:Ff,background_vert:kf,background_frag:Hf,backgroundCube_vert:zf,backgroundCube_frag:Gf,cube_vert:Vf,cube_frag:Wf,depth_vert:Xf,depth_frag:Yf,distanceRGBA_vert:Kf,distanceRGBA_frag:qf,equirect_vert:Zf,equirect_frag:$f,linedashed_vert:Jf,linedashed_frag:jf,meshbasic_vert:Qf,meshbasic_frag:ep,meshlambert_vert:tp,meshlambert_frag:np,meshmatcap_vert:ip,meshmatcap_frag:sp,meshnormal_vert:rp,meshnormal_frag:op,meshphong_vert:ap,meshphong_frag:lp,meshphysical_vert:cp,meshphysical_frag:hp,meshtoon_vert:up,meshtoon_frag:dp,points_vert:fp,points_frag:pp,shadow_vert:mp,shadow_frag:gp,sprite_vert:xp,sprite_frag:yp},le={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},sn={basic:{uniforms:Pt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Pt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Pt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Pt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Pt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Pt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Pt([le.points,le.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Pt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Pt([le.common,le.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Pt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Pt([le.sprite,le.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Pt([le.common,le.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Pt([le.lights,le.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};sn.physical={uniforms:Pt([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var zs={r:0,b:0,g:0},Jn=new an,_p=new pt;function Ep(i,e,t,n,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,f=null,d=0,m=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function g(_){let v=!1,E=x(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(_,v){let E=x(v);E&&(E.isCubeTexture||E.mapping===Ar)?(h===void 0&&(h=new V(new K(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Gi(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Jn.copy(v.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_p.makeRotationFromEuler(Jn)),h.material.toneMapped=$e.getTransfer(E.colorSpace)!==rt,(f!==E||d!==E.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,m=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new V(new gr(2,2),new ln({name:"BackgroundMaterial",uniforms:Gi(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=$e.getTransfer(E.colorSpace)!==rt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,m=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(zs,Kc(i)),n.buffers.color.setClear(zs.r,zs.g,zs.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:g,addToRenderList:u}}function vp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,I,Y,H,Z){let J=!1,W=f(H,Y,I);r!==W&&(r=W,c(r.object)),J=m(b,H,Y,Z),J&&x(b,H,Y,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,E(b,I,Y,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,I,Y){let H=Y.wireframe===!0,Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let J=Z[I.id];J===void 0&&(J={},Z[I.id]=J);let W=J[H];return W===void 0&&(W=d(l()),J[H]=W),W}function d(b){let I=[],Y=[],H=[];for(let Z=0;Z<t;Z++)I[Z]=0,Y[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Y,attributeDivisors:H,object:b,attributes:{},index:null}}function m(b,I,Y,H){let Z=r.attributes,J=I.attributes,W=0,te=Y.getAttributes();for(let X in te)if(te[X].location>=0){let ce=Z[X],_e=J[X];if(_e===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),ce===void 0||ce.attribute!==_e||_e&&ce.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function x(b,I,Y,H){let Z={},J=I.attributes,W=0,te=Y.getAttributes();for(let X in te)if(te[X].location>=0){let ce=J[X];ce===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor));let _e={};_e.attribute=ce,ce&&ce.data&&(_e.data=ce.data),Z[X]=_e,W++}r.attributes=Z,r.attributesNum=W,r.index=H}function g(){let b=r.newAttributes;for(let I=0,Y=b.length;I<Y;I++)b[I]=0}function u(b){p(b,0)}function p(b,I){let Y=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;Y[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),Z[b]!==I&&(i.vertexAttribDivisor(b,I),Z[b]=I)}function _(){let b=r.newAttributes,I=r.enabledAttributes;for(let Y=0,H=I.length;Y<H;Y++)I[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),I[Y]=0)}function v(b,I,Y,H,Z,J,W){W===!0?i.vertexAttribIPointer(b,I,Y,Z,J):i.vertexAttribPointer(b,I,Y,H,Z,J)}function E(b,I,Y,H){g();let Z=H.attributes,J=Y.getAttributes(),W=I.defaultAttributeValues;for(let te in J){let X=J[te];if(X.location>=0){let ae=Z[te];if(ae===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),ae!==void 0){let ce=ae.normalized,_e=ae.itemSize,Be=e.get(ae);if(Be===void 0)continue;let Je=Be.buffer,$=Be.type,se=Be.bytesPerElement,me=$===i.INT||$===i.UNSIGNED_INT||ae.gpuType===Ja;if(ae.isInterleavedBufferAttribute){let ie=ae.data,Se=ie.stride,Pe=ae.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<X.locationSize;Re++)p(X.location+Re,ie.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<X.locationSize;Re++)u(X.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Re=0;Re<X.locationSize;Re++)v(X.location+Re,_e/X.locationSize,$,ce,Se*se,(Pe+_e/X.locationSize*Re)*se,me)}else{if(ae.isInstancedBufferAttribute){for(let ie=0;ie<X.locationSize;ie++)p(X.location+ie,ae.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ie=0;ie<X.locationSize;ie++)u(X.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ie=0;ie<X.locationSize;ie++)v(X.location+ie,_e/X.locationSize,$,ce,_e*se,_e/X.locationSize*ie*se,me)}}else if(W!==void 0){let ce=W[te];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(X.location,ce);break;case 3:i.vertexAttrib3fv(X.location,ce);break;case 4:i.vertexAttrib4fv(X.location,ce);break;default:i.vertexAttrib1fv(X.location,ce)}}}}_()}function L(){C();for(let b in n){let I=n[b];for(let Y in I){let H=I[Y];for(let Z in H)h(H[Z].object),delete H[Z];delete I[Y]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let Y in I){let H=I[Y];for(let Z in H)h(H[Z].object),delete H[Z];delete I[Y]}delete n[b.id]}function w(b){for(let I in n){let Y=n[I];if(Y[b.id]===void 0)continue;let H=Y[b.id];for(let Z in H)h(H[Z].object),delete H[Z];delete Y[b.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:u,disableUnusedAttributes:_}}function bp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];t.update(m,n,1)}function l(c,h,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*d[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==en&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Mn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vn&&!C)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:E,vertexTextures:L,maxSamples:R}}function Mp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){let x=f.clippingPlanes,g=f.clipIntersection,u=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!u)r?h(null):c();else{let _=r?0:n,v=_*4,E=p.clippingState||null;l.value=E,E=h(x,d,v,m);for(let L=0;L!==v;++L)E[L]=t[L];p.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,x){let g=f!==null?f.length:0,u=null;if(g!==0){if(u=l.value,x!==!0||u===null){let p=m+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(u===null||u.length<p)&&(u=new Float32Array(p));for(let v=0,E=m;v!==g;++v,E+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(u,E),u[E+3]=o.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,u}}function Tp(i){let e=new WeakMap;function t(o,a){return a===ko?o.mapping=Ui:a===Ho&&(o.mapping=Fi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ko||a===Ho)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ba(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xr=class extends pr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Li=4,Ql=[.125,.215,.35,.446,.526,.582],ti=20,Eo=new xr,ec=new Ye,vo=null,bo=0,So=0,Mo=!1,Qn=(1+Math.sqrt(5))/2,Ri=1/Qn,tc=[new P(-Qn,Ri,0),new P(Qn,Ri,0),new P(-Ri,0,Qn),new P(Ri,0,Qn),new P(0,Qn,-Ri),new P(0,Qn,Ri),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],yr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){vo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,bo,So),this._renderer.xr.enabled=Mo,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Fi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:gs,format:en,colorSpace:Ki,depthBuffer:!1},s=nc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rp(r)),this._blurMaterial=Ap(r,e,t)}return s}_compileMaterial(e){let t=new V(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,s){let a=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ec),h.toneMapping=kn,h.autoClear=!1;let m=new Ke({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),x=new V(new K,m),g=!1,u=e.background;u?u.isColor&&(m.color.copy(u),e.background=null,g=!0):(m.color.copy(ec),g=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Gs(s,_*v,p>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ui||e.mapping===Fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ic());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new V(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Gs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Eo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tc[(s-r-1)%tc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new V(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ti-1),g=r/x,u=isFinite(r)?1+Math.floor(h*g):ti;u>ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${ti}`);let p=[],_=0;for(let w=0;w<ti;++w){let C=w/g,M=Math.exp(-C*C/2);p.push(M),w===0?_+=M:w<u&&(_+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;d.envMap.value=e.texture,d.samples.value=u,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let E=this._sizeLods[s],L=3*E*(s>v-Li?s-v+Li:0),R=4*(this._cubeSize-E);Gs(t,L,R,3*E,2*E),l.setRenderTarget(t),l.render(f,Eo)}};function Rp(i){let e=[],t=[],n=[],s=i,r=i-Li+1+Ql.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Li?l=Ql[o-i+Li-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,g=3,u=2,p=1,_=new Float32Array(g*x*m),v=new Float32Array(u*x*m),E=new Float32Array(p*x*m);for(let R=0;R<m;R++){let w=R%3*2/3-1,C=R>2?0:-1,M=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];_.set(M,g*x*R),v.set(d,u*x*R);let b=[R,R,R,R,R,R];E.set(b,p*x*R)}let L=new Bt;L.setAttribute("position",new Gt(_,g)),L.setAttribute("uv",new Gt(v,u)),L.setAttribute("faceIndex",new Gt(E,p)),e.push(L),s>Li&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nc(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ap(i,e,t){let n=new Float32Array(ti),s=new P(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ic(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function sc(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function wp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ko||l===Ho,h=l===Ui||l===Fi;if(c||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new yr(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new yr(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Cp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ip(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let u=0,p=g.length;u<p;u++)e.remove(g[u])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let g=m[x];for(let u=0,p=g.length;u<p;u++)e.update(g[u],i.ARRAY_BUFFER)}}function c(f){let d=[],m=f.index,x=f.attributes.position,g=0;if(m!==null){let _=m.array;g=m.version;for(let v=0,E=_.length;v<E;v+=3){let L=_[v+0],R=_[v+1],w=_[v+2];d.push(L,R,R,w,w,L)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,E=_.length/3-1;v<E;v+=3){let L=v+0,R=v+1,w=v+2;d.push(L,R,R,w,w,L)}}else return;let u=new(Xc(d)?fr:dr)(d,1);u.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,u)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Lp(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*o),t.update(m,n,1)}function c(d,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,d*o,x),t.update(m,n,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,x);let u=0;for(let p=0;p<x;p++)u+=m[p];t.update(u,n,1)}function f(d,m,x,g){if(x===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<d.length;p++)c(d[p]/o,m[p],g[p]);else{u.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,g,0,x);let p=0;for(let _=0;_<x;_++)p+=m[_]*g[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Pp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Op(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,L=1;E>e.maxTextureSize&&(L=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*L*4*f),w=new cr(R,E,L,f);w.type=vn,w.needsUpdate=!0;let C=v*4;for(let b=0;b<f;b++){let I=u[b],Y=p[b],H=_[b],Z=E*L*4*b;for(let J=0;J<I.count;J++){let W=J*C;m===!0&&(s.fromBufferAttribute(I,J),R[Z+W+0]=s.x,R[Z+W+1]=s.y,R[Z+W+2]=s.z,R[Z+W+3]=0),x===!0&&(s.fromBufferAttribute(Y,J),R[Z+W+4]=s.x,R[Z+W+5]=s.y,R[Z+W+6]=s.z,R[Z+W+7]=0),g===!0&&(s.fromBufferAttribute(H,J),R[Z+W+8]=s.x,R[Z+W+9]=s.y,R[Z+W+10]=s.z,R[Z+W+11]=H.itemSize===4?s.w:1)}}d={count:f,texture:w,size:new Ge(E,L)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bp(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var _r=class extends Ot{constructor(e,t,n,s,r,o,a,l,c,h=Oi){if(h!==Oi&&h!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=si),n===void 0&&h===Hi&&(n=ki),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Mt,this.minFilter=l!==void 0?l:Mt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zc=new Ot,rc=new _r(1,1),$c=new cr,Jc=new Ea,jc=new mr,oc=[],ac=[],lc=new Float32Array(16),cc=new Float32Array(9),hc=new Float32Array(4);function qi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=oc[s];if(r===void 0&&(r=new Float32Array(s),oc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cr(i,e){let t=ac[e];t===void 0&&(t=new Int32Array(e),ac[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function kp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(Et(t,n))return;hc.set(n),i.uniformMatrix2fv(this.addr,!1,hc),vt(t,n)}}function Hp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(Et(t,n))return;cc.set(n),i.uniformMatrix3fv(this.addr,!1,cc),vt(t,n)}}function zp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(Et(t,n))return;lc.set(n),i.uniformMatrix4fv(this.addr,!1,lc),vt(t,n)}}function Gp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function Wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function Yp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function $p(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rc.compareFunction=Wc,r=rc):r=Zc,t.setTexture2D(e||r,s)}function Jp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jc,s)}function jp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jc,s)}function Qp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$c,s)}function em(i){switch(i){case 5126:return Dp;case 35664:return Np;case 35665:return Up;case 35666:return Fp;case 35674:return kp;case 35675:return Hp;case 35676:return zp;case 5124:case 35670:return Gp;case 35667:case 35671:return Vp;case 35668:case 35672:return Wp;case 35669:case 35673:return Xp;case 5125:return Yp;case 36294:return Kp;case 36295:return qp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return Qp}}function tm(i,e){i.uniform1fv(this.addr,e)}function nm(i,e){let t=qi(e,this.size,2);i.uniform2fv(this.addr,t)}function im(i,e){let t=qi(e,this.size,3);i.uniform3fv(this.addr,t)}function sm(i,e){let t=qi(e,this.size,4);i.uniform4fv(this.addr,t)}function rm(i,e){let t=qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function om(i,e){let t=qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function am(i,e){let t=qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lm(i,e){i.uniform1iv(this.addr,e)}function cm(i,e){i.uniform2iv(this.addr,e)}function hm(i,e){i.uniform3iv(this.addr,e)}function um(i,e){i.uniform4iv(this.addr,e)}function dm(i,e){i.uniform1uiv(this.addr,e)}function fm(i,e){i.uniform2uiv(this.addr,e)}function pm(i,e){i.uniform3uiv(this.addr,e)}function mm(i,e){i.uniform4uiv(this.addr,e)}function gm(i,e,t){let n=this.cache,s=e.length,r=Cr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Zc,r[o])}function xm(i,e,t){let n=this.cache,s=e.length,r=Cr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jc,r[o])}function ym(i,e,t){let n=this.cache,s=e.length,r=Cr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jc,r[o])}function _m(i,e,t){let n=this.cache,s=e.length,r=Cr(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$c,r[o])}function Em(i){switch(i){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return sm;case 35674:return rm;case 35675:return om;case 35676:return am;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return hm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return _m}}var Sa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=em(t.type)}},Ma=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Em(t.type)}},Ta=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},To=/(\w+)(\])?(\[|\.)?/g;function uc(i,e){i.seq.push(e),i.map[e.id]=e}function vm(i,e,t){let n=i.name,s=n.length;for(To.lastIndex=0;;){let r=To.exec(n),o=To.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uc(t,c===void 0?new Sa(a,i,e):new Ma(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ta(a),uc(t,f)),t=f}}}var Di=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);vm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bm=37297,Sm=0;function Mm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fc=new ze;function Tm(i){$e._getMatrix(fc,$e.workingColorSpace,i);let e=`mat3( ${fc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mm(i.getShaderSource(e),o)}else return s}function Rm(i,e){let t=Tm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Am(i,e){let t;switch(e){case Jh:t="Linear";break;case jh:t="Reinhard";break;case Qh:t="Cineon";break;case eu:t="ACESFilmic";break;case nu:t="AgX";break;case iu:t="Neutral";break;case tu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vs=new P;function wm(){$e.getLuminanceCoefficients(Vs);let i=Vs.x.toFixed(4),e=Vs.y.toFixed(4),t=Vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function Im(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function cs(i){return i!==""}function mc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(Pm,Bm)}var Om=new Map;function Bm(i,e){let t=Xe[e];if(t===void 0){let n=Om.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ra(t)}var Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xc(i){return i.replace(Dm,Nm)}function Nm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Um(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Fi:e="ENVMAP_TYPE_CUBE";break;case Ar:e="ENVMAP_TYPE_CUBE_UV";break}return e}function km(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fi:e="ENVMAP_MODE_REFRACTION";break}return e}function Hm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:e="ENVMAP_BLENDING_MULTIPLY";break;case Zh:e="ENVMAP_BLENDING_MIX";break;case $h:e="ENVMAP_BLENDING_ADD";break}return e}function zm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Gm(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Um(t),c=Fm(t),h=km(t),f=Hm(t),d=zm(t),m=Cm(t),x=Im(r),g=s.createProgram(),u,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cs).join(`
`),u.length>0&&(u+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(u=[yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==kn?Am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Rm("linearToOutputTexel",t.outputColorSpace),wm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cs).join(`
`)),o=Ra(o),o=mc(o,t),o=gc(o,t),a=Ra(a),a=mc(a,t),a=gc(a,t),o=xc(o),a=xc(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",t.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+u+o,E=_+p+a,L=dc(s,s.VERTEX_SHADER,v),R=dc(s,s.FRAGMENT_SHADER,E);s.attachShader(g,L),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(g).trim(),H=s.getShaderInfoLog(L).trim(),Z=s.getShaderInfoLog(R).trim(),J=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,L,R);else{let te=pc(s,L,"vertex"),X=pc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+te+`
`+X)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(H===""||Z==="")&&(W=!1);W&&(I.diagnostics={runnable:J,programLog:Y,vertexShader:{log:H,prefix:u},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(L),s.deleteShader(R),C=new Di(s,g),M=Lm(s,g)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,bm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=R,this}var Vm=0,Aa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wa(e),t.set(e,n)),n}},wa=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Wm(i,e,t,n,s,r,o){let a=new ur,l=new Aa,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function u(M,b,I,Y,H){let Z=Y.fog,J=H.geometry,W=M.isMeshStandardMaterial?Y.environment:null,te=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),X=te&&te.mapping===Ar?te.image.height:null,ae=x[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ce=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_e=ce!==void 0?ce.length:0,Be=0;J.morphAttributes.position!==void 0&&(Be=1),J.morphAttributes.normal!==void 0&&(Be=2),J.morphAttributes.color!==void 0&&(Be=3);let Je,$,se,me;if(ae){let tt=sn[ae];Je=tt.vertexShader,$=tt.fragmentShader}else Je=M.vertexShader,$=M.fragmentShader,l.update(M),se=l.getVertexShaderID(M),me=l.getFragmentShaderID(M);let ie=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Pe=H.isInstancedMesh===!0,Re=H.isBatchedMesh===!0,it=!!M.map,Le=!!M.matcap,Ue=!!te,B=!!M.aoMap,yt=!!M.lightMap,Fe=!!M.bumpMap,Ve=!!M.normalMap,Ce=!!M.displacementMap,st=!!M.emissiveMap,Ie=!!M.metalnessMap,A=!!M.roughnessMap,S=M.anisotropy>0,k=M.clearcoat>0,Q=M.dispersion>0,ne=M.iridescence>0,j=M.sheen>0,Me=M.transmission>0,ue=S&&!!M.anisotropyMap,ge=k&&!!M.clearcoatMap,Ze=k&&!!M.clearcoatNormalMap,re=k&&!!M.clearcoatRoughnessMap,xe=ne&&!!M.iridescenceMap,Oe=ne&&!!M.iridescenceThicknessMap,De=j&&!!M.sheenColorMap,ye=j&&!!M.sheenRoughnessMap,qe=!!M.specularMap,We=!!M.specularColorMap,at=!!M.specularIntensityMap,D=Me&&!!M.transmissionMap,he=Me&&!!M.thicknessMap,q=!!M.gradientMap,ee=!!M.alphaMap,pe=M.alphaTest>0,de=!!M.alphaHash,ke=!!M.extensions,mt=kn;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Rt={shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:Je,fragmentShader:$,defines:M.defines,customVertexShaderID:se,customFragmentShaderID:me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Re,batchingColor:Re&&H._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&H.instanceColor!==null,instancingMorph:Pe&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ki,alphaToCoverage:!!M.alphaToCoverage,map:it,matcap:Le,envMap:Ue,envMapMode:Ue&&te.mapping,envMapCubeUVHeight:X,aoMap:B,lightMap:yt,bumpMap:Fe,normalMap:Ve,displacementMap:d&&Ce,emissiveMap:st,normalMapObjectSpace:Ve&&M.normalMapType===au,normalMapTangentSpace:Ve&&M.normalMapType===Vc,metalnessMap:Ie,roughnessMap:A,anisotropy:S,anisotropyMap:ue,clearcoat:k,clearcoatMap:ge,clearcoatNormalMap:Ze,clearcoatRoughnessMap:re,dispersion:Q,iridescence:ne,iridescenceMap:xe,iridescenceThicknessMap:Oe,sheen:j,sheenColorMap:De,sheenRoughnessMap:ye,specularMap:qe,specularColorMap:We,specularIntensityMap:at,transmission:Me,transmissionMap:D,thicknessMap:he,gradientMap:q,opaque:M.transparent===!1&&M.blending===Pi&&M.alphaToCoverage===!1,alphaMap:ee,alphaTest:pe,alphaHash:de,combine:M.combine,mapUv:it&&g(M.map.channel),aoMapUv:B&&g(M.aoMap.channel),lightMapUv:yt&&g(M.lightMap.channel),bumpMapUv:Fe&&g(M.bumpMap.channel),normalMapUv:Ve&&g(M.normalMap.channel),displacementMapUv:Ce&&g(M.displacementMap.channel),emissiveMapUv:st&&g(M.emissiveMap.channel),metalnessMapUv:Ie&&g(M.metalnessMap.channel),roughnessMapUv:A&&g(M.roughnessMap.channel),anisotropyMapUv:ue&&g(M.anisotropyMap.channel),clearcoatMapUv:ge&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:ye&&g(M.sheenRoughnessMap.channel),specularMapUv:qe&&g(M.specularMap.channel),specularColorMapUv:We&&g(M.specularColorMap.channel),specularIntensityMapUv:at&&g(M.specularIntensityMap.channel),transmissionMapUv:D&&g(M.transmissionMap.channel),thicknessMapUv:he&&g(M.thicknessMap.channel),alphaMapUv:ee&&g(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ve||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(it||ee),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Se,skinning:H.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Be,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:st&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_n,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function E(M){let b=x[M.type],I;if(b){let Y=sn[b];I=Ou.clone(Y.uniforms)}else I=M.uniforms;return I}function L(M,b){let I;for(let Y=0,H=h.length;Y<H;Y++){let Z=h[Y];if(Z.cacheKey===b){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new Gm(i,b,M,r),h.push(I)),I}function R(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function C(){l.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:E,acquireProgram:L,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:C}}function Xm(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _c(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ec(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,m,x,g,u){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:g,group:u},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=u),e++,p}function a(f,d,m,x,g,u){let p=o(f,d,m,x,g,u);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function l(f,d,m,x,g,u){let p=o(f,d,m,x,g,u);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,d){t.length>1&&t.sort(f||Ym),n.length>1&&n.sort(d||_c),s.length>1&&s.sort(d||_c)}function h(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Km(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ec,i.set(n,[o])):s>=r.length?(o=new Ec,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ye};break;case"SpotLight":t={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Zm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $m=0;function Jm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jm(i){let e=new qm,t=Zm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new pt,o=new pt;function a(c){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,x=0,g=0,u=0,p=0,_=0,v=0,E=0,L=0,R=0,w=0;c.sort(Jm);for(let M=0,b=c.length;M<b;M++){let I=c[M],Y=I.color,H=I.intensity,Z=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=Y.r*H,f+=Y.g*H,d+=Y.b*H;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],H);w++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,X=t.get(I);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=I.shadow.matrix,_++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(Y).multiplyScalar(H),W.distance=Z,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[g]=W;let te=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,te.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[g]=te.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,n.spotShadow[g]=X,n.spotShadowMap[g]=J,E++}g++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(Y).multiplyScalar(H),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[u]=W,u++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let te=I.shadow,X=t.get(I);X.shadowIntensity=te.intensity,X.shadowBias=te.bias,X.shadowNormalBias=te.normalBias,X.shadowRadius=te.radius,X.shadowMapSize=te.mapSize,X.shadowCameraNear=te.camera.near,X.shadowCameraFar=te.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=J,n.pointShadowMatrix[x]=I.shadow.matrix,v++}n.point[x]=W,x++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(H),W.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[p]=W,p++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==m||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==u||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==E||C.numSpotMaps!==L||C.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=u,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=E+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,C.directionalLength=m,C.pointLength=x,C.spotLength=g,C.rectAreaLength=u,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=E,C.numSpotMaps=L,C.numLightProbes=w,n.version=$m++)}function l(c,h){let f=0,d=0,m=0,x=0,g=0,u=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),f++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),m++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(u),o.identity(),r.copy(v.matrixWorld),r.premultiply(u),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(u),d++}else if(v.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(u),g++}}}return{setup:a,setupView:l,state:n}}function vc(i){let e=new jm(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Qm(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vc(i),e.set(s,[a])):r>=o.length?(a=new vc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ca=class extends Rn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Rn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},e0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t0=`uniform sampler2D shadow_pass;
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
}`;function n0(i,e,t){let n=new ds,s=new Ge,r=new Ge,o=new gt,a=new Ca({depthPacking:ou}),l=new Ia,c={},h=t.maxTextureSize,f={[zn]:Ft,[Ft]:zn,[_n]:_n},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:e0,fragmentShader:t0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new V(x,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let p=this.type;this.render=function(R,w,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Fn),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let H=p!==xn&&this.type===xn,Z=p===xn&&this.type!==xn;for(let J=0,W=R.length;J<W;J++){let te=R[J],X=te.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();if(s.multiply(ae),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,X.mapSize.y=r.y)),X.map===null||H===!0||Z===!0){let _e=this.type!==xn?{minFilter:Mt,magFilter:Mt}:{};X.map!==null&&X.map.dispose(),X.map=new Tn(s.x,s.y,_e),X.map.texture.name=te.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ce=X.getViewportCount();for(let _e=0;_e<ce;_e++){let Be=X.getViewport(_e);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),Y.viewport(o),X.updateMatrices(te,_e),n=X.getFrustum(),E(w,C,X.camera,te,this.type)}X.isPointLightShadow!==!0&&this.type===xn&&_(X,C),X.needsUpdate=!1}p=this.type,u.needsUpdate=!1,i.setRenderTarget(M,b,I)};function _(R,w){let C=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Tn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,C,d,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,C,m,g,null)}function v(R,w,C,M){let b=null,I=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)b=I;else if(b=C.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let Y=b.uuid,H=w.uuid,Z=c[Y];Z===void 0&&(Z={},c[Y]=Z);let J=Z[H];J===void 0&&(J=b.clone(),Z[H]=J,w.addEventListener("dispose",L)),b=J}if(b.visible=w.visible,b.wireframe=w.wireframe,M===xn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=i.properties.get(b);Y.light=C}return b}function E(R,w,C,M,b){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===xn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let H=e.update(R),Z=R.material;if(Array.isArray(Z)){let J=H.groups;for(let W=0,te=J.length;W<te;W++){let X=J[W],ae=Z[X.materialIndex];if(ae&&ae.visible){let ce=v(R,ae,M,b);R.onBeforeShadow(i,R,w,C,H,ce,X),i.renderBufferDirect(C,null,H,ce,R,X),R.onAfterShadow(i,R,w,C,H,ce,X)}}}else if(Z.visible){let J=v(R,Z,M,b);R.onBeforeShadow(i,R,w,C,H,J,null),i.renderBufferDirect(C,null,H,J,R,null),R.onAfterShadow(i,R,w,C,H,J,null)}}let Y=R.children;for(let H=0,Z=Y.length;H<Z;H++)E(Y[H],w,C,M,b)}function L(R){R.target.removeEventListener("dispose",L);for(let C in c){let M=c[C],b=R.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var i0={[Po]:Oo,[Bo]:Uo,[Do]:Fo,[Ni]:No,[Oo]:Po,[Uo]:Bo,[Fo]:Do,[No]:Ni};function s0(i,e){function t(){let D=!1,he=new gt,q=null,ee=new gt(0,0,0,0);return{setMask:function(pe){q!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),q=pe)},setLocked:function(pe){D=pe},setClear:function(pe,de,ke,mt,Rt){Rt===!0&&(pe*=mt,de*=mt,ke*=mt),he.set(pe,de,ke,mt),ee.equals(he)===!1&&(i.clearColor(pe,de,ke,mt),ee.copy(he))},reset:function(){D=!1,q=null,ee.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,q=null,ee=null,pe=null;return{setReversed:function(de){if(he!==de){let ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let mt=pe;pe=null,this.setClear(mt)}he=de},getReversed:function(){return he},setTest:function(de){de?ie(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(de){q!==de&&!D&&(i.depthMask(de),q=de)},setFunc:function(de){if(he&&(de=i0[de]),ee!==de){switch(de){case Po:i.depthFunc(i.NEVER);break;case Oo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=de}},setLocked:function(de){D=de},setClear:function(de){pe!==de&&(he&&(de=1-de),i.clearDepth(de),pe=de)},reset:function(){D=!1,q=null,ee=null,pe=null,he=!1}}}function s(){let D=!1,he=null,q=null,ee=null,pe=null,de=null,ke=null,mt=null,Rt=null;return{setTest:function(tt){D||(tt?ie(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(tt){he!==tt&&!D&&(i.stencilMask(tt),he=tt)},setFunc:function(tt,Zt,hn){(q!==tt||ee!==Zt||pe!==hn)&&(i.stencilFunc(tt,Zt,hn),q=tt,ee=Zt,pe=hn)},setOp:function(tt,Zt,hn){(de!==tt||ke!==Zt||mt!==hn)&&(i.stencilOp(tt,Zt,hn),de=tt,ke=Zt,mt=hn)},setLocked:function(tt){D=tt},setClear:function(tt){Rt!==tt&&(i.clearStencil(tt),Rt=tt)},reset:function(){D=!1,he=null,q=null,ee=null,pe=null,de=null,ke=null,mt=null,Rt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,m=[],x=null,g=!1,u=null,p=null,_=null,v=null,E=null,L=null,R=null,w=new Ye(0,0,0),C=0,M=!1,b=null,I=null,Y=null,H=null,Z=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,te=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=te>=1):X.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=te>=2);let ae=null,ce={},_e=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),Je=new gt().fromArray(_e),$=new gt().fromArray(Be);function se(D,he,q,ee){let pe=new Uint8Array(4),de=i.createTexture();i.bindTexture(D,de),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<q;ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(he+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return de}let me={};me[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(Ni),Fe(!1),Ve(Ml),ie(i.CULL_FACE),B(Fn);function ie(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Se(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Pe(D,he){return f[D]!==he?(i.bindFramebuffer(D,he),f[D]=he,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Re(D,he){let q=m,ee=!1;if(D){q=d.get(he),q===void 0&&(q=[],d.set(he,q));let pe=D.textures;if(q.length!==pe.length||q[0]!==i.COLOR_ATTACHMENT0){for(let de=0,ke=pe.length;de<ke;de++)q[de]=i.COLOR_ATTACHMENT0+de;q.length=pe.length,ee=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ee=!0);ee&&i.drawBuffers(q)}function it(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let Le={[ei]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};Le[Bh]=i.MIN,Le[Dh]=i.MAX;let Ue={[Nh]:i.ZERO,[Uh]:i.ONE,[Fh]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Lo]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Xh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[qh]:i.ONE_MINUS_CONSTANT_ALPHA};function B(D,he,q,ee,pe,de,ke,mt,Rt,tt){if(D===Fn){g===!0&&(Se(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),D!==Lh){if(D!==u||tt!==M){if((p!==ei||E!==ei)&&(i.blendEquation(i.FUNC_ADD),p=ei,E=ei),tt)switch(D){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.ONE,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,v=null,L=null,R=null,w.set(0,0,0),C=0,u=D,M=tt}return}pe=pe||he,de=de||q,ke=ke||ee,(he!==p||pe!==E)&&(i.blendEquationSeparate(Le[he],Le[pe]),p=he,E=pe),(q!==_||ee!==v||de!==L||ke!==R)&&(i.blendFuncSeparate(Ue[q],Ue[ee],Ue[de],Ue[ke]),_=q,v=ee,L=de,R=ke),(mt.equals(w)===!1||Rt!==C)&&(i.blendColor(mt.r,mt.g,mt.b,Rt),w.copy(mt),C=Rt),u=D,M=!1}function yt(D,he){D.side===_n?Se(i.CULL_FACE):ie(i.CULL_FACE);let q=D.side===Ft;he&&(q=!q),Fe(q),D.blending===Pi&&D.transparent===!1?B(Fn):B(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ee=D.stencilWrite;a.setTest(ee),ee&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),st(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Ve(D){D!==wh?(ie(i.CULL_FACE),D!==I&&(D===Ml?i.cullFace(i.BACK):D===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),I=D}function Ce(D){D!==Y&&(W&&i.lineWidth(D),Y=D)}function st(D,he,q){D?(ie(i.POLYGON_OFFSET_FILL),(H!==he||Z!==q)&&(i.polygonOffset(he,q),H=he,Z=q)):Se(i.POLYGON_OFFSET_FILL)}function Ie(D){D?ie(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function A(D){D===void 0&&(D=i.TEXTURE0+J-1),ae!==D&&(i.activeTexture(D),ae=D)}function S(D,he,q){q===void 0&&(ae===null?q=i.TEXTURE0+J-1:q=ae);let ee=ce[q];ee===void 0&&(ee={type:void 0,texture:void 0},ce[q]=ee),(ee.type!==D||ee.texture!==he)&&(ae!==q&&(i.activeTexture(q),ae=q),i.bindTexture(D,he||me[D]),ee.type=D,ee.texture=he)}function k(){let D=ce[ae];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(D){Je.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Je.copy(D))}function ye(D){$.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),$.copy(D))}function qe(D,he){let q=c.get(he);q===void 0&&(q=new WeakMap,c.set(he,q));let ee=q.get(D);ee===void 0&&(ee=i.getUniformBlockIndex(he,D.name),q.set(D,ee))}function We(D,he){let ee=c.get(he).get(D);l.get(he)!==ee&&(i.uniformBlockBinding(he,ee,D.__bindingPointIndex),l.set(he,ee))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,ce={},f={},d=new WeakMap,m=[],x=null,g=!1,u=null,p=null,_=null,v=null,E=null,L=null,R=null,w=new Ye(0,0,0),C=0,M=!1,b=null,I=null,Y=null,H=null,Z=null,Je.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:Se,bindFramebuffer:Pe,drawBuffers:Re,useProgram:it,setBlending:B,setMaterial:yt,setFlipSided:Fe,setCullFace:Ve,setLineWidth:Ce,setPolygonOffset:st,setScissorTest:Ie,activeTexture:A,bindTexture:S,unbindTexture:k,compressedTexImage2D:Q,compressedTexImage3D:ne,texImage2D:xe,texImage3D:Oe,updateUBOMapping:qe,uniformBlockBinding:We,texStorage2D:Ze,texStorage3D:re,texSubImage2D:j,texSubImage3D:Me,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:De,viewport:ye,reset:at}}function bc(i,e,t,n){let s=r0(n);switch(t){case Nc:return i*e;case Fc:return i*e;case kc:return i*e*2;case Hc:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case zc:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case Uc:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case Qs:case er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tr:case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case Ko:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ir:case ha:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case da:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fa:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r0(i){switch(i){case Mn:case Oc:return{byteLength:1,components:1};case us:case Bc:case gs:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case si:case Ja:case vn:return{byteLength:4,components:1};case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function o0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return m?new OffscreenCanvas(A,S):ar("canvas")}function g(A,S,k){let Q=1,ne=Ie(A);if((ne.width>k||ne.height>k)&&(Q=k/Math.max(ne.width,ne.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let j=Math.floor(Q*ne.width),Me=Math.floor(Q*ne.height);f===void 0&&(f=x(j,Me));let ue=S?x(j,Me):f;return ue.width=j,ue.height=Me,ue.getContext("2d").drawImage(A,0,0,j,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Me+")."),ue}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function u(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,S,k,Q,ne=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=S;if(S===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),S===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),S===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){let Me=ne?wr:$e.getTransfer(Q);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Me===rt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function E(A,S){let k;return A?S===null||S===si||S===ki?k=i.DEPTH24_STENCIL8:S===vn?k=i.DEPTH32F_STENCIL8:S===us&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===si||S===ki?k=i.DEPTH_COMPONENT24:S===vn?k=i.DEPTH_COMPONENT32F:S===us&&(k=i.DEPTH_COMPONENT16),k}function L(A,S){return u(A)===!0||A.isFramebufferTexture&&A.minFilter!==Mt&&A.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function R(A){let S=A.target;S.removeEventListener("dispose",R),C(S),S.isVideoTexture&&h.delete(S)}function w(A){let S=A.target;S.removeEventListener("dispose",w),b(S)}function C(A){let S=n.get(A);if(S.__webglInit===void 0)return;let k=A.source,Q=d.get(k);if(Q){let ne=Q[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(A),Object.keys(Q).length===0&&d.delete(k)}n.remove(A)}function M(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let k=A.source,Q=d.get(k);delete Q[S.__cacheKey],o.memory.textures--}function b(A){let S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ne=0;ne<S.__webglFramebuffer[Q].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=A.textures;for(let Q=0,ne=k.length;Q<ne;Q++){let j=n.get(k[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(k[Q])}n.remove(A)}let I=0;function Y(){I=0}function H(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function Z(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function J(A,S){let k=n.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,S);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function W(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){$(k,A,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function te(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){$(k,A,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function X(A,S){let k=n.get(A);if(A.version>0&&k.__version!==A.version){se(k,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let ae={[zo]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},ce={[Mt]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},_e={[lu]:i.NEVER,[pu]:i.ALWAYS,[cu]:i.LESS,[Wc]:i.LEQUAL,[hu]:i.EQUAL,[fu]:i.GEQUAL,[uu]:i.GREATER,[du]:i.NOTEQUAL};function Be(A,S){if(S.type===vn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===on||S.magFilter===$r||S.magFilter===Ss||S.magFilter===ii||S.minFilter===on||S.minFilter===$r||S.minFilter===Ss||S.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ce[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ce[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mt||S.minFilter!==Ss&&S.minFilter!==ii||S.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Je(A,S){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",R));let Q=S.source,ne=d.get(Q);ne===void 0&&(ne={},d.set(Q,ne));let j=Z(S);if(j!==A.__cacheKey){ne[j]===void 0&&(ne[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[j].usedTimes++;let Me=ne[A.__cacheKey];Me!==void 0&&(ne[A.__cacheKey].usedTimes--,Me.usedTimes===0&&M(S)),A.__cacheKey=j,A.__webglTexture=ne[j].texture}return k}function $(A,S,k){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);let ne=Je(A,S),j=S.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+k);let Me=n.get(j);if(j.version!==Me.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let ue=$e.getPrimaries($e.workingColorSpace),ge=S.colorSpace===Un?null:$e.getPrimaries(S.colorSpace),Ze=S.colorSpace===Un||ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let re=g(S.image,!1,s.maxTextureSize);re=st(S,re);let xe=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),De=v(S.internalFormat,xe,Oe,S.colorSpace,S.isVideoTexture);Be(Q,S);let ye,qe=S.mipmaps,We=S.isVideoTexture!==!0,at=Me.__version===void 0||ne===!0,D=j.dataReady,he=L(S,re);if(S.isDepthTexture)De=E(S.format===Hi,S.type),at&&(We?t.texStorage2D(i.TEXTURE_2D,1,De,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,De,re.width,re.height,0,xe,Oe,null));else if(S.isDataTexture)if(qe.length>0){We&&at&&t.texStorage2D(i.TEXTURE_2D,he,De,qe[0].width,qe[0].height);for(let q=0,ee=qe.length;q<ee;q++)ye=qe[q],We?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ye.width,ye.height,xe,Oe,ye.data):t.texImage2D(i.TEXTURE_2D,q,De,ye.width,ye.height,0,xe,Oe,ye.data);S.generateMipmaps=!1}else We?(at&&t.texStorage2D(i.TEXTURE_2D,he,De,re.width,re.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,xe,Oe,re.data)):t.texImage2D(i.TEXTURE_2D,0,De,re.width,re.height,0,xe,Oe,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){We&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,De,qe[0].width,qe[0].height,re.depth);for(let q=0,ee=qe.length;q<ee;q++)if(ye=qe[q],S.format!==en)if(xe!==null)if(We){if(D)if(S.layerUpdates.size>0){let pe=bc(ye.width,ye.height,S.format,S.type);for(let de of S.layerUpdates){let ke=ye.data.subarray(de*pe/ye.data.BYTES_PER_ELEMENT,(de+1)*pe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,de,ye.width,ye.height,1,xe,ke)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,re.depth,xe,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,De,ye.width,ye.height,re.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,ye.width,ye.height,re.depth,xe,Oe,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,De,ye.width,ye.height,re.depth,0,xe,Oe,ye.data)}else{We&&at&&t.texStorage2D(i.TEXTURE_2D,he,De,qe[0].width,qe[0].height);for(let q=0,ee=qe.length;q<ee;q++)ye=qe[q],S.format!==en?xe!==null?We?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,ye.width,ye.height,xe,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,q,De,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,ye.width,ye.height,xe,Oe,ye.data):t.texImage2D(i.TEXTURE_2D,q,De,ye.width,ye.height,0,xe,Oe,ye.data)}else if(S.isDataArrayTexture)if(We){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,De,re.width,re.height,re.depth),D)if(S.layerUpdates.size>0){let q=bc(re.width,re.height,S.format,S.type);for(let ee of S.layerUpdates){let pe=re.data.subarray(ee*q/re.data.BYTES_PER_ELEMENT,(ee+1)*q/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,xe,Oe,pe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,re.width,re.height,re.depth,0,xe,Oe,re.data);else if(S.isData3DTexture)We?(at&&t.texStorage3D(i.TEXTURE_3D,he,De,re.width,re.height,re.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,De,re.width,re.height,re.depth,0,xe,Oe,re.data);else if(S.isFramebufferTexture){if(at)if(We)t.texStorage2D(i.TEXTURE_2D,he,De,re.width,re.height);else{let q=re.width,ee=re.height;for(let pe=0;pe<he;pe++)t.texImage2D(i.TEXTURE_2D,pe,De,q,ee,0,xe,Oe,null),q>>=1,ee>>=1}}else if(qe.length>0){if(We&&at){let q=Ie(qe[0]);t.texStorage2D(i.TEXTURE_2D,he,De,q.width,q.height)}for(let q=0,ee=qe.length;q<ee;q++)ye=qe[q],We?D&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,xe,Oe,ye):t.texImage2D(i.TEXTURE_2D,q,De,xe,Oe,ye);S.generateMipmaps=!1}else if(We){if(at){let q=Ie(re);t.texStorage2D(i.TEXTURE_2D,he,De,q.width,q.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,De,xe,Oe,re);u(S)&&p(Q),Me.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function se(A,S,k){if(S.image.length!==6)return;let Q=Je(A,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);let j=n.get(ne);if(ne.version!==j.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let Me=$e.getPrimaries($e.workingColorSpace),ue=S.colorSpace===Un?null:$e.getPrimaries(S.colorSpace),ge=S.colorSpace===Un||Me===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ze=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,xe=[];for(let ee=0;ee<6;ee++)!Ze&&!re?xe[ee]=g(S.image[ee],!0,s.maxCubemapSize):xe[ee]=re?S.image[ee].image:S.image[ee],xe[ee]=st(S,xe[ee]);let Oe=xe[0],De=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),qe=v(S.internalFormat,De,ye,S.colorSpace),We=S.isVideoTexture!==!0,at=j.__version===void 0||Q===!0,D=ne.dataReady,he=L(S,Oe);Be(i.TEXTURE_CUBE_MAP,S);let q;if(Ze){We&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,qe,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){q=xe[ee].mipmaps;for(let pe=0;pe<q.length;pe++){let de=q[pe];S.format!==en?De!==null?We?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,qe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,0,0,de.width,de.height,De,ye,de.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe,qe,de.width,de.height,0,De,ye,de.data)}}}else{if(q=S.mipmaps,We&&at){q.length>0&&he++;let ee=Ie(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){We?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,xe[ee].width,xe[ee].height,De,ye,xe[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,xe[ee].width,xe[ee].height,0,De,ye,xe[ee].data);for(let pe=0;pe<q.length;pe++){let ke=q[pe].image[ee].image;We?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,ke.width,ke.height,De,ye,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,qe,ke.width,ke.height,0,De,ye,ke.data)}}else{We?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,De,ye,xe[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,De,ye,xe[ee]);for(let pe=0;pe<q.length;pe++){let de=q[pe];We?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,0,0,De,ye,de.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe+1,qe,De,ye,de.image[ee])}}}u(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=ne.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function me(A,S,k,Q,ne,j){let Me=r.convert(k.format,k.colorSpace),ue=r.convert(k.type),ge=v(k.internalFormat,Me,ue,k.colorSpace),Ze=n.get(S),re=n.get(k);if(re.__renderTarget=S,!Ze.__hasExternalTextures){let xe=Math.max(1,S.width>>j),Oe=Math.max(1,S.height>>j);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,ge,xe,Oe,S.depth,0,Me,ue,null):t.texImage2D(ne,j,ge,xe,Oe,0,Me,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ne,re.__webglTexture,0,Fe(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ne,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(A,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let Q=S.depthTexture,ne=Q&&Q.isDepthTexture?Q.type:null,j=E(S.stencilBuffer,ne),Me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Fe(S);Ve(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,j,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let Q=S.textures;for(let ne=0;ne<Q.length;ne++){let j=Q[ne],Me=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),ge=v(j.internalFormat,Me,ue,j.colorSpace),Ze=Fe(S);k&&Ve(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,ge,S.width,S.height):Ve(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let ne=Q.__webglTexture,j=Fe(S);if(S.depthTexture.format===Oi)Ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Hi)Ve(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Pe(A){let S=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",ne)};Q.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=Q}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Se(S.__webglFramebuffer,A)}else if(k){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),ie(S.__webglDepthbuffer[Q],A,!1);else{let ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ie(S.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(A,S,k){let Q=n.get(A);S!==void 0&&me(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Pe(A)}function it(A){let S=A.texture,k=n.get(A),Q=n.get(S);A.addEventListener("dispose",w);let ne=A.textures,j=A.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(Me||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let ge=0;ge<S.mipmaps.length;ge++)k.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ue=0,ge=ne.length;ue<ge;ue++){let Ze=n.get(ne[ue]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Ve(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){let ge=ne[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);let Ze=r.convert(ge.format,ge.colorSpace),re=r.convert(ge.type),xe=v(ge.internalFormat,Ze,re,ge.colorSpace,A.isXRRenderTarget===!0),Oe=Fe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,xe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Be(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)me(k.__webglFramebuffer[ue][ge],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else me(k.__webglFramebuffer[ue],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);u(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ue=0,ge=ne.length;ue<ge;ue++){let Ze=ne[ue],re=n.get(Ze);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),Be(i.TEXTURE_2D,Ze),me(k.__webglFramebuffer,A,Ze,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),u(Ze)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ue=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),Be(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let ge=0;ge<S.mipmaps.length;ge++)me(k.__webglFramebuffer[ge],A,S,i.COLOR_ATTACHMENT0,ue,ge);else me(k.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ue,0);u(S)&&p(ue),t.unbindTexture()}A.depthBuffer&&Pe(A)}function Le(A){let S=A.textures;for(let k=0,Q=S.length;k<Q;k++){let ne=S[k];if(u(ne)){let j=_(A),Me=n.get(ne).__webglTexture;t.bindTexture(j,Me),p(j),t.unbindTexture()}}}let Ue=[],B=[];function yt(A){if(A.samples>0){if(Ve(A)===!1){let S=A.textures,k=A.width,Q=A.height,ne=i.COLOR_BUFFER_BIT,j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),ue=S.length>1;if(ue)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let Ze=n.get(S[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,k,Q,0,0,k,Q,ne,i.NEAREST),l===!0&&(Ue.length=0,B.length=0,Ue.push(i.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ue.push(j),B.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let Ze=n.get(S[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Fe(A){return Math.min(s.maxSamples,A.samples)}function Ve(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ce(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function st(A,S){let k=A.colorSpace,Q=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Ki&&k!==Un&&($e.getTransfer(k)===rt?(Q!==en||ne!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=Y,this.setTexture2D=J,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=X,this.rebindTextures=Re,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Ve}function a0(i,e){function t(n,s=Un){let r,o=$e.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.BYTE;if(n===Bc)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===en)return i.RGBA;if(n===Fc)return i.LUMINANCE;if(n===kc)return i.LUMINANCE_ALPHA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===el)return i.RED_INTEGER;if(n===zc)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===Qs||n===er||n===tr||n===nr)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===Yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===qo||n===Zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===qo)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Jo||n===jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ta)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ir||n===ha||n===ua)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ir)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===da||n===fa||n===pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var La=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ae=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},l0={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let u=t.getJointPose(g,n),p=this._getHandJoint(c,g);u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=u.radius),p.visible=u!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},c0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h0=`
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

}`,Pa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ot,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:c0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oa=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,x=null,g=new Pa,u=t.getContextAttributes(),p=null,_=null,v=[],E=[],L=new Ge,R=null,w=new Ct;w.viewport=new gt;let C=new Ct;C.viewport=new gt;let M=[w,C],b=new La,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=v[$];return se===void 0&&(se=new hs,v[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=v[$];return se===void 0&&(se=new hs,v[$]=se),se.getGripSpace()},this.getHand=function($){let se=v[$];return se===void 0&&(se=new hs,v[$]=se),se.getHandSpace()};function H($){let se=E.indexOf($.inputSource);if(se===-1)return;let me=v[se];me!==void 0&&(me.update($.inputSource,$.frame,c||o),me.dispatchEvent({type:$.type,data:$.inputSource}))}function Z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",J);for(let $=0;$<v.length;$++){let se=E[$];se!==null&&(E[$]=null,v[$].disconnect(se))}I=null,Y=null,g.reset(),e.setRenderTarget(p),m=null,d=null,f=null,s=null,_=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",J),u.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let se={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Tn(m.framebufferWidth,m.framebufferHeight,{format:en,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil})}else{let se=null,me=null,ie=null;u.depth&&(ie=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=u.stencil?Hi:Oi,me=u.stencil?ki:si);let Se={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Tn(d.textureWidth,d.textureHeight,{format:en,type:Mn,depthTexture:new _r(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let se=0;se<$.removed.length;se++){let me=$.removed[se],ie=E.indexOf(me);ie>=0&&(E[ie]=null,v[ie].disconnect(me))}for(let se=0;se<$.added.length;se++){let me=$.added[se],ie=E.indexOf(me);if(ie===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=E.length){E.push(me),ie=Pe;break}else if(E[Pe]===null){E[Pe]=me,ie=Pe;break}if(ie===-1)break}let Se=v[ie];Se&&Se.connect(me)}}let W=new P,te=new P;function X($,se,me){W.setFromMatrixPosition(se.matrixWorld),te.setFromMatrixPosition(me.matrixWorld);let ie=W.distanceTo(te),Se=se.projectionMatrix.elements,Pe=me.projectionMatrix.elements,Re=Se[14]/(Se[10]-1),it=Se[14]/(Se[10]+1),Le=(Se[9]+1)/Se[5],Ue=(Se[9]-1)/Se[5],B=(Se[8]-1)/Se[0],yt=(Pe[8]+1)/Pe[0],Fe=Re*B,Ve=Re*yt,Ce=ie/(-B+yt),st=Ce*-B;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(st),$.translateZ(Ce),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Se[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Ie=Re+Ce,A=it+Ce,S=Fe-st,k=Ve+(ie-st),Q=Le*it/A*Ie,ne=Ue*it/A*Ie;$.projectionMatrix.makePerspective(S,k,Q,ne,Ie,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ae($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,me=$.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(me=g.depthFar)),b.near=C.near=w.near=se,b.far=C.far=w.far=me,(I!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,Y=b.far),w.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,b.layers.mask=w.layers.mask|C.layers.mask;let ie=$.parent,Se=b.cameras;ae(b,ie);for(let Pe=0;Pe<Se.length;Pe++)ae(Se[Pe],ie);Se.length===2?X(b,w,C):b.projectionMatrix.copy(w.projectionMatrix),ce($,b,ie)};function ce($,se,me){me===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(me.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let _e=null;function Be($,se){if(h=se.getViewerPose(c||o),x=se,h!==null){let me=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ie=!1;me.length!==b.cameras.length&&(b.cameras.length=0,ie=!0);for(let Pe=0;Pe<me.length;Pe++){let Re=me[Pe],it=null;if(m!==null)it=m.getViewport(Re);else{let Ue=f.getViewSubImage(d,Re);it=Ue.viewport,Pe===0&&(e.setRenderTargetTextures(_,Ue.colorTexture,d.ignoreDepthValues?void 0:Ue.depthStencilTexture),e.setRenderTarget(_))}let Le=M[Pe];Le===void 0&&(Le=new Ct,Le.layers.enable(Pe),Le.viewport=new gt,M[Pe]=Le),Le.matrix.fromArray(Re.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Re.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(it.x,it.y,it.width,it.height),Pe===0&&(b.matrix.copy(Le.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ie===!0&&b.cameras.push(Le)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Pe=f.getDepthInformation(me[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(e,Pe,s.renderState)}}for(let me=0;me<v.length;me++){let ie=E[me],Se=v[me];ie!==null&&Se!==void 0&&Se.update(ie,se,c||o)}_e&&_e($,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),x=null}let Je=new qc;Je.setAnimationLoop(Be),this.setAnimationLoop=function($){_e=$},this.dispose=function(){}}},jn=new an,u0=new pt;function d0(i,e){function t(u,p){u.matrixAutoUpdate===!0&&u.updateMatrix(),p.value.copy(u.matrix)}function n(u,p){p.color.getRGB(u.fogColor.value,Kc(i)),p.isFog?(u.fogNear.value=p.near,u.fogFar.value=p.far):p.isFogExp2&&(u.fogDensity.value=p.density)}function s(u,p,_,v,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(u,p):p.isMeshToonMaterial?(r(u,p),f(u,p)):p.isMeshPhongMaterial?(r(u,p),h(u,p)):p.isMeshStandardMaterial?(r(u,p),d(u,p),p.isMeshPhysicalMaterial&&m(u,p,E)):p.isMeshMatcapMaterial?(r(u,p),x(u,p)):p.isMeshDepthMaterial?r(u,p):p.isMeshDistanceMaterial?(r(u,p),g(u,p)):p.isMeshNormalMaterial?r(u,p):p.isLineBasicMaterial?(o(u,p),p.isLineDashedMaterial&&a(u,p)):p.isPointsMaterial?l(u,p,_,v):p.isSpriteMaterial?c(u,p):p.isShadowMaterial?(u.color.value.copy(p.color),u.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(u,p){u.opacity.value=p.opacity,p.color&&u.diffuse.value.copy(p.color),p.emissive&&u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.bumpMap&&(u.bumpMap.value=p.bumpMap,t(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===Ft&&(u.bumpScale.value*=-1)),p.normalMap&&(u.normalMap.value=p.normalMap,t(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===Ft&&u.normalScale.value.negate()),p.displacementMap&&(u.displacementMap.value=p.displacementMap,t(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias),p.emissiveMap&&(u.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,u.emissiveMapTransform)),p.specularMap&&(u.specularMap.value=p.specularMap,t(p.specularMap,u.specularMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,E=_.envMapRotation;v&&(u.envMap.value=v,jn.copy(E),jn.x*=-1,jn.y*=-1,jn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),u.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(jn)),u.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio),p.lightMap&&(u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,u.lightMapTransform)),p.aoMap&&(u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,u.aoMapTransform))}function o(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform))}function a(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,_,v){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*_,u.scale.value=v*.5,p.map&&(u.map.value=p.map,t(p.map,u.uvTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function c(u,p){u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map&&(u.map.value=p.map,t(p.map,u.mapTransform)),p.alphaMap&&(u.alphaMap.value=p.alphaMap,t(p.alphaMap,u.alphaMapTransform)),p.alphaTest>0&&(u.alphaTest.value=p.alphaTest)}function h(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,1e-4)}function f(u,p){p.gradientMap&&(u.gradientMap.value=p.gradientMap)}function d(u,p){u.metalness.value=p.metalness,p.metalnessMap&&(u.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,u.metalnessMapTransform)),u.roughness.value=p.roughness,p.roughnessMap&&(u.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,u.roughnessMapTransform)),p.envMap&&(u.envMapIntensity.value=p.envMapIntensity)}function m(u,p,_){u.ior.value=p.ior,p.sheen>0&&(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(u.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,u.sheenColorMapTransform)),p.sheenRoughnessMap&&(u.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,u.sheenRoughnessMapTransform))),p.clearcoat>0&&(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(u.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,u.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(u.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&u.clearcoatNormalScale.value.negate())),p.dispersion>0&&(u.dispersion.value=p.dispersion),p.iridescence>0&&(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(u.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,u.iridescenceMapTransform)),p.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),p.transmission>0&&(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(u.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,u.transmissionMapTransform)),u.thickness.value=p.thickness,p.thicknessMap&&(u.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(u.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap&&(u.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,u.specularColorMapTransform)),p.specularIntensityMap&&(u.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,p){p.matcap&&(u.matcap.value=p.matcap)}function g(u,p){let _=e.get(p).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let E=v.program;n.uniformBlockBinding(_,E)}function c(_,v){let E=s[_.id];E===void 0&&(x(_),E=h(_),s[_.id]=E,_.addEventListener("dispose",u));let L=v.program;n.updateUBOMapping(_,L);let R=e.render.frame;r[_.id]!==R&&(d(_),r[_.id]=R)}function h(_){let v=f();_.__bindingPointIndex=v;let E=i.createBuffer(),L=_.__size,R=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],E=_.uniforms,L=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let R=0,w=E.length;R<w;R++){let C=Array.isArray(E[R])?E[R]:[E[R]];for(let M=0,b=C.length;M<b;M++){let I=C[M];if(m(I,R,M,L)===!0){let Y=I.__offset,H=Array.isArray(I.value)?I.value:[I.value],Z=0;for(let J=0;J<H.length;J++){let W=H[J],te=g(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,Y+Z,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,v,E,L){let R=_.value,w=v+"_"+E;if(L[w]===void 0)return typeof R=="number"||typeof R=="boolean"?L[w]=R:L[w]=R.clone(),!0;{let C=L[w];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return L[w]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function x(_){let v=_.uniforms,E=0,L=16;for(let w=0,C=v.length;w<C;w++){let M=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,I=M.length;b<I;b++){let Y=M[b],H=Array.isArray(Y.value)?Y.value:[Y.value];for(let Z=0,J=H.length;Z<J;Z++){let W=H[Z],te=g(W),X=E%L,ae=X%te.boundary,ce=X+ae;E+=ae,ce!==0&&L-ce<te.storage&&(E+=L-ce),Y.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=E,E+=te.storage}}}let R=E%L;return R>0&&(E+=L-R),_.__size=E,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function u(_){let v=_.target;v.removeEventListener("dispose",u);let E=o.indexOf(v.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Er=class{constructor(e={}){let{canvas:t=gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),g=new Int32Array(4),u=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this.toneMapping=kn,this.toneMappingExposure=1;let E=this,L=!1,R=0,w=0,C=null,M=-1,b=null,I=new gt,Y=new gt,H=null,Z=new Ye(0),J=0,W=t.width,te=t.height,X=1,ae=null,ce=null,_e=new gt(0,0,W,te),Be=new gt(0,0,W,te),Je=!1,$=new ds,se=!1,me=!1,ie=new pt,Se=new pt,Pe=new P,Re=new gt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ue(){return C===null?X:1}let B=n;function yt(T,N){return t.getContext(T,N)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Za}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){let N="webgl2";if(B=yt(N,T),B===null)throw yt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Fe,Ve,Ce,st,Ie,A,S,k,Q,ne,j,Me,ue,ge,Ze,re,xe,Oe,De,ye,qe,We,at,D;function he(){Fe=new Cp(B),Fe.init(),We=new a0(B,Fe),Ve=new Sp(B,Fe,e,We),Ce=new s0(B,Fe),Ve.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),st=new Pp(B),Ie=new Xm,A=new o0(B,Fe,Ce,Ie,Ve,We,st),S=new Tp(E),k=new wp(E),Q=new Fu(B),at=new vp(B,Q),ne=new Ip(B,Q,st,at),j=new Bp(B,ne,Q,st),De=new Op(B,Ve,A),re=new Mp(Ie),Me=new Wm(E,S,k,Fe,Ve,at,re),ue=new d0(E,Ie),ge=new Km,Ze=new Qm(Fe),Oe=new Ep(E,S,k,Ce,j,m,l),xe=new n0(E,j,Ve),D=new f0(B,st,Ve,Ce),ye=new bp(B,Fe,st),qe=new Lp(B,Fe,st),st.programs=Me.programs,E.capabilities=Ve,E.extensions=Fe,E.properties=Ie,E.renderLists=ge,E.shadowMap=xe,E.state=Ce,E.info=st}he();let q=new Oa(E,B);this.xr=q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(W,te,!1))},this.getSize=function(T){return T.set(W,te)},this.setSize=function(T,N,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,te=N,t.width=Math.floor(T*X),t.height=Math.floor(N*X),z===!0&&(t.style.width=T+"px",t.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(W*X,te*X).floor()},this.setDrawingBufferSize=function(T,N,z){W=T,te=N,X=z,t.width=Math.floor(T*z),t.height=Math.floor(N*z),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,N,z,G){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,N,z,G),Ce.viewport(I.copy(_e).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Be)},this.setScissor=function(T,N,z,G){T.isVector4?Be.set(T.x,T.y,T.z,T.w):Be.set(T,N,z,G),Ce.scissor(Y.copy(Be).multiplyScalar(X).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(T){Ce.setScissorTest(Je=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,N=!0,z=!0){let G=0;if(T){let U=!1;if(C!==null){let oe=C.texture.format;U=oe===nl||oe===tl||oe===el}if(U){let oe=C.texture.type,fe=oe===Mn||oe===si||oe===us||oe===ki||oe===ja||oe===Qa,Ee=Oe.getClearColor(),ve=Oe.getClearAlpha(),Ne=Ee.r,He=Ee.g,be=Ee.b;fe?(x[0]=Ne,x[1]=He,x[2]=be,x[3]=ve,B.clearBufferuiv(B.COLOR,0,x)):(g[0]=Ne,g[1]=He,g[2]=be,g[3]=ve,B.clearBufferiv(B.COLOR,0,g))}else G|=B.COLOR_BUFFER_BIT}N&&(G|=B.DEPTH_BUFFER_BIT),z&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ge.dispose(),Ze.dispose(),Ie.dispose(),S.dispose(),k.dispose(),j.dispose(),at.dispose(),D.dispose(),Me.dispose(),q.dispose(),q.removeEventListener("sessionstart",gl),q.removeEventListener("sessionend",xl),Yn.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=st.autoReset,N=xe.enabled,z=xe.autoUpdate,G=xe.needsUpdate,U=xe.type;he(),st.autoReset=T,xe.enabled=N,xe.autoUpdate=z,xe.needsUpdate=G,xe.type=U}function de(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ke(T){let N=T.target;N.removeEventListener("dispose",ke),mt(N)}function mt(T){Rt(T),Ie.remove(T)}function Rt(T){let N=Ie.get(T).programs;N!==void 0&&(N.forEach(function(z){Me.releaseProgram(z)}),T.isShaderMaterial&&Me.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,z,G,U,oe){N===null&&(N=it);let fe=U.isMesh&&U.matrixWorld.determinant()<0,Ee=Sh(T,N,z,G,U);Ce.setMaterial(G,fe);let ve=z.index,Ne=1;if(G.wireframe===!0){if(ve=ne.getWireframeAttribute(z),ve===void 0)return;Ne=2}let He=z.drawRange,be=z.attributes.position,je=He.start*Ne,lt=(He.start+He.count)*Ne;oe!==null&&(je=Math.max(je,oe.start*Ne),lt=Math.min(lt,(oe.start+oe.count)*Ne)),ve!==null?(je=Math.max(je,0),lt=Math.min(lt,ve.count)):be!=null&&(je=Math.max(je,0),lt=Math.min(lt,be.count));let ct=lt-je;if(ct<0||ct===1/0)return;at.setup(U,G,Ee,z,ve);let Nt,Qe=ye;if(ve!==null&&(Nt=Q.get(ve),Qe=qe,Qe.setIndex(Nt)),U.isMesh)G.wireframe===!0?(Ce.setLineWidth(G.wireframeLinewidth*Ue()),Qe.setMode(B.LINES)):Qe.setMode(B.TRIANGLES);else if(U.isLine){let Te=G.linewidth;Te===void 0&&(Te=1),Ce.setLineWidth(Te*Ue()),U.isLineSegments?Qe.setMode(B.LINES):U.isLineLoop?Qe.setMode(B.LINE_LOOP):Qe.setMode(B.LINE_STRIP)}else U.isPoints?Qe.setMode(B.POINTS):U.isSprite&&Qe.setMode(B.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))Qe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Te=U._multiDrawStarts,un=U._multiDrawCounts,et=U._multiDrawCount,$t=ve?Q.get(ve).bytesPerElement:1,di=Ie.get(G).currentProgram.getUniforms();for(let kt=0;kt<et;kt++)di.setValue(B,"_gl_DrawID",kt),Qe.render(Te[kt]/$t,un[kt])}else if(U.isInstancedMesh)Qe.renderInstances(je,ct,U.count);else if(z.isInstancedBufferGeometry){let Te=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,un=Math.min(z.instanceCount,Te);Qe.renderInstances(je,ct,un)}else Qe.render(je,ct)};function tt(T,N,z){T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,bs(T,N,z),T.side=zn,T.needsUpdate=!0,bs(T,N,z),T.side=_n):bs(T,N,z)}this.compile=function(T,N,z=null){z===null&&(z=T),p=Ze.get(z),p.init(N),v.push(p),z.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),T!==z&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let G=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let oe=U.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){let Ee=oe[fe];tt(Ee,z,U),G.add(Ee)}else tt(oe,z,U),G.add(oe)}),v.pop(),p=null,G},this.compileAsync=function(T,N,z=null){let G=this.compile(T,N,z);return new Promise(U=>{function oe(){if(G.forEach(function(fe){Ie.get(fe).currentProgram.isReady()&&G.delete(fe)}),G.size===0){U(T);return}setTimeout(oe,10)}Fe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Zt=null;function hn(T){Zt&&Zt(T)}function gl(){Yn.stop()}function xl(){Yn.start()}let Yn=new qc;Yn.setAnimationLoop(hn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(T){Zt=T,q.setAnimationLoop(T),T===null?Yn.stop():Yn.start()},q.addEventListener("sessionstart",gl),q.addEventListener("sessionend",xl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,N,C),p=Ze.get(T,v.length),p.init(N),v.push(p),Se.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Se),me=this.localClippingEnabled,se=re.init(this.clippingPlanes,me),u=ge.get(T,_.length),u.init(),_.push(u),q.enabled===!0&&q.isPresenting===!0){let oe=E.xr.getDepthSensingMesh();oe!==null&&Zr(oe,N,-1/0,E.sortObjects)}Zr(T,N,0,E.sortObjects),u.finish(),E.sortObjects===!0&&u.sort(ae,ce),Le=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Le&&Oe.addToRenderList(u,T),this.info.render.frame++,se===!0&&re.beginShadows();let z=p.state.shadowsArray;xe.render(z,T,N),se===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=u.opaque,U=u.transmissive;if(p.setupLights(),N.isArrayCamera){let oe=N.cameras;if(U.length>0)for(let fe=0,Ee=oe.length;fe<Ee;fe++){let ve=oe[fe];_l(G,U,T,ve)}Le&&Oe.render(T);for(let fe=0,Ee=oe.length;fe<Ee;fe++){let ve=oe[fe];yl(u,T,ve,ve.viewport)}}else U.length>0&&_l(G,U,T,N),Le&&Oe.render(T),yl(u,T,N);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(E,T,N),at.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],se===!0&&re.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?u=_[_.length-1]:u=null};function Zr(T,N,z,G){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){G&&Re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let fe=j.update(T),Ee=T.material;Ee.visible&&u.push(T,fe,Ee,z,Re.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let fe=j.update(T),Ee=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Re.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Re.copy(fe.boundingSphere.center)),Re.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(Ee)){let ve=fe.groups;for(let Ne=0,He=ve.length;Ne<He;Ne++){let be=ve[Ne],je=Ee[be.materialIndex];je&&je.visible&&u.push(T,fe,je,z,Re.z,be)}}else Ee.visible&&u.push(T,fe,Ee,z,Re.z,null)}}let oe=T.children;for(let fe=0,Ee=oe.length;fe<Ee;fe++)Zr(oe[fe],N,z,G)}function yl(T,N,z,G){let U=T.opaque,oe=T.transmissive,fe=T.transparent;p.setupLightsView(z),se===!0&&re.setGlobalState(E.clippingPlanes,z),G&&Ce.viewport(I.copy(G)),U.length>0&&vs(U,N,z),oe.length>0&&vs(oe,N,z),fe.length>0&&vs(fe,N,z),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function _l(T,N,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Tn(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?gs:Mn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let oe=p.state.transmissionRenderTarget[G.id],fe=G.viewport||I;oe.setSize(fe.z,fe.w);let Ee=E.getRenderTarget();E.setRenderTarget(oe),E.getClearColor(Z),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),Le&&Oe.render(z);let ve=E.toneMapping;E.toneMapping=kn;let Ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),se===!0&&re.setGlobalState(E.clippingPlanes,G),vs(T,z,G),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let be=0,je=N.length;be<je;be++){let lt=N[be],ct=lt.object,Nt=lt.geometry,Qe=lt.material,Te=lt.group;if(Qe.side===_n&&ct.layers.test(G.layers)){let un=Qe.side;Qe.side=Ft,Qe.needsUpdate=!0,El(ct,z,G,Nt,Qe,Te),Qe.side=un,Qe.needsUpdate=!0,He=!0}}He===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}E.setRenderTarget(Ee),E.setClearColor(Z,J),Ne!==void 0&&(G.viewport=Ne),E.toneMapping=ve}function vs(T,N,z){let G=N.isScene===!0?N.overrideMaterial:null;for(let U=0,oe=T.length;U<oe;U++){let fe=T[U],Ee=fe.object,ve=fe.geometry,Ne=G===null?fe.material:G,He=fe.group;Ee.layers.test(z.layers)&&El(Ee,N,z,ve,Ne,He)}}function El(T,N,z,G,U,oe){T.onBeforeRender(E,N,z,G,U,oe),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(E,N,z,G,T,oe),U.transparent===!0&&U.side===_n&&U.forceSinglePass===!1?(U.side=Ft,U.needsUpdate=!0,E.renderBufferDirect(z,N,G,U,T,oe),U.side=zn,U.needsUpdate=!0,E.renderBufferDirect(z,N,G,U,T,oe),U.side=_n):E.renderBufferDirect(z,N,G,U,T,oe),T.onAfterRender(E,N,z,G,U,oe)}function bs(T,N,z){N.isScene!==!0&&(N=it);let G=Ie.get(T),U=p.state.lights,oe=p.state.shadowsArray,fe=U.state.version,Ee=Me.getParameters(T,U.state,oe,N,z),ve=Me.getProgramCacheKey(Ee),Ne=G.programs;G.environment=T.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(T.isMeshStandardMaterial?k:S).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ne===void 0&&(T.addEventListener("dispose",ke),Ne=new Map,G.programs=Ne);let He=Ne.get(ve);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===fe)return bl(T,Ee),He}else Ee.uniforms=Me.getUniforms(T),T.onBeforeCompile(Ee,E),He=Me.acquireProgram(Ee,ve),Ne.set(ve,He),G.uniforms=Ee.uniforms;let be=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(be.clippingPlanes=re.uniform),bl(T,Ee),G.needsLights=Th(T),G.lightsStateVersion=fe,G.needsLights&&(be.ambientLightColor.value=U.state.ambient,be.lightProbe.value=U.state.probe,be.directionalLights.value=U.state.directional,be.directionalLightShadows.value=U.state.directionalShadow,be.spotLights.value=U.state.spot,be.spotLightShadows.value=U.state.spotShadow,be.rectAreaLights.value=U.state.rectArea,be.ltc_1.value=U.state.rectAreaLTC1,be.ltc_2.value=U.state.rectAreaLTC2,be.pointLights.value=U.state.point,be.pointLightShadows.value=U.state.pointShadow,be.hemisphereLights.value=U.state.hemi,be.directionalShadowMap.value=U.state.directionalShadowMap,be.directionalShadowMatrix.value=U.state.directionalShadowMatrix,be.spotShadowMap.value=U.state.spotShadowMap,be.spotLightMatrix.value=U.state.spotLightMatrix,be.spotLightMap.value=U.state.spotLightMap,be.pointShadowMap.value=U.state.pointShadowMap,be.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=He,G.uniformsList=null,He}function vl(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Di.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function bl(T,N){let z=Ie.get(T);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Sh(T,N,z,G,U){N.isScene!==!0&&(N=it),A.resetTextureUnits();let oe=N.fog,fe=G.isMeshStandardMaterial?N.environment:null,Ee=C===null?E.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ki,ve=(G.isMeshStandardMaterial?k:S).get(G.envMap||fe),Ne=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,He=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),be=!!z.morphAttributes.position,je=!!z.morphAttributes.normal,lt=!!z.morphAttributes.color,ct=kn;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ct=E.toneMapping);let Nt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qe=Nt!==void 0?Nt.length:0,Te=Ie.get(G),un=p.state.lights;if(se===!0&&(me===!0||T!==b)){let Xt=T===b&&G.id===M;re.setState(G,T,Xt)}let et=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==un.state.version||Te.outputColorSpace!==Ee||U.isBatchedMesh&&Te.batching===!1||!U.isBatchedMesh&&Te.batching===!0||U.isBatchedMesh&&Te.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Te.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Te.instancing===!1||!U.isInstancedMesh&&Te.instancing===!0||U.isSkinnedMesh&&Te.skinning===!1||!U.isSkinnedMesh&&Te.skinning===!0||U.isInstancedMesh&&Te.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Te.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Te.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Te.instancingMorph===!1&&U.morphTexture!==null||Te.envMap!==ve||G.fog===!0&&Te.fog!==oe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==re.numPlanes||Te.numIntersection!==re.numIntersection)||Te.vertexAlphas!==Ne||Te.vertexTangents!==He||Te.morphTargets!==be||Te.morphNormals!==je||Te.morphColors!==lt||Te.toneMapping!==ct||Te.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Te.__version=G.version);let $t=Te.currentProgram;et===!0&&($t=bs(G,N,U));let di=!1,kt=!1,ji=!1,ht=$t.getUniforms(),nn=Te.uniforms;if(Ce.useProgram($t.program)&&(di=!0,kt=!0,ji=!0),G.id!==M&&(M=G.id,kt=!0),di||b!==T){Ce.buffers.depth.getReversed()?(ie.copy(T.projectionMatrix),yu(ie),_u(ie),ht.setValue(B,"projectionMatrix",ie)):ht.setValue(B,"projectionMatrix",T.projectionMatrix),ht.setValue(B,"viewMatrix",T.matrixWorldInverse);let Cn=ht.map.cameraPosition;Cn!==void 0&&Cn.setValue(B,Pe.setFromMatrixPosition(T.matrixWorld)),Ve.logarithmicDepthBuffer&&ht.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,kt=!0,ji=!0)}if(U.isSkinnedMesh){ht.setOptional(B,U,"bindMatrix"),ht.setOptional(B,U,"bindMatrixInverse");let Xt=U.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ht.setValue(B,"boneTexture",Xt.boneTexture,A))}U.isBatchedMesh&&(ht.setOptional(B,U,"batchingTexture"),ht.setValue(B,"batchingTexture",U._matricesTexture,A),ht.setOptional(B,U,"batchingIdTexture"),ht.setValue(B,"batchingIdTexture",U._indirectTexture,A),ht.setOptional(B,U,"batchingColorTexture"),U._colorsTexture!==null&&ht.setValue(B,"batchingColorTexture",U._colorsTexture,A));let Qi=z.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&De.update(U,z,$t),(kt||Te.receiveShadow!==U.receiveShadow)&&(Te.receiveShadow=U.receiveShadow,ht.setValue(B,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(nn.envMap.value=ve,nn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),kt&&(ht.setValue(B,"toneMappingExposure",E.toneMappingExposure),Te.needsLights&&Mh(nn,ji),oe&&G.fog===!0&&ue.refreshFogUniforms(nn,oe),ue.refreshMaterialUniforms(nn,G,X,te,p.state.transmissionRenderTarget[T.id]),Di.upload(B,vl(Te),nn,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Di.upload(B,vl(Te),nn,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(B,"center",U.center),ht.setValue(B,"modelViewMatrix",U.modelViewMatrix),ht.setValue(B,"normalMatrix",U.normalMatrix),ht.setValue(B,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Xt=G.uniformsGroups;for(let Cn=0,In=Xt.length;Cn<In;Cn++){let Sl=Xt[Cn];D.update(Sl,$t),D.bind(Sl,$t)}}return $t}function Mh(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Th(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,N,z){Ie.get(T.texture).__webglTexture=N,Ie.get(T.depthTexture).__webglTexture=z;let G=Ie.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let z=Ie.get(T);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,z=0){C=T,R=N,w=z;let G=!0,U=null,oe=!1,fe=!1;if(T){let ve=Ie.get(T);if(ve.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(ve.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(ve.__hasExternalTextures)A.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let be=T.depthTexture;if(ve.__boundDepthTexture!==be){if(be!==null&&Ie.has(be)&&(T.width!==be.image.width||T.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);let He=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[N])?U=He[N][z]:U=He[N],oe=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?U=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?U=He[z]:U=He,I.copy(T.viewport),Y.copy(T.scissor),H=T.scissorTest}else I.copy(_e).multiplyScalar(X).floor(),Y.copy(Be).multiplyScalar(X).floor(),H=Je;if(Ce.bindFramebuffer(B.FRAMEBUFFER,U)&&G&&Ce.drawBuffers(T,U),Ce.viewport(I),Ce.scissor(Y),Ce.setScissorTest(H),oe){let ve=Ie.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,ve.__webglTexture,z)}else if(fe){let ve=Ie.get(T.texture),Ne=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,z||0,Ne)}M=-1},this.readRenderTargetPixels=function(T,N,z,G,U,oe,fe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(Ee=Ee[fe]),Ee){Ce.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let ve=T.texture,Ne=ve.format,He=ve.type;if(!Ve.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-G&&z>=0&&z<=T.height-U&&B.readPixels(N,z,G,U,We.convert(Ne),We.convert(He),oe)}finally{let ve=C!==null?Ie.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(B.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(T,N,z,G,U,oe,fe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(Ee=Ee[fe]),Ee){let ve=T.texture,Ne=ve.format,He=ve.type;if(!Ve.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=T.width-G&&z>=0&&z<=T.height-U){Ce.bindFramebuffer(B.FRAMEBUFFER,Ee);let be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(N,z,G,U,We.convert(Ne),We.convert(He),0);let je=C!==null?Ie.get(C).__webglFramebuffer:null;Ce.bindFramebuffer(B.FRAMEBUFFER,je);let lt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xu(B,lt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.deleteBuffer(be),B.deleteSync(lt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,N=null,z=0){T.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-z),U=Math.floor(T.image.width*G),oe=Math.floor(T.image.height*G),fe=N!==null?N.x:0,Ee=N!==null?N.y:0;A.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,z,0,0,fe,Ee,U,oe),Ce.unbindTexture()},this.copyTextureToTexture=function(T,N,z=null,G=null,U=0){T.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],N=arguments[2],U=arguments[3]||0,z=null);let oe,fe,Ee,ve,Ne,He,be,je,lt,ct=T.isCompressedTexture?T.mipmaps[U]:T.image;z!==null?(oe=z.max.x-z.min.x,fe=z.max.y-z.min.y,Ee=z.isBox3?z.max.z-z.min.z:1,ve=z.min.x,Ne=z.min.y,He=z.isBox3?z.min.z:0):(oe=ct.width,fe=ct.height,Ee=ct.depth||1,ve=0,Ne=0,He=0),G!==null?(be=G.x,je=G.y,lt=G.z):(be=0,je=0,lt=0);let Nt=We.convert(N.format),Qe=We.convert(N.type),Te;N.isData3DTexture?(A.setTexture3D(N,0),Te=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Te=B.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Te=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);let un=B.getParameter(B.UNPACK_ROW_LENGTH),et=B.getParameter(B.UNPACK_IMAGE_HEIGHT),$t=B.getParameter(B.UNPACK_SKIP_PIXELS),di=B.getParameter(B.UNPACK_SKIP_ROWS),kt=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ve),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ne),B.pixelStorei(B.UNPACK_SKIP_IMAGES,He);let ji=T.isDataArrayTexture||T.isData3DTexture,ht=N.isDataArrayTexture||N.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let nn=Ie.get(T),Qi=Ie.get(N),Xt=Ie.get(nn.__renderTarget),Cn=Ie.get(Qi.__renderTarget);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,Xt.__webglFramebuffer),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let In=0;In<Ee;In++)ji&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,U,He+In),T.isDepthTexture?(ht&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,U,lt+In),B.blitFramebuffer(ve,Ne,oe,fe,be,je,oe,fe,B.DEPTH_BUFFER_BIT,B.NEAREST)):ht?B.copyTexSubImage3D(Te,U,be,je,lt+In,ve,Ne,oe,fe):B.copyTexSubImage2D(Te,U,be,je,lt+In,ve,Ne,oe,fe);Ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ht?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Te,U,be,je,lt,oe,fe,Ee,Nt,Qe,ct.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,U,be,je,lt,oe,fe,Ee,Nt,ct.data):B.texSubImage3D(Te,U,be,je,lt,oe,fe,Ee,Nt,Qe,ct):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,U,be,je,oe,fe,Nt,Qe,ct.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,U,be,je,ct.width,ct.height,Nt,ct.data):B.texSubImage2D(B.TEXTURE_2D,U,be,je,oe,fe,Nt,Qe,ct);B.pixelStorei(B.UNPACK_ROW_LENGTH,un),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$t),B.pixelStorei(B.UNPACK_SKIP_ROWS,di),B.pixelStorei(B.UNPACK_SKIP_IMAGES,kt),U===0&&N.generateMipmaps&&B.generateMipmap(Te),Ce.unbindTexture()},this.copyTextureToTexture3D=function(T,N,z=null,G=null,U=0){return T.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,T=arguments[2],N=arguments[3],U=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,z,G,U)},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){R=0,w=0,C=null,Ce.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Vi=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Lt=new P,vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),s=ot(s,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},An=class extends Rn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ai,ss=new P,wi=new P,Ci=new P,Ii=new Ge,rs=new Ge,Qc=new pt,Ws=new P,os=new P,Xs=new P,Sc=new Ge,Ro=new Ge,Mc=new Ge,wn=class extends It{constructor(e=new An){if(super(),this.isSprite=!0,this.type="Sprite",Ai===void 0){Ai=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ba(t,5);Ai.setIndex([0,1,2,0,2,3]),Ai.setAttribute("position",new vr(n,3,0,!1)),Ai.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=Ai,this.material=e,this.center=new Ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wi.setFromMatrixScale(this.matrixWorld),Qc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ci.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wi.multiplyScalar(-Ci.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ys(Ws.set(-.5,-.5,0),Ci,o,wi,s,r),Ys(os.set(.5,-.5,0),Ci,o,wi,s,r),Ys(Xs.set(.5,.5,0),Ci,o,wi,s,r),Sc.set(0,0),Ro.set(1,0),Mc.set(1,1);let a=e.ray.intersectTriangle(Ws,os,Xs,!1,ss);if(a===null&&(Ys(os.set(-.5,.5,0),Ci,o,wi,s,r),Ro.set(0,1),a=e.ray.intersectTriangle(Ws,Xs,os,!1,ss),a===null))return;let l=e.ray.origin.distanceTo(ss);l<e.near||l>e.far||t.push({distance:l,point:ss.clone(),uv:En.getInterpolation(ss,Ws,os,Xs,Sc,Ro,Mc,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ys(i,e,t,n,s,r){Ii.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(rs.x=r*Ii.x-s*Ii.y,rs.y=s*Ii.x+r*Ii.y):rs.copy(Ii),i.copy(e),i.x+=rs.x,i.y+=rs.y,i.applyMatrix4(Qc)}var oi=class extends Rn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},br=new P,Sr=new P,Tc=new pt,as=new hr,Ks=new zi,Ao=new P,Rc=new P,Da=class extends It{constructor(e=new Bt,t=new oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)br.fromBufferAttribute(t,s-1),Sr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=br.distanceTo(Sr);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,e.ray.intersectsSphere(Ks)===!1)return;Tc.copy(s).invert(),as.copy(e.ray).applyMatrix4(Tc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=m,u=x-1;g<u;g+=c){let p=h.getX(g),_=h.getX(g+1),v=qs(this,e,as,l,p,_);v&&t.push(v)}if(this.isLineLoop){let g=h.getX(x-1),u=h.getX(m),p=qs(this,e,as,l,g,u);p&&t.push(p)}}else{let m=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=m,u=x-1;g<u;g+=c){let p=qs(this,e,as,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){let g=qs(this,e,as,l,x-1,m);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qs(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(br.fromBufferAttribute(o,s),Sr.fromBufferAttribute(o,r),t.distanceSqToSegment(br,Sr,Ao,Rc)>n)return;Ao.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ao);if(!(l<e.near||l>e.far))return{distance:l,point:Rc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ac=new P,wc=new P,Wi=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ac.fromBufferAttribute(t,s),wc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ac.distanceTo(wc);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kt=class extends Ot{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mr=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let m=n+f/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Na=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new P,E=new P,L=new P;for(let R=0;R<t.length;R+=3)m(t[R+0],v),m(t[R+1],E),m(t[R+2],L),l(v,E,L,_)}function l(_,v,E,L){let R=L+1,w=[];for(let C=0;C<=R;C++){w[C]=[];let M=_.clone().lerp(E,C/R),b=v.clone().lerp(E,C/R),I=R-C;for(let Y=0;Y<=I;Y++)Y===0&&C===R?w[C][Y]=M:w[C][Y]=M.clone().lerp(b,Y/I)}for(let C=0;C<R;C++)for(let M=0;M<2*(R-C)-1;M++){let b=Math.floor(M/2);M%2===0?(d(w[C][b+1]),d(w[C+1][b]),d(w[C][b])):(d(w[C][b+1]),d(w[C+1][b+1]),d(w[C+1][b]))}}function c(_){let v=new P;for(let E=0;E<r.length;E+=3)v.x=r[E+0],v.y=r[E+1],v.z=r[E+2],v.normalize().multiplyScalar(_),r[E+0]=v.x,r[E+1]=v.y,r[E+2]=v.z}function h(){let _=new P;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let E=u(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;o.push(E,1-L)}x(),f()}function f(){for(let _=0;_<o.length;_+=6){let v=o[_+0],E=o[_+2],L=o[_+4],R=Math.max(v,E,L),w=Math.min(v,E,L);R>.9&&w<.1&&(v<.2&&(o[_+0]+=1),E<.2&&(o[_+2]+=1),L<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function m(_,v){let E=_*3;v.x=e[E+0],v.y=e[E+1],v.z=e[E+2]}function x(){let _=new P,v=new P,E=new P,L=new P,R=new Ge,w=new Ge,C=new Ge;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),R.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),L.copy(_).add(v).add(E).divideScalar(3);let I=u(L);g(R,b+0,_,I),g(w,b+2,v,I),g(C,b+4,E,I)}}function g(_,v,E,L){L<0&&_.x===1&&(o[v]=_.x-1),E.x===0&&E.z===0&&(o[v]=L/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zs=new P,$s=new P,wo=new P,Js=new En,Xi=class extends Bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(sr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},m=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:g,b:u,c:p}=Js;if(g.fromBufferAttribute(a,c[0]),u.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Js.getNormal(wo),f[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[1]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let v=(_+1)%3,E=f[_],L=f[v],R=Js[h[_]],w=Js[h[v]],C=`${E}_${L}`,M=`${L}_${E}`;M in d&&d[M]?(wo.dot(d[M].normal)<=r&&(m.push(R.x,R.y,R.z),m.push(w.x,w.y,w.z)),d[M]=null):C in d||(d[C]={index0:c[_],index1:c[v],normal:wo.clone()})}}for(let x in d)if(d[x]){let{index0:g,index1:u}=d[x];Zs.fromBufferAttribute(a,g),$s.fromBufferAttribute(a,u),m.push(Zs.x,Zs.y,Zs.z),m.push($s.x,$s.y,$s.z)}this.setAttribute("position",new ut(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var ai=class i extends Na{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var we=class extends Rn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function js(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function p0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cl:r=e,a=2*t-n;break;case Il:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cl:o=e,l=2*n-t;break;case Il:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),g=x*x,u=g*x,p=-d*u+2*d*g-d*x,_=(1+d)*u+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-m)*u+(1.5+m)*g+.5*x,E=m*u-m*g;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+_*o[c+L]+v*o[l+L]+E*o[f+L];return r}},Fa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},ka=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case Jr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&p0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,m=f+n;for(let x=0;x!==n;++x){let g=t[f+x];if(g!==t[d+x]||g!==t[m+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=ma;var li=class extends tn{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=rr;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends tn{};Ha.prototype.ValueTypeName="color";var za=class extends tn{};za.prototype.ValueTypeName="number";var Ga=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tr=class extends tn{InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends tn{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=rr;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends tn{};Va.prototype.ValueTypeName="vector";var Wa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},m0=new Wa,Xa=class{constructor(e){this.manager=e!==void 0?e:m0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Co=new pt,Cc=new P,Ic=new P,Ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Cc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cc),Ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ic),t.updateMatrixWorld(),Co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ka=class extends Ya{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Ka}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ms=class extends Rr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var sl="\\[\\]\\.:\\/",g0=new RegExp("["+sl+"]","g"),rl="[^"+sl+"]",x0="[^"+sl.replace("\\.","")+"]",y0=/((?:WC+[\/:])*)/.source.replace("WC",rl),_0=/(WCOD+)?/.source.replace("WCOD",x0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rl),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rl),b0=new RegExp("^"+y0+_0+E0+v0+"$"),S0=["material","materials","bones","map"],qa=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(e){let t=b0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=qa;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q0=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);var Ir=class{constructor(){O(this,"ctx",null);O(this,"soundEnabled",!0);O(this,"musicEnabled",!0);O(this,"voiceEnabled",!0);O(this,"musicTimer",null);O(this,"noteIdx",0);O(this,"melody",[523.25,659.25,783.99,1046.5,987.77,783.99,659.25,587.33,659.25,783.99,880,1046.5,783.99,659.25,587.33,523.25])}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.syncMusicLoop()}syncMusicLoop(){this.musicEnabled&&this.ctx?this.musicTimer===null&&(this.musicTimer=window.setInterval(()=>{if(!this.musicEnabled||!this.ctx||this.ctx.state!=="running")return;let e=this.melody[this.noteIdx%this.melody.length];this.noteIdx++,this.playCelestaNote(e,.04,2),this.noteIdx%4===1&&this.playCelestaNote(e*.5,.03,2.6)},1550)):this.musicTimer!==null&&(clearInterval(this.musicTimer),this.musicTimer=null)}playCelestaNote(e,t,n){if(!this.ctx)return;let s=this.ctx.currentTime,r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(e,s),o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(t,s+.04),o.gain.exponentialRampToValueAtTime(1e-4,s+n),r.connect(o),o.connect(this.ctx.destination),r.start(s),r.stop(s+n+.05)}playBlockSound(e,t){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let n=this.ctx.currentTime,s=t==="step"?.05:.16;if(e==="lego"){for(let[l,c]of[[0,t==="break"?1850:2450],[.03,t==="break"?1400:3300]]){let h=this.ctx.createOscillator(),f=this.ctx.createGain();h.type="triangle",h.frequency.setValueAtTime(c,n+l),h.frequency.exponentialRampToValueAtTime(c*.7,n+l+.035),f.gain.setValueAtTime(s,n+l),f.gain.exponentialRampToValueAtTime(.001,n+l+.04),h.connect(f),f.connect(this.ctx.destination),h.start(n+l),h.stop(n+l+.045)}return}if(e==="slime"){this.playCloudBounce(s);return}if(e==="crystal"||e==="glass"){let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine";let h=t==="place"?1174.66:t==="break"?880:659.25;l.frequency.setValueAtTime(h,n),l.frequency.exponentialRampToValueAtTime(h*1.25,n+.11),c.gain.setValueAtTime(s*.85,n),c.gain.exponentialRampToValueAtTime(.001,n+.14),l.connect(c),c.connect(this.ctx.destination),l.start(n),l.stop(n+.15);return}let r=e==="wood"?240:e==="snow"||e==="sand"?380:e==="stone"?155:210,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(r*(t==="place"?1.25:.9),n),o.frequency.exponentialRampToValueAtTime(r*.55,n+.075),a.gain.setValueAtTime(s*.75,n),a.gain.exponentialRampToValueAtTime(.001,n+.085),o.connect(a),a.connect(this.ctx.destination),o.start(n),o.stop(n+.09)}playCloudBounce(e=.22){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(780,t+.24),s.gain.setValueAtTime(e,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.3)}playUnicornHarp(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[523.25,659.25,783.99,987.77,1174.66,1567.98].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";let a=e+s*.055;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.14,a),o.gain.exponentialRampToValueAtTime(.001,a+.42),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.45)})}playFrozenMagicChime(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[1046.5,1318.51,1567.98,2093].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";let a=e+s*.045;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.13,a),o.gain.exponentialRampToValueAtTime(.001,a+.5),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.52)})}playRoyalFanfare(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.51].forEach((n,s)=>{if(!this.ctx)return;let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine";let a=e+s*.085;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.18,a),o.gain.exponentialRampToValueAtTime(.001,a+.52),r.connect(o),o.connect(this.ctx.destination),r.start(a),r.stop(a+.55)})}playThunderSmash(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(38,e+.42),n.gain.setValueAtTime(.28,e),n.gain.exponentialRampToValueAtTime(.001,e+.45),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.46)}playPortalWhoosh(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;[392,523.25,659.25,783.99,1046.5].forEach((t,n)=>{if(!this.ctx)return;let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine";let o=e+n*.055;s.frequency.setValueAtTime(t,o),s.frequency.exponentialRampToValueAtTime(t*1.35,o+.34),r.gain.setValueAtTime(.13,o),r.gain.exponentialRampToValueAtTime(.001,o+.38),s.connect(r),r.connect(this.ctx.destination),s.start(o),s.stop(o+.4)})}playBunnyHop(){if(!this.soundEnabled||(this.unlock(),!this.ctx))return;let e=this.ctx.currentTime;for(let[t,n,s]of[[0,440,740],[.13,554.37,987.77],[.27,1046.5,1318.5]]){let r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,e+t),r.frequency.exponentialRampToValueAtTime(s,e+t+.12),o.gain.setValueAtTime(.16,e+t),o.gain.exponentialRampToValueAtTime(.001,e+t+.18),r.connect(o),o.connect(this.ctx.destination),r.start(e+t),r.stop(e+t+.2)}}speak(e){if(!(!this.voiceEnabled||!this.soundEnabled)&&!(typeof window>"u"||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(e);t.lang="en-GB",t.rate=1.02,t.pitch=1.18,t.volume=.9,window.speechSynthesis.speak(t)}catch{}}};var y={GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,COBBLESTONE:4,STONE_BRICK:5,OAK_LOG_SIDE:6,OAK_LOG_TOP:7,OAK_PLANKS:8,LEAVES:9,SAND:10,WATER:11,GLASS:12,BRICK:13,GOLD:14,DIAMOND:15,EMERALD_SAFE:16,LAVA:17,SLIME:18,GLOWSTONE:19,BOOKSHELF:20,TNT_SIDE:21,TNT_TOP:22,PITCH_LIGHT:23,PITCH_DARK:24,PITCH_LINE:25,GOAL_NET:26,LEEDS_WHITE:27,LEEDS_BLUE:28,LEEDS_YELLOW:29,LEEDS_CREST:30,HARVEY_9:31,LEGO_RED_TOP:32,LEGO_RED_SIDE:33,LEGO_BLUE_TOP:34,LEGO_BLUE_SIDE:35,LEGO_YELLOW_TOP:36,LEGO_YELLOW_SIDE:37,LEGO_GREEN_TOP:38,LEGO_GREEN_SIDE:39,LEGO_ORANGE_TOP:40,LEGO_ORANGE_SIDE:41,LEGO_WHITE_TOP:42,LEGO_WHITE_SIDE:43,LEGO_PURPLE_TOP:44,LEGO_PURPLE_SIDE:45,BEDROCK:46,FLOWER_GRASS_TOP:47,PEARL_MARBLE:48,CASTLE_PINK_BRICK:49,ROSE_QUARTZ:50,LAVENDER_BLOCK:51,MAGENTA_SPIRE:52,ROYAL_CARPET:53,ROSIE_CROWN:54,PINK_GLASS:55,SNOW_GRASS_SIDE:56,PURE_SNOW:57,PACKED_ICE:58,FROZEN_CRYSTAL_ICE:59,AURORA_GLOW:60,FROST_BRICK:61,SNOWMAN_FACE:62,BIRCH_SIDE:63,BIRCH_TOP:64,CHERRY_BLOSSOM:65,CLOUD_BOUNCE:66,RAINBOW_PRISM:67,BRICK_PINK_TOP:68,BRICK_PINK_SIDE:69,BRICK_SKY_TOP:70,BRICK_SKY_SIDE:71,BRICK_MINT_TOP:72,BRICK_MINT_SIDE:73,PORTAL_ROSIE:74,PORTAL_HARVEY:75,DEEPSLATE:76,OBSIDIAN:77,COAL_ORE:78,DEEP_GOLD_ORE:79,EMERALD_ORE:80,DEEP_DIAMOND_ORE:81,DINO_FOSSIL:82,IRON_ORE:83,CANDY_CANE:84,PINE_NEEDLES:85,XMAS_PRESENT:86,PORTAL_XMAS:87},nt={0:{id:0,name:"Air",category:"nature",sound:"grass",solid:!1,opaque:!1,breakable:!1,inInventory:!1,tiles:[0,0,0]},1:{id:1,name:"Grass Block",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.GRASS_TOP,y.GRASS_SIDE,y.DIRT]},2:{id:2,name:"Dirt",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.DIRT,y.DIRT,y.DIRT]},3:{id:3,name:"Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.STONE,y.STONE,y.STONE]},4:{id:4,name:"Cobblestone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.COBBLESTONE,y.COBBLESTONE,y.COBBLESTONE]},5:{id:5,name:"Castle Stone",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.STONE_BRICK,y.STONE_BRICK,y.STONE_BRICK]},6:{id:6,name:"Oak Wood",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.OAK_LOG_TOP,y.OAK_LOG_SIDE,y.OAK_LOG_TOP]},7:{id:7,name:"Wood Planks",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.OAK_PLANKS,y.OAK_PLANKS,y.OAK_PLANKS]},8:{id:8,name:"Tree Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEAVES,y.LEAVES,y.LEAVES]},9:{id:9,name:"Sand",category:"nature",sound:"sand",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.SAND,y.SAND,y.SAND]},10:{id:10,name:"Water",category:"nature",sound:"slime",solid:!1,opaque:!1,translucent:!0,breakable:!0,inInventory:!0,tiles:[y.WATER,y.WATER,y.WATER]},11:{id:11,name:"Glass Window",category:"nature",sound:"glass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[y.GLASS,y.GLASS,y.GLASS]},12:{id:12,name:"Red Brick",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.BRICK,y.BRICK,y.BRICK]},13:{id:13,name:"Gold Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.GOLD,y.GOLD,y.GOLD]},14:{id:14,name:"Diamond Block",category:"action",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.DIAMOND,y.DIAMOND,y.DIAMOND]},15:{id:15,name:"Safe Pad",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.EMERALD_SAFE,y.EMERALD_SAFE,y.EMERALD_SAFE]},16:{id:16,name:"Flowing Lava",category:"action",sound:"slime",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.LAVA,y.LAVA,y.LAVA]},17:{id:17,name:"Super Bounce Slime",category:"action",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[y.SLIME,y.SLIME,y.SLIME]},18:{id:18,name:"Floodlight Glow",category:"action",sound:"glass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.GLOWSTONE,y.GLOWSTONE,y.GLOWSTONE]},19:{id:19,name:"Bookshelf",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.OAK_PLANKS,y.BOOKSHELF,y.OAK_PLANKS]},20:{id:20,name:"Firework Popper TNT",category:"action",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.TNT_TOP,y.TNT_SIDE,y.TNT_TOP]},21:{id:21,name:"Elland Road Turf",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PITCH_LIGHT,y.GRASS_SIDE,y.DIRT]},22:{id:22,name:"Dark Pitch Stripe",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PITCH_DARK,y.GRASS_SIDE,y.DIRT]},23:{id:23,name:"Pitch White Line",category:"football",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PITCH_LINE,y.GRASS_SIDE,y.DIRT]},24:{id:24,name:"Goal Net",category:"football",sound:"grass",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[y.GOAL_NET,y.GOAL_NET,y.GOAL_NET]},25:{id:25,name:"Leeds White",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_WHITE,y.LEEDS_WHITE,y.LEEDS_WHITE]},26:{id:26,name:"Leeds Royal Blue",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_BLUE,y.LEEDS_BLUE,y.LEEDS_BLUE]},27:{id:27,name:"Leeds Gold Yellow",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_YELLOW,y.LEEDS_YELLOW,y.LEEDS_YELLOW]},28:{id:28,name:"Leeds Crest Block",category:"football",sound:"stone",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LEEDS_YELLOW,y.LEEDS_CREST,y.LEEDS_BLUE]},29:{id:29,name:"Harvey #9 Block",category:"football",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.GOLD,y.HARVEY_9,y.GOLD]},30:{id:30,name:"Red LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:14886425,breakable:!0,inInventory:!0,tiles:[y.LEGO_RED_TOP,y.LEGO_RED_SIDE,y.LEGO_RED_SIDE]},31:{id:31,name:"Blue LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:22440,breakable:!0,inInventory:!0,tiles:[y.LEGO_BLUE_TOP,y.LEGO_BLUE_SIDE,y.LEGO_BLUE_SIDE]},32:{id:32,name:"Yellow LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16240919,breakable:!0,inInventory:!0,tiles:[y.LEGO_YELLOW_TOP,y.LEGO_YELLOW_SIDE,y.LEGO_YELLOW_SIDE]},33:{id:33,name:"Green LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:2664261,breakable:!0,inInventory:!0,tiles:[y.LEGO_GREEN_TOP,y.LEGO_GREEN_SIDE,y.LEGO_GREEN_SIDE]},34:{id:34,name:"Orange LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16743168,breakable:!0,inInventory:!0,tiles:[y.LEGO_ORANGE_TOP,y.LEGO_ORANGE_SIDE,y.LEGO_ORANGE_SIDE]},35:{id:35,name:"White LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16054009,breakable:!0,inInventory:!0,tiles:[y.LEGO_WHITE_TOP,y.LEGO_WHITE_SIDE,y.LEGO_WHITE_SIDE]},36:{id:36,name:"Purple LEGO Brick",category:"lego",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:9125375,breakable:!0,inInventory:!0,tiles:[y.LEGO_PURPLE_TOP,y.LEGO_PURPLE_SIDE,y.LEGO_PURPLE_SIDE]},37:{id:37,name:"Bedrock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!1,inInventory:!1,tiles:[y.BEDROCK,y.BEDROCK,y.BEDROCK]},38:{id:38,name:"Flower Meadow",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.FLOWER_GRASS_TOP,y.GRASS_SIDE,y.DIRT]},39:{id:39,name:"Palace White Pearl",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PEARL_MARBLE,y.PEARL_MARBLE,y.PEARL_MARBLE]},40:{id:40,name:"Pink Castle Bricks",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.CASTLE_PINK_BRICK,y.CASTLE_PINK_BRICK,y.CASTLE_PINK_BRICK]},41:{id:41,name:"Rose Pink Crystal",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.ROSE_QUARTZ,y.ROSE_QUARTZ,y.ROSE_QUARTZ]},42:{id:42,name:"Royal Lavender",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.LAVENDER_BLOCK,y.LAVENDER_BLOCK,y.LAVENDER_BLOCK]},43:{id:43,name:"Princess Roof Tile",category:"castle",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.MAGENTA_SPIRE,y.MAGENTA_SPIRE,y.MAGENTA_SPIRE]},44:{id:44,name:"Royal Velvet Carpet",category:"castle",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.ROYAL_CARPET,y.ROYAL_CARPET,y.ROYAL_CARPET]},45:{id:45,name:"Princess Rosie Block",category:"castle",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.GOLD,y.ROSIE_CROWN,y.GOLD]},46:{id:46,name:"Crystal Pink Window",category:"castle",sound:"crystal",solid:!0,opaque:!1,cutout:!0,breakable:!0,inInventory:!0,tiles:[y.PINK_GLASS,y.PINK_GLASS,y.PINK_GLASS]},47:{id:47,name:"Snowy Meadow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PURE_SNOW,y.SNOW_GRASS_SIDE,y.DIRT]},48:{id:48,name:"Sparkling Snow",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PURE_SNOW,y.PURE_SNOW,y.PURE_SNOW]},49:{id:49,name:"Glacier Blue Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PACKED_ICE,y.PACKED_ICE,y.PACKED_ICE]},50:{id:50,name:"Frozen Palace Ice",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.FROZEN_CRYSTAL_ICE,y.FROZEN_CRYSTAL_ICE,y.FROZEN_CRYSTAL_ICE]},51:{id:51,name:"Aurora Starlight",category:"frozen",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.AURORA_GLOW,y.AURORA_GLOW,y.AURORA_GLOW]},52:{id:52,name:"Ice Castle Bricks",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.FROST_BRICK,y.FROST_BRICK,y.FROST_BRICK]},53:{id:53,name:"Snowman Buddy Head",category:"frozen",sound:"snow",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.PURE_SNOW,y.SNOWMAN_FACE,y.PURE_SNOW]},54:{id:54,name:"White Fairy Tree",category:"nature",sound:"wood",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.BIRCH_TOP,y.BIRCH_SIDE,y.BIRCH_TOP]},55:{id:55,name:"Pink Blossom Leaves",category:"nature",sound:"grass",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.CHERRY_BLOSSOM,y.CHERRY_BLOSSOM,y.CHERRY_BLOSSOM]},56:{id:56,name:"Pink Bounce Cloud!",category:"rainbow",sound:"slime",solid:!0,opaque:!0,bounce:15.6,breakable:!0,inInventory:!0,tiles:[y.CLOUD_BOUNCE,y.CLOUD_BOUNCE,y.CLOUD_BOUNCE]},57:{id:57,name:"Magic Rainbow Block",category:"rainbow",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.RAINBOW_PRISM,y.RAINBOW_PRISM,y.RAINBOW_PRISM]},58:{id:58,name:"Pink Princess Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:16737971,breakable:!0,inInventory:!0,tiles:[y.BRICK_PINK_TOP,y.BRICK_PINK_SIDE,y.BRICK_PINK_SIDE]},59:{id:59,name:"Sky Unicorn Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:6080767,breakable:!0,inInventory:!0,tiles:[y.BRICK_SKY_TOP,y.BRICK_SKY_SIDE,y.BRICK_SKY_SIDE]},60:{id:60,name:"Mint Fairy Brick",category:"rainbow",sound:"lego",solid:!0,opaque:!0,isLego:!0,studColor:5170845,breakable:!0,inInventory:!0,tiles:[y.BRICK_MINT_TOP,y.BRICK_MINT_SIDE,y.BRICK_MINT_SIDE]},61:{id:61,name:"Rosie's Kingdom Portal",category:"castle",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[y.PORTAL_ROSIE,y.PORTAL_ROSIE,y.PORTAL_ROSIE]},62:{id:62,name:"Harvey's World Portal",category:"football",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[y.PORTAL_HARVEY,y.PORTAL_HARVEY,y.PORTAL_HARVEY]},63:{id:63,name:"Deep Slate Rock",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[y.DEEPSLATE,y.DEEPSLATE,y.DEEPSLATE]},64:{id:64,name:"Volcanic Obsidian",category:"action",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!0,inInventory:!0,tiles:[y.OBSIDIAN,y.OBSIDIAN,y.OBSIDIAN]},65:{id:65,name:"Coal Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"coal",inInventory:!0,tiles:[y.COAL_ORE,y.COAL_ORE,y.COAL_ORE]},66:{id:66,name:"Raw Gold Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"goldOre",inInventory:!0,tiles:[y.DEEP_GOLD_ORE,y.DEEP_GOLD_ORE,y.DEEP_GOLD_ORE]},67:{id:67,name:"Emerald Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:2,oreDrop:"emeraldGem",inInventory:!0,tiles:[y.EMERALD_ORE,y.EMERALD_ORE,y.EMERALD_ORE]},68:{id:68,name:"Diamond Gem Ore",category:"action",sound:"crystal",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:3,oreDrop:"diamondGem",inInventory:!0,tiles:[y.DEEP_DIAMOND_ORE,y.DEEP_DIAMOND_ORE,y.DEEP_DIAMOND_ORE]},69:{id:69,name:"Ancient Dino Fossil",category:"action",sound:"stone",solid:!0,opaque:!0,emissive:!0,breakable:!0,requiresDiamondPickaxe:!0,oreStars:4,oreDrop:"dinoFossil",inInventory:!0,tiles:[y.DINO_FOSSIL,y.DINO_FOSSIL,y.DINO_FOSSIL]},70:{id:70,name:"Raw Iron Ore",category:"nature",sound:"stone",solid:!0,opaque:!0,breakable:!0,requiresDiamondPickaxe:!1,oreStars:1,oreDrop:"ironOre",inInventory:!0,tiles:[y.IRON_ORE,y.IRON_ORE,y.IRON_ORE]},71:{id:71,name:"Candy Cane Stripe",category:"frozen",sound:"crystal",solid:!0,opaque:!0,breakable:!0,inInventory:!0,tiles:[y.CANDY_CANE,y.CANDY_CANE,y.CANDY_CANE]},72:{id:72,name:"Christmas Tree Lights",category:"frozen",sound:"grass",solid:!0,opaque:!0,emissive:!0,breakable:!0,inInventory:!0,tiles:[y.PINE_NEEDLES,y.PINE_NEEDLES,y.PINE_NEEDLES]},73:{id:73,name:"Christmas Present!",category:"action",sound:"wood",solid:!0,opaque:!0,emissive:!0,breakable:!0,oreStars:3,oreDrop:"xmasPresent",inInventory:!0,tiles:[y.XMAS_PRESENT,y.XMAS_PRESENT,y.XMAS_PRESENT]},74:{id:74,name:"Secret Christmas Portal",category:"frozen",sound:"crystal",solid:!1,opaque:!1,translucent:!0,emissive:!0,breakable:!1,inInventory:!1,tiles:[y.PORTAL_XMAS,y.PORTAL_XMAS,y.PORTAL_XMAS]}};var eh=[40,50,57,58,59,45,56,55,13];function th(i){return Object.values(nt).filter(e=>e.inInventory&&e.category===i)}var Dt=8,xs=11,Zi=16;function M0(i){return function(){let e=i+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Lr(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,Math.round((t>>16&255)*e))),s=Math.min(255,Math.max(0,Math.round((t>>8&255)*e))),r=Math.min(255,Math.max(0,Math.round((t&255)*e)));return`rgb(${n},${s},${r})`}function nh(){let i=document.createElement("canvas");i.width=Dt*Zi,i.height=xs*Zi;let e=i.getContext("2d");e.imageSmoothingEnabled=!1;let t=M0(20261225),n=g=>{let u=g%Dt,p=Math.floor(g/Dt);return[u*Zi,p*Zi]},s=(g,u)=>{let[p,_]=n(g);for(let v=0;v<Zi;v++)for(let E=0;E<Zi;E++)e.fillStyle=u[Math.floor(t()*u.length)],e.fillRect(p+E,_+v,1,1)},r=(g,u,p,_,v=1,E=1)=>{let[L,R]=n(g);e.fillStyle=_,e.fillRect(L+u,R+p,v,E)},o=(g,u,p,_)=>{s(g,[u,Lr(u,1.06),Lr(u,.94)]),r(g,0,0,p,16,1),r(g,0,0,p,1,16),r(g,0,15,_,16,1),r(g,15,0,_,1,16),r(g,2,2,p,4,2),r(g,2,4,p,2,2)};s(y.GRASS_TOP,["#59a83c","#63b543","#4f9934","#6ec24c","#55a138"]),s(y.DIRT,["#866043","#79553a","#946b4b","#6d4c33","#8c6547"]),s(y.GRASS_SIDE,["#866043","#79553a","#946b4b","#6d4c33"]);let a=[3,4,3,5,4,2,3,4,5,3,2,4,3,5,3,3];for(let g=0;g<16;g++){let u=a[g];for(let p=0;p<u;p++)r(y.GRASS_SIDE,g,p,p===u-1?"#45872d":"#63b844")}s(y.STONE,["#7d7d7d","#868686","#737373","#8f8f8f","#6d6d6d"]),s(y.COBBLESTONE,["#6a6a6a","#7c7c7c","#585858","#8a8a8a"]);for(let[g,u,p,_]of[[1,1,5,4],[7,1,4,3],[12,1,3,5],[1,6,4,4],[6,5,5,5],[12,7,3,4],[1,11,6,4],[8,11,7,4]])r(y.COBBLESTONE,g,u,"#929292",p,1),r(y.COBBLESTONE,g,u+_-1,"#4b4b4b",p,1),r(y.COBBLESTONE,g-1,u,"#454545",1,_);s(y.STONE_BRICK,["#7b7b7b","#848484","#757575"]),r(y.STONE_BRICK,0,0,"#969696",16,1),r(y.STONE_BRICK,0,7,"#525252",16,1),r(y.STONE_BRICK,0,8,"#969696",16,1),r(y.STONE_BRICK,0,15,"#525252",16,1),r(y.STONE_BRICK,7,0,"#525252",1,8),r(y.STONE_BRICK,15,8,"#525252",1,8),s(y.OAK_LOG_SIDE,["#665033","#57432a","#735b3b","#4d3b24"]);for(let g=1;g<16;g+=3)r(y.OAK_LOG_SIDE,g,0,"#473620",1,16);s(y.OAK_LOG_TOP,["#b5945f","#a68653","#c2a069"]),r(y.OAK_LOG_TOP,0,0,"#614c30",16,2),r(y.OAK_LOG_TOP,0,14,"#614c30",16,2),r(y.OAK_LOG_TOP,0,0,"#614c30",2,16),r(y.OAK_LOG_TOP,14,0,"#614c30",2,16),s(y.OAK_PLANKS,["#b8945f","#ad8a55","#c49f68","#a3814e"]);for(let g of[3,7,11,15])r(y.OAK_PLANKS,0,g,"#7d623b",16,1);s(y.LEAVES,["#3c8527","#499c30","#2f6e1d","#54ad39","#347821"]),s(y.SAND,["#dfd39c","#e8dca6","#d4c78e","#eee3b0"]),s(y.WATER,["#2f89e8","#3e9bfa","#2678d4","#56adff"]);for(let g=2;g<16;g+=4)r(y.WATER,g*3%10,g,"#99ceff",5,1);{let[g,u]=n(y.GLASS);e.clearRect(g,u,16,16),r(y.GLASS,0,0,"#d8f3ff",16,1),r(y.GLASS,0,15,"#9ad1ea",16,1),r(y.GLASS,0,0,"#d8f3ff",1,16),r(y.GLASS,15,0,"#9ad1ea",1,16),r(y.GLASS,3,3,"#ffffff",2,1)}s(y.BRICK,["#9e493b","#ad5344","#8f4033"]);for(let g of[3,7,11,15])r(y.BRICK,0,g,"#cbbfb3",16,1);o(y.GOLD,"#f7c622","#fff08a","#c28f08"),o(y.DIAMOND,"#4eedd9","#b8fff6","#22a898"),o(y.EMERALD_SAFE,"#23d160","#9effbe","#128a3c"),r(y.EMERALD_SAFE,6,4,"#ffffff",4,8),r(y.EMERALD_SAFE,4,6,"#ffffff",8,4),s(y.LAVA,["#ff5500","#ff7700","#e63900","#ffaa00","#ffcc22"]),r(y.LAVA,2,3,"#ffee55",5,2),r(y.LAVA,9,10,"#ffee55",4,3),s(y.SLIME,["#68d84b","#77e858","#5cc740"]),r(y.SLIME,0,0,"#9dff85",16,2),r(y.SLIME,3,3,"#48b02e",10,10),r(y.SLIME,5,5,"#8eff73",6,6),s(y.GLOWSTONE,["#ffe57f","#ffd54f","#fff8c9","#f0ad28"]),r(y.GLOWSTONE,4,4,"#ffffff",8,8),s(y.BOOKSHELF,["#b8945f","#ad8a55"]),r(y.BOOKSHELF,1,2,"#3d2c19",14,5),r(y.BOOKSHELF,1,9,"#3d2c19",14,5);let l=["#d93829","#266dd3","#f2c12e","#2ea84e","#9b4dca","#e87a24"];for(let g=2;g<14;g+=2)r(y.BOOKSHELF,g,3,l[g*3%l.length],2,4),r(y.BOOKSHELF,g,10,l[(g*5+1)%l.length],2,4);s(y.TNT_SIDE,["#d93426","#c72a1c"]),r(y.TNT_SIDE,0,5,"#f2f2f2",16,6),r(y.TNT_SIDE,3,6,"#111111",10,4),s(y.TNT_TOP,["#a8281d","#8c2017","#c73224"]),r(y.TNT_TOP,6,6,"#f0f0f0",4,4),s(y.PITCH_LIGHT,["#47b839","#50c441","#42ad34"]),s(y.PITCH_DARK,["#37992b","#3ea632","#318c26"]),s(y.PITCH_LINE,["#f4f7f5","#ffffff","#e8ede9"]);{let[g,u]=n(y.GOAL_NET);e.clearRect(g,u,16,16);for(let p=0;p<16;p+=4)r(y.GOAL_NET,p,0,"#f4f6f9",1,16),r(y.GOAL_NET,0,p,"#f4f6f9",16,1)}o(y.LEEDS_WHITE,"#f5f7fa","#ffffff","#cfd8e3"),o(y.LEEDS_BLUE,"#1D428A","#3965bd","#112959"),o(y.LEEDS_YELLOW,"#FFCD00","#ffe566","#cc9f00"),s(y.LEEDS_CREST,["#1D428A","#183978"]),r(y.LEEDS_CREST,0,0,"#FFCD00",16,2),r(y.LEEDS_CREST,0,14,"#FFCD00",16,2),r(y.LEEDS_CREST,0,0,"#FFCD00",2,16),r(y.LEEDS_CREST,14,0,"#FFCD00",2,16),r(y.LEEDS_CREST,5,4,"#ffffff",6,8),r(y.LEEDS_CREST,6,6,"#FFCD00",4,4),s(y.HARVEY_9,["#ffffff","#f3f6fb"]),r(y.HARVEY_9,0,0,"#1D428A",16,2),r(y.HARVEY_9,0,2,"#FFCD00",16,1),r(y.HARVEY_9,0,14,"#1D428A",16,2),r(y.HARVEY_9,5,4,"#1D428A",6,2),r(y.HARVEY_9,5,4,"#1D428A",2,5),r(y.HARVEY_9,9,4,"#1D428A",2,9),r(y.HARVEY_9,5,8,"#1D428A",6,2),r(y.HARVEY_9,5,11,"#1D428A",6,2),s(y.BEDROCK,["#333333","#4a4a4a","#222222","#5c5c5c"]),s(y.FLOWER_GRASS_TOP,["#5ec449","#67cf51","#54b840","#73db5c"]),r(y.FLOWER_GRASS_TOP,3,4,"#ff7eb9",2,2),r(y.FLOWER_GRASS_TOP,11,10,"#fff066",2,2),r(y.FLOWER_GRASS_TOP,9,3,"#ffffff",1,1),o(y.PEARL_MARBLE,"#f7f4fa","#ffffff","#dcd3e6"),s(y.CASTLE_PINK_BRICK,["#f788be","#ff99ca","#eb78b0"]);for(let g of[3,7,11,15])r(y.CASTLE_PINK_BRICK,0,g,"#ffe6f2",16,1);r(y.CASTLE_PINK_BRICK,7,0,"#ffe6f2",1,4),r(y.CASTLE_PINK_BRICK,3,4,"#ffe6f2",1,4),r(y.CASTLE_PINK_BRICK,11,4,"#ffe6f2",1,4),r(y.CASTLE_PINK_BRICK,7,8,"#ffe6f2",1,4),o(y.ROSE_QUARTZ,"#ffb3d9","#ffe6f3","#d97aa8"),o(y.LAVENDER_BLOCK,"#c490ff","#e5ccff","#8f59cc"),s(y.MAGENTA_SPIRE,["#d63384","#e34493","#c22574"]);for(let g=3;g<16;g+=4)r(y.MAGENTA_SPIRE,0,g,"#ff85c0",16,1);s(y.ROYAL_CARPET,["#d62865","#e0316e","#c4215a"]),r(y.ROYAL_CARPET,0,0,"#ffd43b",16,2),r(y.ROYAL_CARPET,0,14,"#ffd43b",16,2),s(y.ROSIE_CROWN,["#fff0f7","#ffe3f1"]),r(y.ROSIE_CROWN,0,0,"#ffd43b",16,2),r(y.ROSIE_CROWN,0,14,"#ffd43b",16,2),r(y.ROSIE_CROWN,0,0,"#ffd43b",2,16),r(y.ROSIE_CROWN,14,0,"#ffd43b",2,16),r(y.ROSIE_CROWN,4,4,"#ffb700",8,2),r(y.ROSIE_CROWN,7,2,"#ffb700",2,2),r(y.ROSIE_CROWN,5,7,"#d62872",2,6),r(y.ROSIE_CROWN,7,7,"#d62872",3,1),r(y.ROSIE_CROWN,10,8,"#d62872",1,2),r(y.ROSIE_CROWN,7,10,"#d62872",3,1),r(y.ROSIE_CROWN,9,11,"#d62872",2,2);{let[g,u]=n(y.PINK_GLASS);e.clearRect(g,u,16,16),r(y.PINK_GLASS,0,0,"#ffc2e2",16,2),r(y.PINK_GLASS,0,14,"#e68ab8",16,2),r(y.PINK_GLASS,0,0,"#ffc2e2",2,16),r(y.PINK_GLASS,14,0,"#e68ab8",2,16)}s(y.PURE_SNOW,["#f7fbff","#ffffff","#eaf4fc"]),s(y.SNOW_GRASS_SIDE,["#8c6547","#7d593e"]);for(let g=0;g<16;g++)for(let u=0;u<a[g];u++)r(y.SNOW_GRASS_SIDE,g,u,"#ffffff");o(y.PACKED_ICE,"#7cc6fe","#c9e9ff","#4da3e8"),o(y.FROZEN_CRYSTAL_ICE,"#9be8ff","#ffffff","#4cc3f7"),r(y.FROZEN_CRYSTAL_ICE,7,3,"#ffffff",2,10),r(y.FROZEN_CRYSTAL_ICE,3,7,"#ffffff",10,2);for(let g=0;g<16;g++){let u=g<4?"#69f0ae":g<8?"#40c4ff":g<12?"#b388ff":"#ff80ab";r(y.AURORA_GLOW,0,g,u,16,1)}s(y.FROST_BRICK,["#8bd3f7","#9ddcf9","#77c2eb"]);for(let g of[3,7,11,15])r(y.FROST_BRICK,0,g,"#e1f6ff",16,1);s(y.SNOWMAN_FACE,["#ffffff","#f2f9ff"]),r(y.SNOWMAN_FACE,4,4,"#222831",2,2),r(y.SNOWMAN_FACE,10,4,"#222831",2,2),r(y.SNOWMAN_FACE,7,7,"#ff7b00",4,2),r(y.SNOWMAN_FACE,4,11,"#222831",8,1),s(y.BIRCH_SIDE,["#f4f4f0","#eaeae4","#ffffff"]),r(y.BIRCH_SIDE,2,3,"#4a4a48",3,1),r(y.BIRCH_SIDE,10,8,"#4a4a48",4,1),s(y.BIRCH_TOP,["#d9c69e","#cfb98e"]),s(y.CHERRY_BLOSSOM,["#ff85c1","#ff9ece","#f26ca7","#ffb8dc"]),s(y.CLOUD_BOUNCE,["#ffbde6","#ffc9ec","#ffaadf"]),r(y.CLOUD_BOUNCE,4,5,"#ffffff",8,6);let c=["#ff4f79","#ff4f79","#ff9233","#ff9233","#ffe047","#ffe047","#4ee69d","#4ee69d","#4dc4ff","#4dc4ff","#8c66ff","#8c66ff","#e066ff","#e066ff","#ff85c1","#ff85c1"];for(let g=0;g<16;g++)r(y.RAINBOW_PRISM,0,g,c[g],16,1);s(y.PORTAL_ROSIE,["#d633ff","#ff66cc","#9933ff","#ffb3ff"]),r(y.PORTAL_ROSIE,4,4,"#ffffff",8,2),r(y.PORTAL_ROSIE,5,10,"#ffe066",6,2),s(y.PORTAL_HARVEY,["#1d62d9","#38b6ff","#ffcd00","#70d6ff"]),r(y.PORTAL_HARVEY,4,4,"#ffffff",8,2),r(y.PORTAL_HARVEY,5,10,"#ffcd00",6,2);let h=[[y.LEGO_RED_TOP,y.LEGO_RED_SIDE,"#e32619"],[y.LEGO_BLUE_TOP,y.LEGO_BLUE_SIDE,"#0057a8"],[y.LEGO_YELLOW_TOP,y.LEGO_YELLOW_SIDE,"#f7d117"],[y.LEGO_GREEN_TOP,y.LEGO_GREEN_SIDE,"#28a745"],[y.LEGO_ORANGE_TOP,y.LEGO_ORANGE_SIDE,"#ff7b00"],[y.LEGO_WHITE_TOP,y.LEGO_WHITE_SIDE,"#f0f3f7"],[y.LEGO_PURPLE_TOP,y.LEGO_PURPLE_SIDE,"#8b3dff"],[y.BRICK_PINK_TOP,y.BRICK_PINK_SIDE,"#ff66b3"],[y.BRICK_SKY_TOP,y.BRICK_SKY_SIDE,"#5cc8ff"],[y.BRICK_MINT_TOP,y.BRICK_MINT_SIDE,"#4ee69d"]];for(let[g,u,p]of h){let _=Lr(p,1.22),v=Lr(p,.76);r(u,0,0,p,16,16),r(u,0,0,_,16,1),r(u,0,0,_,1,16),r(u,0,15,v,16,1),r(u,15,0,v,1,16),r(u,2,2,_,1,11),r(g,0,0,p,16,16),r(g,0,0,_,16,1),r(g,0,15,v,16,1);for(let E of[2,10])for(let L of[2,10])r(g,E,L,_,4,1),r(g,E,L+1,p,4,2),r(g,E,L+3,v,4,1)}let f=g=>{s(g,["#323741","#292d36","#3c424f","#23262e"]);for(let u of[3,7,11,15])r(g,0,u,"#1d2027",16,1),r(g,u*3%11,u-1,"#484f5e",5,1)};f(y.DEEPSLATE),s(y.OBSIDIAN,["#161024","#211636","#100b1c","#2c1d47"]);for(let[g,u]of[[2,3],[9,2],[5,8],[12,10],[3,13],[10,14]])r(y.OBSIDIAN,g,u,"#4e3180",3,1),r(y.OBSIDIAN,g+1,u+1,"#6c46ab",1,1);let d=(g,u,p,_)=>{f(g);for(let[v,E]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(g,v,E,u,3,3),r(g,v,E,p,2,1),r(g,v+2,E+2,_,1,1)};d(y.COAL_ORE,"#15171c","#2c3038","#090a0c"),d(y.DEEP_GOLD_ORE,"#f5b800","#fff28c","#b57b00"),d(y.EMERALD_ORE,"#17dd62","#82ffad","#0b8f3c"),d(y.DEEP_DIAMOND_ORE,"#4eedd9","#bdfff6","#199e8d"),f(y.DINO_FOSSIL),r(y.DINO_FOSSIL,7,1,"#f4eedc",2,14);for(let g of[3,7,11])r(y.DINO_FOSSIL,2,g,"#f4eedc",12,2),r(y.DINO_FOSSIL,3,g,"#ffffff",10,1),r(y.DINO_FOSSIL,2,g+2,"#cfc4a9",2,1),r(y.DINO_FOSSIL,12,g+2,"#cfc4a9",2,1);s(y.IRON_ORE,["#7d7d7d","#868686","#737373","#8f8f8f"]);for(let[g,u]of[[2,2],[10,3],[6,7],[2,11],[10,11]])r(y.IRON_ORE,g,u,"#d8af93",3,3),r(y.IRON_ORE,g,u,"#f7decb",2,1),r(y.IRON_ORE,g+2,u+2,"#996d51",1,1);for(let g=0;g<16;g++)for(let u=0;u<16;u++){let p=(u+g)%8,_=p<4?p===0?"#f0f5fa":"#ffffff":p===4?"#ff3b47":"#d91925";r(y.CANDY_CANE,u,g,_)}s(y.PINE_NEEDLES,["#144d29","#1c6336","#0f3b1f","#227540"]);for(let[g,u,p]of[[3,3,"#ff2a38"],[11,4,"#ffe600"],[7,8,"#4eedd9"],[3,12,"#ffe600"],[12,11,"#ff5cb8"]])r(y.PINE_NEEDLES,g,u,p,2,2),r(y.PINE_NEEDLES,g,u,"#ffffff",1,1);s(y.XMAS_PRESENT,["#d91e2a","#c41622","#e82c38"]),r(y.XMAS_PRESENT,6,0,"#ffd700",4,16),r(y.XMAS_PRESENT,0,6,"#ffd700",16,4),r(y.XMAS_PRESENT,7,0,"#fff49c",2,16),r(y.XMAS_PRESENT,0,7,"#fff49c",16,2),r(y.XMAS_PRESENT,5,5,"#ffae00",6,6),r(y.XMAS_PRESENT,6,6,"#fff8bf",4,4),s(y.PORTAL_XMAS,["#16823e","#d91e2a","#1fa650","#ff3b47","#ffd700"]);for(let[g,u]of[[3,3],[11,4],[7,8],[4,12],[11,12]])r(y.PORTAL_XMAS,g,u,"#fff8bf",2,2);let m=new Kt(i);m.magFilter=Mt,m.minFilter=Mt,m.colorSpace=ft,m.generateMipmaps=!1,m.needsUpdate=!0;let x=new Map;for(let g of Object.values(nt))g.inInventory&&x.set(g.id,T0(i,g.tiles,!!g.isLego));return{atlasCanvas:i,texture:m,iconDataUrls:x}}function T0(i,e,t){let s=document.createElement("canvas");s.width=64,s.height=64;let r=s.getContext("2d");r.imageSmoothingEnabled=!1;let o=(h,f)=>{let d=document.createElement("canvas");d.width=16,d.height=16;let m=d.getContext("2d");m.imageSmoothingEnabled=!1;let x=h%Dt*16,g=Math.floor(h/Dt)*16;return m.drawImage(i,x,g,16,16,0,0,16,16),f<1&&(m.fillStyle=`rgba(0,0,0,${1-f})`,m.globalCompositeOperation="source-atop",m.fillRect(0,0,16,16)),d},a=o(e[0],1),l=o(e[1],.82),c=o(e[1],.65);if(r.save(),r.translate(32,10),r.transform(1.4,.7,-1.4,.7,0,0),r.drawImage(a,0,0),r.restore(),r.save(),r.translate(9.6,21.2),r.transform(1.4,.7,0,1.55,0,0),r.drawImage(l,0,0),r.restore(),r.save(),r.translate(32,32.4),r.transform(1.4,-.7,0,1.55,0,0),r.drawImage(c,0,0),r.restore(),t)for(let[h,f]of[[32,15],[22,20],[42,20],[32,25]])r.fillStyle="rgba(0,0,0,0.28)",r.fillRect(h-4,f-1,8,5),r.drawImage(a,1,1,4,4,h-4,f-4,8,5),r.fillStyle="rgba(255,255,255,0.35)",r.fillRect(h-3,f-4,6,2);return s.toDataURL()}var qt=16,Tt=-20,Pr=48,R0=Pr-Tt,Or=8,Br=8,xt=Or*qt,St=Br*qt,A0=[{dir:[0,1,0],shade:1,tileSlot:0,corners:[{pos:[0,1,1],uv:[0,1],aoOffsets:[[-1,1,0],[0,1,1],[-1,1,1]]},{pos:[1,1,1],uv:[1,1],aoOffsets:[[1,1,0],[0,1,1],[1,1,1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,1,0],[0,1,-1],[1,1,-1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,1,0],[0,1,-1],[-1,1,-1]]}]},{dir:[0,-1,0],shade:.52,tileSlot:2,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,-1,0],[0,-1,-1],[-1,-1,-1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,-1,0],[0,-1,-1],[1,-1,-1]]},{pos:[1,0,1],uv:[1,0],aoOffsets:[[1,-1,0],[0,-1,1],[1,-1,1]]},{pos:[0,0,1],uv:[0,0],aoOffsets:[[-1,-1,0],[0,-1,1],[-1,-1,1]]}]},{dir:[0,0,1],shade:.84,tileSlot:1,corners:[{pos:[0,0,1],uv:[0,1],aoOffsets:[[-1,0,1],[0,-1,1],[-1,-1,1]]},{pos:[1,0,1],uv:[1,1],aoOffsets:[[1,0,1],[0,-1,1],[1,-1,1]]},{pos:[1,1,1],uv:[1,0],aoOffsets:[[1,0,1],[0,1,1],[1,1,1]]},{pos:[0,1,1],uv:[0,0],aoOffsets:[[-1,0,1],[0,1,1],[-1,1,1]]}]},{dir:[0,0,-1],shade:.8,tileSlot:1,corners:[{pos:[1,0,0],uv:[0,1],aoOffsets:[[1,0,-1],[0,-1,-1],[1,-1,-1]]},{pos:[0,0,0],uv:[1,1],aoOffsets:[[-1,0,-1],[0,-1,-1],[-1,-1,-1]]},{pos:[0,1,0],uv:[1,0],aoOffsets:[[-1,0,-1],[0,1,-1],[-1,1,-1]]},{pos:[1,1,0],uv:[0,0],aoOffsets:[[1,0,-1],[0,1,-1],[1,1,-1]]}]},{dir:[1,0,0],shade:.7,tileSlot:1,corners:[{pos:[1,0,1],uv:[0,1],aoOffsets:[[1,0,1],[1,-1,0],[1,-1,1]]},{pos:[1,0,0],uv:[1,1],aoOffsets:[[1,0,-1],[1,-1,0],[1,-1,-1]]},{pos:[1,1,0],uv:[1,0],aoOffsets:[[1,0,-1],[1,1,0],[1,1,-1]]},{pos:[1,1,1],uv:[0,0],aoOffsets:[[1,0,1],[1,1,0],[1,1,1]]}]},{dir:[-1,0,0],shade:.68,tileSlot:1,corners:[{pos:[0,0,0],uv:[0,1],aoOffsets:[[-1,0,-1],[-1,-1,0],[-1,-1,-1]]},{pos:[0,0,1],uv:[1,1],aoOffsets:[[-1,0,1],[-1,-1,0],[-1,-1,1]]},{pos:[0,1,1],uv:[1,0],aoOffsets:[[-1,0,1],[-1,1,0],[-1,1,1]]},{pos:[0,1,0],uv:[0,0],aoOffsets:[[-1,0,-1],[-1,1,0],[-1,1,-1]]}]}],w0=[.46,.66,.83,1],Dr=class{constructor(e){O(this,"data",new Uint8Array(xt*R0*St));O(this,"userDeltas",new Map);O(this,"group",new Ae);O(this,"opaqueMat");O(this,"waterMat");O(this,"chunkMeshes",new Map);O(this,"dirtyChunks",new Set);O(this,"activeFluids",new Set);O(this,"fluidLevels",new Map);O(this,"onRecordedCell");O(this,"simulateFluids",!0);this.opaqueMat=new Ke({map:e,vertexColors:!0,alphaTest:.4}),this.waterMat=new Ke({map:e,vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1})}hasActiveFluids(){return this.activeFluids.size>0}snapshotFluidState(){return{active:[...this.activeFluids],levels:[...this.fluidLevels]}}restoreFluidState(e){this.activeFluids=new Set(e.active),this.fluidLevels=new Map(e.levels)}clearFluidState(){this.activeFluids.clear(),this.fluidLevels.clear()}index(e,t,n){return(t-Tt)*(xt*St)+n*xt+e}inBounds(e,t,n){return e>=0&&e<xt&&t>=Tt&&t<Pr&&n>=0&&n<St}getBlock(e,t,n){return this.inBounds(e,t,n)?this.data[this.index(e,t,n)]:0}setBlock(e,t,n,s,r=!1){if(!this.inBounds(e,t,n))return!1;let o=this.index(e,t,n);if(this.data[o]===s)return!1;if(this.data[o]=s,r&&(this.userDeltas.set(o,s),this.onRecordedCell?.(o,s)),this.simulateFluids&&(s===10||s===16))this.fluidLevels.has(o)||this.fluidLevels.set(o,s===10?6:4),this.activeFluids.add(o);else if(this.simulateFluids&&s===0){this.fluidLevels.delete(o),this.activeFluids.delete(o);for(let[d,m,x]of[[e,t+1,n],[e+1,t,n],[e-1,t,n],[e,t,n+1],[e,t,n-1]]){if(!this.inBounds(d,m,x))continue;let g=this.getBlock(d,m,x);if(g===10||g===16){let u=this.index(d,m,x);this.fluidLevels.has(u)||this.fluidLevels.set(u,g===10?6:4),this.activeFluids.add(u)}}}let l=Math.floor(e/qt),c=Math.floor(n/qt);this.markChunkDirty(l,c);let h=e%qt,f=n%qt;return h===0&&l>0&&this.markChunkDirty(l-1,c),h===qt-1&&l<Or-1&&this.markChunkDirty(l+1,c),f===0&&c>0&&this.markChunkDirty(l,c-1),f===qt-1&&c<Br-1&&this.markChunkDirty(l,c+1),!0}isSolid(e,t,n){if(t<Tt)return!0;if(!this.inBounds(e,t,n))return e<0||e>=xt||n<0||n>=St;let s=this.data[this.index(e,t,n)];return nt[s]?.solid??!1}isOpaqueForAO(e,t,n){if(!this.inBounds(e,t,n))return!1;let s=this.data[this.index(e,t,n)];return nt[s]?.opaque??!1}markAllChunksDirty(){for(let e=0;e<Br;e++)for(let t=0;t<Or;t++)this.markChunkDirty(t,e)}markChunkDirty(e,t){e<0||e>=Or||t<0||t>=Br||this.dirtyChunks.add(`${e},${t}`)}rebuildDirtyChunks(e=64){let t=0;for(let n of Array.from(this.dirtyChunks)){this.dirtyChunks.delete(n);let[s,r]=n.split(",").map(Number);if(this.rebuildChunk(s,r),t++,t>=e)break}}rebuildChunk(e,t){let n=`${e},${t}`,s=this.chunkMeshes.get(n);s?.opaque&&(this.group.remove(s.opaque),s.opaque.geometry.dispose()),s?.water&&(this.group.remove(s.water),s.water.geometry.dispose());let r=[],o=[],a=[],l=[],c=[],h=[],f=[],d=[],m=e*qt,x=t*qt,g=1/Dt,u=1/xs,p=8e-4;for(let v=Tt;v<Pr;v++)for(let E=x;E<x+qt;E++)for(let L=m;L<m+qt;L++){let R=this.getBlock(L,v,E);if(R===0)continue;let w=nt[R];if(!w)continue;let C=!!w.translucent,M=C?c:r,b=C?h:o,I=C?f:a,Y=C?d:l;for(let H=0;H<6;H++){let Z=A0[H],J=L+Z.dir[0],W=v+Z.dir[1],te=E+Z.dir[2],X=this.getBlock(J,W,te),ae=nt[X];if(C){if(X===R||ae?.opaque)continue}else if(w.cutout){if(ae?.opaque)continue}else if(ae?.opaque)continue;let ce=w.tiles[Z.tileSlot],_e=ce%Dt,Be=Math.floor(ce/Dt),Je=_e*g+p,$=(_e+1)*g-p,se=1-Be*u-p,me=1-(Be+1)*u+p,ie=M.length/3,Se=[];for(let Pe=0;Pe<4;Pe++){let Re=Z.corners[Pe];M.push(L+Re.pos[0],v+Re.pos[1]-((R===10||R===16)&&Z.dir[1]===1?.12:0),E+Re.pos[2]);let it=Re.uv[0]===0?Je:$,Le=Re.uv[1]===0?se:me;b.push(it,Le);let Ue=Z.shade;if(w.emissive)Se.push(3),Ue=1;else{let B=this.isOpaqueForAO(L+Re.aoOffsets[0][0],v+Re.aoOffsets[0][1],E+Re.aoOffsets[0][2])?1:0,yt=this.isOpaqueForAO(L+Re.aoOffsets[1][0],v+Re.aoOffsets[1][1],E+Re.aoOffsets[1][2])?1:0,Fe=this.isOpaqueForAO(L+Re.aoOffsets[2][0],v+Re.aoOffsets[2][1],E+Re.aoOffsets[2][2])?1:0,Ve=B&&yt?0:3-(B+yt+Fe);Se.push(Ve),Ue*=w0[Ve]}I.push(Ue,Ue,Ue)}Se[0]+Se[2]>Se[1]+Se[3]?Y.push(ie,ie+1,ie+2,ie,ie+2,ie+3):Y.push(ie+1,ie+2,ie+3,ie+1,ie+3,ie),w.isLego&&H===0&&X===0&&this.appendLegoStuds(L,v+1,E,w.tiles[0],g,u,p,r,o,a,l)}}let _={};if(l.length>0){let v=new Bt;v.setAttribute("position",new ut(r,3)),v.setAttribute("uv",new ut(o,2)),v.setAttribute("color",new ut(a,3)),v.setIndex(l),v.computeBoundingSphere();let E=new V(v,this.opaqueMat);this.group.add(E),_.opaque=E}if(d.length>0){let v=new Bt;v.setAttribute("position",new ut(c,3)),v.setAttribute("uv",new ut(h,2)),v.setAttribute("color",new ut(f,3)),v.setIndex(d),v.computeBoundingSphere();let E=new V(v,this.waterMat);E.renderOrder=2,this.group.add(E),_.water=E}this.chunkMeshes.set(n,_)}appendLegoStuds(e,t,n,s,r,o,a,l,c,h,f){let d=s%Dt,m=Math.floor(s/Dt),x=(d+.5)*r,g=1-(m+.5)*o,u=.14,p=.13,_=[[.27,.27],[.73,.27],[.27,.73],[.73,.73]],v=(E,L,R,w,C)=>{let M=l.length/3;l.push(...E,...L,...R,...w),c.push(x,g,x+a,g,x+a,g+a,x,g+a);for(let b=0;b<4;b++)h.push(C,C,C);f.push(M,M+1,M+2,M,M+2,M+3)};for(let[E,L]of _){let R=e+E-p,w=e+E+p,C=n+L-p,M=n+L+p,b=t,I=t+u;v([R,I,M],[w,I,M],[w,I,C],[R,I,C],1.05),v([R,b,M],[w,b,M],[w,I,M],[R,I,M],.88),v([w,b,C],[R,b,C],[R,I,C],[w,I,C],.78),v([w,b,M],[w,b,C],[w,I,C],[w,I,M],.72),v([R,b,C],[R,b,M],[R,I,M],[R,I,C],.72)}}raycast(e,t,n=7.5,s=!1){let r=t.x,o=t.y,a=t.z,l=Math.hypot(r,o,a);if(l<1e-6)return null;let c=r/l,h=o/l,f=a/l,d=Math.floor(e.x),m=Math.floor(e.y),x=Math.floor(e.z),g=c>0?1:-1,u=h>0?1:-1,p=f>0?1:-1,_=c===0?1/0:Math.abs(1/c),v=h===0?1/0:Math.abs(1/h),E=f===0?1/0:Math.abs(1/f),L=c===0?1/0:(c>0?d+1-e.x:e.x-d)*_,R=h===0?1/0:(h>0?m+1-e.y:e.y-m)*v,w=f===0?1/0:(f>0?x+1-e.z:e.z-x)*E,C=0,M=0,b=0,I=0;for(;C<=n;){if(this.inBounds(d,m,x)){let Y=this.getBlock(d,m,x);if(!(Y===0||Y===61||Y===62||Y===74||!s&&(Y===10||Y===16)))return{x:d,y:m,z:x,nx:M,ny:b,nz:I,placeX:d+M,placeY:m+b,placeZ:x+I,blockId:Y,distance:C}}L<R?L<w?(d+=g,C=L,L+=_,M=-g,b=0,I=0):(x+=p,C=w,w+=E,M=0,b=0,I=-p):R<w?(m+=u,C=R,R+=v,M=0,b=-u,I=0):(x+=p,C=w,w+=E,M=0,b=0,I=-p)}return null}getHighestSolidY(e,t){let n=Math.max(0,Math.min(xt-1,Math.floor(e))),s=Math.max(0,Math.min(St-1,Math.floor(t)));for(let r=Pr-1;r>=Tt;r--)if(this.isSolid(n,r,s))return r+1;return Tt+1}serializeDeltas(){return Array.from(this.userDeltas.entries())}applyDeltas(e){this.userDeltas.clear();for(let[t,n]of e)t>=0&&t<this.data.length&&(this.data[t]=n,this.userDeltas.set(t,n));this.markAllChunksDirty()}detonateTNT(e,t,n,s=2.6,r,o){let a=[];this.inBounds(e,t,n)&&(this.setBlock(e,t,n,0,!0),a.push([e,t,n]));let l=Math.ceil(s),c=s*s;for(let h=-l;h<=l;h++)for(let f=-l;f<=l;f++)for(let d=-l;d<=l;d++){if(d===0&&h===0&&f===0||d*d+h*h*1.15+f*f>c)continue;let m=e+d,x=t+h,g=n+f;if(!this.inBounds(m,x,g)||x<=Tt)continue;let u=this.getBlock(m,x,g);if(u===0||u===64)continue;if(u===20){this.setBlock(m,x,g,0,!0),a.push([m,x,g]),o?.(m,x,g);continue}let p=nt[u];!p||!p.breakable||this.setBlock(m,x,g,0,!0)&&(a.push([m,x,g]),r?.(u,m,x,g))}return a}stepFluids(e){if(this.activeFluids.size===0)return 0;let t=Array.from(this.activeFluids).slice(0,96),n=xt*St,s=0;for(let r of t){this.activeFluids.delete(r);let o=this.data[r];if(o!==10&&o!==16)continue;let a=Math.floor(r/n),l=a+Tt,c=r-a*n,h=Math.floor(c/xt),f=c-h*xt,d=o===10?6:4,m=this.fluidLevels.get(r)??d;if(l-1>Tt){let g=this.getBlock(f,l-1,h);if(g===0){let u=this.index(f,l-1,h);this.fluidLevels.set(u,d-1),this.setBlock(f,l-1,h,o,!0)&&(s++,e?.(f,l-1,h,o)),this.activeFluids.add(r);continue}(o===10&&g===16||o===16&&g===10)&&this.setBlock(f,l-1,h,64,!0)&&(s++,e?.(f,l-1,h,64))}if(!(m<=1||!(this.isSolid(f,l-1,h)||(this.getBlock(f,l-1,h)===10||this.getBlock(f,l-1,h)===16)&&this.isSolid(f,l-2,h))))for(let[g,u]of[[f+1,h],[f-1,h],[f,h+1],[f,h-1]]){if(g<=1||g>=xt-2||u<=1||u>=St-2)continue;let p=this.getBlock(g,l,u);if(o===10&&p===16||o===16&&p===10)this.setBlock(g,l,u,4,!0)&&(s++,e?.(g,l,u,4));else if(p===0){let v=l-1>Tt&&this.getBlock(g,l-1,u)===0?Math.max(m-1,3):m-1,E=this.index(g,l,u);this.fluidLevels.set(E,v),this.setBlock(g,l,u,o,!0)&&(s++,e?.(g,l,u,o))}}}return s}};var hi={targetWorld:"rosie",label:"\u{1F451} ROSIE'S CASTLE PORTAL",x:76.5,y:9.5,z:51.5,arrivalX:33.5,arrivalY:9.5,arrivalZ:61.5,arrivalYaw:0},ui={targetWorld:"harvey",label:"\u26BD HARVEY'S STADIUM PORTAL",x:45.5,y:9.5,z:58.5,arrivalX:68.5,arrivalY:10.5,arrivalZ:58.5,arrivalYaw:0},sh=[{name:"North Stand Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:23.2,maxZ:26.2},{name:"South Kop Goal",minX:30.2,maxX:36.8,minY:8,maxY:11.4,minZ:61.8,maxZ:64.8}],Fr=[{id:"home",label:"Home",emoji:"\u{1F3E0}",x:68.5,y:10.5,z:58.5,yaw:0,pitch:.09},{id:"stadium",label:"Pitch",emoji:"\u26BD",x:33.5,y:9.5,z:46.8,yaw:0,pitch:-.05},{id:"lego",label:"LEGO",emoji:"\u{1F9F1}",x:92.5,y:9.5,z:56.5,yaw:0,pitch:.05},{id:"mine",label:"Mine",emoji:"\u26CF\uFE0F",x:96.5,y:9.2,z:76.2,yaw:Math.PI,pitch:-.05},{id:"lava",label:"Arena",emoji:"\u{1F30B}",x:64.5,y:9.5,z:79.5,yaw:Math.PI,pitch:.1},{id:"obby",label:"Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}];var Ji={targetWorld:"christmas",label:"\u{1F384}\u2728 SECRET CHRISTMAS PORTAL!",x:80.5,y:-14.5,z:77.5,arrivalX:64.5,arrivalY:9.5,arrivalZ:62.5,arrivalYaw:0},kr=[{id:"tree",label:"Xmas Tree",emoji:"\u{1F384}",x:64.5,y:9.5,z:61.5,yaw:0,pitch:.14},{id:"santa",label:"Workshop",emoji:"\u{1F385}",x:34.5,y:9.5,z:55.5,yaw:0,pitch:.08},{id:"rink",label:"Ice Rink",emoji:"\u26F8\uFE0F",x:96.5,y:9.5,z:65.5,yaw:0,pitch:.05},{id:"gifts",label:"Presents",emoji:"\u{1F381}",x:64.5,y:9.5,z:53.5,yaw:0,pitch:.1}],_s=[{id:"castle",label:"Castle",emoji:"\u{1F3F0}",x:33.5,y:9.5,z:61.5,yaw:0,pitch:.1},{id:"frozen",label:"Frozen",emoji:"\u2744\uFE0F",x:94.5,y:9.5,z:59.5,yaw:0,pitch:.12},{id:"meadow",label:"Unicorns",emoji:"\u{1F984}",x:64.5,y:9.5,z:78.5,yaw:Math.PI,pitch:.1},{id:"pool",label:"Lagoon",emoji:"\u{1F3CA}\u200D\u2640\uFE0F",x:64.5,y:9.5,z:58.5,yaw:0,pitch:.1},{id:"obby",label:"Sky Obby",emoji:"\u2601\uFE0F",x:46.5,y:9.5,z:72.5,yaw:Math.PI,pitch:.25}];var C0={H:["10001","10001","10001","11111","10001","10001","10001"],A:["01110","10001","10001","11111","10001","10001","10001"],R:["11110","10001","10001","11110","10100","10010","10001"],V:["10001","10001","10001","10001","10001","01010","00100"],E:["11111","10000","10000","11110","10000","10000","11111"],Y:["10001","10001","01010","00100","00100","00100","00100"],O:["01110","10001","10001","10001","10001","10001","01110"],S:["01111","10000","10000","01110","00001","00001","11110"],I:["11111","00100","00100","00100","00100","00100","11111"],X:["10001","10001","01010","00100","01010","10001","10001"],M:["10001","11011","10101","10101","10001","10001","10001"],D:["11110","10001","10001","10001","10001","10001","11110"]};function F(i,e,t,n,s,r,o,a){let l=Math.max(0,Math.min(e,s)),c=Math.min(xt-1,Math.max(e,s)),h=Math.max(Tt,Math.min(t,r)),f=Math.min(47,Math.max(t,r)),d=Math.max(0,Math.min(n,o)),m=Math.min(St-1,Math.max(n,o));for(let x=h;x<=f;x++)for(let g=d;g<=m;g++)for(let u=l;u<=c;u++)i.data[i.index(u,x,g)]=a}function $i(i,e,t,n,s=7){let r=n==="to-christmas"?71:n==="to-rosie"?40:26,o=n==="to-christmas"?13:n==="to-rosie"?13:27,a=n==="to-christmas"?48:n==="to-rosie"?44:25,l=n==="to-christmas"?73:n==="to-rosie"?45:29,c=n==="to-christmas"?74:n==="to-rosie"?61:62;F(i,e-4,s,t-3,e+4,s,t+4,o),F(i,e-2,s,t-3,e+2,s,t+4,a),F(i,e-4,s+1,t-3,e+4,s+8,t+4,0),F(i,e-3,s+1,t,e-3,s+6,t+1,r),F(i,e+3,s+1,t,e+3,s+6,t+1,r),F(i,e-3,s+6,t,e+3,s+6,t+1,r),F(i,e-2,s+1,t,e+2,s+5,t+1,c);for(let h of[t,t+1])i.data[i.index(e-3,s+6,h)]=18,i.data[i.index(e+3,s+6,h)]=18;F(i,e-2,s+7,t,e+2,s+7,t+1,o),i.data[i.index(e,s+8,t)]=l,i.data[i.index(e,s+8,t+1)]=l}function rh(i,e){let t=[[45,9,77,17],[41,12,81,e?58:30],[37,14,84,e?59:31],[34,16,88,e?56:17],[34,20,93,e?57:32],[38,22,97,e?60:33],[42,24,99,e?56:17]];for(let[n,s,r,o]of t)F(i,n-1,s,r-1,n+1,s,r+1,o);F(i,38,27,101,46,27,109,e?56:39),F(i,39,28,102,45,28,108,13),i.data[i.index(42,29,105)]=e?45:29,i.data[i.index(39,29,102)]=14,i.data[i.index(45,29,102)]=14,i.data[i.index(39,29,108)]=18,i.data[i.index(45,29,108)]=18}function ol(i,e="harvey"){if(i.userDeltas.clear(),i.clearFluidState(),i.data.fill(0),e==="christmas"){F0(i),i.markAllChunksDirty();return}if(e==="rosie"||e==="frozen"||e==="rainbow"){B0(i,e),i.markAllChunksDirty();return}if(e==="lego"){Ur(i);for(let t=0;t<St;t++)for(let n=0;n<xt;n++){for(let r=2;r<=6;r++)i.data[i.index(n,r,t)]=2;let s=(Math.floor(n/16)+Math.floor(t/16))%2===0;i.data[i.index(n,7,t)]=s?33:1}Nr(i,"HARVEY",52,!1),ih(i),$i(i,76,51,"to-rosie"),i.markAllChunksDirty();return}Ur(i);for(let t=0;t<St;t++)for(let n=0;n<xt;n++){let s=Math.sin(n*.075)*2.1+Math.cos(t*.07)*2.1+Math.sin((n+t)*.045)*1.6,r=Math.round(7.5+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35)));let o=n>=11&&n<=55&&t>=18&&t<=70,a=n>=55&&n<=80&&t>=46&&t<=76,l=n>=78&&n<=112&&t>=26&&t<=64,c=n>=46&&n<=84&&t>=75&&t<=112,h=n>=84&&n<=105&&t>=74&&t<=97;(o||a||l||c||h)&&(r=7);let f=!o&&!a&&!l&&!c&&!h&&t>66&&t<74&&n>84&&n<118;f&&(r=5);for(let d=2;d<=r;d++){let m=3;if(d===r)m=r<=5?9:1;else if(d>=r-2)m=2;else{let g=((n*26544357^d*19349663^t*83492791)>>>0)%100;g<9?m=70:g>=9&&g<16&&(m=65)}i.data[i.index(n,d,t)]=m}f&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}Nr(i,e==="daddy"?"DADDY":"HARVEY",52,!1),I0(i),L0(i),ih(i),P0(i),rh(i,!1),O0(i),$i(i,76,51,"to-rosie");for(let[t,n]of[[8,18],[6,40],[8,66],[18,82],[108,80],[114,48],[116,26],[92,18],[38,14]])oh(i,t,i.getHighestSolidY(t,n),n,6,8);i.markAllChunksDirty()}function oh(i,e,t,n,s,r){F(i,e,t,n,e,t+4,n,s),F(i,e-2,t+3,n-2,e+2,t+4,n+2,r),F(i,e-1,t+5,n-1,e+1,t+6,n+1,r),F(i,e,t,n,e,t+4,n,s)}function Nr(i,e,t,n){let o=n?42:26,a=n?13:27;F(i,t-2,12,14,t+e.length*6+1,14,16,o),F(i,t-2,14,16,t+e.length*6+1,14,16,a);for(let l=0;l<e.length;l++){let c=C0[e[l]];if(!c)continue;let h=t+l*6,f=n?l%2===0?41:50:25,d=n?43:26;for(let m=0;m<7;m++)for(let x=0;x<5;x++)if(c[m][x]==="1"){let g=15+(6-m);i.data[i.index(h+x,g,16)]=m===0?13:f,i.data[i.index(h+x,g,15)]=d}}for(let l=t;l<=t+e.length*6-2;l+=6)i.data[i.index(l,14,17)]=18}function I0(i){for(let l=24;l<=64;l++){let c=Math.floor((l-26)/3)%2===0;for(let h=17;h<=49;h++){i.data[i.index(h,7,l)]=c?21:22;for(let f=8;f<=24;f++)i.data[i.index(h,f,l)]=0}}for(let l=19;l<=47;l++)i.data[i.index(l,7,26)]=23,i.data[i.index(l,7,62)]=23,i.data[i.index(l,7,44)]=23;for(let l=26;l<=62;l++)i.data[i.index(19,7,l)]=23,i.data[i.index(47,7,l)]=23;for(let l=-4;l<=4;l++)for(let c=-4;c<=4;c++)Math.round(Math.hypot(c,l))===4&&(i.data[i.index(33+c,7,44+l)]=23);i.data[i.index(33,7,44)]=23;for(let l=26;l<=40;l++)i.data[i.index(l,7,32)]=23,i.data[i.index(l,7,56)]=23;for(let l=0;l<=6;l++)i.data[i.index(26,7,26+l)]=23,i.data[i.index(40,7,26+l)]=23,i.data[i.index(26,7,62-l)]=23,i.data[i.index(40,7,62-l)]=23;let a=(l,c)=>{let h=l+c*3,f=Math.min(l,h),d=Math.max(l,h);F(i,29,8,h,37,12,h,24),F(i,29,12,f,37,12,d,24),F(i,29,8,f,29,12,d,24),F(i,37,8,f,37,12,d,24),F(i,29,8,l,29,12,l,25),F(i,37,8,l,37,12,l,25),F(i,29,12,l,37,12,l,25),F(i,30,8,Math.min(l,l+c*2),36,11,Math.max(l,l+c*2),0)};a(26,-1),a(62,1);for(let l=0;l<5;l++){let c=8+l,h=l%3===0?26:l%3===1?25:27;F(i,16-l,8,24,16-l,c,64,h),F(i,50+l,8,24,50+l,c,41,h),F(i,50+l,8,47,50+l,c,64,h)}F(i,11,14,24,12,15,64,26),F(i,12,15,24,12,15,64,27);for(let l=28;l<=60;l+=8)i.data[i.index(12,14,l)]=28,i.data[i.index(54,14,l)]=29;F(i,54,14,24,55,15,41,26),F(i,54,14,47,55,15,64,26),F(i,50,12,41,55,13,47,26),i.data[i.index(55,13,44)]=29,i.data[i.index(55,13,43)]=28,i.data[i.index(55,13,45)]=28;for(let[l,c]of[[15,21],[51,21],[15,67],[51,67]])F(i,l,8,c,l,21,c,5),F(i,l-1,22,c-1,l+1,24,c+1,18),F(i,l-1,25,c-1,l+1,25,c+1,26)}function L0(i){F(i,50,7,43,66,7,45,5),F(i,63,7,43,65,7,79,5),F(i,65,7,54,86,7,56,5);let e=67,t=73,n=60,s=66;F(i,e,7,n,t,11,s,7),F(i,e+1,8,n+1,t-1,11,s-1,0);for(let r of[e,t])for(let o of[n,s])F(i,r,8,o,r,11,o,6);F(i,e,8,n+2,e,10,n+4,0),F(i,e+2,9,n,e+4,10,n,11),F(i,t,9,n+2,t,10,n+4,11),F(i,t-1,8,s-1,t-1,9,s-1,19),i.data[i.index(e+3,11,n+3)]=18,i.data[i.index(e,11,n+3)]=29,F(i,e-1,12,n-1,t+1,12,s+1,30),F(i,e,13,n,t,13,s,32),F(i,60,8,52,61,8,53,17)}function ih(i){F(i,84,7,38,100,7,54,33);let e=[30,32,31,34,36];for(let t=0;t<=16;t++){let n=e[t%e.length];i.data[i.index(84+t,7,38)]=n,i.data[i.index(84+t,7,54)]=n,i.data[i.index(84,7,38+t)]=n,i.data[i.index(100,7,38+t)]=n}F(i,88,8,32,89,13,34,30),F(i,95,8,32,96,13,34,31),F(i,88,14,32,96,15,34,32),F(i,90,16,32,94,16,34,34),F(i,103,8,42,106,9,47,31),F(i,103,10,43,106,11,48,30),F(i,103,12,42,106,13,46,32),F(i,80,8,45,82,8,47,17)}function P0(i){let e=[[64,8,83,15],[64,9,86,30],[61,10,89,32],[58,11,91,17],[58,14,95,15],[62,15,97,31],[66,16,97,34],[70,17,95,7],[68,8,84,31],[71,9,86,33],[73,10,89,32],[74,11,92,17]];for(let[t,n,s,r]of e)F(i,t-1,8,s-1,t+1,n-1,s+1,5),F(i,t-1,n,s-1,t+1,n,s+1,r);F(i,63,8,100,65,17,102,5),F(i,61,18,98,67,18,104,13),F(i,62,18,99,66,18,103,15),i.data[i.index(64,19,101)]=29,i.data[i.index(61,19,98)]=18,i.data[i.index(67,19,98)]=18,i.data[i.index(61,19,104)]=18,i.data[i.index(67,19,104)]=18}function Ur(i){for(let n=0;n<St;n++)for(let s=0;s<xt;s++){i.data[i.index(s,Tt,n)]=37;let r=s===0||s===xt-1||n===0||n===St-1;for(let o=Tt+1;o<=1;o++){if(r){i.data[i.index(s,o,n)]=37;continue}let a=o<=-18&&(s*7+n*11)%5===0?64:63,c=((s*73856093^o*19349663^n*83492791)>>>0)%100;o<=-10&&c<4?a=68:o<=-9&&c>=4&&c<7?a=69:o<=-5&&c>=7&&c<12?a=66:o<=-4&&c>=12&&c<17?a=67:c>=17&&c<23?a=70:c>=23&&c<29&&(a=65),i.data[i.index(s,o,n)]=a}}let e=(n,s,r,o,a,l)=>{for(let c=a;c<=l;c++){let h=(c-a)/Math.max(1,l-a),f=h>.55?1-(h-.55)*.95:1,d=r*f,m=o*f;for(let x=Math.max(2,Math.floor(s-m));x<=Math.min(St-3,Math.ceil(s+m));x++)for(let g=Math.max(2,Math.floor(n-d));g<=Math.min(xt-3,Math.ceil(n+d));g++){let u=(g-n)/Math.max(1,d),p=(x-s)/Math.max(1,m);u*u+p*p<=1&&(i.data[i.index(g,c,x)]=0)}}for(let c=0;c<16;c++){let h=c/16*Math.PI*2,f=Math.round(n+Math.cos(h)*(r-1.5)),d=Math.round(s+Math.sin(h)*(o-1.5));if(i.inBounds(f,a-1,d)){let g=c%4===0?68:c%4===1?66:c%4===2?67:18;i.data[i.index(f,a,d)]=g}let m=Math.round(n+Math.cos(h)*(r*.55)),x=Math.round(s+Math.sin(h)*(o*.55));c%2===0&&i.inBounds(m,l,x)&&(i.data[i.index(m,l,x)]=c%4===0?51:18)}};e(94,90,13,12,-15,-3),e(66,64,13,12,-15,-4),e(34,44,13,12,-15,-4);let t=(n,s,r,o)=>{let a=Math.max(Math.abs(r-n),Math.abs(o-s));for(let l=0;l<=a;l++){let c=a===0?0:l/a,h=Math.round(n+(r-n)*c),f=Math.round(s+(o-s)*c);F(i,h-2,-15,f-2,h+2,-11,f+2,0),F(i,h-2,-16,f-2,h+2,-16,f+2,63),l%5===0&&(i.data[i.index(h,-11,f)]=18,i.data[i.index(h-2,-14,f)]=66,i.data[i.index(h+2,-14,f)]=68)}};t(86,84,73,69),t(59,59,41,49),F(i,95,-4,91,97,0,93,0),F(i,94,-16,90,98,-16,94,15),F(i,95,-15,91,97,-15,93,17),F(i,91,-9,89,93,-9,91,17),F(i,91,-10,89,93,-10,91,13),F(i,86,-15,86,88,-12,88,68),i.data[i.index(87,-11,87)]=14,i.data[i.index(87,-10,87)]=51,F(i,61,-12,64,71,-12,64,69);for(let n of[62,65,68])F(i,n,-15,61,n,-12,61,69),F(i,n,-15,67,n,-12,67,69),F(i,n,-12,61,n,-12,67,69);F(i,72,-13,62,74,-10,66,69),i.data[i.index(74,-11,63)]=18,i.data[i.index(74,-11,65)]=18,F(i,65,-15,58,67,-15,60,17),F(i,31,-15,41,37,-15,47,66),F(i,32,-14,42,36,-14,46,68),F(i,33,-13,43,35,-13,45,14),i.data[i.index(34,-12,44)]=29,i.data[i.index(34,-11,44)]=18,F(i,39,-15,43,41,-15,45,17),e(80,77,9,9,-15,-4),F(i,73,-16,70,87,-16,84,47),$i(i,80,77,"to-christmas",-16);for(let[n,s]of[[75,73],[85,73],[75,82],[85,82]])F(i,n,-15,s,n,-12,s,71),i.data[i.index(n,-11,s)]=18;i.data[i.index(76,-15,75)]=73,i.data[i.index(84,-15,75)]=73}function O0(i){F(i,65,7,75,98,7,77,5),F(i,92,7,75,100,7,81,5),F(i,91,8,75,101,16,80,0),F(i,91,8,82,101,11,96,3),F(i,91,12,82,101,12,96,1),F(i,92,13,83,100,13,95,1),F(i,92,1,81,100,11,95,37),F(i,93,2,82,99,10,94,5),F(i,94,3,87,98,9,93,0);for(let e=0;e<5;e++){let t=82+e,n=7-e;F(i,94,2,t,98,n,t,5),F(i,94,n+1,t,98,Math.min(10,n+4),t,0),e%2===0&&(i.data[i.index(94,Math.min(10,n+3),t)]=18,i.data[i.index(98,Math.min(10,n+3),t)]=18)}for(let[e,t]of[[94,87],[98,87],[94,93],[98,93]])F(i,e,3,t,e,6,t,26),i.data[i.index(e,7,t)]=18;F(i,95,2,88,97,2,90,13),i.data[i.index(96,3,89)]=14,F(i,95,1,91,97,2,93,63),F(i,92,8,80,93,13,81,6),F(i,99,8,80,100,13,81,6),F(i,92,12,80,100,13,81,7),F(i,94,8,80,98,11,80,0),i.data[i.index(93,11,79)]=18,i.data[i.index(99,11,79)]=18,F(i,94,14,80,98,14,81,13),F(i,95,15,80,97,15,80,14),i.data[i.index(96,16,80)]=29,F(i,94,8,81,98,11,81,64),i.data[i.index(96,9,81)]=13,i.data[i.index(96,10,81)]=14}function B0(i,e){Ur(i);for(let t=0;t<St;t++)for(let n=0;n<xt;n++){let s=e==="frozen"||e==="rosie"&&n>=76&&t<=68,r=e==="rainbow"?0:Math.sin(n*.07)*1.8+Math.cos(t*.07)*1.8+Math.sin((n+t)*.04)*1.3,o=Math.round(7.4+r);t<18&&(o=Math.max(o,11+Math.round((18-t)*.35)));let a=n>=14&&n<=53&&t>=22&&t<=65,l=n>=53&&n<=77&&t>=38&&t<=74,c=n>=77&&n<=112&&t>=22&&t<=64,h=n>=44&&n<=86&&t>=74&&t<=112;(a||l||c||h||e==="rainbow")&&(o=7);let f=e==="rosie"&&n>=17&&n<=49&&t>=25&&t<=55&&(n<=19||n>=47||t<=27||t>=53)&&!(n>=31&&n<=35&&t>=52),d=e==="rosie"&&n>=57&&n<=71&&t>=42&&t<=51;(f||d)&&(o=5);for(let m=2;m<=o;m++){let x=m<=o-2?3:2;if(m<=o-2){let u=((n*26544357^m*19349663^t*83492791)>>>0)%100;u<9?x=70:u>=9&&u<16&&(x=65)}m===o&&(o<=5?x=s?49:39:s?x=47:x=38),i.data[i.index(n,m,t)]=x}(f||d)&&(i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10)}if(Nr(i,"ROSIE",50,!0),e!=="frozen"&&D0(i),e!=="rainbow"&&N0(i,e==="frozen"?48:94),U0(i),rh(i,!0),e==="rosie"){F(i,35,7,57,94,7,59,39),F(i,63,7,52,65,7,81,39),F(i,63,7,41,72,7,52,41);for(let t=42;t<=51;t++)for(let n=57;n<=71;n++)i.data[i.index(n,6,t)]=10,i.data[i.index(n,7,t)]=10;F(i,64,8,51,64,8,52,13),i.data[i.index(64,8,50)]=56}$i(i,45,58,"to-harvey");for(let[t,n,s]of[[10,32,!1],[10,56,!1],[24,74,!1],[88,82,!1],[104,74,!1],[82,20,!0],[114,34,!0],[114,54,!0],[42,16,!1]]){let r=s||e==="frozen";oh(i,t,i.getHighestSolidY(t,n),n,r?49:54,r?50:55)}}function ys(i,e,t,n){for(let s=8;s<=n;s++){let r=s%4===0?39:40;F(i,e-2,s,t-2,e+2,s,t+2,r),i.data[i.index(e-2,s,t-2)]=0,i.data[i.index(e+2,s,t-2)]=0,i.data[i.index(e-2,s,t+2)]=0,i.data[i.index(e+2,s,t+2)]=0}F(i,e-3,n+1,t-3,e+3,n+1,t+3,43),F(i,e-2,n+2,t-2,e+2,n+3,t+2,43),F(i,e-1,n+4,t-1,e+1,n+5,t+1,42),F(i,e,n+6,t,e,n+8,t,13),i.data[i.index(e,n+9,t)]=18}function D0(i){F(i,20,7,28,46,7,52,39),F(i,22,8,30,44,13,50,40),F(i,23,8,31,43,13,49,0);for(let e=22;e<=44;e+=2)i.data[i.index(e,14,30)]=13,i.data[i.index(e,14,50)]=13;for(let e=30;e<=50;e+=2)i.data[i.index(22,14,e)]=13,i.data[i.index(44,14,e)]=13;for(let e of[26,39])F(i,e,10,50,e+1,12,50,46),F(i,e,10,30,e+1,12,30,46);F(i,28,14,31,38,18,41,41),F(i,29,14,32,37,17,40,0),F(i,31,15,41,35,17,41,46),i.data[i.index(33,16,41)]=45,ys(i,22,30,16),ys(i,44,30,16),ys(i,22,50,16),ys(i,44,50,16),ys(i,33,35,22),F(i,31,8,50,35,12,50,0),F(i,30,12,50,36,13,50,13),i.data[i.index(33,13,50)]=45,F(i,31,7,33,35,7,60,39),F(i,32,7,33,34,7,60,44),F(i,31,8,32,35,8,34,13),F(i,32,9,32,34,11,32,13),i.data[i.index(33,9,33)]=44,i.data[i.index(32,9,33)]=13,i.data[i.index(34,9,33)]=13,i.data[i.index(33,10,32)]=45,i.data[i.index(33,12,32)]=14,F(i,26,8,57,27,8,58,56)}function N0(i,e){F(i,e-12,7,28,e+12,7,56,48),F(i,e-9,7,31,e+9,7,49,49),F(i,e-8,8,32,e+8,14,48,52),F(i,e-7,8,33,e+7,14,47,0);for(let n=0;n<5;n++){let s=8+n,r=54-n;F(i,e-2,8,r,e+2,s,r,50),i.data[i.index(e-3,s+1,r)]=14,i.data[i.index(e+3,s+1,r)]=14}F(i,e-2,8,48,e+2,11,48,0),F(i,e-4,12,47,e+4,12,50,50),F(i,e-2,13,48,e+2,15,48,0);for(let[n,s,r]of[[e-8,32,20],[e+8,32,20],[e-8,48,20],[e+8,48,20],[e,40,27]])F(i,n-2,8,s-2,n+2,r-5,s+2,49),F(i,n-1,r-4,s-1,n+1,r-2,s+1,50),F(i,n,r-1,s,n,r,s,14),i.data[i.index(n,r+1,s)]=51;F(i,e-6,8,34,e+6,15,46,0),F(i,e-1,8,38,e+1,9,40,14),i.data[i.index(e,10,39)]=51;for(let[n,s]of[[e-6,53],[e+6,53],[e+9,51]])i.data[i.index(n,8,s)]=48,i.data[i.index(n,9,s)]=48,i.data[i.index(n,10,s)]=53}function U0(i){let e=[58,32,60,59,36];for(let n=82;n<=90;n++)for(let s=58;s<=70;s++){let r=s===58||s===70||n===82||n===90;i.data[i.index(s,7,n)]=r?e[(s+n)%e.length]:35}let t=[30,58,32,60,59,36,57];for(let n=0;n<t.length;n++){let s=14-n*.85;for(let r=0;r<=180;r+=4){let o=r*Math.PI/180,a=Math.round(64+Math.cos(o)*s),l=Math.round(8+Math.sin(o)*s*.95);i.inBounds(a,l,98)&&(i.data[i.index(a,l,98)]=t[n],i.data[i.index(a,l,99)]=t[n])}}F(i,49,8,97,52,9,100,56),F(i,76,8,97,79,9,100,56)}function F0(i){Ur(i);for(let t=0;t<St;t++)for(let n=0;n<xt;n++){let s=Math.sin(n*.065)*1.6+Math.cos(t*.065)*1.6+Math.sin((n+t)*.04)*1.2,r=Math.round(7.4+s);t<18&&(r=Math.max(r,11+Math.round((18-t)*.35))),n>=20&&n<=112&&t>=26&&t<=78&&(r=7);for(let o=2;o<=r;o++){let a=3;o===r?a=47:o>=r-1&&(a=48),i.data[i.index(n,o,t)]=a}}Nr(i,"XMAS",53,!0),F(i,34,7,56,98,7,60,39),F(i,62,7,38,66,7,70,39),F(i,62,8,45,66,13,49,6);let e=[[11,13,8],[14,17,7],[18,21,5],[22,25,4],[26,28,3],[29,30,1]];for(let[t,n,s]of e)for(let r=t;r<=n;r++)for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)if(a*a+o*o<=s*s+1){let l=a*a+o*o>=(s-1)*(s-1),c=72;if(l&&(Math.abs(a)+Math.abs(o)+r)%5===0){let h=a*3+o*7+r&3;c=h===0?30:h===1?13:h===2?14:18}i.data[i.index(64+a,r,47+o)]=c}F(i,64,31,47,64,34,47,13),F(i,62,32,47,66,32,47,13),i.data[i.index(64,32,47)]=18;for(let[t,n,s]of[[59,51,2],[61,52,1],[67,52,2],[69,51,1],[58,46,2],[70,46,2],[60,42,1],[68,42,1]])F(i,t,8,n,t+1,7+s,n+1,73);F(i,26,7,36,42,7,50,7),F(i,27,8,37,41,13,49,6),F(i,28,8,38,40,12,48,0),F(i,32,8,49,36,11,49,0);for(let t of[27,31,37,41])F(i,t,8,50,t,13,50,71);for(let t=0;t<4;t++)F(i,26+t,14+t,36+t,42-t,14+t,50-t,t%2===0?30:48);F(i,29,8,38,31,19,40,12),i.data[i.index(30,9,40)]=18,F(i,33,8,41,38,9,43,73),F(i,84,7,34,108,7,60,49);for(let t=84;t<=108;t++)i.data[i.index(t,8,34)]=71,i.data[i.index(t,8,60)]=71;for(let t=34;t<=60;t++)i.data[i.index(84,8,t)]=71,i.data[i.index(108,8,t)]=71;for(let t of[36,58])F(i,93,8,t,93,11,t,71),F(i,99,8,t,99,11,t,71),F(i,93,11,t,99,11,t,71);for(let[t,n]of[[48,54],[80,54],[60,62],[68,62]])i.data[i.index(t,8,n)]=48,i.data[i.index(t,9,n)]=48,i.data[i.index(t,10,n)]=53;$i(i,50,65,"to-harvey",7),$i(i,78,65,"to-rosie",7)}var Hr=class{constructor(){O(this,"group",new Ae);O(this,"position",new P(33.5,8.5,44.5));O(this,"velocity",new P(0,0,0));O(this,"radius",.42);O(this,"goldenMode",!1);O(this,"ballMesh");O(this,"shadowMesh");O(this,"goalCooldown",0);O(this,"onGoalScored");O(this,"onBallKick");this.ballMesh=this.createVoxelBallMesh(!1),this.group.add(this.ballMesh);let e=new Mr(.42,12);e.rotateX(-Math.PI/2),this.shadowMesh=new V(e,new Ke({color:0,transparent:!0,opacity:.28})),this.group.add(this.shadowMesh)}setGoldenMode(e){this.goldenMode!==e&&(this.goldenMode=e,this.group.remove(this.ballMesh),this.ballMesh.geometry.dispose(),this.ballMesh=this.createVoxelBallMesh(e),this.group.add(this.ballMesh))}createVoxelBallMesh(e){let t=o=>{let a=document.createElement("canvas");a.width=16,a.height=16;let l=a.getContext("2d");l.fillStyle=e?"#ffd633":"#f7f9fc",l.fillRect(0,0,16,16),l.fillStyle=e?"#1D428A":"#1b1f26",o?(l.fillRect(6,0,4,4),l.fillRect(6,12,4,4),l.fillRect(0,6,4,4),l.fillRect(12,6,4,4)):(l.fillRect(5,4,6,7),l.fillRect(4,5,8,5),l.fillRect(0,0,3,3),l.fillRect(13,0,3,3),l.fillRect(0,13,3,3),l.fillRect(13,13,3,3)),l.fillStyle=e?"rgba(255,255,255,0.35)":"rgba(0,0,0,0.12)",l.fillRect(0,0,16,1),l.fillRect(0,0,1,16);let c=new Kt(a);return c.magFilter=Mt,c.minFilter=Mt,c.colorSpace=ft,new we({map:c})},n=t(!1),s=t(!0),r=new K(.72,.72,.72);return new V(r,[n,n,s,s,n,n])}resetToCentreSpot(){this.position.set(33.5,8.6,44.5),this.velocity.set(0,2.5,0)}summonInFrontOfPlayer(e,t,n){let s=e.x-Math.sin(t)*1.65,r=e.z-Math.cos(t)*1.65,o=n.getHighestSolidY(s,r);this.position.set(s,Math.max(e.y+.55,o+.55),r),this.velocity.set(0,2.4,0)}superKick(e,t=18.5){let n=new P(e.x,0,e.z);n.lengthSq()<.001&&n.set(0,0,-1),n.normalize(),this.velocity.x=n.x*t,this.velocity.z=n.z*t,this.velocity.y=Math.max(5.8,e.y*11.5+6.4),this.onBallKick?.(1)}update(e,t,n,s,r){let o=Math.min(e,.05);this.goalCooldown>0&&(this.goalCooldown-=o),this.velocity.y-=21*o;let a=this.position.x-n.x,l=this.position.z-n.z,c=this.position.y-(n.y+.55),h=Math.hypot(a,l);if(h<.88&&Math.abs(c)<1.15){let u=h>.01?a/h:0,p=h>.01?l/h:-1,_=Math.max(5.5,Math.hypot(s.x,s.z)*1.45);this.velocity.x=u*_,this.velocity.z=p*_,this.velocity.y<2.2&&(this.velocity.y=2.6),this.position.x=n.x+u*.9,this.position.z=n.z+p*.9,this.onBallKick?.(.45)}r&&Math.hypot(this.position.x-r.x,this.position.z-r.z)<.85&&this.position.y<r.y+1.85&&(this.velocity.z=Math.abs(this.velocity.z)*.75+4.5,this.velocity.x+=(this.position.x-r.x)*6,this.velocity.y=4.2,this.onBallKick?.(.6)),this.position.y+=this.velocity.y*o,t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y-this.radius),Math.floor(this.position.z))?(this.position.y=Math.floor(this.position.y-this.radius)+1+this.radius,Math.abs(this.velocity.y)>1.6?this.velocity.y=-this.velocity.y*.64:this.velocity.y=0,this.velocity.x*=Math.pow(.22,o),this.velocity.z*=Math.pow(.22,o)):(this.velocity.x*=Math.pow(.75,o),this.velocity.z*=Math.pow(.75,o)),this.velocity.y>0&&t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y+this.radius),Math.floor(this.position.z))&&(this.velocity.y=-this.velocity.y*.6);let f=this.position.x+this.velocity.x*o;t.isSolid(Math.floor(f+Math.sign(this.velocity.x)*this.radius),Math.floor(this.position.y),Math.floor(this.position.z))?this.velocity.x=-this.velocity.x*.68:this.position.x=f;let d=this.position.z+this.velocity.z*o;if(t.isSolid(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(d+Math.sign(this.velocity.z)*this.radius))){let p=t.getBlock(Math.floor(this.position.x),Math.floor(this.position.y),Math.floor(d+Math.sign(this.velocity.z)*this.radius))===24?.2:.68;this.velocity.z=-this.velocity.z*p}else this.position.z=d;this.ballMesh.position.copy(this.position),this.ballMesh.rotation.x+=this.velocity.z*o*1.9,this.ballMesh.rotation.z-=this.velocity.x*o*1.9;let m=t.getHighestSolidY(this.position.x,this.position.z);this.shadowMesh.position.set(this.position.x,m+.02,this.position.z);let x=Math.max(0,this.position.y-m),g=Math.max(.35,1-x*.08);if(this.shadowMesh.scale.set(g,g,g),this.goalCooldown<=0){for(let p of sh)if(this.position.x>=p.minX&&this.position.x<=p.maxX&&this.position.y>=p.minY&&this.position.y<=p.maxY&&this.position.z>=p.minZ&&this.position.z<=p.maxZ){this.goalCooldown=2.6,this.onGoalScored?.(p.name,this.position.clone());return}if(this.velocity.length()>3){let p=Math.floor(this.position.x),_=Math.floor(this.position.y),v=Math.floor(this.position.z);for(let[E,L]of[[1,0],[-1,0],[0,1],[0,-1]])if(t.getBlock(p+E,_,v+L)===24&&(v<22||v>66||p<27||p>39)){this.goalCooldown=2.6,this.onGoalScored?.("Harvey's Custom Goal",this.position.clone());return}}}}};var zr=class{constructor(e){O(this,"position",new P(33.5,9.5,61.5));O(this,"velocity",new P(0,0,0));O(this,"yaw",0);O(this,"pitch",.08);O(this,"isGrounded",!1);O(this,"isFlying",!1);O(this,"isRidingUnicorn",!1);O(this,"iceWalkEnabled",!1);O(this,"thirdPerson",!1);O(this,"avatarScale",1);O(this,"speedMultiplier",1);O(this,"selectedBlock",40);O(this,"halfWidth",.3);O(this,"height",1.72);O(this,"eyeHeight",1.52);O(this,"fpGroup",new Ae);O(this,"fpHeldMesh");O(this,"fpArmMesh");O(this,"fpUnicornHead",new Ae);O(this,"atlasTexture");O(this,"avatarGroup",new Ae);O(this,"princessBody",new Ae);O(this,"mountGroup",new Ae);O(this,"leftWingPivot",new Ae);O(this,"rightWingPivot",new Ae);O(this,"leftArmPivot",new Ae);O(this,"rightArmPivot",new Ae);O(this,"leftLegPivot",new Ae);O(this,"rightLegPivot",new Ae);O(this,"headGroup",new Ae);O(this,"walkPhase",0);O(this,"swingTimer",0);O(this,"stepSoundAccum",0);O(this,"sparkleAccum",0);O(this,"onFootstep");O(this,"onCloudBounce");O(this,"onUnicornSparkle");O(this,"onIceStepFreeze");this.atlasTexture=e;let t=new K(.15,.44,.15);this.fpArmMesh=new V(t,new we({color:8378623})),this.fpArmMesh.position.set(.46,-.44,-.56),this.fpArmMesh.rotation.set(.45,-.3,-.25);let n=new V(new K(.16,.07,.16),new we({color:16744121}));n.position.y=.18,this.fpArmMesh.add(n);let s=new V(new K(.14,.12,.14),new we({color:16173480}));s.position.y=.25,this.fpArmMesh.add(s),this.fpHeldMesh=this.buildHeldBlockMesh(this.selectedBlock),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.buildFpUnicornHead(),this.fpUnicornHead.visible=!1,this.fpGroup.add(this.fpArmMesh,this.fpHeldMesh,this.fpUnicornHead),this.buildPrincessRosieAndUnicorn(),this.avatarGroup.visible=!1}buildFpUnicornHead(){let e=new we({color:16777215}),t=new we({color:16745921}),n=new we({color:16766720}),s=new we({color:6551023}),r=new V(new K(.24,.34,.26),e);r.position.set(0,-.46,-.72),r.rotation.x=.3;let o=new V(new K(.26,.22,.34),e);o.position.set(0,-.28,-.82);let a=new V(new K(.06,.24,.06),n);a.position.set(0,-.1,-.84),a.rotation.x=-.25;let l=new V(new K(.06,.1,.05),t);l.position.set(-.09,-.15,-.74);let c=l.clone();c.position.x=.09;let h=new V(new K(.08,.14,.12),t);h.position.set(0,-.22,-.66);let f=new V(new K(.08,.14,.12),s);f.position.set(0,-.34,-.62),this.fpUnicornHead.add(r,o,a,l,c,h,f)}setSelectedBlock(e){this.selectedBlock!==e&&(this.selectedBlock=e,this.fpGroup.remove(this.fpHeldMesh),this.fpHeldMesh.geometry.dispose(),this.fpHeldMesh=this.buildHeldBlockMesh(e),this.fpHeldMesh.position.set(.44,-.34,-.62),this.fpHeldMesh.rotation.set(.22,-.65,.05),this.fpGroup.add(this.fpHeldMesh),this.triggerSwing())}triggerSwing(){this.swingTimer=.24}buildHeldBlockMesh(e){let t=nt[e]??nt[40],n=new K(.28,.28,.28),s=n.getAttribute("uv"),r=1/Dt,o=1/xs,a=.001,l=[t.tiles[1],t.tiles[1],t.tiles[0],t.tiles[2],t.tiles[1],t.tiles[1]];for(let h=0;h<6;h++){let f=l[h],d=f%Dt,m=Math.floor(f/Dt),x=d*r+a,g=(d+1)*r-a,u=1-m*o-a,p=1-(m+1)*o+a,_=h*4;s.setXY(_+0,x,u),s.setXY(_+1,g,u),s.setXY(_+2,x,p),s.setXY(_+3,g,p)}s.needsUpdate=!0;let c=new V(n,new we({map:this.atlasTexture,alphaTest:.3}));if(t.isLego){let h=new we({color:t.studColor??16737971});for(let f of[-.065,.065])for(let d of[-.065,.065]){let m=new V(new K(.065,.045,.065),h);m.position.set(f,.16,d),c.add(m)}}return c}buildPrincessRosieAndUnicorn(){let e=new we({color:16239536}),t=new we({color:13208139}),n=new we({color:16744121}),s=new we({color:8378623}),r=new we({color:16766720}),o=new V(new K(.45,.45,.45),e);o.position.y=.22;let a=new V(new K(.48,.14,.48),t);a.position.y=.41;let l=new V(new K(.48,.56,.14),t);l.position.set(0,.15,.2);let c=new V(new K(.38,.09,.38),r);c.position.set(0,.5,0);let h=new V(new K(.16,.15,.08),r);h.position.set(0,.56,-.16);let f=new V(new K(.08,.08,.1),new Ke({color:16727450}));f.position.set(0,.55,-.17);let d=new Ke({color:2781147}),m=new V(new K(.07,.07,.02),d);m.position.set(-.1,.24,-.23);let x=m.clone();x.position.x=.1;let g=new V(new K(.14,.04,.02),new Ke({color:14701192}));g.position.set(0,.13,-.23),this.headGroup.add(o,a,l,c,h,f,m,x,g),this.headGroup.position.set(0,1.24,0);let u=new V(new K(.44,.52,.24),n);u.position.set(0,.98,0);let p=new V(new K(.56,.38,.38),n);p.position.set(0,.55,0);let _=new V(new K(.46,.72,.05),new we({color:10217727,transparent:!0,opacity:.85}));_.position.set(0,.82,.16),_.rotation.x=.12;let v=()=>{let J=new Ae,W=new V(new K(.2,.22,.2),s);W.position.y=-.11;let te=new V(new K(.17,.34,.17),e);return te.position.y=-.36,J.add(W,te),J};this.leftArmPivot=v(),this.leftArmPivot.position.set(-.32,1.22,0),this.rightArmPivot=v(),this.rightArmPivot.position.set(.32,1.22,0);let E=()=>{let J=new Ae,W=new V(new K(.18,.34,.18),e);W.position.y=-.18;let te=new V(new K(.2,.12,.24),s);return te.position.set(0,-.4,-.02),J.add(W,te),J};this.leftLegPivot=E(),this.leftLegPivot.position.set(-.11,.46,0),this.rightLegPivot=E(),this.rightLegPivot.position.set(.11,.46,0),this.princessBody.add(this.headGroup,u,p,_,this.leftArmPivot,this.rightArmPivot,this.leftLegPivot,this.rightLegPivot);let L=new we({color:16777215}),R=new V(new K(.62,.56,1.22),L);R.position.set(0,.72,0);let w=new V(new K(.66,.12,.54),n);w.position.set(0,.98,.04);let C=new V(new K(.32,.52,.34),L);C.position.set(0,1.08,-.52),C.rotation.x=.25;let M=new V(new K(.36,.32,.48),L);M.position.set(0,1.32,-.72);let b=new V(new K(.08,.34,.08),r);b.position.set(0,1.58,-.82),b.rotation.x=-.3,[16737971,16769095,6080767,12021503].forEach((J,W)=>{let te=new V(new K(.12,.13,.16),new we({color:J}));te.position.set(0,1.32-W*.11,-.44+W*.03);let X=te.clone();X.position.set(0,.84-W*.12,.68+W*.05),this.mountGroup.add(te,X)});for(let[J,W]of[[-.2,-.42],[.2,-.42],[-.2,.42],[.2,.42]]){let te=new V(new K(.18,.46,.18),L);te.position.set(J,.26,W);let X=new V(new K(.19,.09,.19),r);X.position.set(J,.05,W),this.mountGroup.add(te,X)}let Y=new we({color:16054783}),H=new V(new K(.68,.1,.44),Y);H.position.x=-.34,this.leftWingPivot.add(H),this.leftWingPivot.position.set(-.3,.96,-.05);let Z=new V(new K(.68,.1,.44),Y);Z.position.x=.34,this.rightWingPivot.add(Z),this.rightWingPivot.position.set(.3,.96,-.05),this.mountGroup.add(R,w,C,M,b,this.leftWingPivot,this.rightWingPivot),this.mountGroup.visible=!1,this.avatarGroup.add(this.mountGroup,this.princessBody)}update(e,t,n,s){let r=Math.min(e,.05);if(this.iceWalkEnabled){let _=Math.floor(this.position.x),v=Math.floor(this.position.y-.2),E=Math.floor(this.position.z),L=!1;for(let R=-1;R<=1;R++)for(let w=-1;w<=1;w++)for(let C of[v,v-1])n.getBlock(_+w,C,E+R)===10&&(n.setBlock(_+w,C,E+R,50,!0),L=!0);L&&this.onIceStepFreeze?.(this.position.clone())}let o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),l=Math.cos(this.yaw),c=-Math.sin(this.yaw),h=l*t.moveX+o*t.moveZ,f=c*t.moveX+a*t.moveZ,d=Math.hypot(h,f);d>1&&(h/=d,f/=d);let m=(this.isFlying?11.2:this.isRidingUnicorn?8.8:6.3)*this.speedMultiplier;this.velocity.x=h*m,this.velocity.z=f*m;let x=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.4),Math.floor(this.position.z))===10,g=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.25),Math.floor(this.position.z))===16;if(this.isFlying){let _=0;t.jump&&(_+=8),t.descend&&(_-=8),this.velocity.y=_}else this.isRidingUnicorn?t.jump?(this.velocity.y=7.4,this.isGrounded=!1):(this.velocity.y-=13*r,this.velocity.y=Math.max(this.velocity.y,-4.5)):g?(this.velocity.y=11.5,this.isGrounded=!1):x?(this.velocity.y-=8.5*r,this.velocity.y=Math.max(this.velocity.y,-3.2),t.jump&&(this.velocity.y=5.4)):(this.velocity.y-=24*r,t.jump&&this.isGrounded&&(this.velocity.y=8.9,this.isGrounded=!1));this.moveWithCollision(n,r,!this.isFlying&&d>.15),this.position.x=Math.max(1.4,Math.min(xt-1.4,this.position.x)),this.position.z=Math.max(1.4,Math.min(St-1.4,this.position.z)),this.position.y>128&&(this.position.y=128,this.velocity.y=Math.min(0,this.velocity.y)),this.position.y<Tt+1.1&&(this.position.y=n.getHighestSolidY(this.position.x,this.position.z)+.1,this.velocity.y=0);let u=n.getBlock(Math.floor(this.position.x),Math.floor(this.position.y-.08),Math.floor(this.position.z));(u===56||u===17)&&this.isGrounded&&!this.isFlying&&(this.velocity.y=nt[u].bounce??15.5,this.isGrounded=!1,this.onCloudBounce?.());let p=Math.hypot(this.velocity.x,this.velocity.z);p>.4?(this.walkPhase+=r*p*1.65,this.isGrounded&&(this.stepSoundAccum+=r*p,this.stepSoundAccum>2.2&&(this.stepSoundAccum=0,this.onFootstep?.(u||38))),this.isRidingUnicorn&&(this.sparkleAccum+=r,this.sparkleAccum>.16&&(this.sparkleAccum=0,this.onUnicornSparkle?.(this.position.clone())))):this.walkPhase*=.85,this.swingTimer>0&&(this.swingTimer=Math.max(0,this.swingTimer-r)),this.syncCameraAndModels(s,n,p)}moveWithCollision(e,t,n){let s=this.velocity.y*t;this.position.y+=s,this.collides(e,this.position.x,this.position.y,this.position.z)?(this.position.y-=s,s<0&&(this.isGrounded=!0),this.velocity.y=0):s!==0&&(this.isGrounded=!1);let r=this.velocity.x*t;this.position.x+=r,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.x-=r,this.velocity.x=0));let o=this.velocity.z*t;this.position.z+=o,this.collides(e,this.position.x,this.position.y,this.position.z)&&(n&&this.isGrounded&&!this.collides(e,this.position.x,this.position.y+1.05,this.position.z)?this.position.y+=1.05:(this.position.z-=o,this.velocity.z=0))}collides(e,t,n,s){let r=Math.floor(t-this.halfWidth),o=Math.floor(t+this.halfWidth),a=Math.floor(n),l=Math.floor(n+this.height),c=Math.floor(s-this.halfWidth),h=Math.floor(s+this.halfWidth);for(let f=a;f<=l;f++)for(let d=c;d<=h;d++)for(let m=r;m<=o;m++)if(e.isSolid(m,f,d))return!0;return!1}overlapsBlock(e,t,n){return this.position.x+this.halfWidth>e&&this.position.x-this.halfWidth<e+1&&this.position.y+this.height>t&&this.position.y<t+1&&this.position.z+this.halfWidth>n&&this.position.z-this.halfWidth<n+1}syncCameraAndModels(e,t,n){let s=this.isRidingUnicorn?.45:0,r=new P(this.position.x,this.position.y+this.eyeHeight*this.avatarScale+s,this.position.z),o=this.swingTimer>0?Math.sin(this.swingTimer/.24*Math.PI):0,a=n>.3&&this.isGrounded?Math.sin(this.walkPhase)*.025:0;if(this.avatarGroup.visible=this.thirdPerson,this.avatarGroup.position.copy(this.position),this.avatarGroup.rotation.y=this.yaw,this.avatarGroup.scale.setScalar(this.avatarScale),this.headGroup.rotation.x=this.pitch*.65,this.mountGroup.visible=this.isRidingUnicorn,this.princessBody.position.y=this.isRidingUnicorn?.58:0,this.isRidingUnicorn){let c=Math.sin(performance.now()*.012)*.45;this.leftWingPivot.rotation.z=c,this.rightWingPivot.rotation.z=-c}let l=!this.isRidingUnicorn&&n>.3?Math.sin(this.walkPhase)*.68:0;if(this.leftLegPivot.rotation.x=l,this.rightLegPivot.rotation.x=-l,this.leftArmPivot.rotation.x=-l*.7,this.rightArmPivot.rotation.x=l*.7-o*1.4,this.fpGroup.visible=!this.thirdPerson,this.fpUnicornHead.visible=this.isRidingUnicorn,this.fpUnicornHead.position.y=Math.sin(this.walkPhase*.8)*.02,this.fpHeldMesh.position.set(.44-o*.14,-.34+a-o*.1,-.62-o*.15),this.fpHeldMesh.rotation.set(.22-o*.8,-.65+o*.3,.05),this.fpArmMesh.position.set(.46,-.44+a-o*.08,-.56-o*.1),e.rotation.set(this.pitch,this.yaw,0,"YXZ"),!this.thirdPerson)e.position.set(r.x,r.y+a*1.2,r.z);else{let h=new P(0,0,-1).applyEuler(e.rotation).clone().negate(),f=this.isRidingUnicorn?4.5:3.8,d=t.raycast(r,h,f);d&&d.distance>.6&&(f=Math.max(.9,d.distance-.35)),e.position.copy(r).addScaledVector(h,f),e.position.y+=.35}}};function k0(i=!0){let e=new Ae,t=new we({color:16777215}),n=new we({color:16754377}),s=new we({color:16766720}),r=new we({color:16735400}),o=new Ke({color:2495539}),a=new V(new K(.48,.42,.68),t);a.position.set(0,.36,.04);let l=new V(new K(.36,.12,.52),n);l.position.set(0,.2,.02);let c=new V(new K(.44,.38,.42),t);c.position.set(0,.64,-.32);let h=new V(new K(.1,.08,.06),r);h.position.set(0,.62,-.55);for(let v of[-.15,.15]){let E=new V(new K(.08,.1,.05),o);E.position.set(v,.68,-.53);let L=new V(new K(.1,.06,.05),n);L.position.set(v*1.15,.58,-.53),e.add(E,L)}let f=new Ae;f.position.set(0,.82,-.3);for(let v of[-.12,.12]){let E=new V(new K(.13,.42,.09),t);E.position.set(v,.2,0),E.rotation.z=v<0?.08:-.08;let L=new V(new K(.07,.32,.04),n);L.position.set(v,.2,-.04),L.rotation.z=E.rotation.z,f.add(E,L)}let d=new V(new K(.18,.1,.14),s);d.position.set(0,.06,-.04);let m=new V(new K(.22,.08,.06),r);m.position.set(0,.05,-.12),f.add(d,m);let x=new V(new K(.2,.2,.2),t);x.position.set(0,.42,.44);for(let[v,E,L,R]of[[-.15,-.2,.13,.16],[.15,-.2,.13,.16],[-.17,.22,.15,.24],[.17,.22,.15,.24]]){let w=new V(new K(L,.16,R),t);w.position.set(v,.08,E),e.add(w)}let g=new Ae,u=new V(new K(.12,.12,.34),new we({color:16754176})),p=new V(new K(.08,.08,.14),s);p.position.z=-.14;let _=new V(new K(.16,.14,.1),new we({color:3787096}));if(_.position.z=.18,g.add(u,p,_),g.position.set(0,.48,-.68),g.rotation.y=.35,g.visible=!1,e.add(a,l,c,h,f,x,g),i&&typeof document<"u"){let v=document.createElement("canvas");v.width=340,v.height=88;let E=v.getContext("2d");E.fillStyle="rgba(214, 51, 132, 0.92)",E.strokeStyle="#FFD700",E.lineWidth=7,E.beginPath(),E.roundRect(8,8,324,72,20),E.fill(),E.stroke(),E.fillStyle="#FFFFFF",E.font='900 28px "Trebuchet MS", Arial, sans-serif',E.textAlign="center",E.textBaseline="middle",E.fillText("\u{1F430} FLOPSY",170,44);let L=new Kt(v);L.colorSpace=ft;let R=new wn(new An({map:L,transparent:!0}));R.name="pet-label",R.scale.set(1.9,.5,1),R.position.set(0,1.56,-.15),e.add(R)}return{root:e,earsPivot:f,carrotGroup:g}}var Gr=class{constructor(){O(this,"group",new Ae);O(this,"snowingEnabled",!0);O(this,"goldenRainbowTrail",!1);O(this,"bunnyCompanionActive",!0);O(this,"flopsyRig");O(this,"bunnyHopPhase",0);O(this,"bunnyTrickTimer",0);O(this,"unicorns",[]);O(this,"snowflakes",[]);O(this,"cloudsGroup",new Ae);O(this,"particles",[]);O(this,"magicCastCount",0);this.buildMeadowUnicorns(),this.buildFlopsyRoyalBunny(),this.buildSnowfall(),this.buildPastelClouds()}buildFlopsyRoyalBunny(){this.flopsyRig=k0(!0),this.flopsyRig.root.position.set(35,9,60.5),this.group.add(this.flopsyRig.root)}cuddleAndFeedBunny(e,t,n){this.bunnyCompanionActive=!0;let s=e.x-Math.sin(t)*1.9,r=e.z-Math.cos(t)*1.9,o=n.getHighestSolidY(s,r),a=e.y>o+2?e.y:o;this.flopsyRig.root.position.set(s,a,r),this.flopsyRig.root.rotation.y=t+Math.PI,this.bunnyTrickTimer=2.2,this.flopsyRig.carrotGroup.visible=!0;let l=new P(s,a+.85,r);return this.spawnParticles(l,[16737971,16766720,16754377,16777215,16747520],34,6.8),l}buildMeadowUnicorns(){let e=[[39,57,16777215,16737971],[58,72,16770804,12021503],[69,86,16777215,6080767],[55,92,15918847,16745921],[88,56,14677759,6551023],[72,54,16777215,16766720]],t=new we({color:16766720}),n=new Ke({color:3874388});for(let[s,r,o,a]of e){let l=new Ae,c=new we({color:o}),h=new we({color:a}),f=new V(new K(.58,.52,1.12),c);f.position.y=.68;let d=new V(new K(.3,.48,.32),c);d.position.set(0,1,-.46),d.rotation.x=.22;let m=new V(new K(.34,.3,.44),c);m.position.set(0,1.24,-.66);let x=new V(new K(.08,.34,.08),t);x.position.set(0,1.48,-.76),x.rotation.x=-.28;let g=new V(new K(.05,.06,.05),n);g.position.set(-.16,1.26,-.72);let u=g.clone();u.position.x=.16;let p=new V(new K(.12,.44,.16),h);p.position.set(0,1.06,-.34);let _=new V(new K(.14,.46,.18),h);_.position.set(0,.64,.64),_.rotation.x=.3;for(let[C,M]of[[-.18,-.38],[.18,-.38],[-.18,.38],[.18,.38]]){let b=new V(new K(.16,.44,.16),c);b.position.set(C,.24,M);let I=new V(new K(.17,.08,.17),t);I.position.set(C,.04,M),l.add(b,I)}let v=new we({color:16777215}),E=new Ae,L=new V(new K(.54,.08,.38),v);L.position.x=-.27,E.add(L),E.position.set(-.26,.9,-.05);let R=new Ae,w=new V(new K(.54,.08,.38),v);w.position.x=.27,R.add(w),R.position.set(.26,.9,-.05),l.add(f,d,m,x,g,u,p,_,E,R),this.group.add(l),this.unicorns.push({mesh:l,leftWing:E,rightWing:R,x:s,z:r,dir:Math.random()*Math.PI*2,timer:2})}}buildSnowfall(){let e=new K(.13,.13,.13),t=new Ke({color:16777215,transparent:!0,opacity:.88});for(let n=0;n<110;n++){let s=new V(e,t);s.position.set(20+Math.random()*92,8+Math.random()*22,20+Math.random()*92),this.snowflakes.push(s),this.group.add(s)}}buildPastelClouds(){let e=new Ke({color:16774651,transparent:!0,opacity:.86});for(let t=0;t<14;t++){let n=6+t%4*3,s=4+t*3%4*2,r=new V(new K(n,1.4,s),e);r.position.set(t*23%128,34+t%3*2,t*31%128),this.cloudsGroup.add(r)}this.group.add(this.cloudsGroup)}spawnParticles(e,t,n=20,s=5.5){let r=new K(.16,.16,.16);for(let o=0;o<n;o++){let a=new Ke({color:t[o%t.length]}),l=new V(r,a);l.position.copy(e);let c=Math.random()*Math.PI*2,h=(.35+Math.random()*.75)*s;this.group.add(l),this.particles.push({mesh:l,vx:Math.cos(c)*h,vy:2.2+Math.random()*s,vz:Math.sin(c)*h,life:.7+Math.random()*.55})}}spawnRainbowFireworks(e){let t=[16737971,16766720,6551023,12021503,16777215,5170845];this.spawnParticles(e.clone().add(new P(0,1.4,0)),t,44,8.2)}castFrozenIceMagic(e,t,n){this.magicCastCount++;let s=[10217727,16777215,6551023,12882175];for(let a=1.2;a<=6.2;a+=.7){let l=e.clone().addScaledVector(t,a);this.spawnParticles(l,s,4,2.4)}let r=n.raycast(e,t,9.5,!0);if(!r){let a=e.clone().addScaledVector(t,5.5);return this.spawnParticles(a,s,28,6.5),{frozeWater:!1,builtSnowman:!1,targetPos:a}}let o=new P(r.x+.5,r.y+1,r.z+.5);if(this.spawnParticles(o,s,32,7),r.blockId===10){for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++)n.getBlock(r.x+l,r.y,r.z+a)===10&&n.setBlock(r.x+l,r.y,r.z+a,l===0&&a===0?14:50,!0);return{frozeWater:!0,builtSnowman:!1,targetPos:o}}if(this.magicCastCount%3===0&&n.inBounds(r.placeX,r.placeY+2,r.placeZ))return n.setBlock(r.placeX,r.placeY,r.placeZ,48,!0),n.setBlock(r.placeX,r.placeY+1,r.placeZ,53,!0),{frozeWater:!1,builtSnowman:!0,targetPos:o};for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=n.getBlock(r.x+l,r.y,r.z+a);(c===38||c===2)&&n.setBlock(r.x+l,r.y,r.z+a,47,!0)}if(n.inBounds(r.placeX,r.placeY,r.placeZ)){let a=this.magicCastCount%2===0?50:14;n.setBlock(r.placeX,r.placeY,r.placeZ,a,!0)}return{frozeWater:!1,builtSnowman:!1,targetPos:o}}update(e,t,n,s=0){let r=Math.min(e,.05),o=performance.now()*.008;this.updateFlopsyBunny(r,t,n,s);for(let a=0;a<this.unicorns.length;a++){let l=this.unicorns[a];l.timer-=r,l.timer<=0&&(l.dir+=(Math.random()-.5)*2,l.timer=2.5+Math.random()*3);let c=l.x-Math.sin(l.dir)*r*.9,h=l.z-Math.cos(l.dir)*r*.9,f=t.getHighestSolidY(l.x,l.z),d=t.getHighestSolidY(c,h),m=t.getBlock(Math.floor(c),d-1,Math.floor(h));Math.abs(d-f)<=1&&m!==10&&c>8&&c<120&&h>18&&h<118?(l.x=c,l.z=h):l.dir+=Math.PI*.7;let x=Math.sin(o+a)*.32;l.leftWing.rotation.z=x,l.rightWing.rotation.z=-x,l.mesh.position.set(l.x,t.getHighestSolidY(l.x,l.z)+Math.abs(Math.sin(o*.7+a))*.08,l.z),l.mesh.rotation.y=l.dir}for(let a=0;a<this.snowflakes.length;a++){let l=this.snowflakes[a];l.visible=this.snowingEnabled,this.snowingEnabled&&(l.position.y-=r*1.9,l.position.x+=Math.sin(o*.3+a)*r*.5,l.position.y<7.5&&l.position.set(n.x+(Math.random()-.5)*42,n.y+12+Math.random()*10,n.z+(Math.random()-.5)*42))}for(let a of this.cloudsGroup.children)a.position.x+=r*.8,a.position.x>136&&(a.position.x=-8);for(let a=this.particles.length-1;a>=0;a--){let l=this.particles[a];if(l.life-=r,l.life<=0){this.group.remove(l.mesh),l.mesh.material.dispose(),this.particles.splice(a,1);continue}l.vy-=12.5*r,l.mesh.position.x+=l.vx*r,l.mesh.position.y+=l.vy*r,l.mesh.position.z+=l.vz*r,l.mesh.rotation.x+=r*5,l.mesh.rotation.y+=r*4}}updateFlopsyBunny(e,t,n,s){if(!this.flopsyRig)return;let r=this.flopsyRig.root,o=r.getObjectByName("pet-label");if(o&&(o.visible=r.position.distanceTo(n)>3),r.visible=this.bunnyCompanionActive,!this.bunnyCompanionActive)return;if(this.bunnyTrickTimer>0){this.bunnyTrickTimer=Math.max(0,this.bunnyTrickTimer-e);let g=t.getHighestSolidY(r.position.x,r.position.z),u=n.y>g+2?n.y:g,p=Math.abs(Math.sin(this.bunnyTrickTimer*9.5))*.82;r.position.y=u+p,r.rotation.y+=e*5.8,this.flopsyRig.earsPivot.rotation.x=Math.sin(this.bunnyTrickTimer*16)*.35,this.flopsyRig.carrotGroup.visible=this.bunnyTrickTimer>.15;return}this.flopsyRig.carrotGroup.visible=!1;let a=n.x+Math.cos(s)*1.55-Math.sin(s)*1.15,l=n.z-Math.sin(s)*1.55-Math.cos(s)*1.15,c=a-r.position.x,h=l-r.position.z,f=Math.hypot(c,h);if(f>26)r.position.set(a,n.y,l);else if(f>.22){let g=Math.min(1,e*6);r.position.x+=c*g,r.position.z+=h*g,r.rotation.y=Math.atan2(-c,-h),this.bunnyHopPhase+=e*11.5}else r.rotation.y=s,this.bunnyHopPhase+=e*3.2;let d=t.getHighestSolidY(r.position.x,r.position.z),m=n.y>d+2.2?n.y:d,x=f>.22?Math.abs(Math.sin(this.bunnyHopPhase))*.42:Math.abs(Math.sin(this.bunnyHopPhase))*.07;r.position.y+=(m+x-r.position.y)*Math.min(1,e*14),this.flopsyRig.earsPivot.rotation.x=Math.sin(this.bunnyHopPhase*1.2)*.22}};function H0(){return{coal:0,ironOre:0,goldOre:0,emeraldGem:0,diamondGem:0,dinoFossil:0,ironBar:0,goldBar:0,emeraldBar:0,diamondBar:0}}function al(i){return{...H0(),...i||{}}}function lh(i){return(i.ironBar||0)+(i.goldBar||0)+(i.emeraldBar||0)+(i.diamondBar||0)}function ll(i,e,t=0){let n=nt[e];if(!n)return null;switch(n.oreDrop){case"coal":return i.coal++,{banner:`\u26CF\uFE0F +1 \u26AB COAL (Pouch: ${i.coal})`,stars:1};case"ironOre":return i.ironOre++,{banner:`\u26CF\uFE0F +1 \u{1FAA8} RAW IRON ORE (Pouch: ${i.ironOre})`,stars:1};case"goldOre":return i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} RAW GOLD ORE (Pouch: ${i.goldOre})`,stars:2};case"emeraldGem":return i.emeraldGem++,{banner:`\u26CF\uFE0F +1 \u{1F49A} EMERALD GEM (Pouch: ${i.emeraldGem})`,stars:2};case"diamondGem":return i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:3};case"dinoFossil":return i.dinoFossil++,{banner:`\u{1F9B4} +1 DINO FOSSIL BONE (Pouch: ${i.dinoFossil})`,stars:4};case"xmasPresent":return i.goldBar++,i.diamondGem++,i.coal++,{banner:"\u{1F381} XMAS PRESENT! +1 \u{1F947} GOLD BAR & +1 \u{1F4A0} DIAMOND!",stars:3}}return e===13?(i.goldOre++,{banner:`\u26CF\uFE0F +1 \u{1F315} GOLD NUGGET (Pouch: ${i.goldOre})`,stars:0}):e===14?(i.diamondGem++,{banner:`\u26CF\uFE0F +1 \u{1F4A0} DIAMOND GEM (Pouch: ${i.diamondGem})`,stars:0}):(e===3||e===4||e===63)&&t>0&&t%4===0?(i.ironOre++,{banner:`\u26CF\uFE0F FOUND +1 \u{1FAA8} IRON ORE IN ROCK! (Pouch: ${i.ironOre})`,stars:0}):null}var z0=[{id:"smelt-iron-blast",title:"\u{1F525} Blast-Smelt 2x Iron Bars",costLabel:"1x \u{1FAA8} Iron Ore + 1x \u26AB Coal",resultLabel:"\u{1F948} +2 Iron Bars!",canSmelt:i=>i.ironOre>=1&&i.coal>=1,smelt:i=>(i.ironOre--,i.coal--,i.ironBar+=2,`\u{1F525} BLAST FURNACE! +2 \u{1F948} IRON BARS (Now: ${i.ironBar})!`)},{id:"smelt-iron",title:"\u{1F948} Smelt Iron Bar",costLabel:"1x \u{1FAA8} Raw Iron Ore",resultLabel:"\u{1F948} +1 Iron Bar",canSmelt:i=>i.ironOre>=1,smelt:i=>(i.ironOre--,i.ironBar++,`\u{1F525} SMELTED +1 \u{1F948} IRON BAR (Now: ${i.ironBar})!`)},{id:"smelt-gold",title:"\u{1F947} Smelt Gold Bar",costLabel:"1x \u{1F315} Raw Gold Ore",resultLabel:"\u{1F947} +1 Gold Bar",canSmelt:i=>i.goldOre>=1,smelt:i=>(i.goldOre--,i.goldBar++,`\u{1F525} SMELTED +1 \u{1F947} GOLD BAR (Now: ${i.goldBar})!`)},{id:"smelt-emerald",title:"\u2747\uFE0F Polish Emerald Bar",costLabel:"1x \u{1F49A} Emerald Gem",resultLabel:"\u2747\uFE0F +1 Emerald Bar",canSmelt:i=>i.emeraldGem>=1,smelt:i=>(i.emeraldGem--,i.emeraldBar++,`\u2728 FORGED +1 \u2747\uFE0F EMERALD BAR (Now: ${i.emeraldBar})!`)},{id:"smelt-diamond",title:"\u{1F48E} Forge Diamond Bar",costLabel:"1x \u{1F4A0} Diamond Gem",resultLabel:"\u{1F48E} +1 Diamond Bar",canSmelt:i=>i.diamondGem>=1,smelt:i=>(i.diamondGem--,i.diamondBar++,`\u{1F48E} FORGED +1 \u{1F48E} DIAMOND BAR (Now: ${i.diamondBar})!`)}];function G0(i){let e=0;for(;i.ironOre>0&&i.coal>0;)i.ironOre--,i.coal--,i.ironBar+=2,e+=2;return i.ironOre>0&&(e+=i.ironOre,i.ironBar+=i.ironOre,i.ironOre=0),i.goldOre>0&&(e+=i.goldOre,i.goldBar+=i.goldOre,i.goldOre=0),i.emeraldGem>0&&(e+=i.emeraldGem,i.emeraldBar+=i.emeraldGem,i.emeraldGem=0),i.diamondGem>0&&(e+=i.diamondGem,i.diamondBar+=i.diamondGem,i.diamondGem=0),e}var ah=[{id:"tnt_pack",emoji:"\u{1F9E8}",title:"Explosive TNT & Mining Pack",costLabel:"1x \u{1F948} Iron Bar + 1x \u26AB Coal",desc:"Equips real Explosive TNT that blows 3D craters through rock & ores!",canCraft:i=>i.ironBar>=1&&i.coal>=1,spend:i=>{i.ironBar-=1,i.coal-=1}},{id:"fluid_pack",emoji:"\u{1F30A}",title:"Flowing Water & Lava Buckets",costLabel:"1x \u{1F948} Iron Bar",desc:"Equips Flowing Water & Lava blocks to pour waterfalls & fill craters!",canCraft:i=>i.ironBar>=1,spend:i=>{i.ironBar-=1}},{id:"gold_blocks",emoji:"\u{1F9F1}",title:"Golden & Candy Castle Blocks",costLabel:"2x \u{1F947} Gold Bars",desc:"Forges shiny Gold Blocks & Candy Cane blocks into your hotbar!",canCraft:i=>i.goldBar>=2,spend:i=>{i.goldBar-=2}},{id:"armour",emoji:"\u{1F6E1}\uFE0F",title:"Forge Diamond Knight Armour",costLabel:"2x \u{1F948} Iron Bars + 1x \u{1F48E} Diamond Bar",desc:"Hammers your bars into full 3D Diamond Knight Armour & Shield!",canCraft:i=>i.ironBar>=2&&i.diamondBar>=1,spend:i=>{i.ironBar-=2,i.diamondBar-=1}},{id:"car",emoji:"\u{1F3CE}\uFE0F",title:"Build Turbo Race Car",costLabel:"3x \u{1F948} Iron Bars + 1x \u{1F947} Gold Bar",desc:"Builds & spawns your drivable 3D Leeds #9 Turbo Sports Car!",canCraft:i=>i.ironBar>=3&&i.goldBar>=1,spend:i=>{i.ironBar-=3,i.goldBar-=1}},{id:"trex",emoji:"\u{1F996}",title:"Revive Rideable T-Rex!",costLabel:"2x \u{1F9B4} Dino Fossils + 1x \u2747\uFE0F Emerald Bar",desc:"Brings ancient Dinosaur Fossils to life as a giant Rideable T-Rex!",canCraft:i=>i.dinoFossil>=2&&i.emeraldBar>=1,spend:i=>{i.dinoFossil-=2,i.emeraldBar-=1}},{id:"pickaxe",emoji:"\u{1F48E}",title:"Forge Diamond Pickaxe",costLabel:"2x \u{1F48E} Diamond Bars + 1x \u{1F947} Gold Bar",desc:"Forges the Legendary 3D Diamond Pickaxe to dig into deep caves!",canCraft:i=>i.diamondBar>=2&&i.goldBar>=1,spend:i=>{i.diamondBar-=2,i.goldBar-=1}}];function ch(i,e,t){i.innerHTML="";let n=document.createElement("div");n.style.cssText="display:flex;flex-wrap:wrap;gap:6px;background:#1c2538;border:2px solid #ffcd00;padding:8px 10px;border-radius:8px;color:#fff;font-weight:900;font-size:13px;justify-content:space-between;align-items:center;";let s=[`\u26AB Coal: ${e.coal}`,`\u{1FAA8} Iron Ore: ${e.ironOre}`,`\u{1F315} Gold Ore: ${e.goldOre}`,`\u{1F49A} Emerald: ${e.emeraldGem}`,`\u{1F4A0} Diamond: ${e.diamondGem}`,`\u{1F9B4} Fossils: ${e.dinoFossil}`,`\u{1F948} Iron Bars: ${e.ironBar}`,`\u{1F947} Gold Bars: ${e.goldBar}`,`\u2747\uFE0F Emerald Bars: ${e.emeraldBar}`,`\u{1F48E} Diamond Bars: ${e.diamondBar}`];n.innerHTML=s.map((d,m)=>`<span style="background:${m>=6?"#2a4d8f":"#2d3340"};padding:4px 8px;border-radius:6px;border:1px solid ${m>=6?"#4eedd9":"#666"};">${d}</span>`).join(""),i.appendChild(n);let r=document.createElement("div");r.style.cssText="display:flex;justify-content:space-between;align-items:center;margin-top:8px;",r.innerHTML='<strong style="font-size:16px;color:#1b2840;">\u{1F525} STEP 1: SMELT RAW ORES INTO BARS</strong>';let o=document.createElement("button");o.className="mc-btn mc-btn-lava",o.style.cssText="padding:7px 12px;font-size:13px;";let a=e.ironOre+e.goldOre+e.emeraldGem+e.diamondGem;o.textContent=a>0?`\u{1F525} SMELT ALL ORES (${a})!`:"\u26CF\uFE0F Mine Rock & Ores First!",o.disabled=a===0,o.style.opacity=a>0?"1":"0.55",o.addEventListener("click",()=>{let d=G0(e);d>0&&t.onSmelt(`\u{1F525} FURNACE SMELTED +${d} SHINY BARS!`)}),r.appendChild(o),i.appendChild(r);let l=document.createElement("div");l.className="cards-grid";for(let d of z0){let m=d.canSmelt(e),x=document.createElement("div");x.className="lego-card",x.innerHTML=`
      <div class="lego-card-title">${d.title}</div>
      <div class="lego-card-desc">Needs: <strong>${d.costLabel}</strong> &rarr; Gives <strong>${d.resultLabel}</strong></div>
    `;let g=document.createElement("button");g.className=`mc-btn ${m?"mc-btn-lava":""}`,g.textContent=m?`\u{1F525} SMELT (${d.resultLabel})`:`\u{1F512} Need ${d.costLabel}`,g.disabled=!m,g.style.opacity=m?"1":"0.55",g.addEventListener("click",()=>{if(!d.canSmelt(e))return;let u=d.smelt(e);t.onSmelt(u)}),x.appendChild(g),l.appendChild(x)}i.appendChild(l);let c=document.createElement("div");c.style.cssText="margin-top:10px;",c.innerHTML='<strong style="font-size:16px;color:#1b2840;">\u{1F6E0}\uFE0F STEP 2: BUILD BLOCKS, ARMOUR, CARS &amp; DINOS FROM BARS</strong>',i.appendChild(c);let h=document.createElement("div");h.className="cards-grid";let f=t.allowedCrafts?ah.filter(d=>t.allowedCrafts.includes(d.id)):ah;for(let d of f){let m=d.canCraft(e),x=document.createElement("div");x.className="lego-card",x.innerHTML=`
      <div class="lego-card-title">${d.emoji} ${d.title}</div>
      <div class="lego-card-desc">${d.desc}<br/><strong>Cost: ${d.costLabel}</strong></div>
    `;let g=document.createElement("button");g.className=`mc-btn ${m?"mc-btn-green":""}`,g.textContent=m?`\u2692\uFE0F BUILD ${d.emoji} NOW!`:`\u{1F512} Need ${d.costLabel}`,g.disabled=!m,g.style.opacity=m?"1":"0.55",g.addEventListener("click",()=>{d.canCraft(e)&&(d.spend(e),t.onCraft(d.id,d))}),x.appendChild(g),h.appendChild(x)}i.appendChild(h)}var Vr=class{constructor(){O(this,"group",new Ae);O(this,"active",!1);O(this,"crystals",[]);O(this,"collectedCount",0);O(this,"onCrystalCollected");O(this,"onHuntCompleted")}startHunt(e){this.stopHunt(),this.active=!0,this.collectedCount=0;let t=[["Pink Castle Crystal",16737971,33.5,45.5],["Royal Bridge Crystal",16766720,48.5,58.5],["Crystal Lagoon Star",6551023,64.5,54.5],["Frozen Palace Gem",8378623,94.5,53.5],["Unicorn Rainbow Heart",12882175,64.5,85.5]];for(let[n,s,r,o]of t){let a=e.getHighestSolidY(r,o),l=new P(r,a+1.15,o),c=new Ae;c.position.copy(l);let h=new V(new ai(.68,0),new we({color:s,emissive:s,emissiveIntensity:.35})),f=new V(new K(1.1,.18,1.1),new Ke({color:16777215}));f.position.y=-.75;let d=new V(new K(.24,22,.24),new Ke({color:s,transparent:!0,opacity:.42}));d.position.y=10,c.add(h,f,d),this.group.add(c),this.crystals.push({name:n,color:s,position:l,collected:!1,mesh:c,gem:h})}}stopHunt(){this.active=!1;for(let e of this.crystals)this.group.remove(e.mesh);this.crystals=[]}update(e,t){if(!this.active)return;let n=performance.now()*.004;for(let s of this.crystals)if(!s.collected&&(s.gem.rotation.y+=e*2.4,s.gem.position.y=Math.sin(n+s.position.x)*.25,t.distanceTo(s.position)<2.6&&(s.collected=!0,s.mesh.visible=!1,this.collectedCount++,this.onCrystalCollected?.(this.collectedCount,this.crystals.length,s.position.clone()),this.collectedCount>=this.crystals.length))){let r=s.position.clone();this.stopHunt(),this.onHuntCompleted?.(r);return}}};var Xr=[{id:"starwand",emoji:"\u{1FA84}",label:"STAR WAND",color:"#e03e8d"},{id:"freezeray",emoji:"\u2744\uFE0F",label:"FREEZE RAY",color:"#2298d6"},{id:"potion",emoji:"\u{1F9EA}",label:"MAGIC POTION",color:"#9146e8"},{id:"pets",emoji:"\u{1F43E}",label:"PET PARADE",color:"#d99b00"}],Wr=class{constructor(){O(this,"group",new Ae);O(this,"jetpackActive",!1);O(this,"iceBridgeActive",!1);O(this,"potionStage","normal");O(this,"petsActive",!1);O(this,"slimeWaveActive",!1);O(this,"slimes",[]);O(this,"slimesRemaining",0);O(this,"projectiles",[]);O(this,"beams",[]);O(this,"petMeshes",[]);O(this,"portalSignSprites",[]);O(this,"portalCooldown",.45);O(this,"nextSlimeId",1);O(this,"wandShotCounter",0);O(this,"onSpawnParticles");O(this,"onSlimePopped");O(this,"onSlimeWaveCleared");O(this,"onSlimeBoingPlayer");O(this,"onEnterPortal");O(this,"onBlockChanged");O(this,"onHitTntBlock");this.buildPetSquad()}syncPortalSignForWorld(e){for(let n of this.portalSignSprites)this.group.remove(n),n.material.map?.dispose(),n.material.dispose();this.portalSignSprites=[];let t=(n,s,r,o,a)=>{let l=document.createElement("canvas");l.width=512,l.height=128;let c=l.getContext("2d");c.fillStyle=s,c.strokeStyle="#FFD700",c.lineWidth=10,c.beginPath(),c.roundRect(12,12,488,104,24),c.fill(),c.stroke(),c.fillStyle="#FFFFFF",c.font='900 34px "Trebuchet MS", Arial, sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(n,256,64);let h=new Kt(l);h.colorSpace=ft;let f=new wn(new An({map:h,transparent:!0}));f.scale.set(5.6,1.4,1),f.position.set(r,o,a),this.group.add(f),this.portalSignSprites.push(f)};if(e==="christmas")t("\u26BD HARVEY'S STADIUM PORTAL","rgba(29, 66, 138, 0.94)",50.5,17.2,65.5),t("\u{1F451} ROSIE'S CASTLE PORTAL","rgba(186, 38, 128, 0.94)",78.5,17.2,65.5);else{let n=e==="rosie"||e==="frozen"||e==="rainbow",s=n?ui:hi;t(s.label,n?"rgba(29, 66, 138, 0.92)":"rgba(186, 38, 128, 0.92)",s.x,17.2,s.z+.5),t(Ji.label,"rgba(180, 22, 36, 0.95)",Ji.x,-6.6,Ji.z+.5)}this.portalCooldown=Math.max(this.portalCooldown,.45)}buildPetSquad(){let e=[{body:16761570,accent:16766720,ears:"unicorn"},{body:15247432,accent:7028249,ears:"puppy"},{body:16777215,accent:16752334,ears:"bunny"}];for(let t of e){let n=new Ae,s=new we({color:t.body}),r=new we({color:t.accent}),o=new Ke({color:1973028}),a=new V(new K(.38,.32,.56),s);a.position.y=.32;let l=new V(new K(.32,.28,.32),s);l.position.set(0,.52,-.26);let c=new V(new K(.05,.05,.03),o);c.position.set(-.09,.54,-.43);let h=c.clone();if(h.position.x=.09,t.ears==="unicorn"){let d=new V(new K(.06,.2,.06),r);d.position.set(0,.72,-.32),n.add(d)}else if(t.ears==="bunny"){let d=new V(new K(.08,.24,.06),r);d.position.set(-.08,.74,-.24);let m=d.clone();m.position.x=.08,n.add(d,m)}else{let d=new V(new K(.08,.14,.1),r);d.position.set(-.16,.54,-.24);let m=d.clone();m.position.x=.16,n.add(d,m)}for(let[d,m]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]]){let x=new V(new K(.1,.2,.1),s);x.position.set(d,.1,m),n.add(x)}let f=new V(new K(.1,.14,.14),r);f.position.set(0,.42,.32),n.add(a,l,c,h,f),n.visible=!1,this.group.add(n),this.petMeshes.push(n)}}startSlimeWave(e,t){this.stopSlimeWave(),this.slimeWaveActive=!0;let n=[6871115,16735416,3716863,16764928,10639871,3073691,16743209,6087142];for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=6.5+s%2*3,a=Math.max(8,Math.min(120,e.x+Math.cos(r)*o)),l=Math.max(18,Math.min(116,e.z+Math.sin(r)*o)),c=t.getHighestSolidY(a,l)+.6,h=new Ae,f=n[s%n.length],d=new V(new K(1.05,1.05,1.05),new we({color:f,transparent:!0,opacity:.82}));d.position.y=.52;let m=new V(new K(.62,.62,.62),new we({color:f}));m.position.y=.52;let x=new Ke({color:16777215}),g=new Ke({color:1118481});for(let _ of[-.22,.22]){let v=new V(new K(.22,.22,.06),x);v.position.set(_,.66,-.52);let E=new V(new K(.11,.11,.08),g);E.position.set(_,.65,-.53),h.add(v,E)}let u=new V(new K(.24,.09,.06),g);u.position.set(0,.36,-.52),h.add(d,m,u);let p=new V(new K(1.32,1.32,1.32),new we({color:10217727,transparent:!0,opacity:.62,emissive:2254472}));p.position.y=.64,p.visible=!1,h.add(p),h.position.set(a,c,l),this.group.add(h),this.slimes.push({id:this.nextSlimeId++,group:h,iceShell:p,pos:new P(a,c,l),vel:new P,color:f,frozen:!1,hopTimer:.3+s%4*.25})}this.slimesRemaining=this.slimes.length}clearProjectiles(){for(let e of this.projectiles)this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose();this.projectiles.length=0;for(let e of this.beams)this.group.remove(e.mesh);this.beams.length=0}stopSlimeWave(){this.slimeWaveActive=!1;for(let e of this.slimes)this.group.remove(e.group);this.slimes=[],this.slimesRemaining=0}usePower(e,t,n,s,r,o){switch(e){case"blaster":{let a=[[30,14886425],[32,16240919],[31,22440],[33,2664261],[34,16743168]],[l,c]=a[Math.floor(Math.random()*a.length)],h=new V(new K(.36,.36,.36),new we({color:c})),f=t.clone().addScaledVector(n,.8);return h.position.copy(f),this.group.add(h),this.projectiles.push({kind:"lego",mesh:h,pos:f,vel:n.clone().normalize().multiplyScalar(29),life:1.6,blockId:l}),"\u{1F52B} LEGO BRICK BLASTER!"}case"lightning":{let a=o.raycast(t,n,22,!0),l=a?new P(a.x+.5,a.y+1,a.z+.5):t.clone().addScaledVector(n,8);this.spawnLightningBolt(l);for(let c=this.slimes.length-1;c>=0;c--)this.slimes[c].pos.distanceTo(l)<6.2&&this.popSlimeAtIndex(c,!1);if(a)for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){let f=a.x+h,d=a.y,m=a.z+c,x=o.getBlock(f,d,m);d>1&&nt[x]?.breakable&&!nt[x]?.requiresDiamondPickaxe&&o.setBlock(f,d,m,0,!0)&&this.onBlockChanged?.(f,d,m,0)}return this.onSpawnParticles?.(l,[16771584,6551023,16777215,1917578],38,9.5),"\u26A1 THOR LIGHTNING SMASH!"}case"jetpack":return this.jetpackActive=!this.jetpackActive,this.jetpackActive&&(r.y=11.5),this.jetpackActive?"\u{1F680} TURBO JETPACK ON! HOLD JUMP TO ROCKET!":"\u{1F680} JETPACK OFF";case"grapple":{let a=o.raycast(t,n,32,!1);if(!a)return r.x=n.x*16,r.z=n.z*16,r.y=Math.max(10,n.y*16+7),"\u{1F578}\uFE0F SUPER LEAP!";let l=new P(a.x+.5,a.y+1.25,a.z+.5);return this.spawnBeamLine(t,l,3800938,.35),s.set(l.x,Math.max(l.y,o.getHighestSolidY(l.x,l.z)+.2),l.z),r.set(0,5.5,0),o.inBounds(a.x,a.y+1,a.z)&&o.getBlock(a.x,a.y+1,a.z)===0&&(o.setBlock(a.x,a.y+1,a.z,17,!0),this.onBlockChanged?.(a.x,a.y+1,a.z,17),s.y=a.y+2.2),this.onSpawnParticles?.(l,[6871115,16777215,16771584],22,6),"\u{1F578}\uFE0F SLIME GRAPPLE ZIP!"}case"starwand":{let a=new V(new ai(.32,0),new Ke({color:16737996})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"star",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(27),life:1.7,blockId:41}),"\u{1FA84} RAINBOW STAR WAND! \u2728"}case"freezeray":{this.iceBridgeActive=!0;let a=new V(new ai(.3,0),new Ke({color:7399679})),l=t.clone().addScaledVector(n,.8);return a.position.copy(l),this.group.add(a),this.projectiles.push({kind:"freeze",mesh:a,pos:l,vel:n.clone().normalize().multiplyScalar(28),life:1.6,blockId:50}),"\u2744\uFE0F ELSA FREEZE-RAY & ICE BRIDGE!"}case"potion":return this.potionStage=this.potionStage==="normal"?"giant":this.potionStage==="giant"?"fairy":"normal",this.onSpawnParticles?.(s,[16737971,12021503,16766720,6551023],28,6.5),this.potionStage==="giant"?"\u{1F9EA} GIANT PRINCESS POTION!":this.potionStage==="fairy"?"\u{1F9EA} SUPER FAIRY SPEED POTION!":"\u{1F9EA} NORMAL SIZE!";case"pets":{this.petsActive=!this.petsActive;for(let a of this.petMeshes)a.visible=this.petsActive,a.position.copy(s);return this.petsActive&&this.onSpawnParticles?.(s,[16745921,16766720,16777215],24,5.5),this.petsActive?"\u{1F43E} ROYAL PET PARADE HERE!":"\u{1F43E} PETS RESTING!"}}}spawnRemoteEffect(e,t,n){e==="lightning"?(this.spawnLightningBolt(n),this.onSpawnParticles?.(n,[16771584,6551023,16777215],24,7.5)):e==="grapple"?this.spawnBeamLine(t,n,3800938,.35):e==="freezeray"?(this.spawnBeamLine(t,n,7399679,.32),this.onSpawnParticles?.(n,[10217727,16777215],18,5)):(this.spawnBeamLine(t,n,16737996,.28),this.onSpawnParticles?.(n,[16737971,16766720,6551023],18,5))}spawnLightningBolt(e){let t=new Ae,n=new Ke({color:16773197}),s=new Ke({color:8451583});for(let r=0;r<7;r++){let o=new V(new K(.38,3.6,.38),r%2===0?n:s);o.position.set(e.x+(r%2===0?.25:-.25),e.y+r*3.2+1.5,e.z),o.rotation.z=r%2===0?.16:-.16,t.add(o)}this.group.add(t),this.beams.push({mesh:t,life:.32})}spawnBeamLine(e,t,n,s){let r=e.distanceTo(t),o=e.clone().add(t).multiplyScalar(.5),a=new V(new K(.14,.14,r),new Ke({color:n}));a.position.copy(o),a.lookAt(t),this.group.add(a),this.beams.push({mesh:a,life:s})}popSlimeAtIndex(e,t){let n=this.slimes[e];if(!n)return;let s=n.pos.clone();this.group.remove(n.group),this.slimes.splice(e,1),this.slimesRemaining=this.slimes.length;let r=t?[10217727,16777215,5172697,16766720]:[n.color,16766720,16777215,16737971];this.onSpawnParticles?.(s.add(new P(0,.6,0)),r,34,8.2),this.onSlimePopped?.(this.slimesRemaining,8,s,t),this.slimeWaveActive&&this.slimes.length===0&&(this.slimeWaveActive=!1,this.onSlimeWaveCleared?.(s))}update(e,t,n,s,r,o){let a=Math.min(e,.05);if(this.portalCooldown>0)this.portalCooldown-=a;else{let l=null;for(let c of[.25,.9,1.5]){for(let h of[-.42,0,.42]){for(let f of[-.42,0,.42]){let d=t.getBlock(Math.floor(n.x+h),Math.floor(n.y+c),Math.floor(n.z+f));if(d===61){l="rosie";break}if(d===62){l="harvey";break}if(d===74){l="christmas";break}}if(l)break}if(l)break}if(l){this.portalCooldown=2.6,this.onEnterPortal?.(l);return}}if(this.jetpackActive&&o&&(s.y=Math.min(11.5,s.y+38*a),Math.random()<.65&&this.onSpawnParticles?.(n.clone().add(new P(0,.2,0)),[16737792,16764160,1917578],2,2.8)),this.iceBridgeActive){let l=Math.floor(n.x-Math.sin(r)*.85),c=Math.floor(n.z-Math.cos(r)*.85),h=Math.floor(n.y-.15);for(let[f,d]of[[Math.floor(n.x),Math.floor(n.z)],[l,c]])t.getBlock(f,h,d)===10&&(t.setBlock(f,h,d,50,!0),this.onBlockChanged?.(f,h,d,50))}for(let l=this.projectiles.length-1;l>=0;l--){let c=this.projectiles[l];if(c.life-=a,c.pos.addScaledVector(c.vel,a),c.mesh.position.copy(c.pos),c.mesh.rotation.x+=a*10,c.mesh.rotation.y+=a*12,Math.random()<.55){let u=c.kind==="freeze"?[10217727,16777215]:c.kind==="star"?[16737971,16766720,6551023]:[16766720,16777215];this.onSpawnParticles?.(c.pos,u,1,1.5)}let h=!1;for(let u=this.slimes.length-1;u>=0;u--){let p=this.slimes[u];if(c.pos.distanceTo(p.pos.clone().add(new P(0,.55,0)))<1.65){h=!0,c.kind==="freeze"&&!p.frozen?(p.frozen=!0,p.iceShell.visible=!0,p.vel.set(0,0,0),this.onSpawnParticles?.(p.pos,[10217727,16777215],20,5)):this.popSlimeAtIndex(u,p.frozen);break}}let f=Math.floor(c.pos.x),d=Math.floor(c.pos.y),m=Math.floor(c.pos.z),x=t.getBlock(f,d,m),g=!h&&t.inBounds(f,d,m)&&(nt[x]?.solid||c.kind==="freeze"&&x===10);if(h||g||c.life<=0){if(g&&x===20)this.onHitTntBlock?.(f,d,m);else if(g){if(c.kind==="lego"){let u=c.pos.clone().addScaledVector(c.vel,-a*1.2),p=Math.floor(u.x),_=Math.floor(u.y),v=Math.floor(u.z);t.inBounds(p,_,v)&&t.getBlock(p,_,v)===0&&(t.setBlock(p,_,v,c.blockId,!0),this.onBlockChanged?.(p,_,v,c.blockId)),this.onSpawnParticles?.(c.pos,[14886425,16240919,22440],12,4.5)}else if(c.kind==="star"){if(this.wandShotCounter++,this.wandShotCounter%3===0&&(x===1||x===38)&&t.inBounds(f,d+5,m)){for(let u=1;u<=3;u++)t.setBlock(f,d+u,m,54,!0),this.onBlockChanged?.(f,d+u,m,54);for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++)t.setBlock(f+u,d+4,m+p,55,!0),this.onBlockChanged?.(f+u,d+4,m+p,55)}else if(nt[x]?.breakable&&d>1){let u=this.wandShotCounter%2===0?13:41;t.setBlock(f,d,m,u,!0),this.onBlockChanged?.(f,d,m,u)}this.onSpawnParticles?.(c.pos,[16737971,16766720,6551023,16777215],18,5.5)}else if(c.kind==="freeze"){for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++){let _=t.getBlock(f+p,d,m+u);if(_===10||_===1||_===38){let v=_===10?50:47;t.setBlock(f+p,d,m+u,v,!0),this.onBlockChanged?.(f+p,d,m+u,v)}}this.onSpawnParticles?.(c.pos,[10217727,16777215,5172697],18,5.5)}}this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),this.projectiles.splice(l,1)}}for(let l=this.beams.length-1;l>=0;l--)this.beams[l].life-=a,this.beams[l].life<=0&&(this.group.remove(this.beams[l].mesh),this.beams.splice(l,1));for(let l of this.slimes){if(l.frozen){l.group.position.copy(l.pos);continue}l.vel.y-=20*a,l.hopTimer-=a;let c=t.getHighestSolidY(l.pos.x,l.pos.z);if(l.pos.y<=c+.02&&(l.pos.y=c,l.vel.y=0,l.vel.x*=.8,l.vel.z*=.8,l.hopTimer<=0)){l.hopTimer=.85+Math.random()*.7;let f=new P(n.x-l.pos.x,0,n.z-l.pos.z);f.lengthSq()>.1&&f.normalize(),l.vel.x=f.x*3.4,l.vel.z=f.z*3.4,l.vel.y=7.6,l.group.rotation.y=Math.atan2(-f.x,-f.z)}l.pos.x=Math.max(6,Math.min(122,l.pos.x+l.vel.x*a)),l.pos.z=Math.max(18,Math.min(118,l.pos.z+l.vel.z*a)),l.pos.y+=l.vel.y*a,l.pos.y<c&&(l.pos.y=c);let h=l.vel.y>1?1.18:l.pos.y<=c+.05?.86:1;if(l.group.scale.set(1/Math.sqrt(h),h,1/Math.sqrt(h)),l.group.position.copy(l.pos),l.pos.distanceTo(n)<1.25){let f=n.clone().sub(l.pos).setY(0).normalize();s.y=Math.max(s.y,9.5),l.vel.x=-f.x*5,l.vel.z=-f.z*5,l.vel.y=5,this.onSlimeBoingPlayer?.()}}if(this.petsActive){let l=performance.now()*.008;this.petMeshes.forEach((c,h)=>{c.visible=!0;let f=1.6+h*1.15,d=(h-1)*.75,m=n.x+Math.sin(r)*f+Math.cos(r)*d,x=n.z+Math.cos(r)*f-Math.sin(r)*d;c.position.x+=(m-c.position.x)*Math.min(1,a*5.5),c.position.z+=(x-c.position.z)*Math.min(1,a*5.5);let g=t.getHighestSolidY(c.position.x,c.position.z);c.position.y=g+Math.abs(Math.sin(l+h*1.5))*.16,c.rotation.y=r})}}};var Xn=typeof location<"u"&&location.origin==="https://schofield90.github.io"&&/^\/(harvey|rosie|daddy)craft\/(index\.html)?$/.test(location.pathname),Vt=Xn&&history.state?.familyPlay===!0,V0=Vt&&history.state?.manual===!0;Vt&&history.replaceState(null,"");function Es(i=!1){history.replaceState({familyPlay:!0,manual:i},""),location.reload()}var cl=Xn?"family-pair-v2:"+location.pathname.split("/")[1]:"",W0=Xn?location.pathname.split("/")[1].replace(/craft$/,""):"";function hl(){try{localStorage.removeItem(cl)}catch{}}function hh(i){if(!i||!Number.isSafeInteger(i.until)||i.until<=Date.now()||typeof i.token!="string"||!/^[a-f0-9]{64}$/.test(i.token)||typeof i.host!="string"||!/^([0-9]{1,3}\.){3}[0-9]{1,3}:4177$/.test(i.host))return!1;let e=i.host.split(":")[0].split(".").map(t=>t.padStart(3,"0")).join("");return dh(e+"000000")?.host===i.host}function X0(){try{let i=JSON.parse(localStorage.getItem(cl)||"null");if(hh(i))return{host:i.host,token:i.token,until:i.until}}catch{}}function uh(i,e,t){let n={host:i,token:e,until:t};if(!(!Xn||!hh(n))){try{localStorage.setItem(cl,JSON.stringify(n))}catch{}return n}}function Y0(i,e){if(!confirm("Forget this game on this browser? Your solo world will stay saved."))return;hl(),e.disabled=!0,e.textContent="Forgetting\u2026";let t,n=()=>{t&&(t.onclose=null),t?.close(),location.reload()},s=window.setTimeout(n,3e3);try{t=new WebSocket("ws://"+i.host+"/pages-v1/"+W0),t.onopen=()=>t.send(JSON.stringify({token:i.token,forget:!0})),t.onclose=()=>{clearTimeout(s),location.reload()}}catch{clearTimeout(s),location.reload()}}function dh(i){let e=i.replace(/[\s-]/g,"");if(!/^\d{8,9}$/.test(e)&&!/^\d{18}$/.test(e))return;let t=e.slice(0,-6),n=t.length===12?t.match(/.{3}/g).map(Number):[192,168,1,Number(t)];if(n.some(o=>o>255)||n[3]===0||n[3]===255)return;let[s,r]=n;if(!(s!==10&&!(s===192&&r===168)&&!(s===172&&r>=16&&r<=31)))return{host:n.join(".")+":4177",pin:e.slice(-6)}}function fh(i){if(!Xn)return;let e=X0();if(!Vt){let s=document.getElementById("btn-play-main"),r=document.createElement("div");r.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px;";let o=document.createElement("button");if(o.id="play-together",o.className="mc-btn mc-btn-green mc-btn-hero",o.textContent="\u{1F44B} PLAY TOGETHER",o.onclick=()=>Es(),s.textContent="\u25B6 PLAY SOLO",s.before(r),r.append(s,o),e){let a=document.createElement("button");a.id="forget-pairing",a.className="mc-btn",a.style.cssText="grid-column:1/-1;font-size:13px;padding:6px",a.textContent="Forget this device",a.onclick=()=>Y0(e,a),r.append(a)}return}if(e&&!V0){window.setTimeout(()=>i(e),0);return}let t=document.createElement("div");t.id="family-code",t.style.cssText="position:fixed;inset:0;z-index:99998;display:grid;place-items:center;background:#10253be8;overflow:auto;touch-action:pan-y;color:white;text-align:center;font:700 16px system-ui;padding:10px",t.innerHTML=`<form style="width:min(94vw,430px);display:grid;gap:12px;padding:16px">
    <label for="join-digits" style="font-size:24px;color:#ffda62;font-weight:900">Play together</label>
    <div id="join-message" role="status">Enter the full Family Play code from the Mac. Allow local network access if asked.</div>
    <input id="join-digits" inputmode="numeric" autocomplete="off" type="text" aria-label="Family Play code" maxlength="21" required placeholder="Family Play code"
      style="width:100%;min-width:0;font:800 24px system-ui;text-align:center;padding:10px;border-radius:8px;border:3px solid #ffd700;color:#15294a;background:white;user-select:text;-webkit-user-select:text">
    <button class="mc-btn mc-btn-green" type="submit">JOIN GAME</button>
    <button class="mc-btn" id="cancel-join" type="button">Back to solo</button>
  </form>`,document.body.append(t);let n=t.querySelector("input");t.querySelector("#cancel-join").onclick=()=>location.reload(),t.querySelector("form").onsubmit=s=>{s.preventDefault();let r=dh(n.value);if(!r){document.getElementById("join-message").textContent="Use the longer Family Play code from the Mac. Include the digits before the six-digit PIN.";return}n.value="",n.blur(),t.remove(),i(r)}}var Yr=[{id:"unicorn-rider",title:"Unicorn Princess!",emoji:"\u{1F984}",desc:"Ride Sparkle your Magic Winged Unicorn!",check:i=>i.unicornRides>=1},{id:"ice-queen",title:"Frozen Ice Queen!",emoji:"\u2744\uFE0F",desc:"Cast Frozen Ice Magic 3 times!",check:i=>i.iceMagicCasts>=3},{id:"crystal-1",title:"Crystal Finder!",emoji:"\u{1F48E}",desc:"Find your first Magic Frozen Crystal!",check:i=>i.crystalsCollected>=1},{id:"crystal-hunt",title:"Frozen Hero Rosie!",emoji:"\u{1F31F}",desc:"Collect all 5 Frozen Crystals in a Hunt!",check:i=>i.crystalHuntsWon>=1},{id:"royal-set",title:"Crown Builder!",emoji:"\u{1F451}",desc:"Finish a Guided Royal or Frozen Set!",check:i=>i.setsCompleted>=1},{id:"castle-builder",title:"Castle Architect!",emoji:"\u{1F3F0}",desc:"Build 25 blocks in your Kingdom!",check:i=>i.blocksPlaced>=25},{id:"rainbow-maker",title:"Rainbow Maker!",emoji:"\u{1F308}",desc:"Place 10 Rainbow or Pastel Bricks!",check:i=>i.rainbowPlaced>=10},{id:"cloud-bouncer",title:"Cloud Bouncer!",emoji:"\u2601\uFE0F",desc:"Bounce 5 times on Pink Bounce Clouds!",check:i=>i.cloudBounces>=5},{id:"pegasus-sky",title:"Sky Pegasus!",emoji:"\u{1FABD}",desc:"Fly high into the fairy clouds!",check:i=>i.flewHigh},{id:"aurora-star",title:"Starlight Princess!",emoji:"\u{1F30C}",desc:"Turn on the Magical Aurora Night Sky!",check:i=>i.visitedAurora},{id:"ice-master",title:"Elsa Magic Master!",emoji:"\u26C4",desc:"Cast Frozen Ice Magic 10 times!",check:i=>i.iceMagicCasts>=10},{id:"bunny-bestie",title:"Best Bunny Friends!",emoji:"\u{1F430}",desc:"Feed Flopsy your Royal Bunny a Golden Carrot!",check:i=>(i.bunnyCuddles??0)>=1},{id:"queen-rosie",title:"Queen Rosie!",emoji:"\u{1F496}",desc:"Unlock 6 Royal Stickers!",check:i=>i.unlockedStickers.length>=6}],ph=(Vt?"family:":"")+"rosiecraft_stats_v1",ul=(Vt?"family:":"")+"rosiecraft_world_v4_";function mh(){let i={unicornRides:0,iceMagicCasts:0,crystalsCollected:0,crystalHuntsWon:0,setsCompleted:0,blocksPlaced:0,rainbowPlaced:0,cloudBounces:0,flewHigh:!1,visitedAurora:!1,unlockedStickers:[],soundEnabled:!0,musicEnabled:!0,voiceEnabled:!0,auroraNightMode:!1,snowingEnabled:!0};try{let e=localStorage.getItem(ph);return e?{...i,...JSON.parse(e)}:i}catch{return i}}function Wt(i){try{localStorage.setItem(ph,JSON.stringify(i))}catch{}}function gh(i){let e=[];for(let t of Yr)!i.unlockedStickers.includes(t.id)&&t.check(i)&&(i.unlockedStickers.push(t.id),e.push(t));return e.length>0&&Wt(i),e}function xh(i,e){try{let t=localStorage.getItem(ul+i);return t?JSON.parse(t):{preset:e,deltas:[]}}catch{return{preset:e,deltas:[]}}}function yh(i,e){try{localStorage.setItem(ul+i,JSON.stringify(e))}catch{}}function _h(i){try{localStorage.removeItem(ul+i)}catch{}}var Eh=[{id:"princess-tiara",name:"Rosie's Golden Tiara",emoji:"\u{1F451}",description:"Build a sparkling Gold and Pink Crystal Crown!",steps:[{dx:-2,dy:0,dz:0,block:13},{dx:-1,dy:0,dz:0,block:13},{dx:0,dy:0,dz:0,block:45},{dx:1,dy:0,dz:0,block:13},{dx:2,dy:0,dz:0,block:13},{dx:-2,dy:1,dz:0,block:41},{dx:-1,dy:1,dz:0,block:13},{dx:0,dy:1,dz:0,block:14},{dx:1,dy:1,dz:0,block:13},{dx:2,dy:1,dz:0,block:41},{dx:-2,dy:2,dz:0,block:13},{dx:0,dy:2,dz:0,block:13},{dx:2,dy:2,dz:0,block:13}]},{id:"frozen-throne",name:"Frozen Ice Throne",emoji:"\u2744\uFE0F",description:"Sparkling Elsa-style Crystal Ice & Diamond Throne!",steps:[{dx:-1,dy:0,dz:0,block:49},{dx:0,dy:0,dz:0,block:50},{dx:1,dy:0,dz:0,block:49},{dx:-1,dy:1,dz:0,block:14},{dx:1,dy:1,dz:0,block:14},{dx:-1,dy:1,dz:-1,block:50},{dx:0,dy:1,dz:-1,block:50},{dx:1,dy:1,dz:-1,block:50},{dx:-1,dy:2,dz:-1,block:14},{dx:0,dy:2,dz:-1,block:51},{dx:1,dy:2,dz:-1,block:14},{dx:0,dy:3,dz:-1,block:14}]},{id:"princess-turret",name:"Pink Castle Tower",emoji:"\u{1F3F0}",description:"Pink Castle Tower with a Bouncy Cloud top!",steps:[{dx:-1,dy:0,dz:0,block:40},{dx:0,dy:0,dz:0,block:39},{dx:1,dy:0,dz:0,block:40},{dx:-1,dy:1,dz:0,block:40},{dx:0,dy:1,dz:0,block:45},{dx:1,dy:1,dz:0,block:40},{dx:-1,dy:2,dz:0,block:43},{dx:0,dy:2,dz:0,block:43},{dx:1,dy:2,dz:0,block:43},{dx:0,dy:3,dz:0,block:13},{dx:0,dy:4,dz:0,block:56}]},{id:"rainbow-gate",name:"Unicorn Rainbow Arch",emoji:"\u{1F308}",description:"Pastel studded Rainbow Arch for your Unicorn!",steps:[{dx:-2,dy:0,dz:0,block:58},{dx:-2,dy:1,dz:0,block:32},{dx:-2,dy:2,dz:0,block:60},{dx:2,dy:0,dz:0,block:58},{dx:2,dy:1,dz:0,block:32},{dx:2,dy:2,dz:0,block:60},{dx:-1,dy:3,dz:0,block:59},{dx:0,dy:3,dz:0,block:57},{dx:1,dy:3,dz:0,block:36}]},{id:"snowman-buddy",name:"Friendly Snowman",emoji:"\u26C4",description:"Build a happy Frozen Snowman friend!",steps:[{dx:-1,dy:0,dz:0,block:48},{dx:1,dy:0,dz:0,block:48},{dx:0,dy:0,dz:0,block:48},{dx:0,dy:1,dz:0,block:48},{dx:-1,dy:1,dz:0,block:50},{dx:1,dy:1,dz:0,block:50},{dx:0,dy:2,dz:0,block:53},{dx:0,dy:3,dz:0,block:13}]}],Kr=class{constructor(){O(this,"group",new Ae);O(this,"activeBlueprint",null);O(this,"stepIndex",0);O(this,"origin",new P);O(this,"ghostMesh");O(this,"onStepPlaced");O(this,"onBlueprintCompleted");let e=new K(1.03,1.03,1.03);this.ghostMesh=new V(e,new Ke({color:16745944,transparent:!0,opacity:.48,depthWrite:!1}));let t=new Wi(new Xi(e),new oi({color:16777215}));this.ghostMesh.add(t),this.ghostMesh.visible=!1,this.group.add(this.ghostMesh)}startBlueprint(e,t,n,s){this.activeBlueprint=e,this.stepIndex=0;let r=Math.round(t.x-Math.sin(n)*3.4),o=Math.round(t.z-Math.cos(n)*3.4),a=s.getHighestSolidY(r,o);return this.origin.set(r,a,o),this.syncGhost(),e.steps[0].block}cancel(){this.activeBlueprint=null,this.ghostMesh.visible=!1}getCurrentTarget(){if(!this.activeBlueprint||this.stepIndex>=this.activeBlueprint.steps.length)return null;let e=this.activeBlueprint.steps[this.stepIndex];return{x:this.origin.x+e.dx,y:this.origin.y+e.dy,z:this.origin.z+e.dz,block:e.block}}snapNextStep(e){let t=this.getCurrentTarget();if(!t||!this.activeBlueprint)return null;e.setBlock(t.x,t.y,t.z,t.block,!0);let n=new P(t.x+.5,t.y+.5,t.z+.5);if(this.stepIndex++,this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,t.block,n),this.stepIndex>=this.activeBlueprint.steps.length){let s=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(s,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}checkManualPlacement(e,t,n){let s=this.getCurrentTarget();if(!s||!this.activeBlueprint)return null;if(s.x===e&&s.y===t&&s.z===n){this.stepIndex++;let r=new P(e+.5,t+.5,n+.5);if(this.onStepPlaced?.(this.stepIndex,this.activeBlueprint.steps.length,s.block,r),this.stepIndex>=this.activeBlueprint.steps.length){let o=this.activeBlueprint;return this.activeBlueprint=null,this.ghostMesh.visible=!1,this.onBlueprintCompleted?.(o,this.origin.clone().add(new P(.5,2,.5))),null}return this.syncGhost(),this.activeBlueprint.steps[this.stepIndex].block}return s.block}syncGhost(){let e=this.getCurrentTarget();if(!e){this.ghostMesh.visible=!1;return}this.ghostMesh.visible=!0,this.ghostMesh.position.set(e.x+.5,e.y+.5,e.z+.5)}update(){if(this.ghostMesh.visible){let e=this.ghostMesh.material;e.opacity=.36+Math.sin(performance.now()*.007)*.16}}};function dl(i){return i==="daddy"?"\u{1F451} Daddy's World":i==="lego"?"Brick Park":i==="stadium"?"Stadium":i==="frozen"?"Ice Palace":i==="rainbow"?"Rainbow World":i==="christmas"?"\u{1F384} Secret Xmas World":i==="rosie"?"\u{1F451} Rosie's Castle":"\u26BD Harvey's World"}function fl(i){return i==="daddy"?{emoji:"\u{1F9D4}\u200D\u2642\uFE0F",name:"Daddy"}:i==="rosie"?{emoji:"\u{1F451}",name:"Rosie"}:{emoji:"\u26BD",name:"Harvey"}}var qr=class{constructor(e){O(this,"group",new Ae);O(this,"uid",`${Math.random().toString(36).slice(2,9)}`);O(this,"myIdentity");O(this,"connection");O(this,"connectedOnce",!1);O(this,"localFamily",Vt||!!document.querySelector('meta[name="family-host"]'));O(this,"socket");O(this,"ready",!1);O(this,"playing",!1);O(this,"stopped",!1);O(this,"retry");O(this,"lastReply",0);O(this,"pending",0);O(this,"interrupted",!1);O(this,"terrain",new Map);O(this,"changes",new Map);O(this,"onSnapshot");O(this,"onCells");O(this,"remotes",new Map);O(this,"seenEventKeys",new Set);O(this,"seenEventQueue",[]);O(this,"outSeq",0);O(this,"stateSendAccum",0);O(this,"lastPresenceKey","");O(this,"onRemoteTnt");O(this,"onRemoteBall");O(this,"onRemotePower");O(this,"onRemoteWave");O(this,"onPresenceChanged");this.myIdentity=e,fh(t=>{this.connection=t,document.getElementById("btn-play-main").click()}),this.localFamily&&(window.addEventListener("pagehide",()=>this.disconnect()),window.addEventListener("pageshow",()=>this.connect()),document.addEventListener("visibilitychange",()=>{document.hidden?this.disconnect():this.connect()}),window.setInterval(()=>{this.socket&&performance.now()-this.lastReply>13e3&&(this.disconnect(),Vt&&!this.connectedOnce?(this.stopped=!0,this.showStatus("The Mac did not respond. Check Wi-Fi and local network access.")):this.connect())},3e3))}savingLabel(){let e=document.getElementById("family-saving")??document.createElement("div");e.id="family-saving",e.style.cssText="position:fixed;left:50%;top:16%;transform:translateX(-50%);pointer-events:none;z-index:9998;background:#10253b;color:white;border-radius:6px;padding:5px;font:bold 13px system-ui;",this.pending?(e.textContent="Saving\u2026",document.body.append(e)):e.remove()}setPlaying(e){this.playing=e,this.localFamily&&(e?this.connect():(this.disconnect(),Vt&&location.reload()))}showStatus(e){if(document.getElementById("family-status")?.remove(),!e)return;let t=document.createElement("div");t.id="family-status",t.style.cssText="position:fixed;inset:0;z-index:99999;background:#10253bef;color:white;display:grid;align-content:center;justify-items:center;text-align:center;padding:24px;font:bold 20px system-ui;",t.textContent=e;let n=document.createElement("a");if(n.href="/",n.style.cssText="margin-top:24px;padding:14px;background:white;color:#10253b;border-radius:8px;",n.textContent="Choose a player",Vt){if(n.href=location.pathname,n.textContent="Back to title",this.stopped){let s=document.createElement("button");s.className="mc-btn mc-btn-green",s.style.marginTop="18px",s.textContent="Enter code again",s.onclick=()=>Es(!0),t.append(s)}if(this.stopped&&this.connection){let s=document.createElement("a");s.href="http://"+this.connection.host+"/",s.style.cssText="margin-top:20px;color:#ffdf6c;",s.textContent="Open the Mac on home Wi-Fi instead",s.referrerPolicy="no-referrer",t.append(s)}}t.append(n),document.body.append(t)}removePeer(e){let t=this.remotes.get(e);t&&(this.group.remove(t.root),this.remotes.delete(e),t.root.traverse(n=>{if(n instanceof V&&n.geometry.dispose(),n instanceof V||n instanceof wn)for(let s of[n.material].flat())"map"in s&&s.map instanceof Ot&&s.map.dispose(),s.dispose()}))}disconnect(){clearTimeout(this.retry),this.flush();let e=this.socket;this.socket=void 0,e?.close(),this.interrupted||(this.interrupted=this.pending>0),this.pending=0,this.savingLabel(),this.ready=!1;for(let t of this.remotes.keys())this.removePeer(t);this.stopped||this.showStatus()}connect(){if(this.socket||!this.playing||this.stopped||document.hidden)return;clearTimeout(this.retry),this.showStatus("Connecting to the family Mac\u2026 Keep it awake on the same Wi-Fi."),this.lastReply=performance.now();let e=this.connection;if(Vt&&!e){this.stopped=!0,this.showStatus("Enter a family code to connect.");return}let t;try{t=new WebSocket("ws://"+(e?.host??location.host)+(e?"/pages-v1/":"/family-v1/")+this.myIdentity)}catch{this.stopped=!0,this.showStatus("This browser cannot connect directly to the Mac. Check local network permissions with a parent.");return}e&&(t.onopen=()=>{t===this.socket&&t.send(JSON.stringify("token"in e?{token:e.token}:{pin:e.pin}))}),this.socket=t,t.onmessage=n=>{if(t!==this.socket)return;this.lastReply=performance.now();let s=JSON.parse(n.data);if(s.type==="paired"&&e&&"pin"in e){let r=uh(e.host,s.token,s.until);r&&(this.connection=r);return}if(s.type==="snapshot"){e&&"pin"in e&&t.send(JSON.stringify({type:"remember"})),this.terrain.clear();for(let[r,o]of Object.entries(s.worlds))this.terrain.set(r,new Map(o));if(this.onSnapshot?.(),this.ready=!0,this.connectedOnce=!0,this.showStatus(),this.interrupted){this.interrupted=!1;let r=document.createElement("div");r.style.cssText="position:fixed;left:10%;top:20%;width:80%;padding:14px;z-index:9999;pointer-events:none;background:#10253b;color:white;text-align:center;font:bold 16px system-ui;",r.textContent="Back online. Check your last blocks. They may not have saved.",document.body.append(r),window.setTimeout(()=>r.remove(),5e3)}}else if(s.type==="saved")this.pending=Math.max(0,this.pending-1),this.savingLabel();else if(s.type==="cells"){let r=this.terrain.get(s.worldId)??new Map;for(let[o,a]of s.cells)r.set(o,a);this.terrain.set(s.worldId,r),this.onCells?.(s.worldId,s.cells)}else s.type==="left"?this.removePeer(s.uid):s.type!=="pulse"&&this.handlePacket(s)},t.onclose=n=>{if(t===this.socket){if(this.disconnect(),Vt&&(n.code===4003||n.code===4008||!this.connectedOnce)){if(this.stopped=!0,n.code===4003&&e&&"token"in e){hl(),this.showStatus("Pair this browser again with the Family Play code from your Mac.");return}this.showStatus(n.code===4003?"Check the Family Play code on the Mac.":n.code===4008?"Too many tries. Wait a minute before entering the code again.":"Cannot reach the Mac. Check the code, Wi-Fi and local network permission. Some browsers block this connection.");return}if(n.code===4009||n.code===4010){this.stopped=!0,this.showStatus(n.code===4009?"This player is on another screen.":"The Mac could not save. Check the Mac before playing again.");return}this.showStatus("Play paused. Reconnecting to the family Mac\u2026"),this.retry=window.setTimeout(()=>this.connect(),1500)}}}get paused(){return this.localFamily&&this.playing&&!this.ready}getDiagnostics(){return{anyConnected:this.ready,localFamily:this.localFamily}}savedCells(e){return Array.from(this.terrain.get(e)?.entries()??[])}recordCell(e,t,n){if(!this.ready)return;this.changes.size||queueMicrotask(()=>this.flush());let s=this.changes.get(e)??new Map;s.set(t,n),this.changes.set(e,s)}flush(){for(let[e,t]of this.changes){let n=Array.from(t);for(let s=0;s<n.length;s+=2048)this.pending++,this.savingLabel(),this.send({type:"cells",worldId:e,cells:n.slice(s,s+2048)})}this.changes.clear()}send(e){this.ready&&this.socket?.readyState===WebSocket.OPEN&&this.socket.send(JSON.stringify(e))}broadcast(e){e.seq=++this.outSeq,this.send(e)}sendTntExplosion(e,t,n,s,r=2.6){this.broadcast({type:"tnt",uid:this.uid,worldId:e,x:t,y:n,z:s,radius:r})}sendBallSync(e,t,n){this.broadcast({type:"ball",uid:this.uid,worldId:e,x:t.x,y:t.y,z:t.z,vx:n.x,vy:n.y,vz:n.z})}sendPowerEffect(e,t,n,s){this.broadcast({type:"power",uid:this.uid,worldId:e,power:t,ox:n.x,oy:n.y,oz:n.z,tx:s.x,ty:s.y,tz:s.z})}sendWave(e,t){this.broadcast({type:"wave",uid:this.uid,identity:this.myIdentity,worldId:e,x:t.x,y:t.y,z:t.z})}handlePacket(e){if(!(!e||e.uid===this.uid)){if(e.type==="state"){let t=this.remotes.get(e.uid);if(t||(t=this.createRemoteSiblingAvatar(e.uid,e.identity),this.remotes.set(e.uid,t),this.group.add(t.root)),e.seq&&e.seq<t.lastStateSeq)return;e.seq&&(t.lastStateSeq=e.seq),t.worldId=e.worldId,t.targetPos.set(e.x,e.y,e.z),t.root.position.lengthSq()<.01&&t.root.position.copy(t.targetPos),t.targetYaw=e.yaw,t.moving=e.moving,t.ridingUnicorn=e.ridingUnicorn,t.ridingLion=!!e.ridingLion,t.hasLionCompanion=!!e.hasLionCompanion,t.hasBunnyCompanion=!!e.hasBunnyCompanion,t.scale=e.scale||(e.identity==="daddy"?1.12:1),t.lastSeen=performance.now();return}if(e.seq){let t=`${e.uid}:${e.type}:${e.seq}`;if(this.seenEventKeys.has(t))return;if(this.seenEventKeys.add(t),this.seenEventQueue.push(t),this.seenEventQueue.length>220){let n=this.seenEventQueue.shift();n&&this.seenEventKeys.delete(n)}}e.type==="tnt"?this.onRemoteTnt?.(e.worldId,e.x,e.y,e.z,e.radius):e.type==="ball"?this.onRemoteBall?.(e.worldId,new P(e.x,e.y,e.z),new P(e.vx,e.vy,e.vz)):e.type==="power"?this.onRemotePower?.(e.worldId,e.power,new P(e.ox,e.oy,e.oz),new P(e.tx,e.ty,e.tz)):e.type==="wave"&&this.onRemoteWave?.(e.worldId,e.identity,new P(e.x,e.y,e.z))}}getAllOnlineFamily(){let e=new Map;for(let t of this.remotes.values()){let n=t.identity!==this.myIdentity?t.identity:t.uid,s=e.get(n);(!s||t.lastSeen>s.lastSeen)&&e.set(n,t)}return Array.from(e.values()).map(t=>{let n=fl(t.identity);return{uid:t.uid,identity:t.identity,displayName:n.name,emoji:n.emoji,worldId:t.worldId,worldLabel:dl(t.worldId),pos:t.targetPos.clone(),yaw:t.targetYaw}})}getPrimarySibling(){let e=this.getAllOnlineFamily();return e.length===0?null:e.find(t=>t.identity!==this.myIdentity)??e[0]}getMemberByIdentity(e){return this.getAllOnlineFamily().find(t=>t.identity===e)??null}update(e,t,n,s,r,o,a,l=1,c=!1,h=!1,f=!1){let d=Math.min(e,.05);this.stateSendAccum+=d,this.stateSendAccum>=.09&&(this.stateSendAccum=0,this.broadcast({type:"state",uid:this.uid,identity:this.myIdentity,worldId:t,x:Number(n.x.toFixed(2)),y:Number(n.y.toFixed(2)),z:Number(n.z.toFixed(2)),yaw:Number(s.toFixed(3)),pitch:Number(r.toFixed(3)),moving:o,ridingUnicorn:a,ridingLion:c,hasLionCompanion:h,hasBunnyCompanion:f,scale:l}));let m=performance.now(),x=new Map;for(let p of this.remotes.values()){if(p.identity===this.myIdentity)continue;let _=x.get(p.identity);(!_||p.lastSeen>_.lastSeen)&&x.set(p.identity,p)}for(let[p,_]of Array.from(this.remotes.entries())){if(m-_.lastSeen>7e3){this.removePeer(p);continue}let E=(_.identity===this.myIdentity||x.get(_.identity)===_)&&_.worldId===t;if(_.root.visible=E,!E)continue;_.root.position.distanceTo(_.targetPos)>30?_.root.position.copy(_.targetPos):_.root.position.lerp(_.targetPos,Math.min(1,d*14)),_.root.rotation.y=_.targetYaw,_.root.scale.setScalar(_.scale);let L=_.root.position.distanceTo(n),R=Math.min(5.4,Math.max(1.25,1.1+L*.15));_.tagSprite.scale.set(R,R*.25,1);let w=_.beaconBeam.material;if(w.opacity=L<5.5?.1:Math.min(.46,.15+(L-5.5)*.015),_.unicornMount.visible=_.ridingUnicorn,_.lionMount.visible=!_.ridingUnicorn&&_.ridingLion,_.companionLion.visible=!_.ridingLion&&_.hasLionCompanion&&L>3,_.companionBunny.visible=_.hasBunnyCompanion,_.companionBunny.position.y=_.hasBunnyCompanion?Math.abs(Math.sin(m*.009))*.32:0,_.bodyGroup.position.y=_.ridingUnicorn?.58:_.ridingLion?.62:0,_.ridingUnicorn){let C=Math.sin(m*.012)*.45;_.leftWing.rotation.z=C,_.rightWing.rotation.z=-C}if(_.moving&&!_.ridingUnicorn&&!_.ridingLion){_.walkPhase+=d*10;let C=Math.sin(_.walkPhase)*.7;_.leftLeg.rotation.x=C,_.rightLeg.rotation.x=-C,_.leftArm.rotation.x=-C*.8,_.rightArm.rotation.x=C*.8}else _.leftLeg.rotation.x*=.8,_.rightLeg.rotation.x*=.8,_.leftArm.rotation.x*=.8,_.rightArm.rotation.x*=.8}let g=this.getAllOnlineFamily(),u=g.length===0?`offline:${this.getDiagnostics().anyConnected?"ready":"wait"}`:g.map(p=>`${p.identity}:${p.worldId}`).sort().join("|");u!==this.lastPresenceKey&&(this.lastPresenceKey=u,this.onPresenceChanged?.(g))}createRemoteSiblingAvatar(e,t){let n=new Ae,s=new Ae,r=new Ae,o=t==="rosie",a=t==="daddy",l=new we({color:16107168}),c=new we({color:o?13208139:a?3876372:6044704}),h=new we({color:o?16744121:a?1256540:16185596}),f=new we({color:o?8378623:a?2242639:1917578}),d=new we({color:16766720}),m=new V(new K(.46,.46,.46),l);m.position.set(0,1.48,0);let x=new V(new K(.48,.16,.48),c);x.position.set(0,1.66,0);let g=new Ke({color:1917578}),u=new V(new K(.07,.07,.03),g);u.position.set(-.1,1.5,-.23);let p=u.clone();if(p.position.x=.1,s.add(m,x,u,p),o){let Le=new V(new K(.48,.52,.14),c);Le.position.set(0,1.4,.2);let Ue=new V(new K(.36,.12,.36),d);Ue.position.set(0,1.76,0);let B=new V(new K(.56,.38,.38),h);B.position.set(0,.56,0),s.add(Le,Ue,B)}else if(a){let Le=new V(new K(.47,.17,.47),c);Le.position.set(0,1.33,-.01);let Ue=new V(new K(.38,.11,.38),d);Ue.position.set(0,1.78,0);let B=new V(new K(.47,.1,.25),d);B.position.set(0,1.1,0),s.add(Le,Ue,B)}let _=new V(new K(.46,.6,.24),h);_.position.set(0,.96,0),s.add(_);let v=(Le,Ue)=>{let B=new Ae,yt=new V(new K(.2,.28,.2),Le);yt.position.y=-.14;let Fe=new V(new K(.19,.28,.19),Ue);return Fe.position.y=-.42,B.add(yt,Fe),B},E=v(o?f:h,l);E.position.set(-.33,1.24,0);let L=v(o?f:h,l);L.position.set(.33,1.24,0);let R=v(f,d);R.position.set(-.12,.62,0);let w=v(f,d);w.position.set(.12,.62,0),s.add(E,L,R,w);let C=o?16737996:a?5172697:16764160,M=new V(new K(.32,24,.32),new Ke({color:C,transparent:!0,opacity:.32,depthWrite:!1}));M.position.set(0,14.5,0),n.add(M);let b=document.createElement("canvas");b.width=420,b.height=104;let I=b.getContext("2d");I.fillStyle=o?"rgba(196, 36, 130, 0.95)":a?"rgba(15, 92, 110, 0.95)":"rgba(29, 66, 138, 0.95)",I.strokeStyle="#FFD700",I.lineWidth=9,I.beginPath(),I.roundRect(8,8,404,88,22),I.fill(),I.stroke(),I.fillStyle="#FFFFFF",I.font='900 34px "Trebuchet MS", Arial, sans-serif',I.textAlign="center",I.textBaseline="middle";let Y=o?"\u{1F451} PRINCESS ROSIE":a?"\u{1F9D4}\u200D\u2642\uFE0F DADDY #1":"\u26BD HARVEY #9";I.fillText(Y,210,52);let H=new Kt(b);H.colorSpace=ft;let Z=new An({map:H,transparent:!0,depthTest:!1,depthWrite:!1}),J=new wn(Z);J.renderOrder=12,J.scale.set(2.6,.65,1),J.position.set(0,2.38,0),s.add(J);let W=new we({color:16777215}),te=new V(new K(.6,.54,1.18),W);te.position.set(0,.7,0);let X=new V(new K(.36,.32,.46),W);X.position.set(0,1.28,-.68);let ae=new V(new K(.08,.34,.08),d);ae.position.set(0,1.54,-.78);let ce=new Ae,_e=new V(new K(.62,.09,.4),W);_e.position.x=-.31,ce.add(_e),ce.position.set(-.28,.94,0);let Be=new Ae,Je=new V(new K(.62,.09,.4),W);Je.position.x=.31,Be.add(Je),Be.position.set(.28,.94,0),r.add(te,X,ae,ce,Be),r.visible=!1;let $=()=>{let Le=new Ae,Ue=new we({color:14916644}),B=new we({color:8206856}),yt=new we({color:16244904}),Fe=new V(new K(.76,.66,1.44),Ue);Fe.position.set(0,.76,.05);let Ve=new V(new K(1.04,1.02,.72),B);Ve.position.set(0,1.12,-.64);let Ce=new V(new K(.6,.54,.6),Ue);Ce.position.set(0,1.14,-.96);let st=new V(new K(.4,.22,.3),yt);st.position.set(0,1.04,-1.32);for(let[Ie,A]of[[-.24,-.45],[.24,-.45],[-.24,.52],[.24,.52]]){let S=new V(new K(.22,.56,.22),Ue);S.position.set(Ie,.28,A),Le.add(S)}return Le.add(Fe,Ve,Ce,st),Le},se=$();se.visible=!1;let me=$();me.position.set(-1.55,0,1.65),me.visible=!1;let ie=new Ae,Se=new we({color:16754377}),Pe=new V(new K(.46,.4,.66),W);Pe.position.set(0,.34,0);let Re=new V(new K(.42,.36,.4),W);Re.position.set(0,.62,-.32);for(let Le of[-.12,.12]){let Ue=new V(new K(.12,.4,.08),W);Ue.position.set(Le,1,-.3);let B=new V(new K(.06,.3,.04),Se);B.position.set(Le,1,-.34),ie.add(Ue,B)}let it=new V(new K(.16,.09,.12),d);return it.position.set(0,.86,-.32),ie.add(Pe,Re,it),ie.position.set(1.4,0,1.25),ie.visible=!1,n.add(r,se,me,ie,s),{uid:e,identity:t,worldId:"harvey",targetPos:new P,targetYaw:0,moving:!1,ridingUnicorn:!1,ridingLion:!1,hasLionCompanion:!1,hasBunnyCompanion:!1,scale:a?1.12:1,lastSeen:performance.now(),lastStateSeq:0,root:n,unicornMount:r,lionMount:se,companionLion:me,companionBunny:ie,beaconBeam:M,tagSprite:J,bodyGroup:s,leftLeg:R,rightLeg:w,leftArm:E,rightArm:L,leftWing:ce,rightWing:Be,walkPhase:0}}};function vh(i,e,t,n,s){i.innerHTML="";let r=e.getDiagnostics(),o=e.getAllOnlineFamily(),a=document.createElement("div"),l=r.anyConnected?"#165b33":r.localFamily?"#2c3e59":"#8a2520";if(a.style.cssText=`background:${l};color:#fff;border:2px solid #ffd700;padding:10px 14px;border-radius:8px;font-weight:900;font-size:14px;`,r.anyConnected)a.textContent=`\u{1F7E2} FAMILY CO-OP CONNECTED! (${o.length+1} Family Device${o.length===0?"":"s"} Active)`;else if(r.localFamily)a.textContent="\u23F3 Connecting to Family Co-Op over Wi-Fi...";else if(a.textContent=Xn?"You are playing solo. Save and join the family?":"Solo game. Open the family link shown on the Mac to play together.",Xn){let g=document.createElement("button");g.className="mc-btn mc-btn-green",g.textContent="Play together",g.onclick=()=>Es(),a.append(g)}i.appendChild(a);let c=document.createElement("div");c.className="cards-grid",c.style.marginTop="10px";let h=["daddy","harvey","rosie"];for(let g of h){let u=fl(g),p=document.createElement("div");if(p.className="lego-card",g===e.myIdentity){p.innerHTML=`
        <div class="lego-card-title">${u.emoji} ${u.name} (YOU!)</div>
        <div class="lego-card-desc">\u{1F7E2} Playing in <strong>${dl(t)}</strong></div>
      `,c.appendChild(p);continue}let _=o.find(v=>v.identity===g);if(_){p.innerHTML=`
        <div class="lego-card-title">${u.emoji} ${u.name} &bull; <span style="color:#1b8a3d;">\u{1F7E2} ONLINE!</span></div>
        <div class="lego-card-desc">Currently in <strong>${_.worldLabel}</strong></div>
      `;let v=document.createElement("button");v.className="mc-btn mc-btn-green",v.textContent=`\u{1F300} WARP RIGHT TO ${u.name.toUpperCase()}! \u{1F44B}`,v.addEventListener("click",()=>{let E=e.getMemberByIdentity(g);E&&s.onJoinMember(E)}),p.appendChild(v)}else p.innerHTML=`
        <div class="lego-card-title">${u.emoji} ${u.name}</div>
        <div class="lego-card-desc">\u26AA Offline (tap Play on the family link)</div>
      `;c.appendChild(p)}i.appendChild(c);let f=t==="christmas"||o.some(g=>g.worldId==="christmas"),d=n||f,m=document.createElement("div");m.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;";let x=(g,u,p)=>{let _=document.createElement("button");_.className=`mc-btn ${p}`,_.style.flex="1",_.textContent=u,_.addEventListener("click",()=>s.onTravelWorld(g)),m.appendChild(_)};if(x("harvey","\u26BD Harvey's World","mc-btn-leeds"),x("rosie","\u{1F451} Rosie's Castle","mc-btn-portal"),x("daddy","\u{1F451} Daddy's World","mc-btn-leeds"),d)x("christmas","\u{1F384} Secret Christmas World!","mc-btn-green");else{let g=document.createElement("div");g.style.cssText="flex:1 1 100%;background:#1e293b;color:#ffd700;padding:8px 12px;border-radius:6px;font-weight:900;font-size:13px;text-align:center;",g.textContent="\u{1F384} SECRET MYSTERY: Dig deep down into the Underground Caves to discover a hidden Christmas Portal!",m.appendChild(g)}i.appendChild(m)}var bh=["Made for Princess Rosie!","Visit Harvey via the Portal!","Rainbow Star Wand!","Elsa Freeze-Ray Magic!","Ride Your Magic Unicorn!","Royal Pet Parade!"],pl=class{constructor(){O(this,"renderer");O(this,"scene",new fs);O(this,"camera");O(this,"fpScene",new fs);O(this,"fpCamera",new Ct(65,1,.05,10));O(this,"world");O(this,"player");O(this,"football",new Hr);O(this,"magicWorld",new Gr);O(this,"crystalHunt",new Vr);O(this,"royalBuilder",new Kr);O(this,"powers",new Wr);O(this,"multiplayer",new qr("rosie"));O(this,"sound",new Ir);O(this,"stats",mh());O(this,"hotbar",[...eh]);O(this,"selectedSlot",0);O(this,"activePower","starwand");O(this,"activeSlotId","rosie");O(this,"isPlaying",!1);O(this,"worldGeneration",0);O(this,"currentHit",null);O(this,"fps",60);O(this,"iconUrls");O(this,"highlightBox");O(this,"skySunny",new Ye(8966911));O(this,"skyAurora",new Ye(2628429));O(this,"ambientLight");O(this,"dirLight");O(this,"input",{moveX:0,moveZ:0,jump:!1,descend:!1});O(this,"keyState",new Set);O(this,"activeDpadDirs",new Map);O(this,"bannerTimeout",null);O(this,"autoSaveAccum",0);O(this,"fluidAccum",0);O(this,"panoramaAngle",0);O(this,"frameCounter",0);O(this,"fpsTimer",0);let e=document.getElementById("voxel-canvas");this.renderer=new Er({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.autoClear=!1,this.renderer.outputColorSpace=ft,this.camera=new Ct(72,window.innerWidth/window.innerHeight,.1,190),this.fpCamera.aspect=window.innerWidth/window.innerHeight,this.fpCamera.updateProjectionMatrix(),this.scene.background=this.skySunny.clone(),this.scene.fog=new Vi(10936831,58,128),this.ambientLight=new ms(16777215,.92),this.dirLight=new ps(16774891,.85),this.dirLight.position.set(45,80,35),this.scene.add(this.ambientLight,this.dirLight),this.fpScene.add(new ms(16777215,.95));let t=new ps(16774888,.75);t.position.set(2,4,3),this.fpScene.add(t);let n=nh();this.iconUrls=n.iconDataUrls,this.world=new Dr(n.texture),this.player=new zr(n.texture),this.fpScene.add(this.player.fpGroup),this.scene.add(this.world.group,this.player.avatarGroup,this.football.group,this.magicWorld.group,this.crystalHunt.group,this.royalBuilder.group,this.powers.group,this.multiplayer.group);let s=new Xi(new K(1.015,1.015,1.015));this.highlightBox=new Wi(s,new oi({color:16737971})),this.highlightBox.visible=!1,this.scene.add(this.highlightBox),this.applySavedSettings(),this.loadSlot("rosie"),this.wireCallbacks(),this.setupUI(),this.setupControls(),this.multiplayer.localFamily&&(document.getElementById("btn-reset-world")?.remove(),this.world.simulateFluids=!1,this.world.onRecordedCell=(r,o)=>this.multiplayer.recordCell(this.activeSlotId,r,o),this.multiplayer.onSnapshot=()=>{this.beginWorldChange(),ol(this.world,this.activeSlotId),this.world.applyDeltas(this.multiplayer.savedCells(this.activeSlotId)),this.world.rebuildDirtyChunks(64);let r=this.player.position;this.player.collides(this.world,r.x,r.y,r.z)&&(r.y=this.world.getHighestSolidY(r.x,r.z)+.15,this.player.velocity.set(0,0,0))},this.multiplayer.onCells=(r,o)=>{if(r===this.activeSlotId)for(let[a,l]of o)this.world.setBlock(a%128,Math.floor(a/16384)-20,Math.floor(a/128)%128,l,!1),this.world.userDeltas.set(a,l)}),window.addEventListener("pagehide",()=>{this.isPlaying&&this.saveCurrentWorld()}),window.addEventListener("resize",()=>this.onResize())}applySavedSettings(){this.sound.soundEnabled=this.stats.soundEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,this.magicWorld.snowingEnabled=this.stats.snowingEnabled,this.applySkyTheme()}getForge(){return this.stats.forge?typeof this.stats.forge.ironBar!="number"&&Object.assign(this.stats.forge,al(this.stats.forge)):this.stats.forge=al(),this.stats.forge}applySkyTheme(){this.activeSlotId==="christmas"||this.stats.auroraNightMode?(this.scene.background=this.skyAurora.clone(),this.scene.fog=new Vi(2628429,52,124),this.ambientLight.intensity=.85):(this.scene.background=this.skySunny.clone(),this.scene.fog=new Vi(10936831,58,128),this.ambientLight.intensity=.95)}beginWorldChange(){this.worldGeneration++,this.powers.clearProjectiles(),this.currentHit=null,this.highlightBox.visible=!1}loadSlot(e,t){this.beginWorldChange(),this.player.velocity.set(0,0,0),this.activeSlotId=e,this.crystalHunt.stopHunt(),this.powers.stopSlimeWave(),document.getElementById("hunt-hud")?.classList.add("hidden"),document.getElementById("slime-hud")?.classList.add("hidden"),this.royalBuilder.cancel(),ol(this.world,e);let n=xh(e,e);this.world.applyDeltas(this.multiplayer.localFamily?this.multiplayer.savedCells(e):n.deltas),this.world.rebuildDirtyChunks(64),this.powers.syncPortalSignForWorld(e),this.applySkyTheme(),this.renderWarpBar();let s=document.getElementById("btn-portal-switch");if(s&&(s.textContent=e==="harvey"||e==="daddy"||e==="christmas"?"\u{1F300} Rosie's Castle":"\u{1F300} Harvey's World"),this.football.group.visible=e==="harvey"||e==="daddy"||e==="stadium"||e==="christmas",this.football.resetToCentreSpot(),t){let o=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,o,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0)}else if(n.player)this.player.position.set(n.player.x,n.player.y,n.player.z),this.player.yaw=n.player.yaw,this.player.pitch=n.player.pitch;else{let o=e==="frozen"?_s[1]:(e==="christmas"?kr:e==="harvey"||e==="daddy"||e==="lego"||e==="stadium"?Fr:_s)[0];this.warpTo(o.id,!1)}this.syncCoopPillLabel()}computeFaceToFaceSpot(e){let n=["harvey","rosie","daddy"].filter(o=>o!==e.identity)[0]===this.multiplayer.myIdentity?-1:1,s=e.yaw+n*.29,r=[[-Math.sin(s)*4.1,-Math.cos(s)*4.1],[-Math.sin(e.yaw)*2.6,-Math.cos(e.yaw)*2.6],[2.4,0],[-2.4,0],[0,2.4],[0,-2.4]];for(let[o,a]of r){let l=Math.max(3,Math.min(124,e.pos.x+o)),c=Math.max(3,Math.min(124,e.pos.z+a));if(!this.player.collides(this.world,l,e.pos.y+.15,c))return{x:l,y:e.pos.y,z:c,yaw:Math.atan2(l-e.pos.x,c-e.pos.z)}}return{x:e.pos.x+2,y:e.pos.y,z:e.pos.z+2,yaw:Math.atan2(2,2)}}syncCoopPillLabel(e=!1){let t=document.getElementById("btn-coop-pill"),n=document.getElementById("coop-label");if(!t||!n)return;let s=this.multiplayer.getAllOnlineFamily();if(s.length===0){t.classList.remove("online"),n.textContent=this.multiplayer.getDiagnostics().anyConnected?"Family Co-Op":this.multiplayer.localFamily?"Connecting\u2026":"Solo play";return}if(t.classList.add("online"),s.length>=2)n.textContent=`Family (${s.length+1} Online!) \u{1F44B}`;else{let r=s[0];n.textContent=r.worldId===this.activeSlotId?`With ${r.displayName}! \u{1F44B}`:`Join ${r.displayName}! \u{1F300}`}if(e&&this.isPlaying){let r=s.map(o=>o.displayName.toUpperCase()).join(" & ");this.sound.playRoyalFanfare(),this.showBanner(`\u{1F46B} ${r} ONLINE! TAP FAMILY CO-OP TOP-LEFT!`,2800)}}warpFaceToFaceWithMember(e){e.worldId!==this.activeSlotId&&(e.worldId==="christmas"&&(this.stats.discoveredXmas=!0),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot(e.worldId));let t=this.computeFaceToFaceSpot(e),s=!this.player.collides(this.world,t.x,t.y+.12,t.z)?t.y+.12:Math.max(t.y,this.world.getHighestSolidY(t.x,t.z)+.15);this.player.position.set(t.x,s,t.z),this.player.yaw=t.yaw,this.player.pitch=-.04,this.player.velocity.set(0,0,0),this.syncCoopPillLabel(),this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.magicWorld.spawnRainbowFireworks(this.player.position),this.showBanner(`\u{1F46B} RIGHT IN FRONT OF ${e.displayName.toUpperCase()}! \u{1F44B}`,2400)}openFamilyCoopModal(){let e=document.getElementById("coop-modal-body");e&&(vh(e,this.multiplayer,this.activeSlotId,!!this.stats.discoveredXmas,{onJoinMember:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.warpFaceToFaceWithMember(t)},onTravelWorld:t=>{document.getElementById("modal-coop")?.classList.add("hidden"),this.travelThroughPortal(t)}}),document.getElementById("modal-coop")?.classList.remove("hidden"))}travelThroughPortal(e){if(e==="daddy"){let s=this.multiplayer.getAllOnlineFamily().find(r=>r.worldId==="daddy");s?this.warpFaceToFaceWithMember(s):(this.saveCurrentWorld(),this.sound.playPortalWhoosh(),this.loadSlot("daddy"),this.showBanner("\u{1F451} WELCOME TO DADDY'S WORLD!",2200));return}this.activeSlotId==="daddy"?this.player.position.set(68.5,10.5,58.5):this.activeSlotId==="christmas"?this.player.position.set(64.5,9.2,61.5):this.player.position.y<0?this.player.position.set(80.5,-14.8,81.8):this.activeSlotId==="harvey"?this.player.position.set(hi.arrivalX,hi.arrivalY,hi.arrivalZ):this.player.position.set(ui.arrivalX,ui.arrivalY,ui.arrivalZ),this.saveCurrentWorld(),this.sound.playPortalWhoosh(),e==="christmas"&&(this.stats.discoveredXmas=!0,Wt(this.stats));let t=this.multiplayer.getAllOnlineFamily().find(s=>s.worldId===e),n=e==="christmas"?Ji:e==="harvey"?ui:hi;if(this.loadSlot(e,{x:n.arrivalX,y:n.arrivalY,z:n.arrivalZ,yaw:n.arrivalYaw}),t){let s=this.computeFaceToFaceSpot(t),r=!this.player.collides(this.world,s.x,s.y+.12,s.z);this.player.position.set(s.x,r?s.y+.12:this.world.getHighestSolidY(s.x,s.z)+.15,s.z),this.player.yaw=s.yaw,this.player.pitch=-.04,this.multiplayer.sendWave(this.activeSlotId,this.player.position),this.magicWorld.spawnRainbowFireworks(this.player.position),this.sound.speak(`Whoosh! Look right ahead Rosie, there is ${t.displayName}!`),this.showBanner(`\u{1F46B} TELEPORTED RIGHT IN FRONT OF ${t.displayName.toUpperCase()}! \u{1F44B}`,2800);return}this.magicWorld.spawnRainbowFireworks(this.player.position),e==="christmas"?(this.sound.playRoyalFanfare(),this.sound.speak("Ho ho ho! Magical! Princess Rosie discovered the Secret Christmas World!"),this.showBanner("\u{1F384}\u2728 SECRET NORTH POLE CHRISTMAS WORLD DISCOVERED! \u{1F381}",3600)):e==="harvey"?(this.sound.speak("Whoosh! Welcome to Harvey's Football World, Princess Rosie!"),this.showBanner("\u26BD WELCOME TO HARVEY'S WORLD!",2600)):(this.sound.speak("Whoosh! Welcome home to Princess Rosie's Castle!"),this.showBanner("\u{1F451} WELCOME TO ROSIE'S KINGDOM!",2600))}renderWarpBar(){let e=document.getElementById("warp-bar");if(!e)return;e.innerHTML="";let t=this.activeSlotId==="christmas"?kr:this.activeSlotId==="harvey"||this.activeSlotId==="daddy"||this.activeSlotId==="lego"||this.activeSlotId==="stadium"?Fr:_s;for(let n of t){let s=document.createElement("button");s.className="mc-chip",s.textContent=`${n.emoji} ${n.label}`,s.addEventListener("click",()=>this.warpTo(n.id,!0)),e.appendChild(s)}if(this.stats.discoveredXmas&&this.activeSlotId!=="christmas"){let n=document.createElement("button");n.className="mc-chip",n.textContent="\u{1F384} Xmas",n.addEventListener("click",()=>this.travelThroughPortal("christmas")),e.appendChild(n)}}saveCurrentWorld(){yh(this.activeSlotId,{preset:this.activeSlotId,deltas:this.multiplayer.localFamily?[]:this.world.serializeDeltas(),player:{x:this.player.position.x,y:this.player.position.y,z:this.player.position.z,yaw:this.player.yaw,pitch:this.player.pitch}}),Wt(this.stats)}warpTo(e,t=!0){let n=this.activeSlotId==="christmas"?kr:this.activeSlotId==="harvey"||this.activeSlotId==="daddy"||this.activeSlotId==="lego"||this.activeSlotId==="stadium"?Fr:_s,s=n.find(o=>o.id===e)??n[0],r=Math.max(s.y,this.world.getHighestSolidY(s.x,s.z)+.15);this.player.position.set(s.x,r,s.z),this.player.velocity.set(0,0,0),this.player.yaw=s.yaw,this.player.pitch=s.pitch,t&&this.showBanner(`${s.emoji} ${s.label.toUpperCase()}!`,1600)}wireCallbacks(){this.player.onFootstep=e=>{let t=nt[e]??nt[38];this.sound.playBlockSound(t.sound,"step")},this.player.onCloudBounce=()=>{this.sound.playCloudBounce(.28),this.magicWorld.spawnParticles(this.player.position,[16745921,16777215,16766720],16,5),this.stats.cloudBounces++,this.checkStickers()},this.player.onUnicornSparkle=e=>{this.magicWorld.spawnParticles(e,[16737971,16769095,6551023,12021503,16777215],4,2.2)},this.player.onIceStepFreeze=e=>{this.sound.playFrozenMagicChime(),this.magicWorld.spawnParticles(e,[10217727,16777215,6551023],10,3.8)},this.football.onBallKick=()=>{this.sound.playCloudBounce(.2),this.multiplayer.sendBallSync(this.activeSlotId,this.football.position,this.football.velocity)},this.football.onGoalScored=(e,t)=>{this.sound.playRoyalFanfare(),this.sound.speak("Goal for Princess Rosie!"),this.magicWorld.spawnRainbowFireworks(t),this.showBanner("\u26BD\u{1F451} PRINCESS ROSIE SCORED A GOAL!",2800),window.setTimeout(()=>this.football.resetToCentreSpot(),1900)},this.powers.onSpawnParticles=(e,t,n,s)=>{this.magicWorld.spawnParticles(e,t,n,s)},this.powers.onEnterPortal=e=>{this.travelThroughPortal(e)},this.powers.onHitTntBlock=(e,t,n)=>{this.triggerTntFuse(e,t,n,250)},this.powers.onSlimeBoingPlayer=()=>{this.sound.playCloudBounce(.2)},this.powers.onSlimePopped=(e,t,n,s)=>{s?this.sound.playFrozenMagicChime():this.sound.playUnicornHarp();let r=document.getElementById("slime-hud-text");r&&(r.textContent=`\u{1F47E} FREEZE OR POP SLIMES: ${e} LEFT!`)},this.powers.onSlimeWaveCleared=e=>{this.sound.playRoyalFanfare(),this.sound.speak("Hooray! Princess Rosie popped all the cheeky slimes!"),this.magicWorld.spawnRainbowFireworks(e),document.getElementById("slime-hud")?.classList.add("hidden"),this.showBanner("\u{1F451} PRINCESS SLIME CHAMPION!",3e3)},this.multiplayer.onRemoteTnt=(e,t,n,s,r)=>{e===this.activeSlotId&&(this.sound.playThunderSmash(),this.magicWorld.spawnRainbowFireworks(new P(t+.5,n+.5,s+.5)))},this.multiplayer.onRemoteBall=(e,t,n)=>{e===this.activeSlotId&&(this.football.position.copy(t),this.football.velocity.copy(n))},this.multiplayer.onRemotePower=(e,t,n,s)=>{e===this.activeSlotId&&this.powers.spawnRemoteEffect(t,n,s)},this.multiplayer.onRemoteWave=(e,t,n)=>{if(e!==this.activeSlotId)return;this.sound.playRoyalFanfare(),this.magicWorld.spawnRainbowFireworks(n);let s=t==="harvey"?"HARVEY #9":t==="daddy"?"DADDY #1":"PRINCESS ROSIE";this.showBanner(`\u{1F44B} ${s} SAYS HI!`,2200)},this.multiplayer.onPresenceChanged=e=>{this.syncCoopPillLabel(e.length>0),document.getElementById("modal-coop")?.classList.contains("hidden")===!1&&this.openFamilyCoopModal()},this.crystalHunt.onCrystalCollected=(e,t,n)=>{this.stats.crystalsCollected++,this.updateTopCounters(),this.sound.playFrozenMagicChime(),this.magicWorld.spawnRainbowFireworks(n);let s=document.getElementById("hunt-hud-text");s&&(s.textContent=`\u{1F48E} MAGIC CRYSTALS FOUND: ${e}/${t}`),this.showBanner(`\u{1F48E} CRYSTAL ${e} OF ${t}! SPARKLE!`,1800),this.checkStickers()},this.crystalHunt.onHuntCompleted=e=>{this.stats.crystalHuntsWon++,this.updateTopCounters(),this.sound.playRoyalFanfare(),this.sound.speak("Hooray! Princess Rosie found all five magic Frozen crystals!"),this.magicWorld.spawnRainbowFireworks(e),document.getElementById("hunt-hud")?.classList.add("hidden"),this.showBanner("\u{1F451} PRINCESS ROSIE FOUND ALL 5 CRYSTALS!",3200),this.checkStickers(),this.saveCurrentWorld()},this.royalBuilder.onStepPlaced=(e,t,n,s)=>{this.sound.playBlockSound("crystal","place"),this.magicWorld.spawnParticles(s,[16745921,16766720,6551023],10,3.5),this.stats.blocksPlaced++,nt[n]?.category==="rainbow"&&this.stats.rainbowPlaced++,this.updateRoyalGuideBar(e,t),this.checkStickers()},this.royalBuilder.onBlueprintCompleted=(e,t)=>{this.stats.setsCompleted++,this.sound.playRoyalFanfare(),this.sound.speak(`Magical! Princess Rosie built the ${e.name}!`),this.magicWorld.spawnRainbowFireworks(t),document.getElementById("royal-guide-bar")?.classList.add("hidden"),this.showBanner(`${e.emoji} ${e.name.toUpperCase()} COMPLETE!`,3e3),this.checkStickers(),this.saveCurrentWorld()}}checkStickers(){let e=gh(this.stats);if(this.updateTopCounters(),e.length>0){let t=e[0];this.sound.playRoyalFanfare(),window.setTimeout(()=>{this.showBanner(`\u{1F496} NEW STICKER: ${t.emoji} ${t.title}`,2800)},850)}}cuddleRoyalBunny(){let e=this.magicWorld.cuddleAndFeedBunny(this.player.position,this.player.yaw,this.world);this.stats.bunnyCuddles=(this.stats.bunnyCuddles??0)+1,this.sound.playBunnyHop(),this.magicWorld.spawnRainbowFireworks(e),this.sound.speak("Boing boing! Flopsy your royal bunny loves her golden carrot, Princess Rosie!"),this.showBanner("\u{1F430}\u{1F496} FLOPSY LOVES HER GOLDEN CARROT! \u{1F955}\u2728",2500),this.checkStickers(),this.saveCurrentWorld()}toggleUnicornRide(){this.player.isRidingUnicorn=!this.player.isRidingUnicorn,document.getElementById("btn-unicorn")?.classList.toggle("active",this.player.isRidingUnicorn),this.sound.playUnicornHarp(),this.magicWorld.spawnRainbowFireworks(this.player.position),this.player.isRidingUnicorn?(this.stats.unicornRides++,this.sound.speak("Hop on Sparkle your magic unicorn!"),this.showBanner("\u{1F984} RIDING SPARKLE! HOLD JUMP TO FLY!",2400),this.checkStickers()):this.showBanner("\u{1F984} SPARKLE IS WAITING NEARBY!",1500)}castEquippedMagic(){if(!this.isPlaying||this.multiplayer.paused)return;this.player.triggerSwing();let e=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight*this.player.avatarScale+(this.player.isRidingUnicorn?.45:0),this.player.position.z),t=new P;this.camera.getWorldDirection(t),this.activePower==="freezeray"?(this.player.iceWalkEnabled=!0,this.magicWorld.castFrozenIceMagic(e,t,this.world),this.stats.iceMagicCasts++):this.activePower==="starwand"&&this.stats.iceMagicCasts++;let n=this.powers.usePower(this.activePower,e,t,this.player.position,this.player.velocity,this.world);this.player.avatarScale=this.powers.potionStage==="giant"?1.85:1,this.player.speedMultiplier=this.powers.potionStage==="fairy"?1.75:1,this.activePower==="freezeray"?this.sound.playFrozenMagicChime():this.sound.playUnicornHarp();let s=this.currentHit?new P(this.currentHit.x+.5,this.currentHit.y+1,this.currentHit.z+.5):e.clone().addScaledVector(t,8);this.multiplayer.sendPowerEffect(this.activeSlotId,this.activePower,e,s),this.renderPowerBelt(),this.syncSettingsLabels(),this.checkStickers(),this.showBanner(n,1400)}renderPowerBelt(){let e=document.getElementById("power-belt");if(e){e.innerHTML="";for(let t of Xr){let n=document.createElement("button"),s=t.id==="pets"&&this.powers.petsActive||t.id==="potion"&&this.powers.potionStage!=="normal";n.className=`power-chip${this.activePower===t.id?" active":""}`,(this.activePower===t.id||s)&&(n.style.background=t.color),n.innerHTML=`<span>${t.emoji}</span><span>${t.label}</span>`,n.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),this.activePower=t.id,this.syncPowerActionButton(),this.castEquippedMagic()}),e.appendChild(n)}this.syncPowerActionButton()}}syncPowerActionButton(){let e=Xr.find(s=>s.id===this.activePower)??Xr[0],t=document.getElementById("power-fire-icon"),n=document.getElementById("power-fire-lbl");t&&(t.textContent=e.emoji),n&&(n.textContent=e.id==="starwand"?"WAND!":e.id==="freezeray"?"FREEZE!":e.id==="potion"?"POTION!":"PETS!")}placeBlockAction(){if(!this.isPlaying||this.multiplayer.paused)return!1;if(this.player.triggerSwing(),this.royalBuilder.activeBlueprint){let r=this.royalBuilder.getCurrentTarget();if(r&&this.player.position.distanceTo(new P(r.x+.5,r.y+.5,r.z+.5))<8&&(!this.currentHit||this.currentHit.placeX===r.x&&this.currentHit.placeY===r.y&&this.currentHit.placeZ===r.z)){let a=this.royalBuilder.snapNextStep(this.world);return a&&this.equipBlockInHotbar(a),!0}}if(!this.currentHit)return!1;let{placeX:e,placeY:t,placeZ:n}=this.currentHit;if(!this.world.inBounds(e,t,n))return!1;let s=this.hotbar[this.selectedSlot];if(this.player.overlapsBlock(e,t,n))if(t<=Math.floor(this.player.position.y+.35))this.player.position.y=t+1.02,this.player.velocity.y=Math.max(0,this.player.velocity.y);else return!1;if(this.world.setBlock(e,t,n,s,!0)){let r=nt[s];this.sound.playBlockSound(r.sound,"place"),this.stats.blocksPlaced++,r.category==="rainbow"&&this.stats.rainbowPlaced++,s===20&&(this.showBanner("\u{1F9E8} TNT FUSE LIT! STAND BACK! \u{1F4A5}",1100),this.triggerTntFuse(e,t,n,1100));let o=this.royalBuilder.checkManualPlacement(e,t,n);return o&&this.equipBlockInHotbar(o),this.checkStickers(),!0}return!1}triggerTntFuse(e,t,n,s=1100){let r=this.worldGeneration;window.setTimeout(()=>{if(r!==this.worldGeneration||!this.isPlaying||this.multiplayer.paused||this.world.getBlock(e,t,n)!==20&&s>300)return;let o=this.getForge(),a=0;this.world.detonateTNT(e,t,n,2.6,h=>{this.stats.blocksBroken=(this.stats.blocksBroken||0)+1,ll(o,h,this.stats.blocksBroken)&&a++},(h,f,d)=>{this.triggerTntFuse(h,f,d,220)}),this.multiplayer.sendTntExplosion(this.activeSlotId,e,t,n,2.6);let l=new P(e+.5,t+.5,n+.5);this.sound.playThunderSmash(),this.magicWorld.spawnRainbowFireworks(l),this.player.position.distanceTo(l)<5&&!this.player.isFlying&&(this.player.velocity.y=Math.max(this.player.velocity.y,10.2)),this.updateTopCounters(),Wt(this.stats),this.showBanner(a>0?`\u{1F4A5} KABOOM! +${a} GEMS & ORES IN FORGE!`:"\u{1F4A5} KABOOM! CRATER BLASTED!",2e3)},s)}breakBlockAction(){if(!this.isPlaying||this.multiplayer.paused||(this.player.triggerSwing(),!this.currentHit))return!1;let{x:e,y:t,z:n,blockId:s}=this.currentHit,r=nt[s];if(!r||!r.breakable)return!1;if(r.requiresDiamondPickaxe&&!this.stats.hasPickaxe)return this.sound.playBlockSound("crystal","place"),this.showBanner("\u{1F48E} FORGE A DIAMOND PICKAXE (\u2692\uFE0F FORGE) OR USE TNT TO DIG DEEP!",2400),!1;if(this.world.setBlock(e,t,n,0,!0)){this.sound.playBlockSound(r.sound,"break"),this.magicWorld.spawnParticles(new P(e+.5,t+.5,n+.5),[16745921,10217727,16766720],14,4.5),this.stats.blocksBroken=(this.stats.blocksBroken||0)+1;let o=ll(this.getForge(),s,this.stats.blocksBroken);return o&&(this.updateTopCounters(),this.showBanner(o.banner,2200),Wt(this.stats)),!0}return!1}toggleCrystalHunt(){if(this.crystalHunt.active)this.crystalHunt.stopHunt(),document.getElementById("hunt-hud")?.classList.add("hidden");else{this.crystalHunt.startHunt(this.world),this.magicWorld.snowingEnabled=!0,document.getElementById("hunt-hud")?.classList.remove("hidden");let e=document.getElementById("hunt-hud-text");e&&(e.textContent="\u{1F48E} FIND THE 5 GLOWING CRYSTALS: 0/5"),this.sound.playUnicornHarp(),this.sound.speak("Princess Rosie! Find the five glowing Frozen crystals!"),this.showBanner("\u{1F48E} FOLLOW THE RAINBOW BEAMS!",2400)}}toggleSlimeWave(){if(this.powers.slimeWaveActive)this.powers.stopSlimeWave(),document.getElementById("slime-hud")?.classList.add("hidden");else{this.powers.startSlimeWave(this.player.position,this.world),document.getElementById("slime-hud")?.classList.remove("hidden");let e=document.getElementById("slime-hud-text");e&&(e.textContent="\u{1F47E} FREEZE OR POP SLIMES: 8 LEFT!"),this.sound.playUnicornHarp(),this.sound.speak("Cheeky jelly slimes! Freeze them into ice cubes or use your Rainbow Star Wand!"),this.showBanner("\u{1F47E} 8 CHEEKY SLIMES! USE WAND OR FREEZE! \u2728",2400)}}equipBlockInHotbar(e){let t=this.hotbar.indexOf(e);t!==-1?this.selectHotbarSlot(t):(this.hotbar[this.selectedSlot]=e,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot))}selectHotbarSlot(e){this.selectedSlot=Math.max(0,Math.min(8,e));let t=this.hotbar[this.selectedSlot];this.player.setSelectedBlock(t);let n=document.getElementById("block-toast");n&&(n.textContent=nt[t]?.name??"Block"),document.querySelectorAll(".hotbar-slot").forEach((s,r)=>{s.classList.toggle("selected",r===this.selectedSlot)})}setupUI(){let e=document.getElementById("splash-text"),t=0;window.setInterval(()=>{!this.isPlaying&&e&&(t=(t+1)%bh.length,e.textContent=bh[t])},3200);let n=()=>{try{let r=document.documentElement;document.fullscreenElement||(r.requestFullscreen?r.requestFullscreen().catch(()=>{}):r.webkitRequestFullscreen&&r.webkitRequestFullscreen()),screen.orientation?.lock?.("landscape").catch(()=>{})}catch{}},s=r=>{n(),this.sound.unlock(),this.isPlaying=!0,this.multiplayer.setPlaying(!0),document.getElementById("title-screen")?.classList.add("hidden"),document.getElementById("hud")?.classList.remove("hidden"),document.getElementById("crosshair")?.classList.remove("hidden"),r==="harvey"?this.travelThroughPortal("harvey"):r==="frozen"?(this.loadSlot("rosie"),this.warpTo("frozen",!1),this.player.iceWalkEnabled=!0,this.sound.speak("Welcome to the Frozen Ice Palace, Princess Rosie!"),this.showBanner("\u2744\uFE0F WELCOME TO THE FROZEN ICE PALACE!",2400)):r==="unicorn"?(this.loadSlot("rosie"),this.warpTo("meadow",!1),this.player.thirdPerson=!0,this.player.isRidingUnicorn||this.toggleUnicornRide()):(this.activeSlotId!=="rosie"&&this.loadSlot("rosie"),this.sound.speak("Welcome to RosieCraft, Princess Rosie!"),this.showBanner("\u{1F451} WELCOME PRINCESS ROSIE!",2400))};document.getElementById("btn-play-main")?.addEventListener("click",()=>s("main")),document.getElementById("btn-play-frozen")?.addEventListener("click",()=>s("frozen")),document.getElementById("btn-play-unicorn")?.addEventListener("click",()=>s("unicorn")),document.getElementById("btn-play-harvey")?.addEventListener("click",()=>s("harvey")),document.getElementById("btn-portal-switch")?.addEventListener("click",()=>{this.travelThroughPortal(this.activeSlotId==="harvey"||this.activeSlotId==="daddy"||this.activeSlotId==="christmas"?"rosie":"harvey")}),document.getElementById("btn-coop-pill")?.addEventListener("click",()=>{this.openFamilyCoopModal()}),document.getElementById("btn-bunny")?.addEventListener("click",()=>this.cuddleRoyalBunny()),document.getElementById("btn-forge")?.addEventListener("click",()=>this.openForgeModal()),document.getElementById("btn-hunt-toggle")?.addEventListener("click",()=>this.toggleCrystalHunt()),document.getElementById("btn-hunt-stop")?.addEventListener("click",()=>this.toggleCrystalHunt()),document.getElementById("btn-slimes-toggle")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-slime-stop")?.addEventListener("click",()=>this.toggleSlimeWave()),document.getElementById("btn-camera")?.addEventListener("click",()=>{this.player.thirdPerson=!this.player.thirdPerson,this.showBanner(this.player.thirdPerson?"\u{1F451} PRINCESS ROSIE VIEW!":"\u{1F441}\uFE0F FIRST-PERSON VIEW!",1400)}),document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):n()}),document.getElementById("btn-inventory")?.addEventListener("click",()=>{this.renderInventoryGrid("castle"),document.getElementById("modal-inventory")?.classList.remove("hidden")}),document.querySelectorAll(".mc-tab").forEach(r=>{r.addEventListener("click",()=>{document.querySelectorAll(".mc-tab").forEach(o=>o.classList.remove("active")),r.classList.add("active"),this.renderInventoryGrid(r.dataset.cat||"castle")})}),document.getElementById("btn-royal-sets")?.addEventListener("click",()=>{this.renderRoyalSetsModal(),document.getElementById("modal-sets")?.classList.remove("hidden")}),document.getElementById("btn-royal-snap")?.addEventListener("click",()=>{let r=this.royalBuilder.snapNextStep(this.world);r&&this.equipBlockInHotbar(r)}),document.getElementById("btn-royal-cancel")?.addEventListener("click",()=>{this.royalBuilder.cancel(),document.getElementById("royal-guide-bar")?.classList.add("hidden")}),document.getElementById("btn-stickers")?.addEventListener("click",()=>{this.renderStickersModal(),document.getElementById("modal-stickers")?.classList.remove("hidden")}),document.getElementById("btn-settings")?.addEventListener("click",()=>{this.syncSettingsLabels(),document.getElementById("modal-settings")?.classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(r=>{r.addEventListener("click",()=>{document.getElementById(r.dataset.close)?.classList.add("hidden")})}),this.setupSettingsButtons(),this.renderPowerBelt(),this.renderHotbar(),this.selectHotbarSlot(0),this.updateTopCounters()}setupSettingsButtons(){document.getElementById("tog-sound")?.addEventListener("click",()=>{this.stats.soundEnabled=!this.stats.soundEnabled,this.sound.soundEnabled=this.stats.soundEnabled,Wt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-music")?.addEventListener("click",()=>{this.stats.musicEnabled=!this.stats.musicEnabled,this.sound.musicEnabled=this.stats.musicEnabled,this.sound.syncMusicLoop(),Wt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-voice")?.addEventListener("click",()=>{this.stats.voiceEnabled=!this.stats.voiceEnabled,this.sound.voiceEnabled=this.stats.voiceEnabled,Wt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-snow")?.addEventListener("click",()=>{this.stats.snowingEnabled=!this.stats.snowingEnabled,this.magicWorld.snowingEnabled=this.stats.snowingEnabled,Wt(this.stats),this.syncSettingsLabels()}),document.getElementById("tog-icewalk")?.addEventListener("click",()=>{this.player.iceWalkEnabled=!this.player.iceWalkEnabled,this.syncSettingsLabels()}),document.getElementById("tog-aurora")?.addEventListener("click",()=>{this.stats.auroraNightMode=!this.stats.auroraNightMode,this.stats.auroraNightMode&&(this.stats.visitedAurora=!0,this.checkStickers()),this.applySkyTheme(),Wt(this.stats),this.syncSettingsLabels()}),document.querySelectorAll("[data-slot]").forEach(s=>{s.addEventListener("click",()=>{this.saveCurrentWorld();let r=s.dataset.slot;this.loadSlot(r),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner(`\u2728 LOADED ${r.toUpperCase()} KINGDOM!`,1800)})}),document.getElementById("btn-home-title")?.addEventListener("click",()=>{this.saveCurrentWorld(),this.isPlaying=!1,this.multiplayer.setPlaying(!1),document.getElementById("modal-settings")?.classList.add("hidden"),document.getElementById("hud")?.classList.add("hidden"),document.getElementById("crosshair")?.classList.add("hidden"),document.getElementById("title-screen")?.classList.remove("hidden")});let e=null,t=document.getElementById("btn-reset-world"),n=()=>{e!==null&&(clearTimeout(e),e=null),t&&(t.textContent="\u{1F504} Hold 2s to Reset Kingdom")};t?.addEventListener("pointerdown",()=>{t.textContent="\u23F3 Keep Holding...",e=window.setTimeout(()=>{_h(this.activeSlotId),this.loadSlot(this.activeSlotId),document.getElementById("modal-settings")?.classList.add("hidden"),this.showBanner("\u2728 FRESH SPARKLING KINGDOM READY!",2e3),n()},1800)}),t?.addEventListener("pointerup",n),t?.addEventListener("pointercancel",n),t?.addEventListener("pointerleave",n)}syncSettingsLabels(){let e=(t,n)=>{let s=document.getElementById(t);s&&(s.textContent=n)};e("tog-sound",`\u{1F50A} Sound: ${this.stats.soundEnabled?"ON":"OFF"}`),e("tog-music",`\u{1F3B5} Music: ${this.stats.musicEnabled?"ON":"OFF"}`),e("tog-voice",`\u{1F5E3}\uFE0F Voice: ${this.stats.voiceEnabled?"ON":"OFF"}`),e("tog-snow",`\u2744\uFE0F Snowflakes: ${this.stats.snowingEnabled?"ON":"OFF"}`),e("tog-icewalk",`\u{1F463} Elsa Ice-Walk: ${this.player.iceWalkEnabled?"ON":"OFF"}`),e("tog-aurora",`\u{1F30C} Sky: ${this.stats.auroraNightMode?"AURORA STARS":"SUNNY FAIRY"}`)}renderHotbar(){let e=document.getElementById("hotbar-slots");e&&(e.innerHTML="",this.hotbar.forEach((t,n)=>{let s=document.createElement("button");s.className=`hotbar-slot${n===this.selectedSlot?" selected":""}`,s.title=nt[t]?.name??"";let r=document.createElement("img");r.src=this.iconUrls.get(t)??"",r.alt=nt[t]?.name??"",s.appendChild(r),s.addEventListener("pointerdown",o=>{o.stopPropagation(),this.selectHotbarSlot(n)}),e.appendChild(s)}))}renderInventoryGrid(e){let t=document.getElementById("inventory-grid");if(t){t.innerHTML="";for(let n of th(e)){let s=document.createElement("button");s.className="inv-item";let r=document.createElement("img");r.src=this.iconUrls.get(n.id)??"",r.alt=n.name;let o=document.createElement("span");o.textContent=n.name,s.append(r,o),s.addEventListener("click",()=>{this.hotbar[this.selectedSlot]=n.id,this.renderHotbar(),this.selectHotbarSlot(this.selectedSlot),this.sound.playBlockSound(n.sound,"place"),document.getElementById("modal-inventory")?.classList.add("hidden")}),t.appendChild(s)}}}renderRoyalSetsModal(){let e=document.getElementById("royal-sets-grid");if(e){e.innerHTML="";for(let t of Eh){let n=document.createElement("div");n.className="lego-card",n.innerHTML=`
        <div class="lego-card-title">${t.emoji} ${t.name}</div>
        <div class="lego-card-desc">${t.description} (${t.steps.length} blocks)</div>
      `;let s=document.createElement("button");s.className="mc-btn mc-btn-pink",s.textContent="\u25B6 START MAGIC BUILD",s.addEventListener("click",()=>{let r=this.royalBuilder.startBlueprint(t,this.player.position,this.player.yaw,this.world);this.equipBlockInHotbar(r),this.updateRoyalGuideBar(0,t.steps.length),document.getElementById("royal-guide-bar")?.classList.remove("hidden"),document.getElementById("modal-sets")?.classList.add("hidden"),this.showBanner(`${t.emoji} TAP MAGIC SNAP TO BUILD!`,2200)}),n.appendChild(s),e.appendChild(n)}}}updateRoyalGuideBar(e,t){let n=document.getElementById("royal-guide-label");n&&this.royalBuilder.activeBlueprint&&(n.textContent=`${this.royalBuilder.activeBlueprint.emoji} ${this.royalBuilder.activeBlueprint.name}: ${e}/${t}`)}renderStickersModal(){let e=document.getElementById("stickers-grid");if(e){e.innerHTML="";for(let t of Yr){let n=this.stats.unlockedStickers.includes(t.id),s=document.createElement("div");s.className=`trophy-card${n?" unlocked":""}`,s.innerHTML=`
        <div class="trophy-emoji">${n?t.emoji:"\u{1F512}"}</div>
        <div class="trophy-title">${t.title}</div>
        <div class="trophy-desc">${t.desc}</div>
      `,e.appendChild(s)}}}updateTopCounters(){let e=document.getElementById("crystal-count");e&&(e.textContent=String(this.stats.crystalsCollected));let t=document.getElementById("sticker-count");t&&(t.textContent=`${this.stats.unlockedStickers.length}/${Yr.length}`);let n=document.getElementById("bar-count");n&&(n.textContent=String(lh(this.getForge())))}openForgeModal(){let e=document.getElementById("forge-body");if(!e)return;let t=this.getForge(),n=()=>{this.updateTopCounters(),Wt(this.stats),ch(e,t,{allowedCrafts:["tnt_pack","fluid_pack","gold_blocks","pickaxe"],onSmelt:s=>{this.sound.playFrozenMagicChime(),this.showBanner(s,2200),n()},onCraft:(s,r)=>{s==="tnt_pack"?this.equipBlockInHotbar(20):s==="fluid_pack"?(this.hotbar[7]=10,this.hotbar[8]=16,this.renderHotbar(),this.equipBlockInHotbar(10)):s==="gold_blocks"?(this.hotbar[5]=13,this.hotbar[6]=71,this.renderHotbar(),this.equipBlockInHotbar(13)):s==="pickaxe"&&(this.stats.hasPickaxe=!0),Wt(this.stats),this.updateTopCounters(),this.sound.playRoyalFanfare(),this.magicWorld.spawnRainbowFireworks(this.player.position),document.getElementById("modal-forge")?.classList.add("hidden"),this.showBanner(`\u2692\uFE0F BUILT FROM BARS: ${r.title.toUpperCase()}!`,2800)}})};n(),document.getElementById("modal-forge")?.classList.remove("hidden")}showBanner(e,t=2e3){let n=document.getElementById("banner-toast");n&&(n.textContent=e,n.classList.remove("hidden"),this.bannerTimeout!==null&&clearTimeout(this.bannerTimeout),this.bannerTimeout=window.setTimeout(()=>{n.classList.add("hidden")},t))}setupControls(){let e=document.getElementById("left-dpad"),t=(u,p,_)=>{let v=e.getBoundingClientRect(),E=v.left+v.width/2,L=v.top+v.height/2,R=(p-E)/(v.width/2),w=(_-L)/(v.height/2),C="";(Math.abs(R)>.2||Math.abs(w)>.2)&&(Math.abs(w)>=Math.abs(R)*.7&&(C+=w<0?"up":"down"),Math.abs(R)>=Math.abs(w)*.7&&(C+=R<0?"left":"right")),this.activeDpadDirs.set(u,C),this.recomputeMoveInput()};e.addEventListener("pointerdown",u=>{u.preventDefault(),e.setPointerCapture(u.pointerId),t(u.pointerId,u.clientX,u.clientY)}),e.addEventListener("pointermove",u=>{this.activeDpadDirs.has(u.pointerId)&&t(u.pointerId,u.clientX,u.clientY)});let n=u=>{this.activeDpadDirs.delete(u.pointerId)&&this.recomputeMoveInput()};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n);let s=document.getElementById("look-zone"),r=null,o=0,a=0,l=0,c=0;s.addEventListener("pointerdown",u=>{r===null&&(r=u.pointerId,o=u.clientX,a=u.clientY,l=0,c=performance.now(),s.setPointerCapture(u.pointerId))}),s.addEventListener("pointermove",u=>{if(u.pointerId!==r)return;let p=u.clientX-o,_=u.clientY-a;o=u.clientX,a=u.clientY,l+=Math.hypot(p,_),this.player.yaw-=p*.0052,this.player.pitch=Math.max(-Math.PI*.47,Math.min(Math.PI*.47,this.player.pitch-_*.0046))});let h=u=>{if(u.pointerId!==r)return;let p=performance.now()-c;r=null,u.type==="pointerup"&&l<10&&p<230&&this.placeBlockAction()};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h),document.getElementById("btn-build")?.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.placeBlockAction()}),document.getElementById("btn-break")?.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.breakBlockAction()}),document.getElementById("btn-magic")?.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.castEquippedMagic()}),document.getElementById("btn-unicorn")?.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.toggleUnicornRide()});let f=document.getElementById("btn-fly"),d=document.getElementById("btn-down");f.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),this.player.isFlying=!this.player.isFlying,f.classList.toggle("active",this.player.isFlying),d.classList.toggle("hidden",!this.player.isFlying),this.player.isFlying&&(this.player.position.y+=.4,this.showBanner("\u{1FABD} FAIRY FLIGHT ON! HOLD JUMP TO RISE!",1500))});let m=document.getElementById("btn-jump");m.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),m.setPointerCapture(u.pointerId),this.input.jump=!0});let x=()=>{this.input.jump=!1};m.addEventListener("pointerup",x),m.addEventListener("pointercancel",x),d.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),d.setPointerCapture(u.pointerId),this.input.descend=!0});let g=()=>{this.input.descend=!1};d.addEventListener("pointerup",g),d.addEventListener("pointercancel",g),window.addEventListener("keydown",u=>{if(!(!this.isPlaying||this.multiplayer.paused)&&(this.keyState.add(u.code),this.recomputeMoveInput(),u.code==="Space"&&(this.input.jump=!0),u.code==="ShiftLeft"&&(this.input.descend=!0),u.code==="KeyU"&&this.toggleUnicornRide(),u.code==="KeyM"&&this.castEquippedMagic(),u.code==="KeyE"&&this.placeBlockAction(),u.code==="KeyQ"&&this.breakBlockAction(),u.code==="KeyF"&&f.dispatchEvent(new PointerEvent("pointerdown")),u.code.startsWith("Digit"))){let p=Number(u.code.replace("Digit",""));p>=1&&p<=9&&this.selectHotbarSlot(p-1)}}),window.addEventListener("keyup",u=>{this.keyState.delete(u.code),this.recomputeMoveInput(),u.code==="Space"&&(this.input.jump=!1),u.code==="ShiftLeft"&&(this.input.descend=!1)})}recomputeMoveInput(){let e=0,t=0;for(let n of this.activeDpadDirs.values())n.includes("up")&&(t+=1),n.includes("down")&&(t-=1),n.includes("left")&&(e-=1),n.includes("right")&&(e+=1);(this.keyState.has("KeyW")||this.keyState.has("ArrowUp"))&&(t+=1),(this.keyState.has("KeyS")||this.keyState.has("ArrowDown"))&&(t-=1),(this.keyState.has("KeyA")||this.keyState.has("ArrowLeft"))&&(e-=1),(this.keyState.has("KeyD")||this.keyState.has("ArrowRight"))&&(e+=1),this.input.moveX=Math.max(-1,Math.min(1,e)),this.input.moveZ=Math.max(-1,Math.min(1,t)),document.querySelector(".dpad-up")?.classList.toggle("active",this.input.moveZ>0),document.querySelector(".dpad-down")?.classList.toggle("active",this.input.moveZ<0),document.querySelector(".dpad-left")?.classList.toggle("active",this.input.moveX<0),document.querySelector(".dpad-right")?.classList.toggle("active",this.input.moveX>0)}onResize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.fpCamera.aspect=e/t,this.fpCamera.updateProjectionMatrix()}start(){let e=performance.now(),t=n=>{let s=(n-e)/1e3;e=n,this.update(s),this.render(),requestAnimationFrame(t)};requestAnimationFrame(t)}update(e){if(this.multiplayer.paused)return;this.frameCounter++,this.fpsTimer+=e,this.fpsTimer>=.5&&(this.fps=Math.round(this.frameCounter/this.fpsTimer),this.frameCounter=0,this.fpsTimer=0),this.world.rebuildDirtyChunks(8),this.fluidAccum+=e,!this.multiplayer.localFamily&&this.fluidAccum>=.2&&(this.fluidAccum=0,this.world.stepFluids()),this.magicWorld.update(e,this.world,this.player.position,this.player.yaw);let t=Math.hypot(this.player.velocity.x,this.player.velocity.z)>.35;if(this.multiplayer.update(e,this.activeSlotId,this.player.position,this.player.yaw,this.player.pitch,t,this.player.isRidingUnicorn,this.player.avatarScale,!1,!1,this.magicWorld.bunnyCompanionActive),!this.isPlaying){this.panoramaAngle+=e*.14;let r=60+Math.cos(this.panoramaAngle)*20,o=58+Math.sin(this.panoramaAngle)*16;this.camera.position.set(r,21.5,o),this.camera.lookAt(58,13,30),this.highlightBox.visible=!1;return}this.player.update(e,this.input,this.world,this.camera),this.powers.update(e,this.world,this.player.position,this.player.velocity,this.player.yaw,this.input.jump),this.football.group.visible&&this.football.update(e,this.world,this.player.position,this.player.velocity),(this.player.isFlying||this.player.isRidingUnicorn)&&this.player.position.y>25&&!this.stats.flewHigh&&(this.stats.flewHigh=!0,this.checkStickers()),this.crystalHunt.update(e,this.player.position),this.royalBuilder.update();let n=new P(this.player.position.x,this.player.position.y+this.player.eyeHeight*this.player.avatarScale+(this.player.isRidingUnicorn?.45:0),this.player.position.z),s=new P;this.camera.getWorldDirection(s),this.currentHit=this.world.raycast(n,s,7.5),this.currentHit?(this.highlightBox.visible=!0,this.highlightBox.position.set(this.currentHit.x+.5,this.currentHit.y+.5,this.currentHit.z+.5)):this.highlightBox.visible=!1,this.autoSaveAccum+=e,this.autoSaveAccum>5&&(this.autoSaveAccum=0,this.saveCurrentWorld())}render(){this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.isPlaying&&!this.player.thirdPerson&&(this.renderer.clearDepth(),this.renderer.render(this.fpScene,this.fpCamera))}},ml=new pl;ml.start();window.__ROSIECRAFT__=ml;!ml.multiplayer.localFamily&&"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(i=>i.update()).catch(()=>{})});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
