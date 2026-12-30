(()=>{var Id=0,Au=1,Ld=2;var ii=1,vl=2,Ci=3,Fn=0,It=1,Kt=2,Us=0,gr=1,wu=2,Eu=3,Cu=4,Dd=5;var Fs=100,Nd=101,Ud=102,Fd=103,Od=104,Bd=200,zd=201,kd=202,Hd=203,Ru=204,Pu=205,Vd=206,Gd=207,Wd=208,qd=209,Xd=210,Yd=211,Zd=212,Jd=213,Kd=214,Oo=0,Bo=1,zo=2,rr=3,ko=4,Ho=5,Vo=6,Go=7,yl=0,jd=1,Qd=2,Ri=0,Iu=1,Lu=2,Du=3,_a=4,Nu=5,Uu=6,Fu=7;var Ou=300,Wi=301,cs=302,Os=303,Sa=304,ns=1e3,gi=1001,Wo=1002,Ft=1003,Ml=1004;var Bu=1005;var vn=1006,$d=1007;var Bs=1008;var Tn=1009,zu=1010,ku=1011,xr=1012,_l=1013,si=1014,On=1015,ri=1016,Sl=1017,bl=1018,zs=1020,Hu=35902,Vu=35899,Gu=1021,Wu=1022,ai=1023,vi=1026,Pi=1027,Tl=1028,Al=1029,us=1030,wl=1031;var El=1033,ba=33776,Ta=33777,Aa=33778,wa=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Ea=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,ql=37815,Xl=37816,Yl=37817,Zl=37818,Jl=37819,Kl=37820,jl=37821,Ql=36492,$l=36494,ec=36495,tc=36283,nc=36284,Ca=36285,ic=36286;var Yr=2300,qo=2301,No=2302,fu=2303,pu=2400,mu=2401,gu=2402;var ef=3200;var Ra=0,tf=1,qi="",Lt="srgb",Zr="srgb-linear",Jr="linear",Mt="srgb";var Uo=7680;var nf=519,sf=512,rf=513,af=514,qu=515,of=516,lf=517,Xu=518,Yu=519,cf=35044;var Zu="300 es",Vn=2e3,ar=2001;function Pm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Im.Float16Array=Float16Array);function Lm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uf(){let n=or("canvas");return n.style.display="block",n}var Kh={},lr=null;function Ju(...n){let e="THREE."+n.shift();lr?lr("log",e,...n):console.log(e,...n)}function hf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=hf(n);let e="THREE."+n.shift();if(lr)lr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=hf(n);let e="THREE."+n.shift();if(lr)lr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Gn(...n){let e=n.join(" ");e in Kh||(Kh[e]=!0,Ye(...n))}function df(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ff={[Oo]:Oo,[zo]:Vo,[ko]:ko,[rr]:Ho,[Bo]:Bo,[Vo]:zo,[Go]:Go,[Ho]:rr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,Xo=180/Math.PI;function vr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Dm(n,e){return(n%e+e)%e}function Hc(n,e,t){return(1-t)*n+t*e}function sc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Um(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ku(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*v;f<0&&(d=-d,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){let y=Math.acos(f),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+v*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-o*p,e[t+2]=c*g+u*p+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new G,jh=new bn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=s[0],f=s[3],m=s[6],y=s[1],b=s[4],_=s[7],E=s[2],A=s[5],x=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*f+o*b+l*A,r[6]=a*m+o*_+l*x,r[1]=c*v+u*y+h*E,r[4]=c*f+u*b+h*A,r[7]=c*m+u*_+h*x,r[2]=d*v+p*y+g*E,r[5]=d*f+p*b+g*A,r[8]=d*m+p*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new je,Qh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fm(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:e,whitePoint:i,transfer:Jr,toXYZ:Qh,fromXYZ:$h,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:Qh,fromXYZ:$h,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var lt=Fm();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,Yo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=or("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Om=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Bm=0,qc=new G,dn=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=vn,a=Bs,o=ai,l=Tn,c=n.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=vr(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Ou;dn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(p+1)/2,E=(m+1)/2,A=(u+d)/4,x=(h+v)/4,S=(g+f)/4;return b>_&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=x/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=S/r),this.set(i,s,r,t),this}let y=Math.sqrt((f-g)*(f-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Zo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kr=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,d,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,v,f)}set(e,t,i,s,r,a,o,l,c,u,h,d,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ws.setFromMatrixColumn(e,0).length(),r=1/Ws.setFromMatrixColumn(e,1).length(),a=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,v=c*h;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,v=o*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,km)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Qi.crossVectors(i,Rn),Qi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Qi.crossVectors(i,Rn)),Qi.normalize(),ro.crossVectors(Rn,Qi),s[0]=Qi.x,s[4]=ro.x,s[8]=Rn.x,s[1]=Qi.y,s[5]=ro.y,s[9]=Rn.y,s[2]=Qi.z,s[6]=ro.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],f=i[10],m=i[14],y=i[3],b=i[7],_=i[11],E=i[15],A=s[0],x=s[4],S=s[8],P=s[12],w=s[1],D=s[5],O=s[9],I=s[13],F=s[2],k=s[6],W=s[10],R=s[14],H=s[3],L=s[7],N=s[11],q=s[15];return r[0]=a*A+o*w+l*F+c*H,r[4]=a*x+o*D+l*k+c*L,r[8]=a*S+o*O+l*W+c*N,r[12]=a*P+o*I+l*R+c*q,r[1]=u*A+h*w+d*F+p*H,r[5]=u*x+h*D+d*k+p*L,r[9]=u*S+h*O+d*W+p*N,r[13]=u*P+h*I+d*R+p*q,r[2]=g*A+v*w+f*F+m*H,r[6]=g*x+v*D+f*k+m*L,r[10]=g*S+v*O+f*W+m*N,r[14]=g*P+v*I+f*R+m*q,r[3]=y*A+b*w+_*F+E*H,r[7]=y*x+b*D+_*k+E*L,r[11]=y*S+b*O+_*W+E*N,r[15]=y*P+b*I+_*R+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],y=l*p-c*d,b=o*p-c*h,_=o*d-l*h,E=a*p-c*u,A=a*d-l*u,x=a*h-o*u;return t*(v*y-f*b+m*_)-i*(g*y-f*E+m*A)+s*(g*b-v*E+m*x)-r*(g*_-v*A+f*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],y=t*o-i*a,b=t*l-s*a,_=t*c-r*a,E=i*l-s*o,A=i*c-r*o,x=s*c-r*l,S=u*v-h*g,P=u*f-d*g,w=u*m-p*g,D=h*f-d*v,O=h*m-p*v,I=d*m-p*f,F=y*I-b*O+_*D+E*w-A*P+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return e[0]=(o*I-l*O+c*D)*k,e[1]=(s*O-i*I-r*D)*k,e[2]=(v*x-f*A+m*E)*k,e[3]=(d*A-h*x-p*E)*k,e[4]=(l*w-a*I-c*P)*k,e[5]=(t*I-s*w+r*P)*k,e[6]=(f*_-g*x-m*b)*k,e[7]=(u*x-d*_+p*b)*k,e[8]=(a*O-o*w+c*S)*k,e[9]=(i*w-t*O-r*S)*k,e[10]=(g*A-v*_+m*y)*k,e[11]=(h*_-u*A-p*y)*k,e[12]=(o*P-a*D-l*S)*k,e[13]=(t*D-i*P+s*S)*k,e[14]=(v*b-g*E-f*y)*k,e[15]=(u*E-h*b+d*y)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,g=r*h,v=a*u,f=a*h,m=o*h,y=l*c,b=l*u,_=l*h,E=i.x,A=i.y,x=i.z;return s[0]=(1-(v+m))*E,s[1]=(p+_)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(d+m))*A,s[6]=(f+y)*A,s[7]=0,s[8]=(g+b)*x,s[9]=(f-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,u=1/o,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Vn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ar)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Vn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Vn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===ar)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ws=new G,Qn=new _t,zm=new G(0,0,0),km=new G(1,1,1),Qi=new G,ro=new G,Rn=new G,ed=new _t,td=new bn,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ed,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return td.setFromEuler(this),this.setFromQuaternion(td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,nd=new G,qs=new bn,Oi=new _t,ao=new G,Br=new G,Vm=new G,Gm=new bn,id=new G(1,0,0),sd=new G(0,1,0),rd=new G(0,0,1),ad={type:"added"},Wm={type:"removed"},Xs={type:"childadded",child:null},Xc={type:"childremoved",child:null},Yc=!0,Zc=!0,yn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Mi,i=new bn,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new je}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(id,e)}rotateY(e){return this.rotateOnAxis(sd,e)}rotateZ(e){return this.rotateOnAxis(rd,e)}translateOnAxis(e,t){return nd.copy(e).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(id,e)}translateY(e){return this.translateOnAxis(sd,e)}translateZ(e){return this.translateOnAxis(rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ao.copy(e):ao.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Br,ao,this.up):Oi.lookAt(ao,Br,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Oi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ad),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ad),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Vm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=e}};yn.DEFAULT_UP=new G(0,1,0);var Ut=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},As={h:0,s:0,l:0};function Jc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Dm(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Jc(a,r,e+1/3),this.g=Jc(a,r,e),this.b=Jc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=pf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return lt.workingToColorSpace(hn.copy(this),e),Math.round(st(hn.r*255,0,255))*65536+Math.round(st(hn.g*255,0,255))*256+Math.round(st(hn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(hn.copy(this),t);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Lt){lt.workingToColorSpace(hn.copy(this),e);let t=hn.r,i=hn.g,s=hn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(As),$n.s===0&&($n.h=As.h),As.s===0&&(As.h=$n.h);let i=Hc($n.h,As.h,t),s=Hc($n.s,As.s,t),r=Hc($n.l,As.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new et;et.NAMES=pf;var Ln=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new G,Bi=new G,Kc=new G,zi=new G,Ys=new G,Zs=new G,od=new G,jc=new G,Qc=new G,$c=new G,eu=new At,tu=new At,nu=new At,Qr=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Bi.subVectors(i,t),Kc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Bi),l=ei.dot(Kc),c=Bi.dot(Bi),u=Bi.dot(Kc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return eu.setScalar(0),tu.setScalar(0),nu.setScalar(0),eu.fromBufferAttribute(e,t),tu.fromBufferAttribute(e,i),nu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eu,r.x),a.addScaledVector(tu,r.y),a.addScaledVector(nu,r.z),a}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Bi.subVectors(e,t),ei.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ei.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,i),Zs.subVectors(r,i),jc.subVectors(e,i);let l=Ys.dot(jc),c=Zs.dot(jc);if(l<=0&&c<=0)return t.copy(i);Qc.subVectors(e,s);let u=Ys.dot(Qc),h=Zs.dot(Qc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ys,a);$c.subVectors(e,r);let p=Ys.dot($c),g=Zs.dot($c);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Zs,o);let f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return od.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(od,o);let m=1/(f+v+d);return a=v*m,o=d*m,t.copy(i).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),lo.subVectors(this.max,zr),Js.subVectors(e.a,zr),Ks.subVectors(e.b,zr),js.subVectors(e.c,zr),!iu(Xm,Js,Ks,js,lo)))return!1;$i.subVectors(Ks,Js),es.subVectors(js,Ks),ws.subVectors(Js,js);let t=[0,-$i.z,$i.y,0,-es.z,es.y,0,-ws.z,ws.y,$i.z,0,-$i.x,es.z,0,-es.x,ws.z,0,-ws.x,-$i.y,$i.x,0,-es.y,es.x,0,-ws.y,ws.x,0];return iu(t,Js,Ks,js,lo)?(co.crossVectors($i,es),t=[co.x,co.y,co.z],iu(t,Js,Ks,js,lo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,oo=new _i,Js=new G,Ks=new G,js=new G,$i=new G,es=new G,ws=new G,zr=new G,lo=new G,co=new G,Es=new G,Xm=[1,0,0,0,1,0,0,0,1];function iu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),u=i.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qt=new G,uo=new _e,Ym=0,Xt=class extends yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ym++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cf,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Um(e,this.array)}};var $r=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ea=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rt=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zm=new _i,kr=new G,su=new G,is=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(su)),this.expandByPoint(kr.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jm=0,Hn=new _t,ru=new yn,Qs=new G,Pn=new _i,Hr=new _i,pi=new G,ho=new G,fo=new G,nn=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?ea:$r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ho.addVectors(this.boundingBox.min,Pn.min),fo.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ho),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(ho.addVectors(Pn.min,Hr.min),fo.addVectors(Pn.max,Hr.max),Pn.expandByPoint(ho),Pn.expandByPoint(fo)):(Pn.expandByPoint(Hr.min),Pn.expandByPoint(Hr.max))}Pn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pi.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(e,c),pi.add(Qs)),s=Math.max(s,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new G,l[P]=new G;let u=new G,h=new G,d=new G,p=new _e,g=new _e,v=new _e,f=new G,m=new G;function y(P,w,D){c[P]=c[w]=c[D]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,D),p.fromBufferAttribute(r,P),g.fromBufferAttribute(r,w),v.fromBufferAttribute(r,D),h.sub(u),d.sub(u),g.sub(p),v.sub(p);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(f.copy(h).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(O),o[P].add(f),o[w].add(f),o[D].add(f),l[P].add(m),l[w].add(m),l[D].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,w=b.length;P<w;++P){let D=b[P],O=D.start,I=D.count;for(let F=O,k=Math.min(e.count,O+I);F<k;F+=3)y(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new G,E=new G,A=new G,x=new G;function S(P){A.fromBufferAttribute(s,P),x.copy(A);let w=o[P];_.copy(w),_.sub(A.multiplyScalar(A.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,w);let O=E.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,O)}for(let P=0,w=i.count;P<w;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new Xt(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var au=new G,Km=new G,jm=new je,ni=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=au.subVectors(i,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jm.getNormalMatrix(e),s=this.coplanarPoint(au).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qm=0,Si=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=gr,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Pu,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uo,this.stencilZFail=Uo,this.stencilZPass=Uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new G,ou=new G,po=new G,mo=new G,Ko=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ou.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(ou);let r=e.distanceTo(t)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ou).addScaledVector(po,d),p}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,v=t.y-a.y,f=t.z-a.z,m=i.x-a.x,y=i.y-a.y,b=i.z-a.z,_=Math.abs(l),E=Math.abs(c),A=Math.abs(u),x,S,P,w,D,O,I,F,k,W,R,H;if(_>=E&&_>=A?(P=l,O=h,k=g,H=m,l>=0?(x=c,S=u,w=d,D=p,I=v,F=f,W=y,R=b):(x=u,S=c,w=p,D=d,I=f,F=v,W=b,R=y)):E>=A?(P=c,O=d,k=v,H=y,c>=0?(x=u,S=l,w=p,D=h,I=f,F=g,W=b,R=m):(x=l,S=u,w=h,D=p,I=g,F=f,W=m,R=b)):(P=u,O=p,k=f,H=b,u>=0?(x=l,S=c,w=h,D=d,I=g,F=v,W=m,R=y):(x=c,S=l,w=d,D=h,I=v,F=g,W=y,R=m)),P===0)return null;let L=x/P,N=S/P,q=1/P,te=w-L*O,$=D-N*O,B=I-L*k,K=F-N*k,ae=W-L*H,xe=R-N*H,ie=ae*K-xe*B,le=te*xe-$*ae,Ie=B*$-K*te;if(s){if(ie<0||le<0||Ie<0)return null}else if((ie<0||le<0||Ie<0)&&(ie>0||le>0||Ie>0))return null;let pe=ie+le+Ie;if(pe===0)return null;let Fe=q*(ie*O+le*k+Ie*H);return(pe>0?Fe<0:Fe>0)?null:this.at(Fe/pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ld=new _t,Cs=new Ko,go=new is,cd=new G,xo=new G,vo=new G,yo=new G,ud=new G,hd=new G,dd=new G,Mo=new _e,_o=new _e,So=new _e,lu=new At,bo=new At,fd=new G,To=new G,Pe=class extends yn{constructor(e=new nn,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(lu.fromBufferAttribute(a[c],t),o?bo.addScaledVector(lu,h):bo.addScaledVector(lu.sub(i),h))}i.add(bo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(go.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(go,cd)===null||Cs.origin.distanceToSquared(cd)>(e.far-e.near)**2))&&(ld.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(ld),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),b=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let _=y,E=b;_<E;_+=3){let A=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);s=Ao(this,m,e,i,c,u,h,A,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let y=o.getX(f),b=o.getX(f+1),_=o.getX(f+2);s=Ao(this,a,e,i,c,u,h,y,b,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let f=d[g],m=a[f.materialIndex],y=Math.max(f.start,p.start),b=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let _=y,E=b;_<E;_+=3){let A=_,x=_+1,S=_+2;s=Ao(this,m,e,i,c,u,h,A,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){let y=f,b=f+1,_=f+2;s=Ao(this,a,e,i,c,u,h,y,b,_),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function $m(n,e,t,i,s,r,a,o){let l;if(e.side===It?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Fn,o),l===null)return null;To.copy(o),To.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(To);return c<t.near||c>t.far?null:{distance:c,point:To.clone(),object:n}}function Ao(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,xo),n.getVertexAttribute("position",l,vo),n.getVertexAttribute("position",c,yo);let u=$m(n,e,t,i,xo,vo,yo,fd);if(u){let h=new G;Qr.getBarycoord(fd,xo,vo,yo,h),s&&(n.getVertexAttribute("uv",o,Mo),n.getVertexAttribute("uv",l,_o),n.getVertexAttribute("uv",c,So),u.uv=new _e().addScaledVector(Mo,h.x).addScaledVector(_o,h.y).addScaledVector(So,h.z)),r&&(n.getVertexAttribute("uv1",o,Mo),n.getVertexAttribute("uv1",l,_o),n.getVertexAttribute("uv1",c,So),u.uv1=new _e().addScaledVector(Mo,h.x).addScaledVector(_o,h.y).addScaledVector(So,h.z)),a&&(n.getVertexAttribute("normal",o,ud),n.getVertexAttribute("normal",l,hd),n.getVertexAttribute("normal",c,dd),u.normal=new G().addScaledVector(ud,h.x).addScaledVector(hd,h.y).addScaledVector(dd,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new G,materialIndex:0};Qr.getNormal(xo,vo,yo,d.normal),u.face=d,u.barycoord=h}return u}var ta=class extends dn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ft,u=Ft,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends Xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new _t,pd=new _t,wo=[],md=new _i,e0=new _t,Vr=new Pe,Gr=new is,ia=class extends Pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),md.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,$s),Gr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(i),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),pd.multiplyMatrices(i,$s),Vr.matrixWorld=pd,Vr.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,Tl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new is,t0=new _e(.5,.5),Eo=new G,ss=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],v=r[9],f=r[10],m=r[11],y=r[12],b=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,p-u,m-g,E-y).normalize(),s[1].setComponents(c+a,p+u,m+g,E+y).normalize(),s[2].setComponents(c+o,p+h,m+v,E+b).normalize(),s[3].setComponents(c-o,p-h,m-v,E-b).normalize(),i)s[4].setComponents(l,d,f,_).normalize(),s[5].setComponents(c-l,p-d,m-f,E-_).normalize();else if(s[4].setComponents(c-l,p-d,m-f,E-_).normalize(),t===Vn)s[5].setComponents(c+l,p+d,m+f,E+_).normalize();else if(t===ar)s[5].setComponents(l,d,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=t0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new _t,jo=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ss),i[s].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var sa=class extends dn{constructor(e=[],t=Wi,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wn=class extends dn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends dn{constructor(e,t,i=si,s,r,a,o=Ft,l=Ft,c,u=vi,h=1){if(u!==vi&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ra=class extends Gi{constructor(e,t=si,i=Wi,s,r,a=Ft,o=Ft,l,c=vi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2));function g(v,f,m,y,b,_,E,A,x,S,P){let w=_/x,D=E/S,O=_/2,I=E/2,F=A/2,k=x+1,W=S+1,R=0,H=0,L=new G;for(let N=0;N<W;N++){let q=N*D-I;for(let te=0;te<k;te++){let $=te*w-O;L[v]=$*y,L[f]=q*b,L[m]=F,c.push(L.x,L.y,L.z),L[v]=0,L[f]=0,L[m]=A>0?1:-1,u.push(L.x,L.y,L.z),h.push(te/x),h.push(1-N/S),R+=1}}for(let N=0;N<S;N++)for(let q=0;q<x;q++){let te=d+q+k*N,$=d+q+k*(N+1),B=d+(q+1)+k*(N+1),K=d+(q+1)+k*N;l.push(te,$,K),l.push($,B,K),H+=6}o.addGroup(p,H,P),p+=H,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oa=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],g=0,v=[],f=i/2,m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(p,2));function y(){let _=new G,E=new G,A=0,x=(t-e)/i;for(let S=0;S<=r;S++){let P=[],w=S/r,D=w*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,F=I*l+o,k=Math.sin(F),W=Math.cos(F);E.x=D*k,E.y=-w*i+f,E.z=D*W,h.push(E.x,E.y,E.z),_.set(k,x,W).normalize(),d.push(_.x,_.y,_.z),p.push(I,1-w),P.push(g++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let w=v[P][S],D=v[P+1][S],O=v[P+1][S+1],I=v[P][S+1];(e>0||P!==0)&&(u.push(w,D,I),A+=3),(t>0||P!==r-1)&&(u.push(D,O,I),A+=3)}c.addGroup(m,A,0),m+=A}function b(_){let E=g,A=new _e,x=new G,S=0,P=_===!0?e:t,w=_===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,f*w,0),d.push(0,w,0),p.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let F=O/s*l+o,k=Math.cos(F),W=Math.sin(F);x.x=P*W,x.y=f*w,x.z=P*k,h.push(x.x,x.y,x.z),d.push(0,w,0),A.x=k*.5+.5,A.y=W*.5*w+.5,p.push(A.x,A.y),g++}for(let O=0;O<s;O++){let I=E+O,F=D+O;_===!0?u.push(F,F+1,I):u.push(F+1,F,I),S+=3}c.addGroup(m,S,_===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,s=[],r=[],a=[],o=new G,l=new _t;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(st(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(st(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Nn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends hr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var xd=new G,vd=new G,cu=new ju,uu=new ju,hu=new ju,$o=class extends Nn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(vd.subVectors(s[0],s[1]).add(s[0]),c=vd);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),cu.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,f),uu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,f),hu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,f)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),uu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),hu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(cu.calc(l),uu.calc(l),hu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function n0(n,e){let t=1-n;return t*t*e}function i0(n,e){return 2*(1-n)*n*e}function s0(n,e){return n*n*e}function qr(n,e,t,i){return n0(n,e)+i0(n,t)+s0(n,i)}function r0(n,e){let t=1-n;return t*t*t*e}function a0(n,e){let t=1-n;return 3*t*t*n*e}function o0(n,e){return 3*(1-n)*n*n*e}function l0(n,e){return n*n*n*e}function Xr(n,e,t,i,s){return r0(n,e)+a0(n,t)+o0(n,i)+l0(n,s)}var la=class extends Nn{constructor(e=new _e,t=new _e,i=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Nn{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Nn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Nn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Nn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Nn{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qr(e,s.x,r.x,a.x),qr(e,s.y,r.y,a.y),qr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(yd(o,l.x,c.x,u.x,h.x),yd(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},xu=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:$o,CubicBezierCurve:la,CubicBezierCurve3:el,EllipseCurve:hr,LineCurve:ca,LineCurve3:tl,QuadraticBezierCurve:ua,QuadraticBezierCurve3:nl,SplineCurve:ha}),il=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new xu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ca(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ua(this.currentPoint.clone(),new _e(e,t),new _e(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new la(this.currentPoint.clone(),new _e(e,t),new _e(i,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new hr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends Ps{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ps().fromJSON(s))}return this}};function c0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=mf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=p0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,h=l;for(let d=t;d<s;d+=t){let p=n[d],g=n[d+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return da(r,a,t,o,l,c,0),a}function mf(n,e,t,i,s){let r;if(s===A0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Md(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Md(a/i|0,n[a],n[a+1],r);return r&&dr(r,r.next)&&(pa(r),r=r.next),r}function Is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(dr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(pa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function da(n,e,t,i,s,r,a){if(!n)return;!a&&r&&y0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?h0(n,i,s,r):u0(n)){e.push(l.i,n.i,c.i),pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=d0(Is(n),e),da(n,e,t,i,s,r,2)):a===2&&f0(n,e,t,i,s,r):da(Is(n),e,t,i,s,r,1);break}}}function u0(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&Wr(s,o,r,l,a,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function h0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(u,h,d),v=Math.max(o,l,c),f=Math.max(u,h,d),m=vu(p,g,e,t,i),y=vu(v,f,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=m&&_&&_.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=f&&b!==s&&b!==a&&Wr(o,u,l,h,c,d,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&Wr(o,u,l,h,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=f&&b!==s&&b!==a&&Wr(o,u,l,h,c,d,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==s&&_!==a&&Wr(o,u,l,h,c,d,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function d0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!dr(i,s)&&xf(i,t,t.next,s)&&fa(i,s)&&fa(s,i)&&(e.push(i.i,t.i,s.i),pa(t),pa(t.next),t=n=s),t=t.next}while(t!==n);return Is(t)}function f0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S0(a,o)){let l=vf(a,o);a=Is(a,a.next),l=Is(l,l.next),da(a,e,t,i,s,r,0),da(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function p0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=mf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(_0(c))}s.sort(m0);for(let r=0;r<s.length;r++)t=g0(s[r],t);return t}function m0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function g0(n,e){let t=x0(n,e);if(!t)return e;let i=vf(t,n);return Is(i,i.next),Is(t,t.next)}function x0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(dr(n,t))return t;do{if(dr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&gf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);fa(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&v0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function v0(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function y0(n,e,t,i){let s=n;do s.z===0&&(s.z=vu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function vu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function _0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function gf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Wr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&gf(n,e,t,i,s,r,a,o)}function S0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!b0(n,e)&&(fa(n,e)&&fa(e,n)&&T0(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||dr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function dr(n,e){return n.x===e.x&&n.y===e.y}function xf(n,e,t,i){let s=Ro(Nt(n,e,t)),r=Ro(Nt(n,e,i)),a=Ro(Nt(t,i,n)),o=Ro(Nt(t,i,e));return!!(s!==r&&a!==o||s===0&&Co(n,t,e)||r===0&&Co(n,i,e)||a===0&&Co(t,n,i)||o===0&&Co(t,e,i))}function Co(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ro(n){return n>0?1:n<0?-1:0}function b0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&xf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fa(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function T0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vf(n,e){let t=yu(n.i,n.x,n.y),i=yu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Md(n,e,t,i){let s=yu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Mu=class{static triangulate(e,t,i=2){return c0(e,t,i)}},xi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];_d(e),Sd(i,e);let a=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Sd(i,t[l]);let o=Mu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _d(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Sd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var rs=class n extends nn{constructor(e=new Ti([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Rt(s,3)),this.setAttribute("uv",new Rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:w0,b,_=!1,E,A,x,S;if(m){b=m.getSpacedPoints(u),_=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,ne),A=new G,x=new G,S=new G}d||(f=0,p=0,g=0,v=0);let P=o.extractPoints(c),w=P.shape,D=P.holes;!xi.isClockWise(w)&&(w=w.reverse());for(let ne=0,de=D.length;ne<de;ne++){let se=D[ne];xi.isClockWise(se)&&(D[ne]=se.reverse())}function I(ne){let se=10000000000000001e-36,ye=ne[0];for(let fe=1;fe<=ne.length;fe++){let ke=fe%ne.length,Le=ne[ke],Qe=Le.x-ye.x,Je=Le.y-ye.y,$e=Qe*Qe+Je*Je,z=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(ye.x),Math.abs(ye.y)),yt=se*z*z;if($e<=yt){ne.splice(ke,1),fe--;continue}ye=Le}}I(w),D.forEach(I);let F=D.length,k=w;for(let ne=0;ne<F;ne++){let de=D[ne];w=w.concat(de)}function W(ne,de,se){return de||We("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,se)}let R=w.length;function H(ne,de,se){let ye,fe,ke,Le=ne.x-de.x,Qe=ne.y-de.y,Je=se.x-ne.x,$e=se.y-ne.y,z=Le*Le+Qe*Qe,yt=Le*$e-Qe*Je;if(Math.abs(yt)>Number.EPSILON){let Ke=Math.sqrt(z),ut=Math.sqrt(Je*Je+$e*$e),ge=de.x-Qe/Ke,mt=de.y+Le/Ke,Oe=se.x-$e/ut,He=se.y+Je/ut,C=((Oe-ge)*$e-(He-mt)*Je)/(Le*$e-Qe*Je);ye=ge+Le*C-ne.x,fe=mt+Qe*C-ne.y;let M=ye*ye+fe*fe;if(M<=2)return new _e(ye,fe);ke=Math.sqrt(M/2)}else{let Ke=!1;Le>Number.EPSILON?Je>Number.EPSILON&&(Ke=!0):Le<-Number.EPSILON?Je<-Number.EPSILON&&(Ke=!0):Math.sign(Qe)===Math.sign($e)&&(Ke=!0),Ke?(ye=-Qe,fe=Le,ke=Math.sqrt(z)):(ye=Le,fe=Qe,ke=Math.sqrt(z/2))}return new _e(ye/ke,fe/ke)}let L=[];for(let ne=0,de=k.length,se=de-1,ye=ne+1;ne<de;ne++,se++,ye++)se===de&&(se=0),ye===de&&(ye=0),L[ne]=H(k[ne],k[se],k[ye]);let N=[],q,te=L.concat();for(let ne=0,de=F;ne<de;ne++){let se=D[ne];q=[];for(let ye=0,fe=se.length,ke=fe-1,Le=ye+1;ye<fe;ye++,ke++,Le++)ke===fe&&(ke=0),Le===fe&&(Le=0),q[ye]=H(se[ye],se[ke],se[Le]);N.push(q),te=te.concat(q)}let $;if(f===0)$=xi.triangulateShape(k,D);else{let ne=[],de=[];for(let se=0;se<f;se++){let ye=se/f,fe=p*Math.cos(ye*Math.PI/2),ke=g*Math.sin(ye*Math.PI/2)+v;for(let Le=0,Qe=k.length;Le<Qe;Le++){let Je=W(k[Le],L[Le],ke);le(Je.x,Je.y,-fe),ye===0&&ne.push(Je)}for(let Le=0,Qe=F;Le<Qe;Le++){let Je=D[Le];q=N[Le];let $e=[];for(let z=0,yt=Je.length;z<yt;z++){let Ke=W(Je[z],q[z],ke);le(Ke.x,Ke.y,-fe),ye===0&&$e.push(Ke)}ye===0&&de.push($e)}}$=xi.triangulateShape(ne,de)}let B=$.length,K=g+v;for(let ne=0;ne<R;ne++){let de=d?W(w[ne],te[ne],K):w[ne];_?(x.copy(E.normals[0]).multiplyScalar(de.x),A.copy(E.binormals[0]).multiplyScalar(de.y),S.copy(b[0]).add(x).add(A),le(S.x,S.y,S.z)):le(de.x,de.y,0)}for(let ne=1;ne<=u;ne++)for(let de=0;de<R;de++){let se=d?W(w[de],te[de],K):w[de];_?(x.copy(E.normals[ne]).multiplyScalar(se.x),A.copy(E.binormals[ne]).multiplyScalar(se.y),S.copy(b[ne]).add(x).add(A),le(S.x,S.y,S.z)):le(se.x,se.y,h/u*ne)}for(let ne=f-1;ne>=0;ne--){let de=ne/f,se=p*Math.cos(de*Math.PI/2),ye=g*Math.sin(de*Math.PI/2)+v;for(let fe=0,ke=k.length;fe<ke;fe++){let Le=W(k[fe],L[fe],ye);le(Le.x,Le.y,h+se)}for(let fe=0,ke=D.length;fe<ke;fe++){let Le=D[fe];q=N[fe];for(let Qe=0,Je=Le.length;Qe<Je;Qe++){let $e=W(Le[Qe],q[Qe],ye);_?le($e.x,$e.y+b[u-1].y,b[u-1].x+se):le($e.x,$e.y,h+se)}}}ae(),xe();function ae(){let ne=s.length/3;if(d){let de=0,se=R*de;for(let ye=0;ye<B;ye++){let fe=$[ye];Ie(fe[2]+se,fe[1]+se,fe[0]+se)}de=u+f*2,se=R*de;for(let ye=0;ye<B;ye++){let fe=$[ye];Ie(fe[0]+se,fe[1]+se,fe[2]+se)}}else{for(let de=0;de<B;de++){let se=$[de];Ie(se[2],se[1],se[0])}for(let de=0;de<B;de++){let se=$[de];Ie(se[0]+R*u,se[1]+R*u,se[2]+R*u)}}i.addGroup(ne,s.length/3-ne,0)}function xe(){let ne=s.length/3,de=0;ie(k,de),de+=k.length;for(let se=0,ye=D.length;se<ye;se++){let fe=D[se];ie(fe,de),de+=fe.length}i.addGroup(ne,s.length/3-ne,1)}function ie(ne,de){let se=ne.length;for(;--se>=0;){let ye=se,fe=se-1;fe<0&&(fe=ne.length-1);for(let ke=0,Le=u+f*2;ke<Le;ke++){let Qe=R*ke,Je=R*(ke+1),$e=de+ye+Qe,z=de+fe+Qe,yt=de+fe+Je,Ke=de+ye+Je;pe($e,z,yt,Ke)}}}function le(ne,de,se){l.push(ne),l.push(de),l.push(se)}function Ie(ne,de,se){Fe(ne),Fe(de),Fe(se);let ye=s.length/3,fe=y.generateTopUV(i,s,ye-3,ye-2,ye-1);ze(fe[0]),ze(fe[1]),ze(fe[2])}function pe(ne,de,se,ye){Fe(ne),Fe(de),Fe(ye),Fe(de),Fe(se),Fe(ye);let fe=s.length/3,ke=y.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);ze(ke[0]),ze(ke[1]),ze(ke[3]),ze(ke[1]),ze(ke[2]),ze(ke[3])}function Fe(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function ze(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return E0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xu[s.type]().fromJSON(s)),new n(i,e.options)}},w0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],v=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-h),new _e(d,1-g),new _e(v,1-m)]:[new _e(o,1-l),new _e(u,1-h),new _e(p,1-g),new _e(f,1-m)]}};function E0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zt=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],g=[],v=[],f=[];for(let m=0;m<u;m++){let y=m*d-a;for(let b=0;b<c;b++){let _=b*h-r;g.push(_,-y,0),v.push(0,0,1),f.push(b/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,_=y+c*(m+1),E=y+1+c*(m+1),A=y+1+c*m;p.push(b,_,A),p.push(_,E,A)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ai=class n extends nn{constructor(e=new Ti([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(r,3)),this.setAttribute("uv",new Rt(a,2));function c(u){let h=s.length/3,d=u.extractPoints(t),p=d.shape,g=d.holes;xi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let y=g[f];xi.isClockWise(y)===!0&&(g[f]=y.reverse())}let v=xi.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let y=g[f];p=p.concat(y)}for(let f=0,m=p.length;f<m;f++){let y=p[f];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let f=0,m=v.length;f<m;f++){let y=v[f],b=y[0]+h,_=y[1]+h,E=y[2]+h;i.push(b,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return C0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function C0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ma=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new G,p=new G,g=new G;for(let v=0;v<=i;v++){let f=a+v/i*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(e+t*Math.cos(f))*Math.cos(y),p.y=(e+t*Math.cos(f))*Math.sin(y),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),g.subVectors(p,d).normalize(),u.push(g.x,g.y,g.z),h.push(m/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let f=1;f<=s;f++){let m=(s+1)*v+f-1,y=(s+1)*(v-1)+f-1,b=(s+1)*(v-1)+f,_=(s+1)*v+f;l.push(m,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wi=class extends Si{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new et(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(bd(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let s in i)e[s]=i[s]}return e}function bd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function R0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var yf={clone:ks,merge:fn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends Ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ft=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ga=class extends Si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rl=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Po(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var as=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends as{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mu:r=e,o=2*t-i;break;case gu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mu:a=e,l=2*i-t;break;case gu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,f=v*g,m=-d*f+2*d*v-d*g,y=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-p)*f+(1.5+p)*v+.5*g,_=p*f-p*v;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+y*a[c+E]+b*a[l+E]+_*a[h+E];return r}},ll=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},cl=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends as{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-t)/(s-t),v=1-g;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*g;return r}let d=o*2,p=e-1;for(let g=0;g!==o;++g){let v=a[c+g],f=a[l+g],m=p*d+g*2,y=h[m],b=h[m+1],_=e*d+g*2,E=u[_],A=u[_+1],x=D0(i,t,y,E,s);r[g]=Mf(x,v,b,A,f)}return r}};function Mf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function L0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function D0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Mf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=L0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Po(e.settings)&&(i.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break;case fu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return No;case this.InterpolantFactoryMethodBezier:return fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Po(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Po(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===No,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Po(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Td(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ad(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=qo;var os=class extends Un{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Yr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};hl.prototype.ValueTypeName="color";var dl=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};dl.prototype.ValueTypeName="number";var fl=class extends as{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Un{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Yr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Un{constructor(e,t,i,s){super(e,t,i,s)}};pl.prototype.ValueTypeName="vector";var Fo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(wd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!wd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function wd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ml=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new ml,fr=class{constructor(e){this.manager=e!==void 0?e:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=new WeakMap,gl=class extends fr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=tr.get(a);h===void 0&&(h=[],tr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=or("img");function l(){u(),t&&t(this);let h=tr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Fo.remove(`image:${e}`);let d=tr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ls=class extends fr{constructor(e){super(e)}load(e,t,i,s){let r=new dn,a=new gl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},pr=class extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var du=new _t,Ed=new G,Cd=new G,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Io=new G,Lo=new bn,mi=new G,ya=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Io,Lo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Io,Lo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Io,Lo,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new G,Rd=new _e,Pd=new _e,Dt=class extends ya{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Pd),t.subVectors(Pd,Rd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _u=class extends va{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0}},Ds=class extends pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ma=class extends ya{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=class extends va{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ns=class extends pr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var nr=-90,ir=1,mr=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new Dt(nr,ir,e,t);r.layers=this.layers,this.add(r);let a=new Dt(nr,ir,e,t);a.layers=this.layers,this.add(a);let o=new Dt(nr,ir,e,t);o.layers=this.layers,this.add(o);let l=new Dt(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new Dt(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xl=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $u="\\[\\]\\.:\\/",N0=new RegExp("["+$u+"]","g"),eh="[^"+$u+"]",U0="[^"+$u.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",eh),O0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),k0=new RegExp("^"+F0+O0+B0+z0+"$"),H0=["material","materials","bones","map"],Do=["__proto__","constructor","prototype"],bu=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(e){let t=k0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Do.includes(i)||Do.includes(t.objectIndex)||Do.includes(s)||Do.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=bu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var Tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function th(n,e,t,i){let s=V0(i);switch(t){case Gu:return n*e;case Tl:return n*e/s.components*s.byteLength;case Al:return n*e/s.components*s.byteLength;case us:return n*e*2/s.components*s.byteLength;case wl:return n*e*2/s.components*s.byteLength;case Wu:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case El:return n*e*4/s.components*s.byteLength;case ba:case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Aa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(n,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Ea:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ql:case $l:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ca:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V0(n){switch(n){case Tn:case zu:return{byteLength:1,components:1};case xr:case ku:case ri:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case si:case _l:case On:return{byteLength:4,components:1};case Hu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function W0(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let v=d[p],f=d[g];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++p,d[p]=f)}d.length=p+1;for(let g=0,v=d.length;g<v;g++){let f=d[g];n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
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
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",_g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fg=`#ifdef USE_ANISOTROPY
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Vg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ex=`#if defined( USE_POINTS_UV )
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
#endif`,tx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sx=`#if defined( USE_MORPHCOLORS )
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
#endif`,rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ax=`#ifdef USE_MORPHTARGETS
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
#endif`,ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fx=`#ifdef USE_NORMALMAP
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
#endif`,px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rx=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qx=`uniform sampler2D t2D;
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform float backgroundBlurriness;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,$x=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,hv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,xv=`#define TOON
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
}`,vv=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:q0,alphahash_pars_fragment:X0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:$0,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:ag,clipping_planes_pars_fragment:og,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:ug,color_pars_fragment:hg,color_pars_vertex:dg,color_vertex:fg,common:pg,defaultnormal_vertex:mg,displacementmap_pars_vertex:gg,displacementmap_vertex:xg,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:_g,envmap_fragment:Sg,envmap_common_pars_fragment:bg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Fg,envmap_vertex:wg,fog_vertex:Eg,fog_pars_vertex:Cg,fog_fragment:Rg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Lg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Ng,lights_pars_begin:Ug,lights_toon_fragment:Og,lights_toon_pars_fragment:Bg,lights_phong_fragment:zg,lights_phong_pars_fragment:kg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Vg,lights_fragment_begin:Gg,lights_fragment_maps:Wg,lights_fragment_end:qg,lightprobes_pars_fragment:Xg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:jg,map_pars_fragment:Qg,map_particle_fragment:$g,map_particle_pars_fragment:ex,metalnessmap_fragment:tx,metalnessmap_pars_fragment:nx,morphinstance_vertex:ix,morphcolor_vertex:sx,morphnormal_vertex:rx,morphtarget_pars_vertex:ax,morphtarget_vertex:ox,normal_fragment_begin:lx,normal_fragment_maps:cx,normal_pars_fragment:ux,normal_pars_vertex:hx,normal_vertex:dx,normalmap_pars_fragment:fx,clearcoat_normal_fragment_begin:px,clearcoat_normal_fragment_maps:mx,clearcoat_pars_fragment:gx,iridescence_pars_fragment:xx,opaque_fragment:vx,packing:yx,premultiplied_alpha_fragment:Mx,project_vertex:_x,dithering_fragment:Sx,dithering_pars_fragment:bx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Ex,shadowmap_vertex:Cx,shadowmask_pars_fragment:Rx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Lx,skinnormal_vertex:Dx,specularmap_fragment:Nx,specularmap_pars_fragment:Ux,tonemapping_fragment:Fx,tonemapping_pars_fragment:Ox,transmission_fragment:Bx,transmission_pars_fragment:zx,uv_pars_fragment:kx,uv_pars_vertex:Hx,uv_vertex:Vx,worldpos_vertex:Gx,background_vert:Wx,background_frag:qx,backgroundCube_vert:Xx,backgroundCube_frag:Yx,cube_vert:Zx,cube_frag:Jx,depth_vert:Kx,depth_frag:jx,distance_vert:Qx,distance_frag:$x,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:av,meshlambert_frag:ov,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:uv,meshnormal_frag:hv,meshphong_vert:dv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:xv,points_vert:vv,points_frag:yv,shadow_vert:Mv,shadow_frag:_v,sprite_vert:Sv,sprite_frag:bv},La=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:Us});r.uniforms.tEquirect.value=t;let a=new Pe(s,r),o=t.minFilter;return t.minFilter===Bs&&(t.minFilter=vn),new mr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},oc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Pe(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Wi||e.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lc(n,e,t){return new La(n,{minFilter:Bs,generateMipmaps:e,type:ri,colorSpace:Zr,depthBuffer:t})}function Mr(n,e,t){return new Ei({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:It,blending:Us,depthTest:!1,depthWrite:!1})}function Sf(n){return Mr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(n){return Mr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tv=256,Tf=256,Av=512,sh=class{constructor(e){this._cubeMapGenerator=new oc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(sc(6/r),16),Tv),o=Math.min(2*a,Tf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=lc(a,!1,!1),i.texture.minFilter=vn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wv());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===cs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sc(s),Tf),Av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function wv(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Li={basic:{uniforms:fn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:fn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:fn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:fn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:fn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new et(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:fn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:fn([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:fn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:fn([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:fn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:fn([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:fn([Ce.common,Ce.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:fn([Ce.lights,Ce.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Li.physical={uniforms:fn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var rc={r:0,b:0,g:0},Ev=new _t,Wf=new je;Wf.set(-1,0,0,0,1,0,0,0,1);function Cv(n,e,t,i,s,r){let a=new et(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,g=null;function v(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Wi||x===cs||x===Os||x===Sa)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=f(E):A=e.get(A)}return A}function f(E){let A=E.background,x=p.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==S){let P=A.image;if(!(P&&(A.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new sh(n)),x.renderTarget=g.fromTexture(A,S,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(E){let A=!1,x=v(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),A=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,A){let x=v(A);x&&x.isCubeTexture?(c===void 0&&(c=new Pe(new bi(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:ks(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ev.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wf),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==Mt,(u!==x||h!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Pe(new zt(2,2),new Ei({name:"BackgroundMaterial",uniforms:ks(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,A){E.getRGB(rc,Qu(n)),t.buffers.color.setClear(rc.r,rc.g,rc.b,A,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:y,dispose:_}}function Rv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,O,I,F,k){let W=!1,R=h(D,F,I,O);r!==R&&(r=R,c(r.object)),W=p(D,F,I,k),W&&g(D,F,I,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(D,O,I,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function h(D,O,I,F){let k=F.wireframe===!0,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let R=D.isInstancedMesh===!0?D.id:0,H=W[R];H===void 0&&(H={},W[R]=H);let L=H[I.id];L===void 0&&(L={},H[I.id]=L);let N=L[k];return N===void 0&&(N=d(l()),L[k]=N),N}function d(D){let O=[],I=[],F=[];for(let k=0;k<t;k++)O[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:F,object:D,attributes:{},index:null}}function p(D,O,I,F){let k=r.attributes,W=O.attributes,R=0,H=I.getAttributes();for(let L in H)if(H[L].location>=0){let q=k[L],te=W[L];if(te===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;R++}return r.attributesNum!==R||r.index!==F}function g(D,O,I,F){let k={},W=O.attributes,R=0,H=I.getAttributes();for(let L in H)if(H[L].location>=0){let q=W[L];q===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let te={};te.attribute=q,q&&q.data&&(te.data=q.data),k[L]=te,R++}r.attributes=k,r.attributesNum=R,r.index=F}function v(){let D=r.newAttributes;for(let O=0,I=D.length;O<I;O++)D[O]=0}function f(D){m(D,0)}function m(D,O){let I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[D]=1,F[D]===0&&(n.enableVertexAttribArray(D),F[D]=1),k[D]!==O&&(n.vertexAttribDivisor(D,O),k[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let I=0,F=O.length;I<F;I++)O[I]!==D[I]&&(n.disableVertexAttribArray(I),O[I]=0)}function b(D,O,I,F,k,W,R){R===!0?n.vertexAttribIPointer(D,O,I,k,W):n.vertexAttribPointer(D,O,I,F,k,W)}function _(D,O,I,F){v();let k=F.attributes,W=I.getAttributes(),R=O.defaultAttributeValues;for(let H in W){let L=W[H];if(L.location>=0){let N=k[H];if(N===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(N=D.instanceColor)),N!==void 0){let q=N.normalized,te=N.itemSize,$=e.get(N);if($===void 0)continue;let B=$.buffer,K=$.type,ae=$.bytesPerElement,xe=K===n.INT||K===n.UNSIGNED_INT||N.gpuType===_l;if(N.isInterleavedBufferAttribute){let ie=N.data,le=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ie=N.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let pe=0;pe<L.locationSize;pe++)m(L.location+pe,ie.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let pe=0;pe<L.locationSize;pe++)f(L.location+pe);n.bindBuffer(n.ARRAY_BUFFER,B);for(let pe=0;pe<L.locationSize;pe++)b(L.location+pe,te/L.locationSize,K,q,le*ae,(Ie+te/L.locationSize*pe)*ae,xe)}else{if(N.isInstancedBufferAttribute){for(let ie=0;ie<L.locationSize;ie++)m(L.location+ie,N.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ie=0;ie<L.locationSize;ie++)f(L.location+ie);n.bindBuffer(n.ARRAY_BUFFER,B);for(let ie=0;ie<L.locationSize;ie++)b(L.location+ie,te/L.locationSize,K,q,te*ae,te/L.locationSize*ie*ae,xe)}}else if(R!==void 0){let q=R[H];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(L.location,q);break;case 3:n.vertexAttrib3fv(L.location,q);break;case 4:n.vertexAttrib4fv(L.location,q);break;default:n.vertexAttrib1fv(L.location,q)}}}}y()}function E(){P();for(let D in i){let O=i[D];for(let I in O){let F=O[I];for(let k in F){let W=F[k];for(let R in W)u(W[R].object),delete W[R];delete F[k]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let I in O){let F=O[I];for(let k in F){let W=F[k];for(let R in W)u(W[R].object),delete W[R];delete F[k]}}delete i[D.id]}function x(D){for(let O in i){let I=i[O];for(let F in I){let k=I[F];if(k[D.id]===void 0)continue;let W=k[D.id];for(let R in W)u(W[R].object),delete W[R];delete k[D.id]}}}function S(D){for(let O in i){let I=i[O],F=D.isInstancedMesh===!0?D.id:0,k=I[F];if(k!==void 0){for(let W in k){let R=k[W];for(let H in R)u(R[H].object),delete R[H];delete k[W]}delete I[F],Object.keys(I).length===0&&delete i[O]}}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:f,disableUnusedAttributes:y}}function Pv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==On&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:A}}function Lv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ni,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let y=r?0:i,b=y*4,_=m.clippingState||null;l.value=_,_=u(g,d,b,p);for(let E=0;E!==b;++E)_[E]=t[E];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let v=h!==null?h.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let b=0,_=p;b!==v;++b,_+=4)a.copy(h[b]).applyMatrix4(y,o),a.normal.toArray(f,_),f[_+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var Af=256,Dv=3,Nv=20,qf=256,Xf=16,Uv=3,Fv=new G,Ov=new et,Xn=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Fv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ov));let f=new mr(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Af,sc(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===cs?this._setSize(e.image.length===0?Af:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lc(e,!1,!1),i=Math.log2(e)-Dv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Bv(),this._integrationMaterial=zv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Uv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Bv(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function zv(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function kv(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nv}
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
	`)}function Hv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Os||p===Sa)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new La(g.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Os||p===Sa,v=p===Wi||p===cs;if(g||v){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Xn(n)),f=g?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return g&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Xn(n)),f=g?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===Os?d.mapping=Wi:p===Sa&&(d.mapping=cs),d}function l(d){let p=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Vv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Gn("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let f in v)e.update(v[f],n.ARRAY_BUFFER)}function h(g){let v=g.index,f=g.attributes.position,m=0;if(f===void 0)return;let y=v!==null?v.count:f.count-1,b=f.count>=65535?ea:$r,_=new b(Math.ceil(y/3)*6,1),E=_.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,P=0;S<y;S+=3){let w=x[S+0],D=x[S+1],O=x[S+2];E[P++]=w,E[P++]=D,E[P++]=D,E[P++]=O,E[P++]=O,E[P++]=w}}else{m=f.version;for(let x=0,S=0;x<y;x+=3){let P=x+0,w=x+1,D=x+2;E[S++]=P,E[S++]=w,E[S++]=w,E[S++]=D,E[S++]=D,E[S++]=P}}_.version=m;let A=r.get(g);A&&e.remove(A),r.set(g,_)}function d(g){let v=r.get(g);if(v){let f=g.index;f!==null&&v.version<f.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Wv(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,h*a,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let v=0;for(let f=0;f<p;f++)v+=d[f];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,e,t){let i=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*E*4*h),x=new Kr(A,_,E,h);x.type=On,x.needsUpdate=!0;let S=b*4;for(let w=0;w<h;w++){let D=f[w],O=m[w],I=y[w],F=_*E*4*w;for(let k=0;k<D.count;k++){let W=k*S;p===!0&&(s.fromBufferAttribute(D,k),A[F+W+0]=s.x,A[F+W+1]=s.y,A[F+W+2]=s.z,A[F+W+3]=0),g===!0&&(s.fromBufferAttribute(O,k),A[F+W+4]=s.x,A[F+W+5]=s.y,A[F+W+6]=s.z,A[F+W+7]=0),v===!0&&(s.fromBufferAttribute(I,k),A[F+W+8]=s.x,A[F+W+9]=s.y,A[F+W+10]=s.z,A[F+W+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new _e(_,E)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Yv(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Zv={[Iu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Du]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[Uu]:"AGX_TONE_MAPPING",[Fu]:"NEUTRAL_TONE_MAPPING",[Nu]:"CUSTOM_TONE_MAPPING"};function Jv(n,e,t,i,s,r){let a=new In(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new nn;u.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Rt([0,2,0,0,2,0],2));let h=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(u,h),p=new Ma(-1,1,1,-1,0,1),g=null,v=null,f=!1,m,y=null,b=[],_=!1,E=performance.now();this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let S=0;S<b.length;S++){let P=b[S];P.setSize&&P.setSize(A,x)}},this.setEffects=function(A){b=A,_=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&o===null&&(o=new In(x,S,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new In(x,S,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(w=>w.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Gi(x,S),r===!0&&(c.format=Pi,c.type=zs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let w=0;w<b.length;w++){let D=b[w];D.setSize&&D.setSize(x,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(A,x){if(f||A.toneMapping===Ri&&b.length===0)return!1;if(y=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return _===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Ri,!0},this.hasRenderPass=function(){return _},this.end=function(A){A.toneMapping=m,f=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let P=a,w=o;for(let D=0;D<b.length;D++){let O=b[D];O.enabled!==!1&&(O.render(A,w,P,S),O.needsSwap!==!1&&(P=w,w=w===o?l:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,h.defines={},lt.getTransfer(g)===Mt&&(h.defines.SRGB_TRANSFER="");let D=Zv[v];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(y),A.render(d,p),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Yf=new dn,Zf=new Gi(1,1),Jf=new ra(1),Kf=new Kr,jf=new Jo,Qf=new sa,wf=[],Ef=[],Cf=new Float32Array(16),Rf=new Float32Array(9),Pf=new Float32Array(4);function _r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cc(n,e){let t=Ef[e];t===void 0&&(t=new Int32Array(e),Ef[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function Qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function ey(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Pf.set(i),n.uniformMatrix2fv(this.addr,!1,Pf),Qt(t,i)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Rf.set(i),n.uniformMatrix3fv(this.addr,!1,Rf),Qt(t,i)}}function ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,i))return;Cf.set(i),n.uniformMatrix4fv(this.addr,!1,Cf),Qt(t,i)}}function iy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function uc(n){return n.version===0&&(n.compareFunction=Yu,n.needsUpdate=!0),n}function hy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=uc(Zf):r=Yf,t.setTexture2D(e||r,s)}function dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jf,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=uc(Jf):r=Qf,t.setTextureCube(e||r,s)}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kf,s)}function my(n){switch(n){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return $v;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return ay;case 5125:return oy;case 36294:return ly;case 36295:return cy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(n,e){n.uniform1fv(this.addr,e)}function xy(n,e){let t=_r(e,this.size,2);n.uniform2fv(this.addr,t)}function vy(n,e){let t=_r(e,this.size,3);n.uniform3fv(this.addr,t)}function yy(n,e){let t=_r(e,this.size,4);n.uniform4fv(this.addr,t)}function My(n,e){let t=_r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _y(n,e){let t=_r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sy(n,e){let t=_r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function by(n,e){n.uniform1iv(this.addr,e)}function Ty(n,e){n.uniform2iv(this.addr,e)}function Ay(n,e){n.uniform3iv(this.addr,e)}function wy(n,e){n.uniform4iv(this.addr,e)}function Ey(n,e){n.uniform1uiv(this.addr,e)}function Cy(n,e){n.uniform2uiv(this.addr,e)}function Ry(n,e){n.uniform3uiv(this.addr,e)}function Py(n,e){n.uniform4uiv(this.addr,e)}function Iy(n,e,t){let i=this.cache,s=e.length,r=cc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=uc(Zf):a=Yf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ly(n,e,t){let i=this.cache,s=e.length,r=cc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Dy(n,e,t){let i=this.cache,s=e.length,r=cc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=uc(Jf):a=Qf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ny(n,e,t){let i=this.cache,s=e.length,r=cc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kf,r[a])}function Uy(n){switch(n){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return yy;case 35674:return My;case 35675:return _y;case 35676:return Sy;case 5124:case 35670:return by;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return wy;case 5125:return Ey;case 36294:return Cy;case 36295:return Ry;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=my(t.type)}},ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uy(t.type)}},oh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},nh=/(\w+)(\])?(\[|\.)?/g;function If(n,e){n.seq.push(e),n.map[e.id]=e}function Fy(n,e,t){let i=n.name,s=i.length;for(nh.lastIndex=0;;){let r=nh.exec(i),a=nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){If(t,c===void 0?new rh(o,n,e):new ah(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new oh(o),If(t,h)),t=h}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Lf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Oy=37297,By=0;function zy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Df=new je;function ky(n){lt._getMatrix(Df,lt.workingColorSpace,n);let e=`mat3( ${Df.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Jr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Nf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zy(n.getShaderSource(e),o)}else return r}function Hy(n,e){let t=ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vy={[Iu]:"Linear",[Lu]:"Reinhard",[Du]:"Cineon",[_a]:"ACESFilmic",[Uu]:"AgX",[Fu]:"Neutral",[Nu]:"Custom"};function Gy(n,e){let t=Vy[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ac=new G;function Wy(){lt.getLuminanceCoefficients(ac);let n=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function Xy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Yy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ia(n){return n!==""}function Uf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ff(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(n){return n.replace(Zy,Jy)}function Jy(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lh(t)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(Ky,jy)}function jy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Qy={[ii]:"SHADOWMAP_TYPE_PCF",[Ci]:"SHADOWMAP_TYPE_VSM"};function $y(n){return Qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e1={[cs]:"ENVMAP_MODE_REFRACTION"};function t1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":e1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var n1={[yl]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function i1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":n1[n.combine]||"ENVMAP_BLENDING_NONE"}function s1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$y(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=t1(t),h=i1(t),d=qy(t),p=Xy(r),g=s.createProgram(),v,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ia).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ia).join(`
`),f.length>0&&(f+=`
`)):(v=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),f=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?it.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Hy("linearToOutputTexel",t.outputColorSpace),Wy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=lh(a),a=Uf(a,t),a=Ff(a,t),o=lh(o),o=Uf(o,t),o=Ff(o,t),a=Of(a),o=Of(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=m+v+a,b=m+f+o,_=Lf(s,s.VERTEX_SHADER,y),E=Lf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,_),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(w){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",F=D.trim(),k=O.trim(),W=I.trim(),R=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,E);else{let L=Nf(s,_,"vertex"),N=Nf(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+L+`
`+N)}else F!==""?Ye("WebGLProgram: Program Info Log:",F):(k===""||W==="")&&(H=!1);H&&(w.diagnostics={runnable:R,programLog:F,vertexShader:{log:k,prefix:v},fragmentShader:{log:W,prefix:f}})}s.deleteShader(_),s.deleteShader(E),x=new yr(s,g),S=Yy(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Oy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=By++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=E,this}var r1=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uh(e),t.set(e,i)),i}},uh=class{constructor(e){this.id=r1++,this.code=e,this.usedTimes=0}};function a1(n){return n===us||n===Ea||n===Ca}function o1(n,e,t,i,s,r){let a=new jr,o=new ch,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,w,D,O){let I=w.fog,F=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,R=e.get(x.envMap||k,W),H=d[x.type],L=i.precision;x.precision!==null&&(L=i.getMaxPrecision(x.precision),L!==x.precision&&Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let N=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=N!==void 0?N.length:0,te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let $,B,K,ae;if(H){let Ee=Li[H];$=Ee.vertexShader,B=Ee.fragmentShader}else{$=x.vertexShader,B=x.fragmentShader;let Ee=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,Ee,nt),K=Ee.id,ae=nt.id}let xe=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),le=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,pe=!!x.map,Fe=!!x.matcap,ze=!!R,ne=ze&&R.isPMREMTexture===!0,de=!!x.aoMap,se=!!x.lightMap,ye=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,ke=!!x.displacementMap,Le=!!x.emissiveMap,Qe=!!x.metalnessMap,Je=!!x.roughnessMap,$e=x.anisotropy>0,z=x.clearcoat>0,yt=x.diffuseRoughness>0,Ke=x.dispersion>0,ut=x.retroreflectivity>0,ge=x.iridescence>0,mt=x.sheen>0,Oe=x.transmission>0,He=$e&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,X=z&&!!x.clearcoatRoughnessMap,ce=yt&&!!x.diffuseRoughnessMap,re=ge&&!!x.iridescenceMap,Me=ge&&!!x.iridescenceThicknessMap,oe=mt&&!!x.sheenColorMap,J=mt&&!!x.sheenRoughnessMap,j=!!x.specularMap,me=!!x.specularColorMap,Te=!!x.specularIntensityMap,U=Oe&&!!x.transmissionMap,ee=Oe&&!!x.thicknessMap,ue=!!x.gradientMap,ve=!!x.alphaMap,Ae=x.alphaTest>0,we=!!x.alphaHash,Xe=!!x.extensions,he=Ri;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(he=n.toneMapping);let tt=ne?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Be={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:B,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:le,instancingColor:le&&D.instanceColor!==null,instancingMorph:le&&D.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pe,matcap:Fe,envMap:ze,envMapMode:ze&&R.mapping,envMapPMREM:ne,envMapMaxLod:ne?tt.length-1:null,envMapSize:ne?tt[0].width:null,aoMap:de,lightMap:se,bumpMap:ye,normalMap:fe,displacementMap:ke,emissiveMap:Le,normalMapObjectSpace:fe&&x.normalMapType===tf,normalMapTangentSpace:fe&&x.normalMapType===Ra,packedNormalMap:fe&&x.normalMapType===Ra&&a1(x.normalMap.format),metalnessMap:Qe,roughnessMap:Je,anisotropy:$e,anisotropyMap:He,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:yt,diffuseRoughnessMap:ce,dispersion:Ke,retroreflection:ut,iridescence:ge,iridescenceMap:re,iridescenceThicknessMap:Me,sheen:mt,sheenColorMap:oe,sheenRoughnessMap:J,specularMap:j,specularColorMap:me,specularIntensityMap:Te,transmission:Oe,transmissionMap:U,thicknessMap:ee,gradientMap:ue,opaque:x.transparent===!1&&x.blending===gr&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ae,alphaHash:we,combine:x.combine,mapUv:pe&&p(x.map.channel),aoMapUv:de&&p(x.aoMap.channel),lightMapUv:se&&p(x.lightMap.channel),bumpMapUv:ye&&p(x.bumpMap.channel),normalMapUv:fe&&p(x.normalMap.channel),displacementMapUv:ke&&p(x.displacementMap.channel),emissiveMapUv:Le&&p(x.emissiveMap.channel),metalnessMapUv:Qe&&p(x.metalnessMap.channel),roughnessMapUv:Je&&p(x.roughnessMap.channel),anisotropyMapUv:He&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:j&&p(x.specularMap.channel),specularColorMapUv:me&&p(x.specularColorMap.channel),specularIntensityMapUv:Te&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:ee&&p(x.thicknessMap.channel),alphaMapUv:ve&&p(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(fe||$e),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(pe||ve),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:pe&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kt,flipSided:x.side===It,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(f(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=d[x.type],P;if(S){let w=Li[S];P=yf.clone(w.uniforms)}else P=x.uniforms;return P}function b(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new s1(n,S,x,s),c.push(P),u.set(S,P)),P}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:A}}function l1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function c1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,v,f,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=f,y.group=m),e++,y}function l(d,p,g,v,f,m,y){y.reversedDepth===!0&&(f=-f);let b=o(d,p,g,v,f,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function c(d,p,g,v,f,m){let y=o(d,p,g,v,f,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,p){t.length>1&&t.sort(d||c1),i.length>1&&i.sort(p||zf),s.length>1&&s.sort(p||zf)}function h(){for(let d=e,p=n.length;d<p;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function u1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new kf,n.set(i,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function h1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new et};break;case"SpotLight":t={position:new G,direction:new G,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function d1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var f1=0;function p1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m1(n){let e=new h1,t=d1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new _t,a=new _t;function o(c){let u=0,h=0,d=0,p=0,g=0,v=0,f=0,m=0,y=0,b=0,_=0,E=0,A=0,x=0,S=0,P=0;c.sort(p1);for(let D=0,O=c.length;D<O;D++){let I=c[D],F=I.color,k=I.intensity,W=I.distance,R=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===us?R=I.shadow.map.texture:R=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(I.isSunLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,N=t.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[g]=N,i.sunShadowMap[g]=R;let q=L.getViewportCount();for(let te=0;te<q;te++)i.sunShadowMatrix[v+te]=L.getMatrix(te),i.sunShadowCascade[v+te]=L._cascadeData[te];v+=q,g++}i.sun[p]=H,p++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,N=t.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=R,i.directionalShadowMatrix[f]=I.shadow.matrix,E++}i.directional[f]=H,f++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(F).multiplyScalar(k),H.distance=W,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[y]=H;let L=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,L.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=L.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=R,x++}y++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(F).multiplyScalar(k),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=H,b++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let L=I.shadow,N=t.get(I);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,i.pointShadow[m]=N,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=I.shadow.matrix,A++}i.point[m]=H,m++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(k),H.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[_]=H,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let w=i.hash;(w.sunLength!==p||w.directionalLength!==f||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==b||w.hemiLength!==_||w.numSunShadows!==g||w.numDirectionalShadows!==E||w.numPointShadows!==A||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=f,i.spot.length=y,i.rectArea.length=b,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,w.sunLength=p,w.directionalLength=f,w.pointLength=m,w.spotLength=y,w.rectAreaLength=b,w.hemiLength=_,w.numSunShadows=g,w.numDirectionalShadows=E,w.numPointShadows=A,w.numSpotShadows=x,w.numSpotMaps=S,i.version=f1++)}function l(c,u){let h=0,d=0,p=0,g=0,v=0,f=0,m=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(_.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let E=i.point[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Hf(n){let e=new m1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hf(n),e.set(s,[o])):r>=a.length?(o=new Hf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,y1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],M1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Vf=new _t,Pa=new G,ih=new G;function _1(n,e,t){let i=new ss,s=new _e,r=new _e,a=new At,o=new rl,l=new al,c={},u=t.maxTextureSize,h={[Fn]:It,[It]:Fn,[Kt]:Kt},d=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new nn;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pe(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ii;let m=this.type;this.render=function(A,x,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===vl&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ii);let P=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Us),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=A.length;F<k;F++){let W=A[F],R=W.shadow;if(R===void 0){Ye("WebGLShadowMap:",W,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let H=R.getFrameExtents();s.multiply(H),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,R.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=L,R.map===null||I===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Ci){if(W.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new In(s.x,s.y,{format:us,type:ri,minFilter:vn,magFilter:vn,generateMipmaps:!1}),R.map.texture.name=W.name+".shadowMap",R.map.depthTexture=new Gi(s.x,s.y,On),R.map.depthTexture.name=W.name+".shadowMapDepth",R.map.depthTexture.format=vi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Ft,R.map.depthTexture.magFilter=Ft}else W.isPointLight?(R.map=new La(s.x),R.map.depthTexture=new ra(s.x,si)):(R.map=new In(s.x,s.y),R.map.depthTexture=new Gi(s.x,s.y,si)),R.map.depthTexture.name=W.name+".shadowMap",R.map.depthTexture.format=vi,this.type===ii?(R.map.depthTexture.compareFunction=L?Xu:qu,R.map.depthTexture.minFilter=vn,R.map.depthTexture.magFilter=vn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Ft,R.map.depthTexture.magFilter=Ft);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let N=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();W.isPointLight!==!0&&R.updateMatrices(W,S);let q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:S.layers;for(let te=0;te<N;te++){let $=R.getCamera(te);if(W.isPointLight){let B=R.camera,K=R.matrix,ae=W.distance||B.far;ae!==B.far&&(B.far=ae,B.updateProjectionMatrix()),Pa.setFromMatrixPosition(W.matrixWorld),B.position.copy(Pa),ih.copy(B.position),ih.add(y1[te]),B.up.copy(M1[te]),B.lookAt(ih),B.updateMatrixWorld(),K.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Vf.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Vf,B.coordinateSystem,B.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,te),n.clear();else{te===0&&(n.setRenderTarget(R.map),n.clear());let B=R.getViewport(te);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(a)}i=R.getFrustum(te),_(x,S,$,W,q,this.type)}R.isPointLightShadow!==!0&&this.type===Ci&&y(R,S),R.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(P,w,D)};function y(A,x){let S=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new In(s.x,s.y,{format:us,type:ri}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,p,v,null)}function b(A,x,S,P){let w=null,D=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=w.uuid,I=x.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let k=F[I];k===void 0&&(k=w.clone(),F[I]=k,x.addEventListener("dispose",E)),w=k}if(w.visible=x.visible,w.wireframe=x.wireframe,P===Ci?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:h[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=n.properties.get(w);O.light=S}return w}function _(A,x,S,P,w,D){if(A.visible===!1)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Ci)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let F=e.update(A),k=A.material;if(Array.isArray(k)){let W=F.groups;for(let R=0,H=W.length;R<H;R++){let L=W[R],N=k[L.materialIndex];if(N&&N.visible){let q=b(A,N,P,D);A.onBeforeShadow(n,A,x,S,F,q,L),n.renderBufferDirect(S,null,F,q,A,L),A.onAfterShadow(n,A,x,S,F,q,L)}}}else if(k.visible){let W=b(A,k,P,D);A.onBeforeShadow(n,A,x,S,F,W,null),n.renderBufferDirect(S,null,F,W,A,null),A.onAfterShadow(n,A,x,S,F,W,null)}}let I=A.children;for(let F=0,k=I.length;F<k;F++)_(I[F],x,S,P,w,D)}function E(A){A.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],w=A.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function S1(n,e){function t(){let U=!1,ee=new At,ue=null,ve=new At(0,0,0,0);return{setMask:function(Ae){ue!==Ae&&!U&&(n.colorMask(Ae,Ae,Ae,Ae),ue=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,we,Xe,he,tt){tt===!0&&(Ae*=he,we*=he,Xe*=he),ee.set(Ae,we,Xe,he),ve.equals(ee)===!1&&(n.clearColor(Ae,we,Xe,he),ve.copy(ee))},reset:function(){U=!1,ue=null,ve.set(-1,0,0,0)}}}function i(){let U=!1,ee=!1,ue=null,ve=null,Ae=null;return{setReversed:function(we){if(ee!==we){let Xe=e.get("EXT_clip_control");we?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ee=we;let he=Ae;Ae=null,this.setClear(he)}},getReversed:function(){return ee},setTest:function(we){we?ie(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(we){ue!==we&&!U&&(n.depthMask(we),ue=we)},setFunc:function(we){if(ee&&(we=ff[we]),ve!==we){switch(we){case Oo:n.depthFunc(n.NEVER);break;case Bo:n.depthFunc(n.ALWAYS);break;case zo:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case ko:n.depthFunc(n.EQUAL);break;case Ho:n.depthFunc(n.GEQUAL);break;case Vo:n.depthFunc(n.GREATER);break;case Go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=we}},setLocked:function(we){U=we},setClear:function(we){Ae!==we&&(Ae=we,ee&&(we=1-we),n.clearDepth(we))},reset:function(){U=!1,ue=null,ve=null,Ae=null,ee=!1}}}function s(){let U=!1,ee=null,ue=null,ve=null,Ae=null,we=null,Xe=null,he=null,tt=null;return{setTest:function(Be){U||(Be?ie(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(Be){ee!==Be&&!U&&(n.stencilMask(Be),ee=Be)},setFunc:function(Be,Ee,nt){(ue!==Be||ve!==Ee||Ae!==nt)&&(n.stencilFunc(Be,Ee,nt),ue=Be,ve=Ee,Ae=nt)},setOp:function(Be,Ee,nt){(we!==Be||Xe!==Ee||he!==nt)&&(n.stencilOp(Be,Ee,nt),we=Be,Xe=Ee,he=nt)},setLocked:function(Be){U=Be},setClear:function(Be){tt!==Be&&(n.clearStencil(Be),tt=Be)},reset:function(){U=!1,ee=null,ue=null,ve=null,Ae=null,we=null,Xe=null,he=null,tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,g=[],v=null,f=!1,m=null,y=null,b=null,_=null,E=null,A=null,x=null,S=new et(0,0,0),P=0,w=!1,D=null,O=null,I=null,F=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,H=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(L)[1]),R=H>=1):L.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),R=H>=2);let N=null,q={},te=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),B=new At().fromArray(te),K=new At().fromArray($);function ae(U,ee,ue,ve){let Ae=new Uint8Array(4),we=n.createTexture();n.bindTexture(U,we),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<ue;Xe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ee+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return we}let xe={};xe[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(n.DEPTH_TEST),a.setFunc(rr),fe(!1),ke(Au),ie(n.CULL_FACE),se(Us);function ie(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function le(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ie(U,ee){return U===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ee&&d[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),d[n.DRAW_FRAMEBUFFER]=ee,d[n.READ_FRAMEBUFFER]=ee,!0):d[U]===ee?!1:(n.bindFramebuffer(U,ee),d[U]=ee,!0)}function pe(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),d[U]||null}function Fe(U,ee){let ue=g,ve=!1;if(U){ue=p.get(ee),ue===void 0&&(ue=[],p.set(ee,ue));let Ae=U.textures;if(ue.length!==Ae.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Xe=Ae.length;we<Xe;we++)ue[we]=n.COLOR_ATTACHMENT0+we;ue.length=Ae.length,ve=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ue)}function ze(U){return v!==U?(n.useProgram(U),v=U,!0):!1}let ne={[Fs]:n.FUNC_ADD,[Nd]:n.FUNC_SUBTRACT,[Ud]:n.FUNC_REVERSE_SUBTRACT};ne[Fd]=n.MIN,ne[Od]=n.MAX;let de={[Bd]:n.ZERO,[zd]:n.ONE,[kd]:n.SRC_COLOR,[Ru]:n.SRC_ALPHA,[Xd]:n.SRC_ALPHA_SATURATE,[Wd]:n.DST_COLOR,[Vd]:n.DST_ALPHA,[Hd]:n.ONE_MINUS_SRC_COLOR,[Pu]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[Yd]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[Kd]:n.ONE_MINUS_CONSTANT_ALPHA};function se(U,ee,ue,ve,Ae,we,Xe,he,tt,Be){if(U===Us){f===!0&&(le(n.BLEND),f=!1);return}if(f===!1&&(ie(n.BLEND),f=!0),U!==Dd){if(U!==m||Be!==w){if((y!==Fs||E!==Fs)&&(n.blendEquation(n.FUNC_ADD),y=Fs,E=Fs),Be)switch(U){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wu:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",U);break}else switch(U){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",U);break}b=null,_=null,A=null,x=null,S.set(0,0,0),P=0,m=U,w=Be}return}Ae=Ae||ee,we=we||ue,Xe=Xe||ve,(ee!==y||Ae!==E)&&(n.blendEquationSeparate(ne[ee],ne[Ae]),y=ee,E=Ae),(ue!==b||ve!==_||we!==A||Xe!==x)&&(n.blendFuncSeparate(de[ue],de[ve],de[we],de[Xe]),b=ue,_=ve,A=we,x=Xe),(he.equals(S)===!1||tt!==P)&&(n.blendColor(he.r,he.g,he.b,tt),S.copy(he),P=tt),m=U,w=!1}function ye(U,ee){U.side===Kt?le(n.CULL_FACE):ie(n.CULL_FACE);let ue=U.side===It;ee&&(ue=!ue),fe(ue),U.blending===gr&&U.transparent===!1?se(Us):se(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Qe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function ke(U){U!==Id?(ie(n.CULL_FACE),U!==O&&(U===Au?n.cullFace(n.BACK):U===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),O=U}function Le(U){U!==I&&(R&&n.lineWidth(U),I=U)}function Qe(U,ee,ue){U?(ie(n.POLYGON_OFFSET_FILL),(F!==ee||k!==ue)&&(F=ee,k=ue,a.getReversed()&&(ee=-ee,ue=-ue),n.polygonOffset(ee,ue))):le(n.POLYGON_OFFSET_FILL)}function Je(U){U?ie(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function $e(U){U===void 0&&(U=n.TEXTURE0+W-1),N!==U&&(n.activeTexture(U),N=U)}function z(U,ee,ue){ue===void 0&&(N===null?ue=n.TEXTURE0+W-1:ue=N);let ve=q[ue];ve===void 0&&(ve={type:void 0,texture:void 0},q[ue]=ve),(ve.type!==U||ve.texture!==ee)&&(N!==ue&&(n.activeTexture(ue),N=ue),n.bindTexture(U,ee||xe[U]),ve.type=U,ve.texture=ee)}function yt(){let U=q[N];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function ut(){try{n.compressedTexImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function ge(){try{n.texSubImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function mt(){try{n.texSubImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function C(){try{n.texStorage2D(...arguments)}catch(U){We("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){We("WebGLState:",U)}}function X(){try{n.texImage2D(...arguments)}catch(U){We("WebGLState:",U)}}function ce(){try{n.texImage3D(...arguments)}catch(U){We("WebGLState:",U)}}function re(U){return h[U]!==void 0?h[U]:n.getParameter(U)}function Me(U,ee){h[U]!==ee&&(n.pixelStorei(U,ee),h[U]=ee)}function oe(U){B.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),B.copy(U))}function J(U){K.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function j(U,ee){let ue=c.get(ee);ue===void 0&&(ue=new WeakMap,c.set(ee,ue));let ve=ue.get(U);ve===void 0&&(ve=n.getUniformBlockIndex(ee,U.name),n.uniformBlockBinding(ee,ve,ve),ue.set(U,ve))}function me(U,ee,ue){let Ae=c.get(ee).get(U);l[Ae]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ue),l[Ae]=ue)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},N=null,q={},d={},l={},p=new WeakMap,g=[],v=null,f=!1,m=null,y=null,b=null,_=null,E=null,A=null,x=null,S=new et(0,0,0),P=0,w=!1,D=null,O=null,I=null,F=null,k=null,B.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:le,bindFramebuffer:Ie,getBoundFramebuffer:pe,drawBuffers:Fe,useProgram:ze,setBlending:se,setMaterial:ye,setFlipSided:fe,setCullFace:ke,setLineWidth:Le,setPolygonOffset:Qe,setScissorTest:Je,activeTexture:$e,bindTexture:z,unbindTexture:yt,compressedTexImage2D:Ke,compressedTexImage3D:ut,texImage2D:X,texImage3D:ce,pixelStorei:Me,getParameter:re,updateUBOMapping:j,uniformBlockBinding:me,texStorage2D:C,texStorage3D:M,texSubImage2D:ge,texSubImage3D:mt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:He,scissor:oe,viewport:J,reset:Te}}function b1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,h=new Set,d,p=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):or("canvas")}function y(C,M,X){let ce=1,re=He(C);if((re.width>X||re.height>X)&&(ce=X/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Me=Math.floor(ce*re.width),oe=Math.floor(ce*re.height);d===void 0&&(d=m(Me,oe));let J=M?m(Me,oe):d;return J.width=Me,J.height=oe,J.getContext("2d").drawImage(C,0,0,Me,oe),Ye("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Me+"x"+oe+")."),J}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function b(C){return C.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,M,X,ce,re,Me=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;ce&&(oe=e.get("EXT_texture_norm16"),oe||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(X===n.FLOAT&&(J=n.R32F),X===n.HALF_FLOAT&&(J=n.R16F),X===n.UNSIGNED_BYTE&&(J=n.R8),X===n.UNSIGNED_SHORT&&oe&&(J=oe.R16_EXT),X===n.SHORT&&oe&&(J=oe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.R8UI),X===n.UNSIGNED_SHORT&&(J=n.R16UI),X===n.UNSIGNED_INT&&(J=n.R32UI),X===n.BYTE&&(J=n.R8I),X===n.SHORT&&(J=n.R16I),X===n.INT&&(J=n.R32I)),M===n.RG&&(X===n.FLOAT&&(J=n.RG32F),X===n.HALF_FLOAT&&(J=n.RG16F),X===n.UNSIGNED_BYTE&&(J=n.RG8),X===n.UNSIGNED_SHORT&&oe&&(J=oe.RG16_EXT),X===n.SHORT&&oe&&(J=oe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RG8UI),X===n.UNSIGNED_SHORT&&(J=n.RG16UI),X===n.UNSIGNED_INT&&(J=n.RG32UI),X===n.BYTE&&(J=n.RG8I),X===n.SHORT&&(J=n.RG16I),X===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGB8UI),X===n.UNSIGNED_SHORT&&(J=n.RGB16UI),X===n.UNSIGNED_INT&&(J=n.RGB32UI),X===n.BYTE&&(J=n.RGB8I),X===n.SHORT&&(J=n.RGB16I),X===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),X===n.UNSIGNED_INT&&(J=n.RGBA32UI),X===n.BYTE&&(J=n.RGBA8I),X===n.SHORT&&(J=n.RGBA16I),X===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(X===n.UNSIGNED_SHORT&&oe&&(J=oe.RGB16_EXT),X===n.SHORT&&oe&&(J=oe.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let j=Me?Jr:lt.getTransfer(re);X===n.FLOAT&&(J=n.RGBA32F),X===n.HALF_FLOAT&&(J=n.RGBA16F),X===n.UNSIGNED_BYTE&&(J=j===Mt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&oe&&(J=oe.RGBA16_EXT),X===n.SHORT&&oe&&(J=oe.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(C,M){let X;return C?M===null||M===si||M===zs?X=n.DEPTH24_STENCIL8:M===On?X=n.DEPTH32F_STENCIL8:M===xr&&(X=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===si||M===zs?X=n.DEPTH_COMPONENT24:M===On?X=n.DEPTH_COMPONENT32F:M===xr&&(X=n.DEPTH_COMPONENT16),X}function S(C,M){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ft&&C.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function P(C){let M=new WeakRef(C);i.get(C).__ref=M,g.add(M),v.register(C,M,M)}function w(C){let M=i.get(C).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function D(C){I(C.target)}function O(C){F(C.target)}function I(C){C.removeEventListener("dispose",D),w(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function F(C){C.removeEventListener("dispose",O),w(C),H(C)}function k(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):I(M))}g.clear(),h.clear()}function W(C){let M=i.get(C);if(M.__webglInit===void 0)return;let X=C.source,ce=p.get(X);if(ce){let re=ce[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&R(C),Object.keys(ce).length===0&&p.delete(X)}i.remove(C)}function R(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let X=C.source,ce=p.get(X);delete ce[M.__cacheKey],a.memory.textures--}function H(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let Me=0;Me<M.__webglFramebuffer[re].length;Me++)n.deleteFramebuffer(M.__webglFramebuffer[re][Me]);else n.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)n.deleteFramebuffer(M.__webglFramebuffer[re]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ce=C.textures;for(let re=0,Me=ce.length;re<Me;re++){let oe=i.get(ce[re]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(ce[re])}i.remove(C)}let L=0;function N(){L=0}function q(){return L}function te(C){L=C}function $(){let C=L;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function B(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function K(C,M){let X=i.get(C);if(C.isVideoTexture&&mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let ce=C.image;if(ce===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{se(X,C,M);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+M)}function ae(C,M){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){se(X,C,M);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+M)}function xe(C,M){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){se(X,C,M);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+M)}function ie(C,M){let X=i.get(C);if(C.version>0&&X.__version!==C.version){ye(X,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+M)}let le={[ns]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Wo]:n.MIRRORED_REPEAT},Ie={[Ft]:n.NEAREST,[Ml]:n.NEAREST_MIPMAP_NEAREST,[Bu]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[$d]:n.LINEAR_MIPMAP_NEAREST,[Bs]:n.LINEAR_MIPMAP_LINEAR},pe={[sf]:n.NEVER,[Yu]:n.ALWAYS,[rf]:n.LESS,[qu]:n.LEQUAL,[af]:n.EQUAL,[Xu]:n.GEQUAL,[of]:n.GREATER,[lf]:n.NOTEQUAL};function Fe(C,M){let X=M.magFilter,ce=M.minFilter;if(M.type===On&&M.format!==vi&&M.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((X!==Ft||ce!==Ft&&ce!==Ml)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ft,ce=ce!==Ft&&ce!==vn&&M.mipmaps.length>0?Ml:Ft),n.texParameteri(C,n.TEXTURE_WRAP_S,le[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,le[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,le[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ie[X]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ie[ce]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ft||M.minFilter!==Bu&&M.minFilter!==Bs||M.type===On&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ze(C,M){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",D),P(M));let ce=M.source,re=p.get(ce);re===void 0&&(re={},p.set(ce,re));let Me=B(M);if(Me!==C.__cacheKey){re[Me]===void 0&&(re[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),re[Me].usedTimes++;let oe=re[C.__cacheKey];oe!==void 0&&(re[C.__cacheKey].usedTimes--,oe.usedTimes===0&&R(M)),C.__cacheKey=Me,C.__webglTexture=re[Me].texture}return X}function ne(C,M,X){return Math.floor(Math.floor(C/X)/M)}function de(C,M,X,ce){let Me=C.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,X,ce,M.data);else{Me.sort((Te,U)=>Te.start-U.start);let oe=0;for(let Te=1;Te<Me.length;Te++){let U=Me[oe],ee=Me[Te],ue=U.start+U.count,ve=ne(ee.start,M.width,4),Ae=ne(U.start,M.width,4);ee.start<=ue+1&&ve===Ae&&ne(ee.start+ee.count-1,M.width,4)===ve?U.count=Math.max(U.count,ee.start+ee.count-U.start):(++oe,Me[oe]=ee)}Me.length=oe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Te=0,U=Me.length;Te<U;Te++){let ee=Me[Te],ue=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ae=ue%M.width,we=Math.floor(ue/M.width),Xe=ve,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,Ae,we,Xe,he,X,ce,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function se(C,M,X){let ce=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=n.TEXTURE_3D);let re=ze(C,M),Me=M.source;t.bindTexture(ce,C.__webglTexture,n.TEXTURE0+X);let oe=i.get(Me);if(Me.version!==oe.__version||re===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let he=lt.getPrimaries(lt.workingColorSpace),tt=M.colorSpace===qi?null:lt.getPrimaries(M.colorSpace),Be=M.colorSpace===qi||he===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=y(M.image,!1,s.maxTextureSize);j=Oe(M,j);let me=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),U=A(M.internalFormat,me,Te,M.normalized,M.colorSpace,M.isVideoTexture);Fe(ce,M);let ee,ue=M.mipmaps,ve=M.isVideoTexture!==!0,Ae=oe.__version===void 0||re===!0,we=Me.dataReady,Xe=S(M,j);if(M.isDepthTexture)U=x(M.format===Pi,M.type),Ae&&(ve?t.texStorage2D(n.TEXTURE_2D,1,U,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,U,j.width,j.height,0,me,Te,null));else if(M.isDataTexture)if(ue.length>0){ve&&Ae&&t.texStorage2D(n.TEXTURE_2D,Xe,U,ue[0].width,ue[0].height);for(let he=0,tt=ue.length;he<tt;he++)ee=ue[he],ve?we&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ee.width,ee.height,me,Te,ee.data):t.texImage2D(n.TEXTURE_2D,he,U,ee.width,ee.height,0,me,Te,ee.data);M.generateMipmaps=!1}else ve?(Ae&&t.texStorage2D(n.TEXTURE_2D,Xe,U,j.width,j.height),we&&de(M,j,me,Te)):t.texImage2D(n.TEXTURE_2D,0,U,j.width,j.height,0,me,Te,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ve&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,U,ue[0].width,ue[0].height,j.depth);for(let he=0,tt=ue.length;he<tt;he++)if(ee=ue[he],M.format!==ai)if(me!==null)if(ve){if(we)if(M.layerUpdates.size>0){let Be=th(ee.width,ee.height,M.format,M.type);for(let Ee of M.layerUpdates){let nt=ee.data.subarray(Ee*Be/ee.data.BYTES_PER_ELEMENT,(Ee+1)*Be/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ee,ee.width,ee.height,1,me,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,j.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,U,ee.width,ee.height,j.depth,0,ee.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,j.depth,me,Te,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,U,ee.width,ee.height,j.depth,0,me,Te,ee.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ve&&Ae&&t.texStorage2D(n.TEXTURE_2D,Xe,U,ue[0].width,ue[0].height);for(let he=0,tt=ue.length;he<tt;he++)ee=ue[he],M.format!==ai?me!==null?ve?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,he,U,ee.width,ee.height,0,ee.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?we&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ee.width,ee.height,me,Te,ee.data):t.texImage2D(n.TEXTURE_2D,he,U,ee.width,ee.height,0,me,Te,ee.data)}else if(M.isDataArrayTexture)if(ve){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,U,j.width,j.height,j.depth),we)if(M.layerUpdates.size>0){let he=th(j.width,j.height,M.format,M.type);for(let tt of M.layerUpdates){let Be=j.data.subarray(tt*he/j.data.BYTES_PER_ELEMENT,(tt+1)*he/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,j.width,j.height,1,me,Te,Be)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,me,Te,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,me,Te,j.data);else if(M.isData3DTexture)ve?(Ae&&t.texStorage3D(n.TEXTURE_3D,Xe,U,j.width,j.height,j.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,me,Te,j.data)):t.texImage3D(n.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,me,Te,j.data);else if(M.isFramebufferTexture){if(Ae)if(ve)t.texStorage2D(n.TEXTURE_2D,Xe,U,j.width,j.height);else{let he=j.width,tt=j.height;for(let Be=0;Be<Xe;Be++)t.texImage2D(n.TEXTURE_2D,Be,U,he,tt,0,me,Te,null),he>>=1,tt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==he){he.appendChild(j),h.add(M),he.onpaint=nt=>{let Wt=nt.changedElements;for(let Kn of h)Wt.includes(Kn.image)&&(Kn.needsUpdate=!0)},he.requestPaint();return}let tt;try{tt=he.getElementImageDefaultSize(j)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;he.requestPaint();return}let Be=Math.ceil(tt.width),Ee=Math.ceil(tt.height);if(Be===0||Ee===0)return;(Ae||C.__width!==Be||C.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Be,C.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Be,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ve&&Ae){let he=He(ue[0]);t.texStorage2D(n.TEXTURE_2D,Xe,U,he.width,he.height)}for(let he=0,tt=ue.length;he<tt;he++)ee=ue[he],ve?we&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,me,Te,ee):t.texImage2D(n.TEXTURE_2D,he,U,me,Te,ee);M.generateMipmaps=!1}else if(ve){if(Ae){let he=He(j);t.texStorage2D(n.TEXTURE_2D,Xe,U,he.width,he.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Te,j)}else t.texImage2D(n.TEXTURE_2D,0,U,me,Te,j);b(M)&&M.mipmapsAutoUpdate===!0&&_(ce),oe.__version=Me.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ye(C,M,X){if(M.image.length!==6)return;let ce=ze(C,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let Me=i.get(re);if(re.version!==Me.__version||ce===!0){t.activeTexture(n.TEXTURE0+X);let oe=lt.getPrimaries(lt.workingColorSpace),J=M.colorSpace===qi?null:lt.getPrimaries(M.colorSpace),j=M.colorSpace===qi||oe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ee=0;Ee<6;Ee++)!me&&!Te?U[Ee]=y(M.image[Ee],!0,s.maxCubemapSize):U[Ee]=Te?M.image[Ee].image:M.image[Ee],U[Ee]=Oe(M,U[Ee]);let ee=U[0],ue=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),Ae=A(M.internalFormat,ue,ve,M.normalized,M.colorSpace),we=M.isVideoTexture!==!0,Xe=Me.__version===void 0||ce===!0,he=re.dataReady,tt=S(M,ee);Fe(n.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(Ae=x(M.format===Pi,M.type),Xe)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ee.width,ee.height,0,ue,ve,null)}else if(me){we&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ae,ee.width,ee.height);for(let Ee=0;Ee<6;Ee++){Be=U[Ee].mipmaps;for(let nt=0;nt<Be.length;nt++){let Wt=Be[nt];M.format!==ai?ue!==null?we?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,Wt.width,Wt.height,ue,Wt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,Ae,Wt.width,Wt.height,0,Wt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,Wt.width,Wt.height,ue,ve,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,Ae,Wt.width,Wt.height,0,ue,ve,Wt.data)}}}else{if(Be=M.mipmaps,we&&Xe){Be.length>0&&tt++;let Ee=He(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ae,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Te){we?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,U[Ee].width,U[Ee].height,ue,ve,U[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,U[Ee].width,U[Ee].height,0,ue,ve,U[Ee].data);for(let nt=0;nt<Be.length;nt++){let Kn=Be[nt].image[Ee].image;we?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Kn.width,Kn.height,ue,ve,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,Ae,Kn.width,Kn.height,0,ue,ve,Kn.data)}}else{we?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ue,ve,U[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ue,ve,U[Ee]);for(let nt=0;nt<Be.length;nt++){let Wt=Be[nt];we?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,ue,ve,Wt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,Ae,ue,ve,Wt.image[Ee])}}}b(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Me.__version=re.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function fe(C,M,X,ce,re,Me){let oe=r.convert(X.format,X.colorSpace),J=r.convert(X.type),j=A(X.internalFormat,oe,J,X.normalized,X.colorSpace),me=i.get(M),Te=i.get(X);if(Te.__renderTarget=M,!me.__hasExternalTextures){let U=Math.max(1,M.width>>Me),ee=Math.max(1,M.height>>Me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Me,j,U,ee,M.depth,0,oe,J,null):t.texImage2D(re,Me,j,U,ee,0,oe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,re,Te.__webglTexture,0,ut(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,re,Te.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(C,M,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let ce=M.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,Me=x(M.stencilBuffer,re),oe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(M),Me,M.width,M.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(M),Me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,C)}else{let ce=M.textures;for(let re=0;re<ce.length;re++){let Me=ce[re],oe=r.convert(Me.format,Me.colorSpace),J=r.convert(Me.type),j=A(Me.internalFormat,oe,J,Me.normalized,Me.colorSpace);ge(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(M),j,M.width,M.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(C,M,X){let ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(M.depthTexture);re.__renderTarget=M;let Me=ce?M.depthTexture.image[0]:M.depthTexture.image;(!re.__webglTexture||Me.width!==M.width||Me.height!==M.height)&&(Me.width=M.width,Me.height=M.height,M.depthTexture.needsUpdate=!0),ce?ie(M.depthTexture,0):K(M.depthTexture,0);let oe=re.__webglTexture,J=ut(M),j=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,me=M.depthTexture.format===Pi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===vi)ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,j,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,me,j,oe,0);else if(M.depthTexture.format===Pi)ge(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,j,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,me,j,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(C){let M=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=ce}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let ce=0;ce<6;ce++)Le(M.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?Le(M.__webglFramebuffer[0],C,0):Le(M.__webglFramebuffer,C,0);else if(X){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=n.createRenderbuffer(),ke(M.__webglDepthbuffer[ce],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ke(M.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(C,M,X){let ce=i.get(C);M!==void 0&&fe(ce.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Qe(C)}function $e(C){let M=C.texture,X=i.get(C),ce=i.get(M);C.addEventListener("dispose",O),P(C);let re=C.textures,Me=C.isWebGLCubeRenderTarget===!0,oe=re.length>1;if(oe||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=M.version,a.memory.textures++),Me){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let j=0;j<M.mipmaps.length;j++)X.__webglFramebuffer[J][j]=n.createFramebuffer()}else X.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)X.__webglFramebuffer[J]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(oe)for(let J=0,j=re.length;J<j;J++){let me=i.get(re[J]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<re.length;J++){let j=re[J];X.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let me=r.convert(j.format,j.colorSpace),Te=r.convert(j.type),U=A(j.internalFormat,me,Te,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),ee=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,U,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,X.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)fe(X.__webglFramebuffer[J][j],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else fe(X.__webglFramebuffer[J],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let J=0,j=re.length;J<j;J++){let me=re[J],Te=i.get(me),U=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Te.__webglTexture),Fe(U,me),fe(X.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+J,U,0),b(me)&&_(U)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ce.__webglTexture),Fe(J,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)fe(X.__webglFramebuffer[j],C,M,n.COLOR_ATTACHMENT0,J,j);else fe(X.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,J,0);b(M)?_(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Qe(C)}function z(C){let M=C.textures;for(let X=0,ce=M.length;X<ce;X++){let re=M[X];if(b(re)&&re.mipmapsAutoUpdate===!0){let Me=E(C),oe=i.get(re).__webglTexture;t.bindTexture(Me,oe),_(Me),t.unbindTexture()}}}let yt=[];function Ke(C){if(C.samples>0){if(ge(C)===!1){let M=C.textures,X=C.width,ce=C.height,re=n.COLOR_BUFFER_BIT,Me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=i.get(C),J=M.length>1;if(J)for(let me=0;me<M.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let me=0;me<M.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);let Te=i.get(M[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,X,ce,0,0,X,ce,re,n.NEAREST),l===!0&&(yt.length=0,yt.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<M.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,oe.__webglColorRenderbuffer[me]);let Te=i.get(M[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function mt(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Oe(C,M){let X=C.colorSpace,ce=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Zr&&X!==qi&&(lt.getTransfer(X)===Mt?(ce!==ai||re!==Tn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",X)),M}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=N,this.getTextureUnits=q,this.setTextureUnits=te,this.setTexture2D=K,this.setTexture2DArray=ae,this.setTexture3D=xe,this.setTextureCube=ie,this.rebindTextures=Je,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ge,this.dispose=k}function T1(n,e){function t(i,s=qi){let r,a=lt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===Sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===ku)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===ai)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===Pi)return n.DEPTH_STENCIL;if(i===Tl)return n.RED;if(i===Al)return n.RED_INTEGER;if(i===us)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===ba||i===Ta||i===Aa||i===wa)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Rl||i===Pl||i===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ea||i===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Dl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ul)return r.COMPRESSED_R11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ea)return r.COMPRESSED_RG11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bl||i===zl||i===kl||i===Hl||i===Vl||i===Gl||i===Wl||i===ql||i===Xl||i===Yl||i===Zl||i===Jl||i===Kl||i===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===$l||i===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ql)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===Ca||i===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ei({vertexShader:A1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new hh,m={},y=t.getContextAttributes(),b=null,_=null,E=[],A=[],x=new _e,S=null,P=null,w=new Dt;w.viewport=new At;let D=new Dt;D.viewport=new At;let O=[w,D],I=new xl,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let K=E[B];return K===void 0&&(K=new ur,E[B]=K),K.getTargetRaySpace()},this.getControllerGrip=function(B){let K=E[B];return K===void 0&&(K=new ur,E[B]=K),K.getGripSpace()},this.getHand=function(B){let K=E[B];return K===void 0&&(K=new ur,E[B]=K),K.getHandSpace()};function W(B){let K=A.indexOf(B.inputSource);if(K===-1)return;let ae=E[K];ae!==void 0&&(ae.update(B.inputSource,B.frame,c||a),ae.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",H);for(let B=0;B<E.length;B++){let K=A[B];K!==null&&(A[B]=null,E[B].disconnect(K))}F=null,k=null,f.reset();for(let B in m)delete m[B];if(e.setRenderTarget(b),p=null,d=null,h=null,s=null,_=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let B=P.camera;B.fov=P.fov,B.zoom=P.zoom,B.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",R),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,ie=null;y.depth&&(ie=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?Pi:vi,xe=y.stencil?zs:si);let le={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new In(d.textureWidth,d.textureHeight,{format:ai,type:Tn,depthTexture:new Gi(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new In(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function H(B){for(let K=0;K<B.removed.length;K++){let ae=B.removed[K],xe=A.indexOf(ae);xe>=0&&(A[xe]=null,E[xe].disconnect(ae))}for(let K=0;K<B.added.length;K++){let ae=B.added[K],xe=A.indexOf(ae);if(xe===-1){for(let le=0;le<E.length;le++)if(le>=A.length){A.push(ae),xe=le;break}else if(A[le]===null){A[le]=ae,xe=le;break}if(xe===-1)break}let ie=E[xe];ie&&ie.connect(ae)}}function L(B,K){K===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(K.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let K=B.near,ae=B.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),I.near=D.near=w.near=K,I.far=D.far=w.far=ae,(F!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,k=I.far),I.layers.mask=B.layers.mask|6,w.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let xe=B.parent,ie=I.cameras;L(I,xe);for(let le=0;le<ie.length;le++)L(ie[le],xe);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&B.isPerspectiveCamera&&(P={camera:B,fov:B.fov,zoom:B.zoom}),N(B,I,xe)};function N(B,K,ae){ae===null?B.matrix.copy(K.matrixWorld):(B.matrix.copy(ae.matrixWorld),B.matrix.invert(),B.matrix.multiply(K.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Xo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(B){return m[B]};let q=null;function te(B,K){if(u=K.getViewerPose(c||a),g=K,u!==null){let ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let xe=!1;ae.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let pe=0;pe<ae.length;pe++){let Fe=ae[pe],ze=null;if(p!==null)ze=p.getViewport(Fe);else{let de=h.getViewSubImage(d,Fe);ze=de.viewport,pe===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let ne=O[pe];ne===void 0&&(ne=new Dt,ne.layers.enable(pe),ne.viewport=new At,O[pe]=ne),ne.matrix.fromArray(Fe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Fe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ze.x,ze.y,ze.width,ze.height),pe===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push(ne)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let pe=h.getDepthInformation(ae[0]);pe&&pe.isValid&&pe.texture&&f.init(pe,s.renderState)}if(ie&&ie.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let pe=0;pe<ae.length;pe++){let Fe=ae[pe].camera;if(Fe){let ze=m[Fe];ze||(ze=new aa,m[Fe]=ze);let ne=h.getCameraImage(Fe);ze.sourceTexture=ne}}}}for(let ae=0;ae<E.length;ae++){let xe=A[ae],ie=E[ae];xe!==null&&ie!==void 0&&ie.update(xe,K,c||a)}q&&q(B,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let $=new Gf;$.setAnimationLoop(te),this.setAnimationLoop=function(B){q=B},this.dispose=function(){}}},E1=new _t,$f=new je;$f.set(-1,0,0,0,1,0,0,0,1);function C1(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,Qu(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),h(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,b):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===It&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===It&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,_=y.envMapRotation;b&&(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply($f),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,b){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=b*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===It&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R1(n,e,t,i){let s={},r={};function a(y,b){let _=b.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(g(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",f));let E=b.program;i.updateUBOMapping(y,E);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let b=n.createBuffer(),_=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,x=_.length;A<x;A++){let S=_[A];if(Array.isArray(S))for(let P=0,w=S.length;P<w;P++)u(S[P],A,P,E);else u(S,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,_,E){if(d(y,b,_,E)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let w=x[P],D=v(w,!0);h(w,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,y.__data)}}function h(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function d(y,b,_,E){let A=y.value,x=b+"_"+_;if(Array.isArray(A)){E[x]===void 0&&(E[x]=[]);let S=E[x],P=!1;for(let w=0;w<A.length;w++)p(A[w],S,w)===!0&&(P=!0);return P}return p(A,E,x)}function p(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let E=b[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function g(y){let b=y.uniforms,_=0,E=16;for(let x=0,S=b.length;x<S;x++){let P=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,D=P.length;w<D;w++){let O=P[w],I=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(b[x])||Array.isArray(O.value),k=_;for(let R=0,H=I.length;R<H;R++){let L=I[R],N=v(L,F),q=_%E,te=q%N.boundary,$=q+te;_+=te,$!==0&&E-$<N.storage&&(_+=E-$),R===0&&(k=_),_+=N.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((_-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let A=_%E;return A>0&&(_+=E-A),y.__size=_,y.__cache={},this}function v(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function f(y){let b=y.target;b.removeEventListener("dispose",f),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var P1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function I1(){return Ii===null&&(Ii=new ta(P1,16,16,us,ri),Ii.name="DFG_LUT",Ii.minFilter=vn,Ii.magFilter=vn,Ii.wrapS=gi,Ii.wrapT=gi,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Di=class{constructor(e={}){let{canvas:t=uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Tn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=p,f=new Set([El,wl,Al]),m=new Set([Tn,si,xr,zs,Sl,bl]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,O=null,I=null,F=null,k=null;this._outputColorSpace=Lt;let W=0,R=0,H=null,L=-1,N=null,q=new At,te=new At,$=null,B=new et(0),K=0,ae=t.width,xe=t.height,ie=1,le=null,Ie=null,pe=new At(0,0,ae,xe),Fe=new At(0,0,ae,xe),ze=!1,ne=new ss,de=new jo,se=!1,ye=!1,fe=new _t,ke=new G,Le=new At,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function $e(){return H===null?ie:1}let z=i;function yt(T,V){return t.getContext(T,V)}let Ke,ut,ge,mt,Oe,He,C,M,X,ce,re,Me,oe,J,j,me,Te,U,ee,ue,ve,Ae,we;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),z===null){let V="webgl2";if(z=yt(V,T),z===null)throw yt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),We("WebGLRenderer: "+T.message),T}function Xe(){Ke=new Vv(z),Ke.init(),ve=new T1(z,Ke),ut=new Iv(z,Ke,e,ve),ge=new S1(z,Ke),ut.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),I=z.createFramebuffer(),F=z.createFramebuffer(),k=z.createFramebuffer(),mt=new qv(z),Oe=new l1,He=new b1(z,Ke,ge,Oe,ut,ve,mt),C=new Hv(w),M=new W0(z),Ae=new Rv(z,M),X=new Gv(z,M,mt,Ae),ce=new Yv(z,X,M,Ae,mt),U=new Xv(z,ut,He),j=new Lv(Oe),re=new o1(w,C,Ke,ut,Ae,j),Me=new C1(w,Oe),oe=new u1,J=new g1(Ke),Te=new Cv(w,C,ge,ce,g,l),me=new _1(w,ce,ut),we=new R1(z,mt,ut,ge),ee=new Pv(z,Ke,mt),ue=new Wv(z,Ke,mt),mt.programs=re.programs,w.capabilities=ut,w.extensions=Ke,w.properties=Oe,w.renderLists=oe,w.shadowMap=me,w.state=ge,w.info=mt}v!==Tn&&(P=new Jv(v,t.width,t.height,o,s,r));let he=new dh(w,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Ke.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ke.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(T){T===void 0||T===ie||(ie=T,this.setSize(ae,xe,!1))},this.getSize=function(T){return T.set(ae,xe)},this.setSize=function(T,V,Q=!0){if(he.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=T,xe=V,t.width=Math.floor(T*ie),t.height=Math.floor(V*ie),Q===!0&&(t.style.width=T+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(ae*ie,xe*ie).floor()},this.setDrawingBufferSize=function(T,V,Q){ae=T,xe=V,ie=Q,t.width=Math.floor(T*Q),t.height=Math.floor(V*Q),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(v===Tn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(q)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,V,Q,Y){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,V,Q,Y),ge.viewport(q.copy(pe).multiplyScalar($e()).round())},this.getScissor=function(T){return T.copy(Fe)},this.setScissor=function(T,V,Q,Y){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,V,Q,Y),ge.scissor(te.copy(Fe).multiplyScalar($e()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){ge.setScissorTest(ze=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){Ie=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,Q=!0){let Y=0;if(T){let Z=!1;if(H!==null){let Se=H.texture.format;Z=f.has(Se)}if(Z){let Se=H.texture.type,De=m.has(Se),be=Te.getClearColor(),Re=Te.getClearAlpha(),Ge=be.r,Ze=be.g,ot=be.b;De?(y[0]=Ge,y[1]=Ze,y[2]=ot,y[3]=Re,z.clearBufferuiv(z.COLOR,0,y)):(b[0]=Ge,b[1]=Ze,b[2]=ot,b[3]=Re,z.clearBufferiv(z.COLOR,0,b))}else Y|=z.COLOR_BUFFER_BIT}V&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P!==null&&P.dispose(),Te.dispose(),oe.dispose(),J.dispose(),He.dispose(),Oe.dispose(),C.dispose(),ce.dispose(),X.dispose(),Ae.dispose(),we.dispose(),re.dispose(),he.dispose(),he.removeEventListener("sessionstart",kh),he.removeEventListener("sessionend",Hh),Ss.stop()};function tt(T){T.preventDefault(),Ju("WebGLRenderer: Context Lost."),D=!0}function Be(){Ju("WebGLRenderer: Context Restored."),D=!1;let T=mt.autoReset,V=me.enabled,Q=me.autoUpdate,Y=me.needsUpdate,Z=me.type;Xe(),mt.autoReset=T,me.enabled=V,me.autoUpdate=Q,me.needsUpdate=Y,me.type=Z}function Ee(T){We("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let V=T.target;V.removeEventListener("dispose",nt),Wt(V)}function Wt(T){Kn(T),Oe.remove(T)}function Kn(T){let V=Oe.get(T).programs;V!==void 0&&(V.forEach(function(Q){re.releaseProgram(Q)}),(T.isShaderMaterial||T.isNodeMaterial)&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,Q,Y,Z,Se){V===null&&(V=Qe);let De=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=Em(T,V,Q,Y,Z);ge.setMaterial(Y,De);let Re=Q.index,Ge=1;if(Y.wireframe===!0){if(Re=X.getWireframeAttribute(Q),Re===void 0)return;Ge=2}let Ze=Q.drawRange,ot=Q.attributes.position,Ue=Ze.start*Ge,rt=(Ze.start+Ze.count)*Ge;Se!==null&&(Ue=Math.max(Ue,Se.start*Ge),rt=Math.min(rt,(Se.start+Se.count)*Ge)),Re!==null?(Ue=Math.max(Ue,0),rt=Math.min(rt,Re.count)):ot!=null&&(Ue=Math.max(Ue,0),rt=Math.min(rt,ot.count));let Bt=rt-Ue;if(Bt<0||Bt===1/0)return;Ae.setup(Z,Y,be,Q,Re);let Tt,bt=ee;if(Re!==null&&(Tt=M.get(Re),bt=ue,bt.setIndex(Tt)),Z.isMesh)Y.wireframe===!0?(ge.setLineWidth(Y.wireframeLinewidth*$e()),bt.setMode(z.LINES)):bt.setMode(z.TRIANGLES);else if(Z.isLine){let ln=Y.linewidth;ln===void 0&&(ln=1),ge.setLineWidth(ln*$e()),Z.isLineSegments?bt.setMode(z.LINES):Z.isLineLoop?bt.setMode(z.LINE_LOOP):bt.setMode(z.LINE_STRIP)}else Z.isPoints?bt.setMode(z.POINTS):Z.isSprite&&bt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))bt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ln=Z._multiDrawStarts,Ne=Z._multiDrawCounts,xn=Z._multiDrawCount,gt=Re?M.get(Re).bytesPerElement:1,bs=Oe.get(Y).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)bs.setValue(z,"_gl_DrawID",cn),bt.render(ln[cn]/gt,Ne[cn])}else if(Z.isInstancedMesh)bt.renderInstances(Ue,Bt,Z.count);else if(Q.isInstancedBufferGeometry){let ln=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,ln);bt.renderInstances(Ue,Bt,Ne)}else bt.render(Ue,Bt)};function zh(T,V,Q,Y){O!==null&&T.isNodeMaterial&&O.setObject(Y,T),se===!0&&j.setState(T,Q,!1),T.transparent===!0&&T.side===Kt&&T.forceSinglePass===!1?(T.side=It,T.needsUpdate=!0,Or(T,V,Y),T.side=Fn,T.needsUpdate=!0,Or(T,V,Y),T.side=Kt):Or(T,V,Y)}this.compile=function(T,V,Q=null){Q===null&&(Q=T),O!==null&&O.renderStart(T,V,Q),A=J.get(Q),A.init(V),S.push(A),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),T!==Q&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(A.pushLight(Z),Z.castShadow&&A.pushShadow(Z))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),ye=this.localClippingEnabled,se=j.init(this.clippingPlanes,ye),se===!0&&j.setGlobalState(this.clippingPlanes,V),O!==null&&me.render(A.state.shadowsArray,Q,V);let Y=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Se=Z.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let be=Se[De];zh(be,Q,V,Z),Y.add(be)}else zh(Se,Q,V,Z),Y.add(Se)}),A=S.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(T,V,Q=null){let Y=this.compile(T,V,Q);return new Promise(Z=>{function Se(){if(Y.forEach(function(De){let Re=Oe.get(De).currentProgram;(Re===void 0||Re.isReady())&&Y.delete(De)}),Y.size===0){Z(T);return}setTimeout(Se,10)}Ke.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Bc=null;function Am(T){Bc&&Bc(T)}function kh(){Ss.stop()}function Hh(){Ss.start()}let Ss=new Gf;Ss.setAnimationLoop(Am),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(T){Bc=T,he.setAnimationLoop(T),T===null?Ss.stop():Ss.start()},he.addEventListener("sessionstart",kh),he.addEventListener("sessionend",Hh),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,V);let Q=he.enabled===!0&&he.isPresenting===!0,Y=P!==null&&(H===null||Q)&&P.begin(w,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(V),V=he.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,V,H),A=J.get(T,S.length),A.init(V),A.state.textureUnits=He.getTextureUnits(),S.push(A),fe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?de.setFromArrayCamera(V):ne.setFromProjectionMatrix(fe,Vn,V.reversedDepth),ye=this.localClippingEnabled,se=j.init(this.clippingPlanes,ye),E=oe.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let De=w.xr.getDepthSensingMesh();De!==null&&zc(De,V,-1/0,w.sortObjects)}zc(T,V,0,w.sortObjects),E.finish(),O!==null&&O.updateLights(A.state.lightsArray),w.sortObjects===!0&&E.sort(le,Ie),Je=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Je&&Te.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),se===!0&&j.beginShadows();let Z=A.state.shadowsArray;if(me.render(Z,T,V),se===!0&&j.endShadows(),(Y&&P.hasRenderPass())===!1){let De=E.opaque,be=E.transmissive;if(A.setupLights(),V.isArrayCamera){let Re=V.cameras;if(be.length>0)for(let Ge=0,Ze=Re.length;Ge<Ze;Ge++){let ot=Re[Ge];Gh(De,be,T,ot)}Je&&Te.render(T);for(let Ge=0,Ze=Re.length;Ge<Ze;Ge++){let ot=Re[Ge];Vh(E,T,ot,ot.viewport)}}else be.length>0&&Gh(De,be,T,V),Je&&Te.render(T),Vh(E,T,V)}H!==null&&R===0&&(He.updateMultisampleRenderTarget(H),He.updateRenderTargetMipmap(H)),Y&&P.end(w),T.isScene===!0&&T.onAfterRender(w,T,V),Ae.resetDefaultState(),L=-1,N=null,S.pop(),S.length>0?(A=S[S.length-1],He.setTextureUnits(A.state.textureUnits),se===!0&&j.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function zc(T,V,Q,Y){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let De=V.isArrayCamera?de:ne;if(!T.frustumCulled||T.intersectsFrustum(De)){Y&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(fe);let be=ce.update(T),Re=T.material;Re.visible&&E.push(T,be,Re,Q,Le.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let De=V.isArrayCamera?de:ne;if(!T.frustumCulled||T.intersectsFrustum(De)){let be=ce.update(T),Re=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Le.copy(be.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(fe)),Array.isArray(Re)){let Ge=be.groups;for(let Ze=0,ot=Ge.length;Ze<ot;Ze++){let Ue=Ge[Ze],rt=Re[Ue.materialIndex];rt&&rt.visible&&E.push(T,be,rt,Q,Le.z,Ue,V)}}else Re.visible&&E.push(T,be,Re,Q,Le.z,null,V)}}}let Se=T.children;for(let De=0,be=Se.length;De<be;De++)zc(Se[De],V,Q,Y)}function Vh(T,V,Q,Y){let{opaque:Z,transmissive:Se,transparent:De}=T;A.setupLightsView(Q),se===!0&&j.setGlobalState(w.clippingPlanes,Q),Y&&ge.viewport(q.copy(Y)),Z.length>0&&io(Z,V,Q),Se.length>0&&io(Se,V,Q),De.length>0&&io(De,V,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Gh(T,V,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Ue=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new In(1,1,{generateMipmaps:!0,type:Ue?ri:Tn,minFilter:Bs,samples:Math.max(4,ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Se=A.state.transmissionRenderTarget[Y.id],De=Y.viewport||q;Se.setSize(De.z*w.transmissionResolutionScale,De.w*w.transmissionResolutionScale);let be=w.getRenderTarget(),Re=w.getActiveCubeFace(),Ge=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(B),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),Je&&Te.render(Q);let Ze=w.toneMapping;w.toneMapping=Ri;let ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),se===!0&&j.setGlobalState(w.clippingPlanes,Y),io(T,Q,Y),He.updateMultisampleRenderTarget(Se),He.updateRenderTargetMipmap(Se),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let rt=0,Bt=V.length;rt<Bt;rt++){let Tt=V[rt],{object:bt,geometry:ln,material:Ne,group:xn}=Tt;if(Ne.side===Kt&&bt.layers.test(Y.layers)){let gt=Ne.side;Ne.side=It,Ne.needsUpdate=!0,Wh(bt,Q,Y,ln,Ne,xn),Ne.side=gt,Ne.needsUpdate=!0,Ue=!0}}Ue===!0&&(He.updateMultisampleRenderTarget(Se),He.updateRenderTargetMipmap(Se))}w.setRenderTarget(be,Re,Ge),w.setClearColor(B,K),ot!==void 0&&(Y.viewport=ot),w.toneMapping=Ze}function io(T,V,Q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Se=T.length;Z<Se;Z++){let De=T[Z],{object:be,geometry:Re,group:Ge}=De,Ze=De.material;Ze.allowOverride===!0&&Y!==null&&(Ze=Y),be.layers.test(Q.layers)&&Wh(be,V,Q,Re,Ze,Ge)}}function Wh(T,V,Q,Y,Z,Se){O!==null&&Z.isNodeMaterial&&O.setObject(T,Z),T.onBeforeRender(w,V,Q,Y,Z,Se),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(w,V,Q,Y,T,Se),Z.transparent===!0&&Z.side===Kt&&Z.forceSinglePass===!1?(Z.side=It,Z.needsUpdate=!0,w.renderBufferDirect(Q,V,Y,Z,T,Se),Z.side=Fn,Z.needsUpdate=!0,w.renderBufferDirect(Q,V,Y,Z,T,Se),Z.side=Kt):w.renderBufferDirect(Q,V,Y,Z,T,Se),T.onAfterRender(w,V,Q,Y,Z,Se)}function qh(T){let V=0;for(let Q of T)Q.texture!==null&&V++;return V}function Or(T,V,Q){V.isScene!==!0&&(V=Qe);let Y=Oe.get(T),Z=A.state.lights,Se=A.state.shadowsArray,De=Z.state.version,be=re.getParameters(T,Z.state,Se,V,Q,A.state.lightProbeGridArray),Re=re.getProgramCacheKey(be),Ge=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let Ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=C.get(T.envMap||Y.environment,Ze),Y.envMapRotation=Y.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",nt),Ge=new Map,Y.programs=Ge,Y.programVariants=new Map);let ot=Ge.get(Re);if(ot!==void 0){if(Y.currentProgram===ot&&Y.lightsStateVersion===De)return Yh(T,be),ot}else be.uniforms=re.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,Q,be),T.onBeforeCompile(be,w),ot=re.acquireProgram(be,Re),Ge.set(Re,ot),Y.uniforms=be.uniforms;let Ue=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=j.uniform),Yh(T,be),Y.needsLights=Rm(T),Y.lightsStateVersion=De,Y.needsLights&&(Ue.ambientLightColor.value=Z.state.ambient,Ue.sunLights.value=Z.state.sun,Ue.sunLightShadows.value=Z.state.sunShadow,Ue.directionalLights.value=Z.state.directional,Ue.directionalLightShadows.value=Z.state.directionalShadow,Ue.spotLights.value=Z.state.spot,Ue.spotLightShadows.value=Z.state.spotShadow,Ue.rectAreaLights.value=Z.state.rectArea,Ue.ltc_1.value=Z.state.rectAreaLTC1,Ue.ltc_2.value=Z.state.rectAreaLTC2,Ue.pointLights.value=Z.state.point,Ue.pointLightShadows.value=Z.state.pointShadow,Ue.hemisphereLights.value=Z.state.hemi,Ue.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ue.sunShadowCascade.value=Z.state.sunShadowCascade,Ue.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ue.spotLightMatrix.value=Z.state.spotLightMatrix,Ue.spotLightMap.value=Z.state.spotLightMap,Ue.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=qh(A.state.lightProbeGridArray),Y.currentProgram=ot,Y.uniformsList=null,ot}function wm(T,V,Q,Y,Z){let Se=Oe.get(T),De=Se.currentProgram.id+","+Y+","+Z,be=Se.programVariants.get(De);return be===void 0?(be=Or(T,V,Q),Se.programVariants.set(De,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=Z),be}function Xh(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Yh(T,V){let Q=Oe.get(T);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Em(T,V,Q,Y,Z){V.isScene!==!0&&(V=Qe),He.resetTextureUnits();let Se=V.fog,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,be=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:lt.workingColorSpace,Re=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ge=C.get(Y.envMap||De,Re),Ze=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ot=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ue=!!Q.morphAttributes.position,rt=!!Q.morphAttributes.normal,Bt=!!Q.morphAttributes.color,Tt=Ri;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Tt=w.toneMapping);let bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ln=bt!==void 0?bt.length:0,Ne=Oe.get(Y),xn=A.state.lights;if(se===!0&&(ye===!0||T!==N)){let Et=T===N&&Y.id===L;j.setState(Y,T,Et)}let gt=!1,bs=!1;Y.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==xn.state.version||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==Ge||Y.fog===!0&&Ne.fog!==Se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==j.numPlanes||Ne.numIntersection!==j.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==ot||Ne.morphTargets!==Ue||Ne.morphNormals!==rt||Ne.morphColors!==Bt||Ne.morphTargetsCount!==ln||Ne.numLightProbeGrids!==qh(A.state.lightProbeGridArray)?gt=!0:(Ne.outputColorSpace!==be||Ne.toneMapping!==Tt)&&(bs=!0):(gt=!0,Ne.__version=Y.version);let cn=Ne.currentProgram;(gt===!0||bs===!0)&&(cn=bs===!0?wm(Y,V,Z,be,Tt):Or(Y,V,Z),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,cn,Ne));let so=!1,ji=!1,Ts=!1,ht=cn.getUniforms(),tn=Ne.uniforms;if(ge.useProgram(cn.program)&&(so=!0,ji=!0,Ts=!0),Y.id!==L&&(L=Y.id,ji=!0),so||N!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ht.setValue(z,"projectionMatrix",T.projectionMatrix),ht.setValue(z,"viewMatrix",T.matrixWorldInverse);let Jt=ht.map.cameraPosition;Jt!==void 0&&Jt.setValue(z,ke.setFromMatrixPosition(T.matrixWorld)),ut.logarithmicDepthBuffer&&ht.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ht.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,ji=!0,Ts=!0)}if(Ne.needsLights&&(xn.state.sunShadowMap.length>0&&ht.setValue(z,"sunShadowMap",xn.state.sunShadowMap,He),xn.state.directionalShadowMap.length>0&&ht.setValue(z,"directionalShadowMap",xn.state.directionalShadowMap,He),xn.state.spotShadowMap.length>0&&ht.setValue(z,"spotShadowMap",xn.state.spotShadowMap,He),xn.state.pointShadowMap.length>0&&ht.setValue(z,"pointShadowMap",xn.state.pointShadowMap,He)),Z.isSkinnedMesh){ht.setOptional(z,Z,"bindMatrix"),ht.setOptional(z,Z,"bindMatrixInverse");let Et=Z.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ht.setValue(z,"boneTexture",Et.boneTexture,He))}Z.isBatchedMesh&&(ht.setOptional(z,Z,"batchingTexture"),ht.setValue(z,"batchingTexture",Z._matricesTexture,He),ht.setOptional(z,Z,"batchingIdTexture"),ht.setValue(z,"batchingIdTexture",Z._indirectTexture,He),ht.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ht.setValue(z,"batchingColorTexture",Z._colorsTexture,He));let jn=Q.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&U.update(Z,Q,cn),(ji||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,ht.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=I1()),ji){if(ht.setValue(z,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&Cm(tn,Ts),Se&&Y.fog===!0&&Me.refreshFogUniforms(tn,Se),Me.refreshMaterialUniforms(tn,Y,ie,xe,A.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Et=_,Jt=0;for(let fi of A.state.lightProbeGridArray)fi.texture!==null&&(Et.textures[Jt]=fi.texture,Et.min[Jt]=fi.boundingBox.min,Et.max[Jt]=fi.boundingBox.max,Et.resolution[Jt]=fi.resolution,Et.intensity[Jt]=fi.intensity,Jt++);for(let fi in Et)Et[fi].length=Jt;tn.probesSH.value=Et.textures,tn.probesMin.value=Et.min,tn.probesMax.value=Et.max,tn.probesResolution.value=Et.resolution,tn.probesIntensity.value=Et.intensity}yr.upload(z,Xh(Ne),tn,He)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(yr.upload(z,Xh(Ne),tn,He),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ht.setValue(z,"center",Z.center),ht.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ht.setValue(z,"normalMatrix",Z.normalMatrix),ht.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Et=Y.uniformsGroups;for(let Jt=0,fi=Et.length;Jt<fi;Jt++){let Jh=Et[Jt];we.update(Jh,cn),we.bind(Jh,cn)}}return cn}function Cm(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Rm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,V,Q){let Y=Oe.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=V,Oe.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let Q=Oe.get(T);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,Q=0){H=T,W=V,R=Q;let Y=null,Z=!1,Se=!1;if(T){let be=Oe.get(T);if(be.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),q.copy(T.viewport),te.copy(T.scissor),$=T.scissorTest,ge.viewport(q),ge.scissor(te),ge.setScissorTest($),L=-1;return}else if(be.__webglFramebuffer===void 0)He.setupRenderTarget(T);else if(be.__hasExternalTextures)He.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ze=T.depthTexture;if(be.__boundDepthTexture!==Ze){if(Ze!==null&&Oe.has(Ze)&&(T.width!==Ze.image.width||T.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Se=!0);let Ge=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?Y=Ge[V][Q]:Y=Ge[V],Z=!0):T.samples>0&&He.useMultisampledRTT(T)===!1?Y=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[Q]:Y=Ge,q.copy(T.viewport),te.copy(T.scissor),$=T.scissorTest}else q.copy(pe).multiplyScalar(ie).round(),te.copy(Fe).multiplyScalar(ie).round(),$=ze;if(Q!==0&&(Y=I),ge.bindFramebuffer(z.FRAMEBUFFER,Y)&&ge.drawBuffers(T,Y),ge.viewport(q),ge.scissor(te),ge.setScissorTest($),Z){let be=Oe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,Q)}else if(Se){let be=V;for(let Re=0;Re<T.textures.length;Re++){let Ge=Oe.get(T.textures[Re]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Re,Ge.__webglTexture,Q,be)}}else if(T!==null&&Q!==0){let be=Oe.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,Q)}L=-1};function Zh(T){let V=Oe.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=ut.textureFormatReadable(T.format),V.__typeReadable=ut.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,Q,Y,Z,Se,De,be=0){if(!(T&&T.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){let Ge=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Re);try{let Ze=T.textures[be],ot=Ze.format,Ue=Ze.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let rt=Zh(Ze);if(rt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Y&&Q>=0&&Q<=T.height-Z&&z.readPixels(V,Q,Y,Z,ve.convert(ot),ve.convert(Ue),Se)}finally{ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,V,Q,Y,Z,Se,De,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(V>=0&&V<=T.width-Y&&Q>=0&&Q<=T.height-Z){let Ge=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Re);let Ze=T.textures[be],ot=Ze.format,Ue=Ze.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let rt=Zh(Ze);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Bt),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(V,Q,Y,Z,ve.convert(ot),ve.convert(Ue),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let Tt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await df(z,Tt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Bt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Bt),z.deleteSync(Tt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,Q=0){let Y=Math.pow(2,-Q),Z=Math.floor(T.image.width*Y),Se=Math.floor(T.image.height*Y),De=V!==null?V.x:0,be=V!==null?V.y:0;He.setTexture2D(T,0),ge.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,De,be,Z,Se),ge.unbindTexture()},this.copyTextureToTexture=function(T,V,Q=null,Y=null,Z=0,Se=0){let De,be,Re,Ge,Ze,ot,Ue,rt,Bt,Tt=T.isCompressedTexture?T.mipmaps[Se]:T.image;if(Q!==null)De=Q.max.x-Q.min.x,be=Q.max.y-Q.min.y,Re=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,Ze=Q.min.y,ot=Q.isBox3?Q.min.z:0;else{let ht=Math.pow(2,-Z);De=Math.floor(T.width*ht),be=Math.floor(T.height*ht),T.isDataArrayTexture?Re=Tt.depth:T.isData3DTexture?Re=Math.floor(Tt.depth*ht):Re=1,Ge=0,Ze=0,ot=0}Y!==null?(Ue=Y.x,rt=Y.y,Bt=Y.z):(Ue=0,rt=0,Bt=0);let bt=ve.convert(V.format),ln=ve.convert(V.type),Ne;V.isData3DTexture?(He.setTexture3D(V,0),Ne=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(He.setTexture2DArray(V,0),Ne=z.TEXTURE_2D_ARRAY):(He.setTexture2D(V,0),Ne=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let xn=ge.getParameter(z.UNPACK_ROW_LENGTH),gt=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),bs=ge.getParameter(z.UNPACK_SKIP_PIXELS),cn=ge.getParameter(z.UNPACK_SKIP_ROWS),so=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,Tt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Tt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),ge.pixelStorei(z.UNPACK_SKIP_ROWS,Ze),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,ot);let ji=T.isDataArrayTexture||T.isData3DTexture,Ts=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let ht=Oe.get(T),tn=Oe.get(V),jn=Oe.get(ht.__renderTarget),Et=Oe.get(tn.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,jn.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Jt=0;Jt<Re;Jt++)ji&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,Z,ot+Jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.get(V).__webglTexture,Se,Bt+Jt)),z.blitFramebuffer(Ge,Ze,Ge+De,Ze+be,Ue,rt,Ue+De,rt+be,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Oe.has(T)){let ht=Oe.get(T),tn=Oe.get(V);ge.bindFramebuffer(z.READ_FRAMEBUFFER,F),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let jn=0;jn<Re;jn++)ji?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ht.__webglTexture,Z,ot+jn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ht.__webglTexture,Z),Ts?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Se,Bt+jn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Se),Z!==0?z.blitFramebuffer(Ge,Ze,Ge+De,Ze+be,Ue,rt,Ue+De,rt+be,z.COLOR_BUFFER_BIT,z.NEAREST):Ts?z.copyTexSubImage3D(Ne,Se,Ue,rt,Bt+jn,Ge,Ze,De,be):z.copyTexSubImage2D(Ne,Se,Ue,rt,Ge,Ze,De,be);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ts?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ne,Se,Ue,rt,Bt,De,be,Re,bt,ln,Tt.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Ne,Se,Ue,rt,Bt,Tt.width,Tt.height,Re,bt,Tt.data):z.texSubImage3D(Ne,Se,Ue,rt,Bt,De,be,Re,bt,ln,Tt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,Ue,rt,De,be,bt,ln,Tt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,Ue,rt,Tt.width,Tt.height,bt,Tt.data):z.texSubImage2D(z.TEXTURE_2D,Se,Ue,rt,De,be,bt,ln,Tt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,xn),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,bs),ge.pixelStorei(z.UNPACK_SKIP_ROWS,cn),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,so),Se===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&He.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?He.setTextureCube(T,0):T.isData3DTexture?He.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?He.setTexture2DArray(T,0):He.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){W=0,R=0,H=null,ge.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var hs=class extends Ln{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new bi;e.deleteAttribute("uv");let t=new ft({side:It}),i=new ft,s=new Ds(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ia(e,i,6),o=new yn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Pe(e,Sr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Pe(e,Sr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Pe(e,Sr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Pe(e,Sr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let d=new Pe(e,Sr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Pe(e,Sr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Sr(n){return new ga({color:0,emissive:16777215,emissiveIntensity:n})}var Mn=2.1,Xi=2.8,Na=10,Ua=26,ds=26,Fa=.011,oi=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),$t=(n,e,t)=>n+(e-n)*t,pn=n=>(n=oi(n),n*n*n*(n*(n*6-15)+10));function ep(n,e,t,i){let s=new Di({canvas:n,antialias:!0,alpha:!0});s.shadowMap.enabled=!0,s.shadowMap.type=ii;let r=new Ln,a=new Dt(Ua,1,.1,200),o=new Xn(s);r.environment=o.fromScene(new hs,.04).texture,r.environmentIntensity=.12,o.dispose();let l=new qn(16777215,1.15);l.position.set(-3.4,5,8),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),l.shadow.radius=5,l.shadow.bias=-6e-4,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:24}),r.add(l,new Ns(16777215,.62));let c=new Ut;r.add(c);let u=new Pe(new zt(60,60),new wi({opacity:.2}));u.receiveShadow=!0,u.position.z=-.02,c.add(u);let h=s.capabilities.getMaxAnisotropy(),d=e.map((L,N)=>{let q=document.createElement("canvas");q.width=3,q.height=4;let te=q.getContext("2d");te.fillStyle="#f4f4f3",te.fillRect(0,0,3,4);let $=new Wn(q);$.colorSpace=Lt,$.anisotropy=h;let B=new zt(1,Xi,ds,1),K=N%2===1;if(K){let le=B.attributes.uv;for(let Ie=0;Ie<le.count;Ie++)le.setX(Ie,1-le.getX(Ie))}let ae=N===0||N===e.length-1,xe=new sn({map:$,emissive:16777215,emissiveMap:$,emissiveIntensity:.52,roughness:ae?.42:.62,clearcoat:ae?.25:0,clearcoatRoughness:.35,side:K?It:Fn,transparent:!0,shadowSide:Kt}),ie=new Pe(B,xe);return ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,c.add(ie),ie}),p=async L=>{let N=await t(e[L],i),q=d[L],te=q.material.map,$=new Wn(N);$.colorSpace=Lt,$.anisotropy=h,s.initTexture($),q.material.map=q.material.emissiveMap=$,te.dispose(),N.width=N.height=1,$.image=N,y=!0},g=(L,N,q,te,$,B)=>{let K=L.geometry.attributes.position,ae=0,xe=0,ie=Mn/ds;for(let le=0;le<=ds;le++){let Ie=le/ds,pe=Math.PI*pn(oi(N*1.34-Ie*.34*(1-B*.4)));le&&(ae+=Math.cos(pe)*ie,xe+=Math.sin(pe)*ie);let Fe=xe+$t(te,$,(1-Math.cos(pe))/2)*(1-B),ze=q?-.0016:.0016;K.setXYZ(le,ae-Math.sin(pe)*ze,Xi/2,Fe+Math.cos(pe)*ze),K.setXYZ(le+ds+1,ae-Math.sin(pe)*ze,-Xi/2,Fe+Math.cos(pe)*ze)}return K.needsUpdate=!0,L.geometry.computeVertexNormals(),[ae/2,xe/2]},v=1,f=1,m=10,y=!0,b=null,_=(L,N,q)=>{v=L,f=N,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(L,N,!1),a.aspect=L/N,b=q,y=!0,m=Math.max(Mn*2/(L*(L<N?.86:.74)),Xi/(N*.74))*N/(2*Math.tan(Ua*Math.PI/360)),a.updateProjectionMatrix()},E=()=>2*m*Math.tan(Ua*Math.PI/360)/f;function A(){let L=E(),N=v*L,q=f*L,te=N/q,[$,B]=te>1.25?[7,0]:te>.72?[5,0]:[4,1],K=Math.ceil((20+B)/$),ae=f*.075*L,xe=.13,ie=.11,le=Math.min(N*.91/($*(1+xe)-xe)/Mn,(q-ae*1.6)/(K*(1+ie)-ie)/Xi),Ie=Mn*le,pe=Xi*le;return d.map((Fe,ze)=>{let ne=ze+B,de=ne%$,se=Math.floor(ne/$);return{x:(de-($-1)/2)*Ie*(1+xe),y:((K-1)/2-se)*pe*(1+ie)-ae*.2,k:le}})}let x=()=>Math.min(Mn,Xi*v/f)*1.002*f/v/(2*Math.tan(Ua*Math.PI/360)),S=L=>[L+(w.zi%2?-1:1)*Mn/2,-.1+(v/f>.75?(.5-w.zy)*Xi:0)],P=()=>{let L=2*a.position.z*Math.tan(Ua*Math.PI/360)/f,N=F(),q=N+(w.zi%2?-1:1)*Mn/2;return{x:v/2+(q-a.position.x)/L,y:f/2+w.dy-(-.1-a.position.y)/L,w:Mn/L}},w={e:0,f:0,s:0,j:0,op:1,zo:0,zi:9,zy:.5,oc:-1,dy:0,hc:0},D=L=>{let N=0;for(let q=1;q<=ds;q++)N+=Math.cos(Math.PI*pn(oi(L*1.34-q/ds*.34)))/ds;return N},O=L=>.5*(L-Math.sqrt(L*L+.16)),I=L=>(O(L)-O(1))/(O(-1)-O(1)),F=()=>{let L=oi(w.f,0,1),N=oi(w.f-(Na-1),0,1);return N>0?Mn/2*(1-I(-D(N))):-Mn/2*(1-I(D(L)))},k=(L,N,q)=>{let te=v<f,$=te?Math.max(.62,Xi/((w.hc||f*.4)*E())):1,B=te?1:1.24,K=pn(oi(L*1.35))*(1-pn(oi((N-.25)/.75)));return $t($t($,B,K),1,pn(q*2))};function W(){let L=oi(w.f,0,1),N=oi(w.f-(Na-1),0,1),q=w.s,te=$t($t(-.12,-.36,pn(L*.9+.1)),0,pn(q*1.15))*(1-pn(w.zo*1.7)),$=pn(w.zo),B=$>0?Math.exp($t(Math.log(m),Math.log(x()),$)):m*k(L,N,q),K=F();{let[le,Ie]=S(K),pe=$<=0?0:m===x()?$:(m-B)/(m-x());a.position.set(le*pe,Ie*pe,B),a.rotation.set(0,0,0)}c.rotation.set(te,0,$t(.12,0,pn(w.e))*(1-q));let ae=Math.cos(te);c.position.set($t(v*E()*1.1,0,w.e),(-.1*ae-w.dy*E()*B/m)*(1-pn(q*1.6)),0);let xe=A(),ie=E();u.material.opacity=.2*(1-oi(q*1.6)),d.forEach((le,Ie)=>{let pe=Ie>>1,Fe=Ie%2===1,ze=oi(w.f-pe),ne=Na*Fa-(pe-w.f)*Fa,de=Na*Fa-(w.f-pe-1)*Fa,se=.3+(19-Ie)/19*.3,ye=pn((q-se)/(1-se)),fe=pn(q/.5),ke=q>0?Fe?1:0:ze,[Le,Qe]=g(le,ke,Fe,ne,de,q>0?1:0),Je=1,$e=K,z=0,yt=0;if(q>0){let ut=xe[Ie],ge=ut.x,mt=ut.y,Oe=ut.k,He=1;if(w.j>0&&b){let C=w.j;if(Ie===7||Ie===8){let M=b.w*ie/(Mn*2),X=(b.x+b.w/2-v/2)*ie,ce=-(b.y+b.h/2-f/2)*ie;ge=$t(ge,X+(Ie===7?-1:1)*Mn*M/2,C),mt=$t(mt,ce,C),Oe=$t(Oe,M,C),yt=Math.sin(Math.PI*C)*.9+.02}else{let M=pn(C*1.25);ge*=1+.16*M,mt*=1+.16*M,Oe*=1-.12*M,He=1-M}}Je=$t(1,Oe,fe),$e=$t($t(K+Mn/2*-1,0,fe),ge,ye)-Le*Je,z=$t(0,mt,ye),yt+=Ie*Na*Fa/19*(1-pn((q-.94)/.06)),le.material.opacity=He,le.visible=He>.004&&w.oc!==Ie,le.renderOrder=Ie}else le.material.opacity=1,le.visible=!0,le.renderOrder=0;let Ke=q>0?fe:0;le.material.emissiveIntensity=$t(.52,1,Ke),le.material.color.setScalar(1-Ke),le.position.set($e,z,yt),le.scale.setScalar(Je),le.castShadow=w.j<.5}),n.style.opacity=w.op,s.render(r,a)}let R=L=>{let N=E(),q=A(),te=q[L],$=Mn*te.k/N,B=v/2+te.x/N,K=f/2-te.y/N,ae=1,xe=$;if(L===7||L===8){xe=b.w/2;let ie=b.x+b.w*(L===7?.25:.75),le=b.y+b.h/2;B=$t(B,ie,w.j),K=$t(K,le,w.j),$=$t($,xe,w.j)}else if(w.j>0){let ie=pn(w.j*1.25);B=v/2+(B-v/2)*(1+.16*ie),K=f/2+(K-f/2)*(1+.16*ie),$*=1-.12*ie,ae=1-ie}return{x:B,y:K,w:$,W0:xe,op:ae}},H="";return{v:w,larg:()=>Mn*2/E()/(v<f?1:1.17),mede:_,pinta:()=>{let L=[w.e,w.f,w.s,w.j,w.zo,w.zi,w.oc,w.op,w.dy,w.hc].join();L===H&&!y||(H=L,y=!1,W())},r:s,enche:p,px:R,rect:P,suja:()=>{y=!0}}}function gh(n,e,t,i){let[[s,r],[a,o],[l,c],[u,h]]=i,d=a-l,p=u-l,g=s-a+l-u,v=o-c,f=h-c,m=r-o+c-h,y=d*f-p*v,b=(g*f-p*m)/y,_=(d*m-g*v)/y,E=a-s+b*a,A=u-s+_*u,x=o-r+b*o,S=h-r+_*h;n.style.transformOrigin="0 0",n.style.transform=`matrix3d(${[E/e,x/e,0,b/e,A/t,S/t,0,_/t,0,0,1,0,s,r,0,1].join(",")})`}var tp={f:"led",w:1600,h:1200,foco:[725,640,1e3,820],e:[{w:2160,h:1080,m:.85,fm:"interior",x:0,q:[[369.6,402.2],[1080.6,401.6],[1079.4,752.6],[375.6,759.4]]}],svg:'<path d="M388.6 734C440 752 520 757 585.5 751M585.5 751C660 790 800 785 864 749M864 749C930 765 1000 745 1048 723" fill="none" stroke="#5a1418" stroke-width="1.6"/><path d="M389 731V765M585.6 751V768M864.2 749V768M1048.5 721V757" stroke="#2b2a2c" stroke-width="4.4"/>'},np={f:"ext",w:1200,h:1600,foco:[612,700,700,1300],e:[{w:1080,h:1920,m:.8,fm:"vertical",x:0,q:[[490.4,380],[732.6,377.4],[733.6,803.8],[485.4,804.4]]}]},ip={f:"fach",w:1080,h:1080,foco:[715,330,620,620],e:[{w:720,h:1320,m:.8,fm:"quina",x:0,b:.9,q:[[576.6,158.9],[646.6,91.7],[647.2,375.2],[577,417.2]]},{w:1200,h:1320,m:.8,fm:"quina",x:720,q:[[646.6,91.7],[853.8,144.9],[853.8,408.8],[647.2,375.2]]}]},fh=(n,e={})=>({w:1080,h:1920,m:.5,fm:"vertical",x:0,q:n,...e}),L1={f:"lift",w:1600,h:1200,foco:[775,660,1120,800],e:[fh([[268.6,530.6],[384.6,530.6],[381.6,729.4],[267.8,729.4]],{d:3}),fh([[1113,491.4],[1278.6,494.4],[1283.6,790.6],[1117.6,791.4]])]},ph={f:"muro",w:1600,h:1200,foco:[607,590,1100,480],e:[[[125,529],[271,529],[269,769],[124,770]],[[423,469],[560,471],[560,705],[422,704]],[[704,537],[832,537],[832,766],[703,765]],[[966,476],[1090,478],[1089,702],[966,700]]].map((n,e)=>{let t=(n[0][0]+n[1][0])/2,i=(n[0][1]+n[3][1])/2;return fh(n.map(([s,r])=>[s+Math.sign(s-t)*2.2,r+Math.sign(r-i)*2.2]),{fm:"mupi"+(e+1),x9:1})})},sp={f:"est",w:1850,h:1040.5,foco:[540,600,1010,640],focoM:[430,616,430,640],e:[{w:1080,h:1920,m:.8,fm:"vertical",vivo:1,x:0,q:[[312.8,401.2],[450.6,422.8],[455.6,807.8],[319.4,831.2]]}]},D1=innerWidth<=800;function Oa(n){let e=document.createElement("div");e.className="loc",e.style.width=n.w+"px",e.style.height=n.h+"px";let t=new Image;t.decoding="async";let i=`img/${n.f}${D1?"_m":""}.webp`;new IntersectionObserver(([u],h)=>{u.isIntersecting&&(h.disconnect(),t.src=i)},{rootMargin:"250% 0px"}).observe(e),t.alt="",t.style.width=n.w+"px",t.style.height=n.h+"px",e.append(t);let s=n.e.map(u=>{let h=document.createElement("canvas");return h.width=Math.round(u.w*u.m),h.height=Math.round(u.h*u.m),u.b&&(h.style.filter=`brightness(${u.b})`),gh(h,h.width,h.height,u.q),e.append(h),{...u,c:h.getContext("2d")}});if(n.svg){let u=document.createElementNS("http://www.w3.org/2000/svg","svg");u.setAttribute("viewBox",`0 0 ${n.w} ${n.h}`),u.style.width=n.w+"px",u.style.height=n.h+"px",u.innerHTML=n.svg,e.append(u)}let r=n.e[0].q,a=(r[0][0]+r[1][0]+r[2][0]+r[3][0])/4,o=(r[0][1]+r[1][1]+r[2][1]+r[3][1])/4,l=Math.min(r[1][0]-r[0][0],r[2][0]-r[3][0])*.97,c=Math.min(r[3][1]-r[0][1],r[2][1]-r[1][1])*.97;return{el:e,n:s.length,pinta(u,h=-1){for(let d=0;d<s.length;d++){if(h>=0&&d%2!==h)continue;let p=s[d],g=p.c;if(g.setTransform(p.m,0,0,p.m,0,0),p.mu>=0){g.save(),window.MUPIS.pinta(g,p.mu,(u%MUPIS.T+MUPIS.T)%MUPIS.T),g.restore();continue}if(g.save(),g.beginPath(),g.rect(0,0,p.w,p.h),g.clip(),g.translate(-p.x,0),p.vivo){window.VIVO.pinta(g,p.fm,u),g.restore();continue}let v=p.x9?A911.T:NOSI.T,f=((u+(p.d||0))%v+v)%v;p.x9?window.M9(p.fm).pinta(g,f):NOSI.pinta(g,p.fm,f),g.restore()}},enq(u,h,d=1,p=1,g=null){let[v,f,m,y]=innerWidth<=800&&n.focoM||n.foco;g!==null&&(v=g*n.w);let b=Math.max(u/n.w,h/n.h,Math.min(u/m,h/y))*p,_=Math.max(u/l,h/c),E=Math.exp(Math.log(_)+(Math.log(b)-Math.log(_))*d),A=_===b?d:(_-E)/(_-b),x=(W,R,H)=>Math.min(0,Math.max(H-R*b,W)),S=x(u/2-v*b,n.w,u),P=x(h/2-f*b,n.h,h),w=u/2-a*_,D=h/2-o*_,O=a*b+S,I=o*b+P,F=u/2+(O-u/2)*A,k=h/2+(I-h/2)*A;e.style.transform=`translate(${F-a*E}px,${k-o*E}px) scale(${E})`}}}var hc=(n,e)=>({...n,e:n.e.map(t=>({...t,fm:e,x9:1,vivo:0}))}),N1={...ph,e:ph.e.map((n,e)=>({...n,x9:0,mu:e}))},Ba={EST:sp,EST9:hc(sp,"tB_vertical"),MURON:N1,LED:tp,EXT:np,FACH:ip,LIFT:L1,MURO:ph,LED9:hc(tp,"interior"),EXT9:hc(np,"vertical"),FACH9:hc(ip,"quina")},U1=n=>Math.max(0,Math.min(1,n)),ap=n=>(n=U1(n),n*n*n*(n*(n*6-15)+10)),F1={cor:"M12 20C5 15 3 12 3 8.6 3 6 5 4 7.4 4 9.300 4 11 5 12 6.700 13 5 14.700 4 16.600 4 19 4 21 6 21 8.600 21 12 19 15 12 20Z",bal:"M20.500 12A8.500 8.500 0 1 0 17 18.900L20.500 20Z",env:"M21 3 10 14M21 3 14.500 21 10 14 3 9.500Z",gua:"M6 3H18V21L12 16 6 21Z"},rp={},mh=(n,e,t,i,s,r)=>{rp[e]||=new Path2D(F1[e]),n.save(),n.translate(t,i),n.scale(s,s),n.strokeStyle=r,n.lineWidth=1.7,n.lineJoin="round",n.stroke(rp[e]),n.restore()},op=(n,e,t,i,s,r,a)=>{n.save(),n.translate(i,s),n.scale(r,r),e?NOSI.pinta(n,t,(a%NOSI.T+NOSI.T)%NOSI.T):window.M9(t).pinta(n,(a%A911.T+A911.T)%A911.T),n.restore()},dc=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.fillText(e,t,i)},fc="Texto,sans-serif",lp=(n,e)=>{dc(n,"9:41",62,50,`600 25px ${fc}`,e),n.strokeStyle=e,n.lineWidth=2,n.strokeRect(446,32,38,19),n.fillStyle=e,n.fillRect(450,36,26,11),n.fillRect(486,38,3,7)},O1=["M609.5263,122.0394c.3872.2911.6088.737.6075,1.2216-.0013.4846-.227.9279-.6155,1.2149l-8.0467,5.9546v11.7115c0,.6168-.2951,1.2029-.7904,1.5701l-11.1228,8.2429c-.2363.1749-.5154.2643-.7957.2643-.2056,0-.4112-.0481-.6035-.1442-.4553-.2296-.737-.6876-.737-1.1963l.0027-10.801c0-.6168.2964-1.2029.7917-1.5701l11.7383-8.6822-11.7529-8.8224c-.4887-.3672-.781-.9506-.781-1.5621v-11.3203c0-.51.2844-.9693.741-1.1976.4566-.2283.9933-.1803,1.4019.1269l19.9625,14.9892Z","M630.7358,137.9779l-11.7516-8.8224,11.7383-8.6822c.4953-.3672.7917-.9533.7917-1.5701l.0027-10.801c0-.5087-.2817-.9666-.737-1.1962-.4539-.2297-.9907-.1829-1.3992.1201l-11.1228,8.2429c-.4953.3672-.7904.9533-.7904,1.5701v11.7116l-8.0467,5.9546c-.3898.2884-.6141.7316-.6155,1.2163s.2203.9306.6075,1.2216l19.9625,14.9906c.2376.1789.5194.2697.8024.2697.2043,0,.4085-.0467.5995-.1429.4566-.2283.741-.6876.741-1.1976v-11.3204c-.0013-.6128-.2937-1.1976-.7824-1.5647Z"].map(n=>new Path2D(n)),cp=(n,e,t,i,s)=>{n.save(),n.beginPath(),n.arc(t+23,i,23,0,7),n.fillStyle="#000",n.fill(),s==="#fff"&&(n.strokeStyle="#ffffff80",n.lineWidth=1.5,n.stroke()),n.translate(t+23,i),n.scale(.56,.56),n.translate(-608.95,-129.5),n.fillStyle="#fff",O1.forEach(r=>n.fill(r)),n.restore(),dc(n,"gridx.luxembourg",t+58,i-2,`600 23px ${fc}`,s),dc(n,(e?"Sunset Sessions":"The Shape of Speed")+" [CONCEPT]",t+58,i+21,`400 18px ${fc}`,s)};function up(n,e,t){n.fillStyle="#fff",n.fillRect(0,0,540,1170);let i=6.5,s=Math.floor(e/i),r=92-(s+ap((e-s*i-4.6)/1.9))*880%1e9;n.save(),n.beginPath(),n.rect(0,92,540,980),n.clip();for(let a=s;a<s+3;a++){let o=r+a*880;if(o>1080||o<-880)continue;let l=t,c=l?675:540,u=l?0:60;cp(n,l,22,o+40,"#111"),l||(n.fillStyle="#0b0b0c",n.fillRect(0,o+80,540,675)),op(n,l,l?"feed":"quadrado",0,o+80+(l?0:67),.5,e+(l?1.5:1)+a*5),["cor","bal","env"].forEach((h,d)=>mh(n,h,20+d*56,o+770,1.55,"#111")),mh(n,"gua",480,o+770,1.55,"#111"),dc(n,l?"12 juin 2027, GRIDX":"Galleria, GRIDX",22,o+842,`400 22px ${fc}`,"#444")}n.restore(),n.fillStyle="#fff",n.fillRect(0,0,540,92),lp(n,"#111"),n.fillStyle="#fff",n.fillRect(0,1072,540,98),n.fillStyle="#111",n.fillRect(190,1148,160,5)}function hp(n,e,t){let s=Math.floor(e/9),r=ap((e-s*9-7.4)/1.6);n.fillStyle="#000",n.fillRect(0,0,540,1170);for(let a=0;a<2;a++){let o=(a-r)*1170;if(o>1168||o<-1168)continue;let l=t;n.save(),n.translate(0,o),n.beginPath(),n.rect(0,0,540,1170),n.clip(),n.fillStyle="#000",n.fillRect(0,0,540,1170),op(n,l,"vertical",0,84,.5,e-(s+a)*9+(s+a)%2*9+1.2),cp(n,l,22,1088,"#fff"),["cor","bal","env"].forEach((c,u)=>mh(n,c,366+u*54,1070,1.45,"#fff")),n.restore()}lp(n,"#fff"),n.fillStyle="#fff",n.fillRect(190,1148,160,5)}var za=n=>Math.max(0,Math.min(1,n)),Ni=n=>(n=za(n),n*n*n*(n*(n*6-15)+10)),fs=(n,e,t)=>n+(e-n)*t;function fp(n,e,t,i){let s=new Di({canvas:n,antialias:!0,alpha:!0}),r=new Ln,a=new Xn(s),o=new Dt(e,1,.1,60);r.environment=a.fromScene(new hs,.03).texture,a.dispose(),r.environmentIntensity=.4;let l=new qn(16777215,1.9);l.position.set(-2.6,3.4,5),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.radius=8,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-4,right:4,top:3,bottom:-3,near:.5,far:16}),r.add(l),s.shadowMap.enabled=!0,s.shadowMap.type=i?Ci:ii,i&&(l.position.set(-1.3,2.1,7),l.shadow.radius=22,l.shadow.blurSamples=24,l.shadow.bias=-4e-4,Object.assign(l.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:.5,far:14}),l.shadow.mapSize.set(768,768));let c=new Pe(new zt(20,20),new wi({opacity:t,color:0}));c.receiveShadow=!0,r.add(c);let u=new Ls,h=f=>{let m=u.load(f);return m.colorSpace=Lt,m.anisotropy=s.capabilities.getMaxAnisotropy(),m},d=0,p=0,g=1,v=1;return{r:s,cena:r,cam:o,fundo:c,tex:h,mede(f,m){f=Math.ceil(f),m=Math.ceil(m),!(f===d&&m===p)&&(d=f,p=m,s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setSize(f,m,!1),Object.assign(n.style,{width:f+"px",height:m+"px"}))},janela(f,m){g=f,v=m},tira(f,m,y=0){let b=Math.tan(e*Math.PI/360),_=g/v;o.aspect=_;let E=Math.max(m/2,f/2/_)/b;o.position.set(0,-y/v*E*b,E),o.updateProjectionMatrix(),s.setViewport(0,p-v,g,v),s.setScissor(0,p-v,g,v),s.setScissorTest(!0),s.render(r,o)}}}function B1(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<9e3;r++){let a=i()*512,o=i()*512,l=i()*6.3,c=2+i()*9;e.strokeStyle=i()>.5?"#ffffff30":"#00000030",e.lineWidth=.6+i(),e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(l)*c,o+Math.sin(l)*c,a+Math.cos(l+.7)*c*1.6,o+Math.sin(l+.7)*c*1.6),e.stroke()}let s=new Wn(n);return s.wrapS=s.wrapT=ns,s.repeat.set(4,2),s}var dp=12;function pp(n,e){let t=fp(n,24,.26),i=2.1,s=1.05,r=i*.25,a=B1(),o=t.tex(e.inv_r),l=t.tex(e.inv_v);t.fundo.position.z=-.42;let c=(w,D)=>new ft({map:w,side:D,roughness:.93,bumpMap:a,bumpScale:1.6,envMapIntensity:.3}),u=c(o,Fn),h=c(l,It),d=new ft({color:16777215,side:Kt,roughness:1}),p=(w,D,O)=>{let I=new zt(1,1,O,48),F=I.attributes.position,k=I.attributes.uv,W=F.count,R=new Float32Array(W*2),H=new Float32Array(W*2);for(let $=0;$<W;$++){let B=fs(w,D,k.getX($)),K=(k.getY($)-.5)*s;H[$*2]=B,H[$*2+1]=K,R[$*2]=B/i+.5,R[$*2+1]=K/s+.5}I.setAttribute("uv",new Xt(R,2));let L=I.clone();L.setAttribute("position",F);{let $=R.slice();for(let B=0;B<W;B++)$[B*2]=1-$[B*2];L.setAttribute("uv",new Xt($,2))}let N=new Ut,q=new Pe(I,u),te=new Pe(L,h);return q.castShadow=te.castShadow=!0,q.frustumCulled=te.frustumCulled=!1,N.add(q,te),{G:N,g:I,gv:L,o:H,n:W}},g=p(-i/2,r,36),v=p(r,i/2,14),f=new Ut;{let w=new zt(i,s),D=new Pe(w,u);D.castShadow=!0,f.add(D)}let m=150,y=(w,D)=>{let O=new nn,I=new Float32Array((m+1)*6),F=[];for(let R=0;R<m;R++)F.push(R*2,R*2+1,R*2+2,R*2+1,R*2+3,R*2+2);O.setAttribute("position",new Xt(I,3)),O.setIndex(F);let k=new Pe(O,d);k.frustumCulled=!1;let W=[...Array(m+1)].map((R,H)=>w*(.006+.011*Math.abs(Math.sin(H*2.1+D)*Math.sin(H*.73+D*2))+(H%5?.004:0)));return{m:k,g:O,l:W}},b=y(1,1),_=y(-1,4);g.G.add(b.m),v.G.add(_.m);let E=new Ut,A=new Ut;E.add(g.G),A.add(v.G),t.cena.add(E,A,f);let x=(w,D,O)=>.018*Math.cos(w*1.5+.4)+O*.05*w*w;function S(w){let D=fs(s/2+.02,-s/2-.3,w),O=Ni(w*1.1)*.34,I=(F,k,W)=>{let R=za((k-D)/(s*.75)),H=R*R*(3-2*R)*O*W,L=Math.cos(H),N=Math.sin(H),q=F-r,te=k-D;return[r+q*L+te*N,D-q*N+te*L,x(F,k,0)+H*(.35+q*.9)*.55]};for(let[F,k]of[[g,-.16],[v,1]]){let W=F.g.attributes.position;for(let R=0;R<F.n;R++){let[H,L,N]=I(F.o[R*2],F.o[R*2+1],k);W.setXYZ(R,H,L,N)}W.needsUpdate=!0,F.g.computeVertexNormals(),F.gv.setAttribute("normal",F.g.attributes.normal)}for(let[F,k]of[[b,-.16],[_,1]]){let W=F.g.attributes.position;for(let R=0;R<=m;R++){let H=(.5-R/m)*s,L=w>0?za((H-D)/.04):0,[N,q,te]=I(r,H,k),[$,B,K]=I(r+F.l[R]*L,H,k);W.setXYZ(R*2,N,q,te),W.setXYZ(R*2+1,$,B,K)}W.needsUpdate=!0,F.g.computeVertexNormals()}}let P=-1;return{mede:t.mede,janela:t.janela,pinta(w,D){let O=D?0:w%dp,I=Ni((O-2.5)/1.6)*Math.PI,F=D?0:za((O-6.3)/1.9),k=F*F*(3-2*F),W=Ni((O-7.9)/2.5),R=Ni((O-7.7)/2.7),H=Math.sin(O/dp*2*Math.PI);k!==P&&(P=k,S(k));let L=-.05+H*.025,N=-.16+H*.06,q=Math.sin(I)*.25;E.position.set(W*.16,-W*2.5,q+W*.15),E.rotation.set(L,N+I,-W*.12,"ZXY"),A.position.set(-W*.3,-W*2.9,q+W*.3),A.rotation.set(L+W*.4,N+I,W*.35,"ZXY"),E.visible=A.visible=W<.999,f.visible=R>0,f.position.set(0,(1-R)*2.3,fs(-.36,0,Ni(R*2-1))),f.rotation.set(L-(1-R)*.5,N,(1-R)*-.1,"ZXY"),innerWidth<=800?t.tira(2.55,1.9,0):t.tira(3.15,1.9,46)}}}function mp(n,e,t){let i=fp(n,20,.17,!0),s=6.25,r=.625,a=128;i.fundo.position.z=-1.25;let o=new ft({color:16184302,side:It,roughness:.8}),l=["p_vip","p_pub"].map((g,v)=>{let f=new zt(1,1,a,1),m=new Pe(f,new ft({map:i.tex(e[g]),side:Fn,roughness:.62})),y=new Pe(f,o),b=new Ut,_=new Ut;return m.castShadow=y.castShadow=!0,m.frustumCulled=y.frustumCulled=!1,b.add(m,y),_.add(b),i.cena.add(_),{g:f,G:b,O:_,s:v?1:-1}}),c=-1,u=3,h=1,d=g=>{let v=2*Math.PI*1.02*g,f=v>.001?s/v:0;for(let{g:m}of l){let y=m.attributes.position;for(let b=0;b<=a;b++){let _=(b/a-.5)*s,E=f?_/f:0,A=f?Math.sin(E)*f:_,x=f?Math.cos(E)*f-f+g*s/6.28+b/a*.012:0;y.setXYZ(b,A,r/2,x),y.setXYZ(b+a+1,A,-r/2,x)}y.needsUpdate=!0,m.computeVertexNormals()}},p=g=>{let v=za((u/h-1.1)/.8),f=fs(.5,1.42,v),m=fs(.86,.16,v),y=Ni(g/.66),b=Ni((g-.3)/.52),_=fs(fs(.5,.92,Ni(g/.4)),m,Ni((g-.62)/.38));return{q:y,x:f*b,y:_,a:Ni((g-.18)/.6)}};return{mede:i.mede,janela(g,v){u=g,h=v,i.janela(g,v)},F:l,pose:p,enrola:d,pinta(g,v){let f=p(v?1:t.r),m=f.q;m!==c&&(c=m,d(m)),l.forEach(({G:y,O:b,s:_})=>{b.position.set(_*f.x,-_*f.y,0),b.rotation.set(.3*f.a,0,-_*.1*f.a),y.rotation.y=v?-.25:m*(_*g*.42-.25)}),i.tira(fs(6.9,2*f.x+2.75,m),2*f.y+1.75,0)}}}var ka=new G;function Yn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ka.copy(e),ka[i]=0,ka.normalize();let c=.5*a/(a+o),u=1-ka.angleTo(n)/l;return Math.sign(ka[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ha=class n extends bi{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,u=new G(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,v=new G,f=.5/a;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),p[y+0]=Yn(v,c,"z","y",r,i),p[y+1]=1-Yn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[y+0]=1-Yn(v,c,"z","y",r,i),p[y+1]=1-Yn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[y+0]=1-Yn(v,c,"x","z",r,e),p[y+1]=Yn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),p[y+0]=1-Yn(v,c,"x","z",r,e),p[y+1]=1-Yn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),p[y+0]=1-Yn(v,c,"x","y",r,e),p[y+1]=1-Yn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[y+0]=Yn(v,c,"x","y",r,e),p[y+1]=1-Yn(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var xp=n=>{let e=new Di({canvas:n,antialias:!0,alpha:!0}),t=new Ln,i=new Xn(e);return t.environment=i.fromScene(new hs,.03).texture,i.dispose(),[e,t]},gp=(n,e,t)=>{let i=new Ti,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i},z1=(n,e,t,i)=>{let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++){let o=s.getX(a)/e+.5;r.setXY(a,i?1-o:o,s.getY(a)/t+.5)}return n};function xh(n,e,t){let[i,s]=xp(n);s.environmentIntensity=.35,i.shadowMap.enabled=!0,i.shadowMap.type=ii;let r=new Dt(24,1,.1,100),a=1.8,o=t.ch||2.6,l=t.nomes||["b_vip","b_art","b_eq"],c=t.co||[2.75,.95,1.85],u=t.ca||[2.5,-.8,1.1],h=t.rt||1,d=new qn(16777215,2.1);d.position.set(-3,4,7),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),d.shadow.radius=9,d.shadow.normalBias=.02,Object.assign(d.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:22}),s.add(d,new Ns(16777215,1.25));let p=new Pe(new zt(60,60),new wi({opacity:.2,color:0}));p.position.z=-1.1,p.receiveShadow=!0,s.add(p);let g=new Ls,v=(R,H)=>{let L=g.load(R,H);return L.colorSpace=Lt,L.anisotropy=i.capabilities.getMaxAnisotropy(),L},f=new ft({color:13224396,metalness:1,roughness:.24,envMapIntensity:2.6}),m=34,y=.3,b=v(e[t.fita||"lany"]);b.wrapS=ns;let _=[-2.5,0,2.5],E=[4.2,6.1,5.1],A=v(e[t.verso||"b_verso"]),x=l.map((R,H)=>{let L=new Ut,N=new Pe(new rs(gp(a,o,.09),{depth:.035,bevelEnabled:!1,curveSegments:10}),new ft({color:16052716,roughness:.5}));N.position.z=-.035,N.castShadow=!0;let q=(le,Ie)=>{let pe=new Pe(z1(new Ai(gp(a,o,.09),10),a,o),new sn({map:le,roughness:.75,clearcoat:0,envMapIntensity:0,specularIntensity:.25}));return Ie?(pe.rotation.y=Math.PI,pe.position.z=-.037):pe.position.z=.002,pe},te=new Ut;te.add(N,q(v(e[R])),q(A,!0)),te.position.y=-o/2-.2;let $=new Pe(new Ha(.4,.2,.1,4,.035),f),B=new Pe(new ma(.1,.022,10,28),f),K=new Pe(new Ha(.16,.3,.04,3,.015),f);B.position.y=-.15,K.position.set(0,-.27,.03),$.castShadow=!0,L.add(te,$,B,K);let ae=new zt(1,1,m,1),xe=b.clone();xe.repeat.set(1,1);let ie=new Pe(ae,new ft({map:xe,side:Kt,roughness:.8}));return ie.castShadow=!0,ie.frustumCulled=!1,s.add(L,ie),{g:L,c:te,fita:ie,L:E[H],x:_[H],a:0,va:0,y:0,vy:0,at:0,w:Math.sqrt(9.8/E[H])*.72,f:H*1.9}}),S,P,w=1,D=6,O=0;function I(R,H,L,N=1){if(O=N>1?N:0,O){S=R,P=(H-12*(N-1))/N,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(R,H,!1),r.aspect=S/P;let B=2.95/r.aspect/(2*Math.tan(12*Math.PI/180));D=B*Math.tan(12*Math.PI/180),r.position.set(0,0,B),r.updateProjectionMatrix(),x.forEach(K=>{K.x=0,K.L=1.2+Math.max(.5,D*2-o-.2-.62)});return}x.forEach(B=>{B.g.visible=B.fita.visible=!0}),i.setClearColor(0,0),i.setScissorTest(!1),S=R,P=H,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(R,H,!1),r.aspect=R/H;let q=R<H,te=q?6.9:7.8,$=Math.max(te/r.aspect,6.2)/(2*Math.tan(12*Math.PI/180));r.position.set(0,0,$),D=$*Math.tan(12*Math.PI/180),r.updateProjectionMatrix(),x.forEach((B,K)=>{B.x=[-1,0,1][K]*(q?2.2:2.65),B.L=D+(q?[1.6,-2.1,-.1]:[2.25,.45,1.35])[K]*1,B.L=D+1.2-(q?u:c)[K]})}function F(R,H,L){if(x.forEach((N,q)=>{let te=L?0:Math.sin(H*N.w*h+N.f)*(S<P?.03:.062)+Math.sin(H*.37+q)*.012,$=5.2;N.va+=(-$*(N.a-te)-1.1*N.va)*R,N.a+=N.va*R,N.vy+=(-3*(N.y-te*2.6)-1.3*N.vy)*R,N.y+=N.vy*R,N.at+=(N.a-N.at)*Math.min(1,R*3.2);let B=O?0:[0,.16,.08][q],K=Math.max(0,Math.min(1,((O?t.E[q]:t.e)-B)/(1-B))),ae=K*K*K*(K*(K*6-15)+10),xe=(1-ae)*8+t.s*9,ie=N.x,le=D+1.2+xe,Ie=ie+Math.sin(N.a)*N.L,pe=le-Math.cos(N.a)*N.L,Fe=ie+Math.sin(N.at)*N.L*.55,ze=le-Math.cos(N.at)*N.L*.55;{let de=5.4/h,se=Math.floor(H/de),ye=[.56,.44,.53][q],fe=Math.max(0,Math.min(1,(H/de-se-ye)/(.97-ye))),ke=L?0:se+fe*fe*fe*(fe*(fe*6-15)+10);N.gi!==void 0&&(N.vy+=Math.max(-.2,Math.min(.2,(ke-N.gi)*1.5))),N.gi=ke,N.c.rotation.y=((q===1?1:0)+ke)*Math.PI}N.g.position.set(Ie,pe,0),N.g.rotation.set(0,N.y,N.a*1.15);let ne=N.fita.geometry.attributes.position;for(let de=0;de<=m;de++){let se=de/m,ye=1-se,fe=ye*ye*ie+2*ye*se*Fe+se*se*Ie,ke=ye*ye*le+2*ye*se*ze+se*se*pe,Le=2*ye*(Fe-ie)+2*se*(Ie-Fe),Qe=2*ye*(ze-le)+2*se*(pe-ze),Je=Math.hypot(Le,Qe)||1,$e=N.y*se,z=-Qe/Je*Math.cos($e)*.15,yt=Le/Je*Math.cos($e)*.15,Ke=-Math.sin($e)*.15;ne.setXYZ(de,fe+z,ke+yt,Ke),ne.setXYZ(de+m+1,fe-z,ke-yt,-Ke)}ne.needsUpdate=!0,N.fita.geometry.computeVertexNormals(),N.fita.material.map.repeat.x=N.L/13.5}),O){let N=n.getBoundingClientRect();i.setScissorTest(!0),i.setClearColor(15132130,1),x.forEach((q,te)=>{let $=te*(P+12);if(N.top+$>innerHeight||N.top+$+P<0)return;x.forEach(K=>{K.g.visible=K.fita.visible=K===q});let B=n.clientHeight-$-P;i.setViewport(0,B,S,P),i.setScissor(0,B,S,P),i.render(s,r)});return}i.render(s,r)}let k=null,W=R=>{let H=n.getBoundingClientRect();return((R.clientX-H.left)/H.width*2-1)*D*r.aspect};n.addEventListener("pointerdown",R=>{let H=W(R);k=O?x[Math.min(O-1,Math.floor((R.clientY-n.getBoundingClientRect().top)/(P+12)))]:x.reduce((L,N)=>Math.abs(N.x-H)<Math.abs(L.x-H)?N:L),k.px=H,n.setPointerCapture(R.pointerId)}),n.addEventListener("pointermove",R=>{let H=W(R);if(k){let L=H-k.px;k.px=H,k.va+=Math.max(-.4,Math.min(.4,L*.55)),k.vy+=L*2.4}});for(let R of["pointerup","pointercancel"])n.addEventListener(R,()=>{k=null});return{v:t,mede:I,passo:F}}function vp(n,e,t){let[i,s]=xp(n);s.environmentIntensity=.85;let r=new Dt(20,1,.1,100),a=new qn(16777215,1.4);a.position.set(-3,4,6),s.add(a),i.shadowMap.enabled=!0,i.shadowMap.type=Ci,a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=12,a.shadow.blurSamples=25,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});let o=new Pe(new zt(30,30),new wi({opacity:.26,color:0}));o.position.z=-.55,o.receiveShadow=!0,s.add(o);let l=y=>Uint8Array.from(atob(y),b=>b.charCodeAt(0)).buffer,c={aro:new ft({color:5592666,metalness:1,roughness:.32}),botao:new ft({color:5987424,metalness:1,roughness:.3}),moldura:new ft({color:263173,roughness:.3}),corpo:new ft({color:526346,roughness:.5}),antena:new ft({color:3947841,roughness:.5,metalness:.3}),furos:new ft({color:657930}),tras:new ft({color:3816255,roughness:.6,metalness:.4}),ilha:new Dn({color:0})},u=e.map(({n:y,p:b,m:_,i:E})=>{let A=new nn,x=new Int16Array(l(b)),S=new Int8Array(l(_)),P=new Float32Array(x.length);return x.forEach((w,D)=>{P[D]=w/20/500}),A.setAttribute("position",new Xt(P,3)),A.setAttribute("normal",new Xt(Float32Array.from(S,w=>w/127),3)),A.setIndex(new Xt(new Uint16Array(l(E)),1)),[y,A]}),h=731.5/500,d=1583.4/500,p=[0,1].map(y=>{let b=new Ut,_=document.createElement("canvas");_.width=540,_.height=1170;let E=new Wn(_);E.colorSpace=Lt,E.anisotropy=8;for(let[A,x]of u)if(A==="ecra"){let S=x.clone(),P=S.attributes.position,w=new Float32Array(P.count*2);for(let O=0;O<P.count;O++)w[O*2]=P.getX(O)/h+.5,w[O*2+1]=P.getY(O)/d+.5;S.setAttribute("uv",new Xt(w,2));let D=new Pe(S,new Dn({map:E,side:Kt,toneMapped:!1}));D.position.z=.001,b.add(D)}else{let S=new Pe(x,c[A]);if(S.castShadow=A==="aro"||A==="corpo"||A==="tras",A==="ilha"){S.visible=!1,x.computeBoundingBox();let P=x.boundingBox,w=P.max.x-P.min.x,D=P.max.y-P.min.y,O=new Ti,I=D/2;O.absarc(w/2-I,0,I,-Math.PI/2,Math.PI/2),O.absarc(-w/2+I,0,I,Math.PI/2,Math.PI*1.5);let F=new Pe(new Ai(O,24),new Dn({color:0}));F.position.set((P.max.x+P.min.x)/2,(P.max.y+P.min.y)/2,P.max.z+.02),b.add(F)}b.add(S)}return s.add(b),{g:b,c:_.getContext("2d"),t:E}}),g=!1,v=0,f=1,m=1;return{v:t,fones:p,mede(y,b,_=1,E=1){if(v=E>1?E:0,v){f=y,m=(b-12*(E-1))/E,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(y,b,!1),r.aspect=f/m,r.position.set(0,0,2.5/r.aspect/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix();return}p.forEach(A=>{A.g.visible=!0}),i.setClearColor(0,0),i.setScissorTest(!1),g=y/b<.95,i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(y,b,!1),r.aspect=y/b,r.position.set(0,0,_*Math.max(3.75,3.95/r.aspect)/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix()},pinta(y,b){let _=t.e,E=b?0:y;if(p.forEach(({g:A},x)=>{let S=x?1:-1;if(n.style.opacity=Math.min(1,_*1.6),A.position.set(S*(.94-(1-_)*.12),(1-_)*(x?-.35:.35)+Math.sin(E*.5+x*2)*.02,0),A.rotation.set(.02,-S*(.24+Math.sin(E*.42+x)*.07)+(1-_)*S*.5,0),v){let P=t.E[x],w=P*P*P*(P*(P*6-15)+10);A.position.x=0,A.position.y=-(1-w)*.3+Math.sin(E*.5+x*2)*.02,A.rotation.y=-S*(.2+Math.sin(E*.42+x)*.07)-(1-w)*S*.5}}),v){n.style.opacity=1;let A=n.getBoundingClientRect();i.setScissorTest(!0),i.setClearColor(15132130,1),p.forEach(({g:x},S)=>{let P=S*(m+12);if(A.top+P>innerHeight||A.top+P+m<0)return;p.forEach(D=>{D.g.visible=D.g===x});let w=n.clientHeight-P-m;i.setViewport(0,w,f,m),i.setScissor(0,w,f,m),i.render(s,r)});return}i.render(s,r)}}}var k1=n=>`url(data:font/woff2;base64,@@${n}@@) format("woff2")`,ps=(n,e,t="")=>`@font-face{font-family:${n};${t}font-display:block;src:${k1(e)}}`,H1=ps("Titulo","UT")+ps("TituloA","UR")+ps("TituloB","UM")+ps("TituloM","UN")+ps("TituloI","UI")+ps("TituloR","TITULO")+ps("Texto","MS","font-weight:400;")+ps("Texto","MR","font-weight:600;"),lT=typeof document>"u"?H1:([...document.querySelectorAll("style")].map(n=>n.textContent).join("").match(/@font-face\{[^}]*\}/g)||[]).filter(n=>/family:(Titulo|Texto)/.test(n)).join("");var yp=()=>Promise.all(["40px Titulo","40px TituloA","40px TituloB","40px TituloM","40px TituloI","40px TituloR","400 40px Texto","600 40px Texto"].map(n=>document.fonts.load(n,"Aa\xE99\u2019").catch(()=>0)));var An=(n,e="k")=>`<path class="t ${e}" pathLength="1" d="${n}"/>`,mc=(n,e,t,i,s="mk")=>`<rect class="a ${s}" x="${n}" y="${e}" width="${t}" height="${i}"/>`,li=(n,e,t,i="")=>`<text x="${n}" y="${e}" ${i}>${t}</text>`,rn=(n,e,t,i,s,r="k",a=4)=>{let o=n===t,l=a*.45;return An(o?`M${n-l} ${e}h${2*l}M${n-l} ${i}h${2*l}M${n} ${e}V${i}`:`M${n} ${e-l}v${2*l}M${t} ${e-l}v${2*l}M${n} ${e}H${t}`,r)+(s?li(o?n+a*.7:(n+t)/2,o?(e+i)/2+a*.35:e-a*.7,s,o?"":'text-anchor="middle"'):"")},Mp=["M4896.32 107.79 4657.11 287.21C4651.55 291.38 4645.98 302.5 4645.98 309.46V619.6C4645.98 626.55 4651.55 629.33 4657.11 625.16L4896.32 445.75C4901.89 441.58 4907.45 430.45 4907.45 423.5V113.36C4907.45 106.41 4901.89 103.62 4896.32 107.79Z","M5103.55 52.95 4931.1 180.15C4925.54 184.26 4919.97 195.2 4919.97 202.04V569.98C4919.97 576.82 4925.54 579.55 4931.1 575.45L5103.55 448.25C5109.11 444.15 5114.67 433.2 5114.67 426.36V58.42C5114.67 51.59 5109.11 48.85 5103.55 52.95Z","M5377.53 286.22 5138.32 106.81C5132.76 102.64 5127.19 105.43 5127.19 112.37V422.52C5127.19 429.47 5132.76 440.6 5138.32 444.77L5377.53 624.18C5383.1 628.35 5388.66 625.57 5388.66 618.62V308.48C5388.66 301.52 5383.1 290.39 5377.53 286.22Z"],_p=n=>`<g style="stroke-width:calc(var(--s)*2.835)" transform="scale(.352778) translate(-4422.05 -28.35)">${An(n)}</g>`,V1=[14,76.67,139.33,224,286.67,349.33],br={rub:["Rubrique","Utile Display Italic, 13 pt",[14,16.4,31,5],[20]],tit:["Titre","Utile Display, 36 pt",[14,23.6,58,12.4],[34]],sou:["Sous-titre","Utile Display, 17 / 19,5 pt",[14,38.4,41,13.4],[43.5,50.38]],sen:["Sous-titre anglais","Matter Italic, 11 / 13,5 pt",[14,56,33,9.4],[59.5,64.26]],leg:["L\xE9gende","Matter, 8,8 / 12,4 pt",[14,101,26,13],[104,108.37,112.75]],tdr:["Titre page droite","Utile Display, 26 / 28 pt",[371,24.4,35,20],[32,41.88]],ten:["Titre anglais","Matter Italic, 11 pt",[373.5,46,32.5,4.8],[49.5]],cit:["Citation","Utile Display, 17 / 20 pt",[359,121,47,14.4],[126,133.05]],cen:["Citation anglaise","Matter Italic, 9,5 / 13 pt",[383.5,137.8,22.5,9.2],[141,145.58]],ano:["Ann\xE9e","Utile Display, 24 pt",[14,212.2,17,7.8],[219]],mod:["Nom du mod\xE8le","Matter Bold, 8,8 pt",[34.5,215.6,27,4.6],[219]],txt:["Texte courant","Matter, 8,8 / 12,4 pt",[14,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],ten2:["Colonne anglaise","Matter Italic, 8,8 / 12,4 pt",[76.67,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],tps:["Ligne du temps","Utile Display 12 pt, Matter 8 pt",[14,253,182,7.2],[259]],fol:["Folio","Matter, 7 pt",[8,269.4,4,3.4],[272]],mas:["Masque en X","36,9\xB0, pente 3:4",[79,91.3,0,0],[]]},Sp=(n,e,t,i)=>{let[s,r,[a,o,l,c],u]=br[n];if(t[2])return mc(a,o,l,c)+An(u.map(f=>`M${a} ${f}H${a+l}`).join(""),"r")+An(`M${t[0]} ${o}V${t[1]+e*1.5}`)+`<circle class="a p" cx="${t[0]}" cy="${o}" r="${e*.16}"/>`+li(t[0],t[1]-e*.12,s)+li(t[0],t[1]+e*.98,r,'class="v"');let h=t[0]<a+l/2,d=h?a:a+l,p=u.length?o+c/2:o,g=h?t[0]+e*.5:t[0]-e*.5,v=h?Math.min(g+e*1.6,d):Math.max(g-e*1.6,d);return(l?mc(a,o,l,c):"")+(i?"":An(u.map(f=>`M${a} ${f}H${a+l}`).join(""),"r"))+An(`M${d} ${p}L${v} ${t[1]}H${g}`)+`<circle class="a p" cx="${d}" cy="${p}" r="${e*.16}"/>`+li(t[0],t[1]-e*.12,s,h?'text-anchor="end"':"")+li(t[0],t[1]+e*.98,r,`class="v"${h?' text-anchor="end"':""}`)},bp=n=>An("M0 0H420V280H0Z")+An("M210 -4V284","r")+rn(0,-n*2.6,420,-n*2.6,"420","k",n)+rn(0,-n*.9,210,-n*.9,"","r",n)+rn(210,-n*.9,420,-n*.9,"","r",n)+li(105,280+n*1.5,"210",'text-anchor="middle"')+li(315,280+n*1.5,"210",'text-anchor="middle"')+rn(420+n*1.2,0,420+n*1.2,280,"280","k",n),G1=n=>V1.map(e=>mc(e,14,56,252)).join("")+An("M14 0V280M196 0V280M224 0V280M406 0V280")+An("M0 266H420M0 14H420","r")+rn(0,-n*.9,14,-n*.9,"14","k",n)+rn(14,280+n*1.9,70,280+n*1.9,"56","k",n)+rn(76.67,280+n*1.9,132.67,280+n*1.9,"56","k",n)+rn(139.33,280+n*1.9,195.33,280+n*1.9,"56","k",n)+rn(70,-n*.9,76.67,-n*.9,"6,7","k",n)+rn(196,-n*.9,224,-n*.9,"28","k",n)+rn(406,-n*.9,420,-n*.9,"14","k",n),W1=n=>Mp.map(_p).join("")+An("M53.06 134.7L230 2M247 2L369 93.5M79 88V-6M340.9 88V-6M171.22 32V22M175.64 60V22","r")+An("M53.06 134.7H76M65.06 134.7A12 12 0 0 0 62.66 127.5")+li(58,134.7+n*1.25,"36,9\xB0")+rn(171.22,24,175.64,24,"","k",n)+li(171.22-n*.5,24+n*.35,"4,4",'text-anchor="end"')+rn(79,-n*.9,340.9,-n*.9,"262","k",n),q1=[{n:"Format",b:"420 \xD7 280 mm",p:"Une double page. Chaque page mesure 210 \xD7 280.",c:[innerWidth<innerHeight?224:212,138],l:474,h:338,g:bp,t:2.7},{n:"Marges, colonnes, goutti\xE8res",b:"14 / 56 / 6,7 mm",p:"Trois colonnes par page. Le fran\xE7ais et l\u2019anglais avancent c\xF4te \xE0 c\xF4te.",c:[210,141],l:456,h:338,g:G1,t:3.1},{n:"Masque en X",b:"36,9\xB0",p:"Une pente de 3 pour 4, celle du X de GRIDX. 4,4 mm entre les formes, coins arrondis.",c:[212,116],l:366,h:268,g:W1,t:3.4}],pc=(n,e,t,i,s,r,a)=>({n,b:e,p:t,c:i,l:s,h:r,it:a,t:1.7+a.length*.62,g:o=>a.map(([l,...c])=>`<g class="i">${Sp(l,o,c)}</g>`).join("")}),X1=[pc("Page de gauche","13, 36, 17 et 11 pt","Quatre niveaux, un seul d\xE9part \xE0 14 mm du bord. Le titre se lit en premier.",[40,44],176,112,[["rub",-6,18.9],["tit",-6,30.5],["sou",-6,45.1],["sen",-6,60.7]]),pc("Page de droite","26, 17 et 11 pt","Align\xE9e \xE0 droite, elle r\xE9pond \xE0 la page de gauche en miroir.",[380,79],180,160,[["tdr",426,34.4],["ten",426,48.4],["cit",426,128.2],["cen",426,142.4]]),pc("Les r\xE9cits","8,8 / 12,4 pt","Les deux langues partagent les m\xEAmes lignes de base.",[56,232],196,100,[["ano",-6,216.1],["mod",40,205,"v"],["txt",-6,235.6],["ten2",104,205,"v"]]),pc("Rep\xE8res","8,8, 12 et 7 pt","Les petits textes guident sans prendre la parole.",[72,190],250,200,[["leg",-7,107.5],["tps",-7,256.6],["fol",-7,271.1]])],Y1=["rub","tit","sou","sen","leg","mas","ano","txt","tps","fol"],Z1=["tdr","ten","cit","cen","mod","ten2"],J1=["rub","tit","sou","sen","leg","tdr","ten","cit","cen","ano","mod","txt","ten2","tps","fol"].map(n=>{let[e,t,[i,s,r,a],o]=br[n],l=Math.max(58,r*1.35),c=t.lastIndexOf(", ");return{n:e,b:n==="tps"?"12 et 8 pt":t.slice(c>0&&!/^\d/.test(t.slice(c+2))?0:t.search(/\d/)),p:n==="tps"?"Utile Display et Matter":t.slice(0,t.search(/, \d/)),c:[Math.min(420-l/2+8,Math.max(l/2-8,i+r/2)),s+a/2],l,h:10,t:1.55,g:u=>mc(i,s,r,a)+An(o.map(h=>`M${i} ${h+.35}H${i+r}`).join(""),"r")}});function Tp(n,e,t){let i=R=>document.querySelector(R),s=t/e<1,r=i("#plan"),a=i("#fios"),o=n.w/420,l=i("#pagina"),c=1.5;r.style.width=n.w*c+"px",r.style.height=n.h*c+"px";let u=s?{x:t/2,y:e*.36,w:t*.94,h:e*.5}:{x:t*.635,y:e*.5,w:t*.62,h:e*.86},h=s?13:Math.max(14,Math.min(17,t*.0104)),d=s?t*.74/420:Math.min(t*.56/420,e*.68/280),p=12.5/d,g=(R,H)=>{let L=p*3.1,q=R.map($=>{let[,,[,B,,K]]=br[$];return B+K/2}).slice();for(let $=1;$<q.length;$++)q[$]=Math.max(q[$],q[$-1]+L);let te=q.at(-1)-282;if(te>0){q[q.length-1]-=te;for(let $=q.length-2;$>=0;$--)q[$]=Math.min(q[$],q[$+1]-L)}return R.map(($,B)=>`<g class="i">${Sp($,p,[H<0?-p*1.6:420+p*1.6,q[B]],1)}</g>`).join("")},v={mod:[310,215.6,32,4.6],ten2:[349.33,222.8,56,17]},f=()=>{let R={};for(let L in v)R[L]=br[L][2],br[L][2]=v[L];let H=g(Z1,1);for(let L in R)br[L][2]=R[L];return H},m={n:"Anatomie d\u2019une double page",b:"08\u201309",p:"",c:[210,140],l:420,h:280,z:d,vx:t/2,vy:s?u.y:e*.52,t:s?2.6:4.4,fim:1,g:()=>s?bp(13/d):An("M0 0H420V280H0Z")+Mp.map(_p).join("")+g(Y1,-1)+f()+rn(0,-p*1.3,210,-p*1.3,"210","k",p)+rn(210,-p*1.3,420,-p*1.3,"210","k",p)+rn(14,280+p*1.1,70,280+p*1.1,"","k",p)+li(42,280+p*2.4,"56",'text-anchor="middle"')+rn(196,280+p*1.1,224,280+p*1.1,"","k",p)+li(210,280+p*2.4,"14 + 14",'text-anchor="middle"')+""},y=[...q1,...s?J1:X1,m],b=y.map(R=>({x:R.c[0],y:R.c[1],z:R.z||Math.min(u.w/(s&&R.n==="Format"?500:R.l),u.h/R.h,o*4),vx:R.vx||u.x,vy:R.vy||u.y}));a.setAttribute("viewBox","0 0 420 280"),a.innerHTML=y.map((R,H)=>{let L=(R.fim?12.5:h)/b[H].z;return`<g style="--f:${L}px;--s:${(s?.7:R.fim?.9:1.15)/b[H].z}" class="ps">${R.g(L)}</g>`}).join(""),a.querySelectorAll(".ps").forEach(R=>R.querySelectorAll("text").forEach(H=>{H.style.fontSize=R.style.getPropertyValue("--f")}));let _=i("#ns");_.innerHTML=y.map(R=>`<div class="n"><div><h2>${R.n}</h2></div><div><b>${R.b}</b></div><div>${R.p?`<p>${R.p}</p>`:"<i></i>"}</div></div>`).join("");let E={x:210,y:140,z:o,vx:n.x+n.w/2,vy:n.y+n.h/2,cinza:0,cx:0,cy:0},A=[...a.querySelectorAll(".ps")],x=[..._.children],S="power3.inOut",P=gsap.timeline({paused:!0,defaults:{ease:S}});A.forEach(R=>{gsap.set(R,{opacity:0}),gsap.set(R.querySelectorAll(".t"),{attr:{"stroke-dasharray":1,"stroke-dashoffset":1}}),gsap.set(R.querySelectorAll(".a,text"),{opacity:0})}),x.forEach(R=>gsap.set([...R.children].map(H=>H.firstChild),{yPercent:112})),gsap.set(x,{visibility:"hidden"});let w=.1,D=[],O=(R,H,L=.7)=>{let N=R.querySelectorAll(".t"),q=R.querySelectorAll(".a,text");N.length&&P.to(N,{attr:{"stroke-dashoffset":0},duration:L,stagger:{amount:.2}},H),q.length&&P.to(q,{opacity:1,duration:.5,stagger:{amount:.18},ease:"sine.inOut"},H+L*.45)};y.forEach((R,H)=>{let L=A[H],N=[...x[H].children].map(B=>B.firstChild),q=.95,te=L.querySelectorAll(".i"),$=H===y.length-1;P.to(E,{...b[H],cx:s||$?0:1,cy:$?0:1,duration:q},w).set(L,{opacity:1},w+.2),R.n==="Marges, colonnes, goutti\xE8res"&&P.to(E,{cinza:1,duration:.8,ease:"sine.inOut"},w),R.n==="Masque en X"&&P.to(E,{cinza:0,duration:.8,ease:"sine.inOut"},w),te.length?([...L.children].filter(B=>!B.classList.contains("i")).forEach(B=>{let K=B.matches(".t")?[B]:B.querySelectorAll(".t"),ae=B.matches(".a,text")?[B]:B.querySelectorAll(".a,text");K.length&&P.to(K,{attr:{"stroke-dashoffset":0},duration:.9},w+.4),ae.length&&P.to(ae,{opacity:1,duration:.6,ease:"sine.inOut"},w+.9)}),te.forEach((B,K)=>O(B,w+($?.55+K*.08:.6+K*.62)))):O(L,w+.35,.85),$&&!s||(P.set(x[H],{visibility:"inherit"},w+.25),N.forEach((B,K)=>P.to(B,{yPercent:0,duration:.7},w+.28+K*.08))),D.push(w+R.t*.82),w+=R.t,$||P.to(N,{yPercent:-112,duration:.5,stagger:.03},w-.22).to(L,{opacity:0,duration:.35,ease:"sine.inOut"},w-.2).set(x[H],{visibility:"hidden"},w+.35)});let I="",F,k=-1,W=()=>{let R=E.z/o/c,H=`translate(${E.vx-E.x*E.z}px,${E.vy-E.y*E.z}px) scale(${R})`;H!==I&&(I=H,r.style.willChange="transform",clearTimeout(F),F=setTimeout(()=>{r.style.willChange="auto"},180)),r.style.transform=H;let L=E.vx-E.x*E.z,N=E.vy-E.y*E.z,q=((E.cx?t*.285*E.cx:-t)-L)/R,te=((E.cy?(s?70:96)*E.cy:-e)-N)/R;r.style.clipPath=`inset(${te}px -9999px ${s&&E.cy?n.h*c-(e*.635-N)/R:-9999}px ${q}px)`;let $=+E.cinza.toFixed(3);$!==k&&(k=$,l.style.filter=$?`grayscale(${$}) contrast(${1-$*.14}) brightness(${1+$*.04})`:"none")};return P.eventCallback("onUpdate",W),W(),P.set({},{},w),{tl:P,pinta:W,volta:R=>{gsap.to(E,{x:210,y:140,z:o,vx:R.x+R.w/2,vy:R.y+R.h/2,duration:.95,ease:S,onUpdate:W})},fim:w,pts:D}}var Ip={14:{name:"14-inch",w:31.26,d:22.12,h:1.55,baseH:1.09,lidH:.46,lidD:21.4,screenW:30.24,screenH:19.64,chin:1.26,topBezel:.5,notchW:3.2,notchH:.87,padW:12.9,padD:8.1,padFront:.75,padGap:.45,r:1.05,bevel:.13,px:"3024 \xD7 1964",diag:"14.2\u2033",ppi:254,weight:"1.55 kg"},16:{name:"16-inch",w:35.57,d:24.81,h:1.68,baseH:1.18,lidH:.5,lidD:24.05,screenW:34.56,screenH:22.34,chin:1.3,topBezel:.41,notchW:3.2,notchH:.87,padW:16,padD:9.9,padFront:.9,padGap:.55,r:1.15,bevel:.14,px:"3456 \xD7 2234",diag:"16.2\u2033",ppi:254,weight:"2.14 kg"}},Lp={black:{label:"Space Black",body:2829105,rough:.52,pad:2829106,edge:3816003,etch:"#5c5c60"},silver:{label:"Silver",body:12369605,rough:.34,pad:11974847,edge:14474979,etch:"#8b8d92"}},Va=1.9,Ga=.28,Ar=1.9,K1=1.9,vh=.13,j1=.1,vc="#e4e4e7";function wr(n,e,t){t=Math.min(t,n/2,e/2);let i=-n/2,s=-e/2,r=new Ti;return r.moveTo(i+t,s),r.lineTo(i+n-t,s),r.absarc(i+n-t,s+t,t,-Math.PI/2,0,!1),r.lineTo(i+n,s+e-t),r.absarc(i+n-t,s+e-t,t,0,Math.PI/2,!1),r.lineTo(i+t,s+e),r.absarc(i+t,s+e-t,t,Math.PI/2,Math.PI,!1),r.lineTo(i,s+t),r.absarc(i+t,s+t,t,Math.PI,Math.PI*1.5,!1),r}function Ap(n,e,t,i=0,s=0){t=Math.min(t,n/2,e/2);let r=i-n/2,a=s-e/2,o=new Ps;return o.moveTo(r+t,a),o.lineTo(r+n-t,a),o.absarc(r+n-t,a+t,t,-Math.PI/2,0,!1),o.lineTo(r+n,a+e-t),o.absarc(r+n-t,a+e-t,t,0,Math.PI/2,!1),o.lineTo(r+t,a+e),o.absarc(r+t,a+e-t,t,Math.PI/2,Math.PI,!1),o.lineTo(r,a+t),o.absarc(r+t,a+t,t,Math.PI,Math.PI*1.5,!1),o.closePath(),o}function Tr(n,e,t,i,s=.1,r=4,a=30){let o=Math.max(.002,t-s*2),l=new rs(wr(n,e,i),{depth:o,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a,steps:1});return l.rotateX(-Math.PI/2),l.translate(0,-o/2,0),l}function Q1(n,e,t,i,s=16,r=128){let a=wr(n,e,t).getSpacedPoints(r),o=r,l=[0,i,0],c=[];for(let h=1;h<=s;h++){let d=h/s,p=i*(1-d*d);for(let g=0;g<o;g++)l.push(a[g].x*d,p,-a[g].y*d)}for(let h=0;h<o;h++)c.push(0,1+(h+1)%o,1+h);for(let h=1;h<s;h++){let d=1+(h-1)*o,p=1+h*o;for(let g=0;g<o;g++){let v=(g+1)%o;c.push(d+g,d+v,p+g,d+v,p+v,p+g)}}let u=new nn;return u.setAttribute("position",new Rt(l,3)),u.setIndex(c),u.computeVertexNormals(),u}var yh=(n,e,t,i=26)=>{let s=new Ai(wr(n,e,t),i);return s.rotateX(-Math.PI/2),s},gc=(n,e,t,i=26)=>{let s=new Ai(wr(n,e,t),i);return s.rotateX(Math.PI/2),s},wp=(n,e,t,i)=>{let s=new Ai(wr(n,e,t),16);return s.rotateY(i*Math.PI/2),s};var Mh=(n,e)=>{let t=new zt(n,e);return t.rotateX(Math.PI/2),t},Ep=(n,e)=>{let t=new zt(n,e);return t.rotateX(-Math.PI/2),t},$1=(n,e)=>{let t=new zt(n,e);return t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t},Er=(n,e)=>{let t=document.createElement("canvas");return t.width=Math.max(2,Math.round(n)),t.height=Math.max(2,Math.round(e)),t.getContext("2d")};function Cr(n,{srgb:e=!0,aniso:t=8}={}){let i=new Wn(n);return e&&(i.colorSpace=Lt),i.anisotropy=t,i.needsUpdate=!0,i}function Ui(n,e,t,i,s,r){if(r=Math.min(r,i/2,s/2),n.beginPath(),n.roundRect){n.roundRect(e,t,i,s,r);return}n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}var ms=(n,e=500)=>`${e} ${n}px "SF Pro Display","SF Pro Text",-apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif`,eM="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z";function tM(n,e,t,i,s){let r=i/1e3;n.save(),n.translate(e-814*r/2,t-i/2),n.scale(r,r),n.fillStyle=s,n.fill(new Path2D(eM)),n.restore()}function Dp(){let t=Er(1024,512),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#1b1e24"),i.addColorStop(.17,"#2b2f37"),i.addColorStop(.31,"#59606d"),i.addColorStop(.46,"#3b404a"),i.addColorStop(.5,"#23262c"),i.addColorStop(.58,"#101115"),i.addColorStop(1,"#08080a"),t.fillStyle=i,t.fillRect(0,0,1024,512);let s=(a,o,l,c,u,h)=>{t.save(),t.filter=`blur(${h}px)`,t.fillStyle=`rgb(${u},${u},${u})`,Ui(t,a-l/2,o-c/2,l,c,c*.35),t.fill(),t.restore()};s(1024*.2,512*.27,1024*.22,512*.17,255,22),s(1024*.66,512*.3,1024*.17,512*.13,205,20),s(1024*.92,512*.36,1024*.1,512*.09,165,16),s(1024*.45,512*.505,1024*.6,512*.035,150,10);let r=Cr(t.canvas);return r.mapping=Os,r}function nM(n,e,t,i){let r=Er(e*260,t*260),a=r.canvas.width,o=r.canvas.height,l=o*.075;return r.textAlign="center",r.textBaseline="middle",r.font=ms(o*.46,500),r.fillStyle=i,"letterSpacing"in r&&(r.letterSpacing=`${l}px`),r.fillText(n,a/2+l/2,o*.5),Cr(r.canvas)}function iM(n=512){let e=Er(n,n);return tM(e,n/2,n/2,n*.94,"#ffffff"),Cr(e.canvas)}function Cp(n,e){let r=Er(n*230,e*230),a=r.canvas.width,o=r.canvas.height;r.fillStyle="#000",r.fillRect(0,0,a,o),r.save(),Ui(r,.5,.5,a-1,o-1,.26*230),r.clip(),r.fillStyle="#fff";let l=23.23*.866,c=Math.floor((a-6.44*2)/23.23),u=Math.floor((o-6.44*2)/l),h=(a-c*23.23)/2+23.23/2,d=(o-u*l)/2+l/2;for(let p=0;p<=u;p++){let g=d+p*l;if(!(g<6.44||g>o-6.44))for(let v=0;v<=c;v++){let f=h+v*23.23+p%2*23.23*.5;f<6.44||f>a-6.44||(r.beginPath(),r.arc(f,g,6.44,0,Math.PI*2),r.fill())}}return r.restore(),Cr(r.canvas,{srgb:!1,aniso:16})}var xc=null;function sM(){if(xc)return xc;let n=256,e=Er(n,n),t=n/2,i=(o,l)=>{e.fillStyle=l,e.beginPath(),e.arc(t,t,o,0,7),e.fill()},s=e.createRadialGradient(t,t,n*.22,t,t,n*.5);s.addColorStop(0,"rgba(20,22,28,0.95)"),s.addColorStop(1,"rgba(20,22,28,0)"),i(n*.5,s),i(n*.34,"#0b0d12"),e.strokeStyle="rgba(125,138,160,0.28)",e.lineWidth=n*.013,e.beginPath(),e.arc(t,t,n*.332,0,7),e.stroke(),s=e.createRadialGradient(t-n*.07,t-n*.07,n*.02,t,t,n*.27),s.addColorStop(0,"#22314a"),s.addColorStop(.55,"#0a1119"),s.addColorStop(1,"#05070b"),i(n*.27,s),i(n*.125,"#020305");let r=t-n*.1,a=t-n*.115;return s=e.createRadialGradient(r,a,0,r,a,n*.1),s.addColorStop(0,"rgba(195,220,255,0.55)"),s.addColorStop(1,"rgba(195,220,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(r,a,n*.1,0,7),e.fill(),xc=Cr(e.canvas,{aniso:16}),xc}function Rp(n,e,t,i,s){n.save(),n.translate(t,i),n.strokeStyle=vc,n.fillStyle=vc,n.lineWidth=Math.max(1.1,s*.085),n.lineCap="round",n.lineJoin="round";let r=()=>{n.beginPath(),n.moveTo(-s*.42,-s*.13),n.lineTo(-s*.22,-s*.13),n.lineTo(-s*.02,-s*.34),n.lineTo(-s*.02,s*.34),n.lineTo(-s*.22,s*.13),n.lineTo(-s*.42,s*.13),n.closePath(),n.fill()};switch(e){case"bright-lo":case"bright-hi":{let a=e==="bright-hi";n.beginPath(),n.arc(0,0,s*(a?.21:.16),0,7),n.fill();let o=a?.31:.26,l=a?.2:.13;for(let c=0;c<8;c++){let u=c*Math.PI/4;n.beginPath(),n.moveTo(Math.cos(u)*s*o,Math.sin(u)*s*o),n.lineTo(Math.cos(u)*s*(o+l),Math.sin(u)*s*(o+l)),n.stroke()}break}case"mission":{n.lineWidth=s*.075,Ui(n,-s*.44,-s*.32,s*.88,s*.64,s*.1),n.stroke(),Ui(n,-s*.3,-s*.18,s*.24,s*.16,s*.04),n.fill(),Ui(n,s*.06,-s*.18,s*.24,s*.16,s*.04),n.fill(),Ui(n,-s*.12,s*.04,s*.24,s*.16,s*.04),n.fill();break}case"search":{n.lineWidth=s*.1,n.beginPath(),n.arc(-s*.06,-s*.06,s*.28,0,7),n.stroke(),n.beginPath(),n.moveTo(s*.15,s*.15),n.lineTo(s*.4,s*.4),n.stroke();break}case"mic":{Ui(n,-s*.13,-s*.44,s*.26,s*.5,s*.13),n.fill(),n.lineWidth=s*.085,n.beginPath(),n.arc(0,-s*.06,s*.28,0,Math.PI),n.stroke(),n.beginPath(),n.moveTo(0,s*.22),n.lineTo(0,s*.42),n.stroke();break}case"moon":{let a=s*.42;n.beginPath(),n.arc(0,0,a,Math.PI*.32,Math.PI*1.68,!1),n.quadraticCurveTo(a*.3,0,Math.cos(Math.PI*.32)*a,Math.sin(Math.PI*.32)*a),n.closePath(),n.fill();break}case"prev":case"next":{let a=e==="next"?1:-1;for(let o=0;o<2;o++){let l=(-.42+o*.42)*s*a;n.beginPath(),n.moveTo(l,-s*.32),n.lineTo(l+.4*s*a,0),n.lineTo(l,s*.32),n.closePath(),n.fill()}break}case"play":{n.beginPath(),n.moveTo(-s*.44,-s*.32),n.lineTo(-s*.06,0),n.lineTo(-s*.44,s*.32),n.closePath(),n.fill(),Ui(n,s*.1,-s*.32,s*.12,s*.64,s*.05),n.fill(),Ui(n,s*.32,-s*.32,s*.12,s*.64,s*.05),n.fill();break}case"mute":{r(),n.lineWidth=s*.09,n.beginPath(),n.moveTo(s*.14,-s*.18),n.lineTo(s*.44,s*.18),n.stroke(),n.beginPath(),n.moveTo(s*.44,-s*.18),n.lineTo(s*.14,s*.18),n.stroke();break}case"vol-":case"vol+":{r(),n.lineWidth=s*.085;let a=e==="vol+"?3:1;for(let o=1;o<=a;o++)n.beginPath(),n.arc(-s*.02,0,s*(.1+o*.13),-Math.PI*.36,Math.PI*.36),n.stroke();break}case"touchid":{n.lineWidth=s*.085,Ui(n,-s*.4,-s*.4,s*.8,s*.8,s*.24),n.stroke(),n.lineWidth=s*.075;for(let a=1;a<=3;a++)n.beginPath(),n.arc(0,s*.1,s*a*.11,Math.PI*1.12,Math.PI*1.88),n.stroke();break}case"globe":{n.lineWidth=s*.075,n.beginPath(),n.arc(0,0,s*.38,0,7),n.stroke(),n.beginPath(),n.ellipse(0,0,s*.17,s*.38,0,0,7),n.stroke(),n.beginPath(),n.moveTo(-s*.36,-s*.13),n.lineTo(s*.36,-s*.13),n.stroke(),n.beginPath(),n.moveTo(-s*.36,s*.13),n.lineTo(s*.36,s*.13),n.stroke();break}}n.restore()}var wt=(n,e=1)=>({t:"letter",label:n,u:e}),Vt=(n,e,t=1)=>({t:"dual",top:n,bot:e,u:t}),Pp=(n,e=1,t="c")=>({t:"word",word:n,u:e,al:t}),ci=(n,e,t,i,s=null)=>({t:"mod",sym:n,word:e,u:t,al:i,icon:s}),yc=(n,e=1)=>({t:"glyph",glyph:n,u:e}),Zn=(n,e,t=.975)=>({t:"fn",icon:n,fn:e,u:t}),rM=[{h:K1,keys:[Pp("esc",1.45,"l"),Zn("bright-lo","F1"),Zn("bright-hi","F2"),Zn("mission","F3"),Zn("search","F4"),Zn("mic","F5"),Zn("moon","F6"),Zn("prev","F7"),Zn("play","F8"),Zn("next","F9"),Zn("mute","F10"),Zn("vol-","F11"),Zn("vol+","F12"),{t:"touchid",u:1.35}]},{h:Ar,keys:[Vt("~","`"),Vt("!","1"),Vt("@","2"),Vt("#","3"),Vt("$","4"),Vt("%","5"),Vt("^","6"),Vt("&","7"),Vt("*","8"),Vt("(","9"),Vt(")","0"),Vt("_","-"),Vt("+","="),Pp("delete",1.5,"r")]},{h:Ar,keys:[ci("\u21E5","tab",1.5,"l"),wt("Q"),wt("W"),wt("E"),wt("R"),wt("T"),wt("Y"),wt("U"),wt("I"),wt("O"),wt("P"),Vt("{","["),Vt("}","]"),Vt("|","\\")]},{h:Ar,keys:[ci("\u21EA","caps lock",1.75,"l"),wt("A"),wt("S"),wt("D"),wt("F"),wt("G"),wt("H"),wt("J"),wt("K"),wt("L"),Vt(":",";"),Vt('"',"'"),ci("\u21A9","return",1.75,"r")]},{h:Ar,keys:[ci("\u21E7","shift",2.25,"l"),wt("Z"),wt("X"),wt("C"),wt("V"),wt("B"),wt("N"),wt("M"),Vt("<",","),Vt(">","."),Vt("?","/"),ci("\u21E7","shift",2.25,"r")]},{h:Ar,keys:[ci(null,"fn",1,"l","globe"),ci("^","control",1,"l"),ci("\u2325","option",1,"l"),ci("\u2318","command",1.25,"l"),{t:"blank",u:5},ci("\u2318","command",1.25,"r"),ci("\u2325","option",1,"r"),yc("\u25C0"),{t:"arrows",u:1},yc("\u25B6")]}],_h=new Map;function aM(n,e,t){let i=JSON.stringify([n.t,n.label,n.top,n.bot,n.word,n.sym,n.icon,n.fn,n.glyph,n.al,e.toFixed(2),t.toFixed(2)]);if(_h.has(i))return _h.get(i);let s=96,r=Er(e*s,t*s),a=r.canvas.width,o=r.canvas.height;r.fillStyle=vc,r.strokeStyle=vc,r.textBaseline="middle";let l=a*.1+3,c=a-a*.1-3;switch(n.t){case"letter":r.textAlign="center",r.font=ms(o*.3,500),r.fillText(n.label,a/2,o*.53);break;case"dual":r.textAlign="center",r.font=ms(o*.235,500),r.fillText(n.top,a/2,o*.335),r.fillText(n.bot,a/2,o*.695);break;case"word":r.font=ms(o*(n.word.length>4?.185:.205),500),n.al==="l"?(r.textAlign="left",r.fillText(n.word,l,o*.72)):n.al==="r"?(r.textAlign="right",r.fillText(n.word,c,o*.72)):(r.textAlign="center",r.fillText(n.word,a/2,o*.52));break;case"mod":{let h=n.al==="l";r.textAlign=h?"left":"right";let d=h?l:c;n.icon?Rp(r,n.icon,h?l+o*.11:c-o*.11,o*.36,o*.24):n.sym&&(r.font=ms(o*.225,400),r.fillText(n.sym,d,o*.36)),r.font=ms(o*(n.word.length>6?.155:.18),500),r.fillText(n.word,d,o*.73);break}case"glyph":r.textAlign="center",r.font=ms(o*.26,400),r.fillText(n.glyph,a/2,o*.55);break;case"fn":r.textAlign="center",r.font=ms(o*.155,500),r.fillText(n.fn,a/2,o*.235),Rp(r,n.icon,a/2,o*.615,o*.3);break;case"touchid":r.strokeStyle="rgba(255,255,255,0.16)",r.lineWidth=Math.max(1,o*.018),r.beginPath(),r.arc(a/2,o*.52,o*.24,0,Math.PI*2),r.stroke();break;default:break}let u=Cr(r.canvas,{aniso:16});return _h.set(i,u),u}var Sh={screenTex:null,logoTex:null};function Np(n,e){let t=new Ut,i={},s=oe=>new sn({color:oe,metalness:.58,roughness:e.rough,envMapIntensity:1.15,clearcoat:.12,clearcoatRoughness:.45,reflectivity:.6});i.body=s(e.body),i.edge=new sn({color:e.edge,metalness:.9,roughness:.2,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.05});let r=[i.body,i.edge];i.dark=new ft({color:789518,metalness:.35,roughness:.62}),i.void=new ft({color:328966,metalness:.2,roughness:.85}),i.bezel=new Dn({color:460553,toneMapped:!1}),i.key=new sn({color:855312,metalness:.02,roughness:.7,clearcoat:.06,clearcoatRoughness:.6,envMapIntensity:.5}),i.pad=new sn({color:e.pad,metalness:.35,roughness:.15,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.35,reflectivity:.6}),i.rubber=new ft({color:1315862,metalness:0,roughness:.92}),i.trim=new sn({color:1250070,metalness:.3,roughness:.62,envMapIntensity:.55,clearcoat:.35,clearcoatRoughness:.4});let a=n.baseH,o=6*Ar,l=n.d/2-n.padFront-n.padD/2,c=14.5*Va+.55,u=o+.45,h=l-n.padD/2-n.padGap-u/2,d=h-o/2,p=n.padW+.09,g=n.padD+.09,v=a-j1,f=wr(n.w,n.d,n.r);f.holes.push(Ap(c,u,.34,0,-h)),f.holes.push(Ap(p,g,.58,0,-l));let m=n.baseH-n.bevel*2,y=new rs(f,{depth:m,bevelEnabled:!0,bevelSize:n.bevel,bevelThickness:n.bevel,bevelSegments:4,curveSegments:30,steps:1});y.rotateX(-Math.PI/2),y.translate(0,-m/2,0);let b=new Pe(y,r);b.position.y=n.baseH/2,b.castShadow=!0,b.receiveShadow=!0,t.add(b);let _=new Pe(yh(c+.25,u+.25,.4),i.dark);_.position.set(0,v,h),_.receiveShadow=!0,t.add(_);let E=new Pe(yh(p+.25,g+.25,.6),i.void);E.position.set(0,a-.13,l),t.add(E);for(let[oe,J,j,me]of[[c+.25,u+.25,.4,h],[p+.25,g+.25,.6,l]]){let Te=new Pe(gc(oe,J,j),i.body);Te.position.set(0,n.bevel+.02,me),t.add(Te)}let A=.3,x=-.01,S=new Pe(Tr(n.w-.03,n.d-.03,A,n.r-.015,.075,4,30),r);S.position.y=x+A/2,S.castShadow=!0,t.add(S);let P=new Pe(Q1(n.w-.21,n.d-.21,n.r-.1,-.055),new sn({color:e.body,metalness:.58,roughness:e.rough+.04,envMapIntensity:.7,side:Kt}));P.position.y=x-.004,t.add(P);let w=Tr(1.25,1.25,.16,.625,.055,4,36);for(let oe of[-1,1])for(let J of[-1,1]){let j=new Pe(w.clone(),i.rubber);j.position.set(oe*(n.w/2-2.2),x-.08,J*(n.d/2-1.7)),t.add(j)}let D=new Map,O=(oe,J)=>{let j=oe.toFixed(3)+"x"+J.toFixed(3);return D.has(j)||D.set(j,Tr(oe,J,vh,.16,.035,3,12)),D.get(j)},I=(oe,J,j,me,Te)=>{let U=new Pe(O(me,Te),i.key);if(U.position.set(J,v+.008+vh/2,j),t.add(U),oe.t==="blank")return;let ee=new Pe(Ep(me,Te),new ft({map:aM(oe,me,Te),transparent:!0,roughness:.85,metalness:0,depthWrite:!1,opacity:.95}));ee.position.set(J,v+.008+vh+.004,j),t.add(ee)},F=d;for(let oe of rM){let J=oe.h-Ga,j=F+oe.h/2,me=-(14.5*Va)/2;for(let Te of oe.keys){let U=Te.u*Va-Ga,ee=me+Te.u*Va/2;if(Te.t==="arrows"){let ue=(J-Ga)/2;I(yc("\u25B2"),ee,j-(ue+Ga)/2,U,ue),I(yc("\u25BC"),ee,j+(ue+Ga)/2,U,ue)}else I(Te,ee,j,U,J);me+=Te.u*Va}F+=oe.h}let k=new Pe(yh(n.padW,n.padD,.55),i.pad);k.position.set(0,a-.012,l),t.add(k);let W=1.18,R=u-.5,H=c/2+(n.w/2-n.bevel-c/2)/2,L=Cp(W,R),N=new ft({color:526346,alphaMap:L,transparent:!0,roughness:.95,metalness:0,envMapIntensity:.25,depthWrite:!1});for(let oe of[-1,1]){let J=new Pe(Ep(W,R),N);J.position.set(oe*H,a+.004,h),t.add(J)}let q=new ft({color:0,metalness:0,roughness:1,envMapIntensity:0}),te=new ft({color:e.body,metalness:.25,roughness:.3,envMapIntensity:1.8}),$=a*.5,B=(oe,J,j,me,Te)=>{let U=new Pe(wp(j+.09,me+.09,Te+.045,oe),te);U.position.set(oe*(n.w/2+.004),$,J),t.add(U);let ee=new Pe(wp(j,me,Te,oe),q);ee.position.set(oe*(n.w/2+.008),$,J),t.add(ee)},K=n.w/31.26;B(-1,-6.6*K,.92,.34,.16),B(-1,-4.3*K,.94,.3,.14),B(-1,-2.1*K,.94,.3,.14),B(-1,3.9*K,.44,.44,.22),B(1,-5.9*K,2.7,.3,.13),B(1,-3.1*K,1.62,.5,.16),B(1,-.6*K,.94,.3,.14);let ae=.53,xe=.623,ie=new oa(ae,ae,n.w*.235,48,1,!0,Math.PI-xe,xe*2);ie.rotateZ(Math.PI/2);let le=new Pe(ie,new sn({color:e.edge,metalness:.9,roughness:.24,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.06,side:It}));le.position.set(0,a-.47,n.d/2-.1+ae),t.add(le);let Ie=n.d/2-n.lidD,pe=new Ut;pe.position.set(0,a,Ie),t.add(pe);let Fe=n.bevel*.55,ze=new Pe(Tr(n.w,n.lidD,n.lidH,n.r,Fe,4,30),r);ze.position.set(0,n.lidH/2,n.lidD/2),ze.castShadow=!0,ze.receiveShadow=!0,pe.add(ze);let ne=new Pe(gc(n.w-.22,n.lidD-.22,n.r-.11),i.bezel);ne.position.set(0,-.008,n.lidD/2),pe.add(ne);let de=n.chin+n.screenH/2;i.screen=new Dn({color:394759,toneMapped:!1}),i.screenOff=new sn({color:526604,metalness:.2,roughness:.09,clearcoat:1,envMapIntensity:1.4});let se=new Pe(Mh(n.screenW,n.screenH),i.screen);se.position.set(0,-.022,de),pe.add(se),i._screenMesh=se;let ye=new Pe(gc(n.w-.22,n.lidD-.22,n.r-.11),new sn({color:16777215,metalness:0,roughness:.045,transparent:!0,opacity:.055,envMapIntensity:1.9,depthWrite:!1}));ye.position.set(0,-.052,n.lidD/2),pe.add(ye);let fe=n.topBezel*.88,ke=n.notchH+fe,Le=new Pe(gc(n.notchW,ke,.16),i.bezel);Le.position.set(0,-.034,n.chin+n.screenH-n.notchH/2+fe/2),pe.add(Le);let Qe=new Pe(Mh(.52,.52),new Dn({map:sM(),transparent:!0,depthWrite:!1,toneMapped:!1}));Qe.position.set(0,-.042,n.chin+n.screenH-n.notchH*.5),pe.add(Qe);let Je=n.w*.09,$e=Je*.19,z=new Pe(Mh(Je,$e),new Dn({map:nM("MacBook Pro",Je,$e,e.etch),transparent:!0,depthWrite:!1,toneMapped:!1}));z.position.set(0,-.03,n.chin*.5),pe.add(z),Sh.logoTex||(Sh.logoTex=iM());let yt=n.w*.108,Ke=new Pe($1(yt*.814,yt),new sn({map:Sh.logoTex,transparent:!0,depthWrite:!1,color:789519,metalness:1,roughness:.05,envMapIntensity:.85,clearcoat:1,clearcoatRoughness:.02}));Ke.position.set(0,n.lidH+.004,n.lidD/2),pe.add(Ke);let ut=new Ds(10339583,55,34,2);ut.position.set(0,-3.2,de),pe.add(ut),i._spill=ut;let ge=Ie+n.d/2,mt=(Ie-n.d/2)/2+.03,Oe=n.w-2*n.r,He=3.2,C=a+n.lidH/2,M=new Pe(Tr(Oe-He*2,ge,n.lidH,.16,.05,3,16),i.trim);M.position.set(0,C,mt),M.castShadow=!0,t.add(M);for(let oe of[-1,1]){let J=new Pe(Tr(He,ge,n.lidH,.2,.06,3,16),r);J.position.set(oe*(Oe-He)/2,C,mt),J.castShadow=!0,t.add(J)}let X=5.4,ce=.19,re=Cp(X,ce),Me=new ft({color:0,alphaMap:re,transparent:!0,roughness:1,metalness:0,envMapIntensity:0,depthWrite:!1});for(let oe of[-1,1]){let J=new Pe(new zt(X,ce).rotateY(Math.PI),Me);J.position.set(oe*7.7,C,mt-ge/2-.004),t.add(J)}return t.userData={mats:i,lid:pe,sp:n},t}var oM=n=>Math.max(0,Math.min(1,n)),bh=(n,e,t)=>n+(e-n)*t;var kt=Ip[14],fT=kt.d/2-kt.lidD,Wa=kt.screenW/kt.screenH,Up=kt.notchH/kt.screenW,Fp=(n,e,t)=>{let i=n/kt.screenW,s=.52*i*(1-t),r=kt.notchW*i/2,a=kt.notchH*i*(1-t),o=Math.min(.17*i,a/2.01),l=Math.min(.1*i,a/2.01),c=n/2;return t>=1?"none":`path("M0 ${s}Q0 0 ${s} 0H${c-r-l}Q${c-r} 0 ${c-r} ${l}V${a-o}Q${c-r} ${a} ${c-r+o} ${a}H${c+r-o}Q${c+r} ${a} ${c+r} ${a-o}V${l}Q${c+r} 0 ${c+r+l} 0H${n-s}Q${n} 0 ${n} ${s}V${e}H0Z")`};function Op(n){let e=new Di({canvas:n,antialias:!0,alpha:!0});e.toneMapping=_a,e.toneMappingExposure=1.25,e.shadowMap.enabled=!0,e.shadowMap.type=vl;let t=new Ln,i=new Xn(e),s=Dp();t.environment=i.fromEquirectangular(s).texture,s.dispose(),i.dispose();let r=(I,F,k,W,R)=>{let H=new qn(I,F);return H.position.set(k,W,R),t.add(H),H},a=r(16777215,3,16,30,18);r(12571903,.95,-30,3.5,8),r(16777215,.55,30,3,-3),r(16777215,2,-6,9,-26),r(16777215,.42,6,6,30),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{near:1,far:140,left:-32,right:32,top:32,bottom:-32}),a.shadow.bias=-6e-4,a.shadow.normalBias=.02;let o=Np(kt,{...Lp.black,etch:"#b4b4ba"}),{lid:l,mats:c}=o.userData;t.add(o);let u=c._spill;u.color.set(16767416);let h=new Dt(28,1,3,400),d=new G,p=new bn,g=new bn,v=new _t,f=1,m=1,y=[1,1],b=(I,F,k=new G(0,1,0))=>new bn().setFromRotationMatrix(v.lookAt(I,F,k)),_=-.022,E=kt.screenW/2,A=kt.chin,x=kt.chin+kt.screenH,S=()=>{let I=[];for(let F of[-1,1]){for(let k of[-.2,kt.baseH])for(let W of[-1,1])I.push(new G(F*kt.w/2,k,W*kt.d/2));for(let k of[0,kt.lidD])I.push(l.localToWorld(new G(F*kt.w/2,0,k)),l.localToWorld(new G(F*kt.w/2,kt.lidH,k)))}return I},P=new G,w=new G,D=new G;function O(I,F,k){P.set(Math.sin(I)*Math.cos(F),Math.sin(F),Math.cos(I)*Math.cos(F)),w.set(Math.cos(I),0,-Math.sin(I)),D.crossVectors(P,w);let W=Math.tan(h.fov*Math.PI/360),R=W*h.aspect*(1-k),H=W*(1-k),L=S().map(B=>[B.dot(w),B.dot(D),B.dot(P)]),N=40,q=0,te=0;for(let B=0;B<14;B++){let K=-1e9,ae=1e9,xe=-1e9,ie=1e9;for(let[le,Ie,pe]of L)K=Math.max(K,(le-q)/(N-pe)),ae=Math.min(ae,(le-q)/(N-pe)),xe=Math.max(xe,(Ie-te)/(N-pe)),ie=Math.min(ie,(Ie-te)/(N-pe));q+=(K+ae)/2*N,te+=(xe+ie)/2*N,N*=bh(1,Math.max((K-ae)/2/R,(xe-ie)/2/H),.85)}let $=w.clone().multiplyScalar(q).addScaledVector(D,te);return{alvo:$,p:$.clone().addScaledVector(P,N)}}return{mede(I,F,k,W){f=I,m=F,y=[k,W],e.setPixelRatio(Math.min(devicePixelRatio||1,I<800?2:1.75)),e.setSize(I,F,!1),h.aspect=I/F,h.updateProjectionMatrix()},pinta({a:I,c:F,z:k}){l.rotation.x=-I*1.885,u.intensity=oM((I-.45)*2)*40,o.updateMatrixWorld(!0);let W=Math.tan(h.fov*Math.PI/360),R=O(bh(-.62,-.14,F),bh(.62,.2,F),f<m?.1:.26),H=l.localToWorld(new G(0,_,(A+x)/2)),L=new G(0,-1,0).transformDirection(l.matrixWorld),N=new G(0,0,1).transformDirection(l.matrixWorld),q=kt.screenH*m/y[1],te=H.clone().addScaledVector(L,q/2/W);return p.copy(b(R.p,R.alvo)),g.copy(b(te,H,N)),h.position.lerpVectors(R.p,te,k),h.quaternion.slerpQuaternions(p,g,k),h.updateMatrixWorld(),e.render(t,h),[[-E,x],[E,x],[E,A],[-E,A]].map(([$,B])=>(d.set($,_,B),l.localToWorld(d).project(h),[(d.x+1)/2*f,(1-d.y)/2*m]))}}}var Bp=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function zp(n,{movel:e,aoPronto:t}){let i=document.createElement("canvas"),s=i.getContext("2d"),r=Array(104),a={pronta:!1,t:0},o=null,l=1,c=1,u=!1,h="",d=null,p=-1;n.prepend(i);let g=f=>o?.contentWindow?.postMessage({arena:1,...f},"*"),v=f=>new Promise(m=>{let y=new Image;y.onload=()=>{r[f]=y,h="",m()},y.onerror=m,y.src=`img/arena/${e?"m":"d"}${String(f).padStart(3,"0")}.webp`});return a.sequencia=async()=>{if(u)return;u=!0;let f=[];for(let m of[16,4,2,1])for(let y=0;y<104;y+=m)f.includes(y)||f.push(y);for(let m=0;m<f.length;m+=4){if(a.pronta&&m>32)return;await Promise.all(f.slice(m,m+4).map(v))}},a.cena=()=>{o||e||(o=document.createElement("iframe"),o.title="GRIDX Arena en 3D",o.tabIndex=-1,o.src="arena/index.html?film",o.style.opacity=0,n.insertBefore(o,i.nextSibling))},addEventListener("message",f=>{!o||f.source!==o.contentWindow||f.data!=="arena:pronta"||(a.pronta=!0,p=-1,t?.())}),a.mede=(f,m)=>{l=f,c=m;let y=Math.min(1.5,devicePixelRatio||1);i.width=l*y,i.height=c*y,h=""},a.pinta=f=>{if(a.t=f,o&&(o.style.opacity=a.pronta?1:0),a.pronta){Math.abs(f-p)>.001&&(p=f,g({t:f}));return}let m=Bp(f/.3,0,103),y=Math.floor(m),b=y+1;for(;y>0&&!r[y];)y--;for(;b<103&&!r[b];)b++;if(!r[y])return;let _=r[b]?Bp((m-y)/(b-y)):0,E=y+":"+_.toFixed(2);if(E===h)return;h=E;let A=(x,S)=>{let P=Math.max(i.width/x.naturalWidth,i.height/x.naturalHeight),w=x.naturalWidth*P,D=x.naturalHeight*P;s.globalAlpha=S,s.drawImage(x,(i.width-w)/2,(i.height-D)/2,w,D)};A(r[y],1),_>.02&&A(r[b],_),s.globalAlpha=1},a.viva=f=>{f!==d&&(d=f,g({ve:f?1:0}))},a.larga=()=>{o&&(o.remove(),o=null,a.pronta=!1,h="",u=!1,a.sequencia())},a.livre=f=>a.pronta?(o.style.pointerEvents=f?"auto":"none",g({livre:f?1:0,t:a.t}),f&&o.focus(),!0):!1,a}var wn=n=>document.querySelector(n),Pr=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),qa=(n,e,t)=>n+(e-n)*t,Rr=n=>(n=Pr(n),n*n*n*(n*(n*6-15)+10)),lM="power3.inOut";function Hp(n){let e=null,t=null,i,s,r,a,o=matchMedia("(pointer:coarse)").matches,l=31,c=5.4,u=5.4,h=9.4,d=7.7,p=12.6,g=17.5;wn("#gx nav svg").innerHTML=wn("#let").innerHTML+[".xa",".xb"].map(m=>`<path d="${wn(m).getAttribute("d")}"/>`).join("");function v(){let m={m:0,a:0,c:0,z:0,y:0,q:0,e:0,t:0,f:0},y=wn("#gx"),b=y.querySelector("nav"),_=y.querySelector(".pag"),E=wn("#ar3"),A=y.querySelector(".n1"),x=A.querySelector("canvas"),S=Math.max(s,r*Wa),P=S/Wa,w=a?s:s*.94,D=a?12:Math.max(12,w/100),O=(ae,xe)=>y.style.setProperty(ae,xe);y.classList.toggle("mb",a),O("--gf",D+"px"),O("--gc",w+"px"),O("--gh",P+"px"),O("--hb",Math.max(0,(P-r)/2)+"px"),O("--gl",a?w*.5+"px":Math.min(w*.22,r*.37)+"px"),y.style.width=S+"px",y.style.height=P+"px",v.f||(v.f=Oa(Ba.FACH),y.querySelector(".fo").append(v.f.el)),v.f.enq(S,P,1),t||=zp(E,{movel:a||o,aoPronto:()=>{i=!0}}),t.mede(s,r),e?.mede(s,r,S,P);let I=A.offsetTop+A.offsetParent.offsetTop*(A.offsetParent===_?0:1),F=A.offsetHeight,k=A.offsetWidth,W=A.offsetLeft+(A.offsetParent===_?0:A.offsetParent.offsetLeft),R=Math.min(I+(r-P)/2-(r-F)/2-D*2.4,_.scrollHeight-P),H=(r-P)/2,L={x:W+(s-S)/2,y:I-R+H,w:k,h:F},N=A.querySelector("em"),q=y.querySelector(".hx em"),te=y.querySelector(".hx"),$=gsap.timeline({paused:!0,defaults:{ease:lM}}).to(m,{m:1,duration:1.15},0).to(m,{a:1,duration:2.3},.5).to(m,{c:1,duration:2.9,ease:"sine.inOut"},.4).to(m,{z:1,duration:2.2},3.1).to(m,{y:1,duration:2.2,ease:"sine.inOut"},u+.1).to(m,{q:1,duration:.5,ease:"sine.inOut"},d+.02).to(m,{e:1,duration:1.35},8.1).to(m,{t:c,duration:p-9,ease:"sine.inOut"},9).to(m,{t:l,duration:g,ease:"sine.inOut"},p).to(m,{f:1,duration:1.9,ease:"none"},p+g+.7),B=a?0:206,K=[{l:u,x:a||o?"Touchez ici":"Cliquez ici",p:()=>{let ae=q.offsetParent===te?te:y.querySelector(".he");return[te.offsetLeft+(ae===te?q.offsetLeft:0)+(s-S)/2+q.offsetWidth/2,te.offsetTop+(ae===te?q.offsetTop:0)+H+q.offsetHeight/2,q.offsetWidth,q.offsetHeight]}},{l:d,x:a||o?"Touchez ici":"Cliquez ici",p:()=>[L.x+N.offsetLeft+N.offsetWidth/2,L.y+N.offsetTop+N.offsetHeight/2,N.offsetWidth,N.offsetHeight]},{l:p,x:a||o?"Touchez votre place":"Cliquez sur votre place",p:()=>a?[s*.885,r*.43]:[s*.822,(r-B)*.685]}];return{id:"c-arena",nome:"GRIDX Arena",dur:p+g+2.8,pontos:K,tl:$,pinta:(ae,xe)=>{let ie=m.e>=1,le=m.z>=1;if(wn("#mac").style.visibility=le?"hidden":"inherit",y.style.visibility=ie||m.a<.3||!e&&!le?"hidden":"inherit",!le&&e){let se=e.pinta(m);gh(y,S,P,se),y.style.filter=m.a<1?`brightness(${Rr((m.a-.32)/.5)})`:"none",y.style.clipPath=Fp(S,P,Rr((m.z-.72)/.28))}else le&&(y.style.filter=y.style.clipPath="none",y.style.transform=`translate(${(s-S)/2}px,${H}px)`);_.style.transform=`translate3d(0,${-m.y*R}px,0)`;{let se=b.style,ye=1-Rr((m.z-.72)/.28),fe=Up*S*ye+Math.max(0,-H)*m.z;Math.abs(fe-(b.d??-1))>.2&&(b.d=fe,se.paddingTop=fe+"px",se.height=`calc(4.2em + ${fe}px)`)}if(q.style.transform=`scale(${1+kp(ae,u,xe)*.085})`,N.style.transform=`scale(${1+kp(ae,d,xe)*.085})`,E.style.visibility=m.q>0?"inherit":"hidden",m.q>0){E.style.opacity=Rr((m.q-.35)/.65);let se=m.e;E.style.clipPath=ie?"none":`inset(${qa(L.y,0,se)}px ${qa(s-L.x-L.w,0,se)}px ${qa(r-L.y-L.h,0,se)}px ${qa(L.x,0,se)}px round ${3*(1-se)}px)`,t.pinta(m.t)}wn("#top").classList.toggle("some",m.z>.35),t.viva(ae>7.2&&ae<p+g+2);let Ie=wn("#entra").style,pe=Rr(m.f),Fe=wn("#tel1"),ze=Math.min(r*.74,s*1.45),ne=ze*.487;Ie.visibility=m.f>.9?"inherit":"hidden",Ie.opacity=Pr((m.f-.9)*10);let de=m.t>27.4?2:m.t>20.8?1:0;wn("#pas").style.opacity=Pr((m.t-c)/1.2)*(1-Pr(m.f*3)),[...wn("#pas").children].forEach((se,ye)=>se.classList.toggle("ok",ye<=de)),m.f>0&&(E.style.opacity=1-Rr(m.f*1.5)*.94),Fe.style.visibility=m.f>0?"inherit":"hidden",Fe.style.width=ne+"px",Fe.style.height=ze+"px",Fe.style.transform=`translate(${s/2-ne/2}px,${r/2-ze/2+(1-pe)*r*.95}px)`,Fe.firstElementChild.style.transform=`translateY(${-(1-pe)*r*.95}px) scale(${qa(1.18,1,pe)})`,Fe.firstElementChild.style.opacity=Pr(m.f*5),wn("#tfi").style.opacity=Pr((m.f-.8)*5)},vivo(ae,xe,ie,le){if(window.MOTOR&&ae<5.8+0&&le%2&&v.f.pinta(xe+2,le%4>>1),window.MOTOR&&ae>5.6&&ae<9.4&&le%2){let Ie=x.getContext("2d");Ie.setTransform(900/1080,0,0,900/1080,0,0),NOSI.pinta(Ie,"nq",(xe+5)%NOSI.T)}}}}let f={cap:null,get pronto(){return!!e},get pontos(){return f.cap.pontos},tempo:(m,y)=>Math.max(.1,y-m),mede(m,y,b){s=m,r=y,a=b,f.cap?.tl.kill(),f.cap=v(),e&&f.medeMac()},medeMac(){let m=Math.max(s,r*Wa);e.mede(s,r,m,m/Wa)},poeMac(){e=Op(wn("#mac")),f.medeMac()},pede(){f.f||(f.f=1,t.sequencia(),setTimeout(t.cena,1500))},pinta(m,y,b,_){let E=f.cap;E.tl.time(m),E.pinta(m,y),E.vivo(m,y,b,_)},dorme(){t?.viva(!1),wn("#top").classList.remove("some")},larga(){t?.viva(!1),t?.larga()}};return f}var kp=(n,e,t)=>{if(Math.abs(n-e)>.01)return 0;let i=t%1.7/1.7;return i<.62?Math.sin(i/.62*Math.PI)**2:0};var Th={911:{cap:"c-gal",nome:"The Shape of Speed",heroi:0,lado:0,P:[{k:"g-fa",onde:"En fa\xE7ade",n:"\xC9cran d\u2019angle",m:"1920 \xD7 1320 px",s:"Boucle anim\xE9e, 23 s",f:"g-fa",tipo:"sitio",de:"FACH9",seg:10,abre:1,alt:"L\u2019animation 911 sur l\u2019\xE9cran d\u2019angle de la fa\xE7ade GRIDX"},{k:"g-ex",onde:"En fa\xE7ade",n:"\xC9cran ext\xE9rieur",m:"1080 \xD7 1920 px",s:"Boucle anim\xE9e, 23 s",f:"g-ex",tipo:"sitio",de:"EXT9",seg:9,alt:"L\u2019animation 911 sur l\u2019\xE9cran vertical ext\xE9rieur"},{k:"g-mu",onde:"Dans GRIDX",n:"\xC9crans verticaux",m:"1080 \xD7 1920 px",s:"Quatre boucles anim\xE9es",f:"g-mu",tipo:"sitio",de:"MURO",seg:10,pan:[.13,.62],alt:"Quatre \xE9crans anim\xE9s de l\u2019exposition 911 dans la galerie GRIDX"},{k:"g-le",onde:"Dans GRIDX",n:"\xC9cran int\xE9rieur",m:"2160 \xD7 1080 px",s:"Boucle anim\xE9e, 23 s",f:"g-le",tipo:"sitio",de:"LED9",seg:9,abre:1,pan:[.4,.52],alt:"L\u2019animation 911 sur le grand \xE9cran int\xE9rieur"},{k:"g-an",onde:"Dans GRIDX",n:"Banni\xE8res et mobile",m:"1000 \xD7 3000 mm",s:"Toile polyester, 210 g/m\xB2",f:"g-an",tipo:"foto",im:"clara911",y:[.17,.1],alt:"Suspensions de l\u2019exposition 911 sous la verri\xE8re de GRIDX"},{k:"g-ga",onde:"Dans GRIDX",n:"Mur imprim\xE9",m:"12,40 \xD7 2,55 m",s:"Vinyle adh\xE9sif mat",f:"g-ga",tipo:"foto",im:"mur911",y:[.4,.46],pan:[.2,.82],alt:"Mur imprim\xE9 et panneau sur pied de l\u2019exposition 911"},{k:"g-ph",onde:"Sur les r\xE9seaux",n:"Publications et reels",m:"1080 \xD7 1920 px",s:"Boucles anim\xE9es",f:"g-mu",tipo:"palco",q:"tel",seg:9,alt:"Deux t\xE9l\xE9phones avec les publications anim\xE9es de l\u2019exposition 911"},{k:"g-co",onde:"Dans les mains",n:"Invitation-billet",m:"210 \xD7 105 mm",s:"Non couch\xE9, 350 g/m\xB2",f:"g-co",tipo:"palco",q:"bi9",seg:12,alt:"L\u2019invitation 911 : le recto, le verso, puis la souche qui se d\xE9tache"},{k:"g-af",onde:"Dans les mains",n:"Affiches",m:"500 \xD7 700 mm",s:"Couch\xE9 mat, 200 g/m\xB2",f:"g-af",tipo:"plano",im:["pecas/g_ah","aff911"],alt:"Les deux affiches de l\u2019exposition 911"},{k:"g-ac",onde:"Dans les mains",n:"Badges",m:"90 \xD7 135 mm",s:"Carte PVC mate, 0,76 mm",f:"g-ac",tipo:"plano",im:["pecas/g_b_corea","badge911","pecas/g_b_verso"],alt:"Badges de l\u2019exposition, deux rectos et un verso"}]},nosi:{cap:"c-nosi",nome:"NOSI, Sunset Sessions",heroi:10,lado:1,P:[{k:"n-cr",onde:"Dans les mains",n:"Badges et tours de cou",m:"90 \xD7 130 mm",s:"Carte PVC mate",f:"n2",tipo:"palco",q:"cr",seg:10,alt:"Trois badges NOSI suspendus \xE0 leur lanyard : VIP, artiste et \xE9quipe"},{k:"n-pu",onde:"Dans les mains",n:"Bracelets",m:"250 \xD7 25 mm",s:"Tyvek, 75 g/m\xB2",f:"n-pu",tipo:"palco",q:"pul",seg:8,alt:"Les bracelets VIP et public s\u2019enroulent et tournent"},{k:"n-ti",onde:"Dans les mains",n:"Billet mobile",m:"1080 \xD7 1920 px",s:"Code \xE0 scanner",f:"n-ti",tipo:"plano",im:["ticket"],alt:"Billet num\xE9rique NOSI"},{k:"n-af",onde:"Dans les mains",n:"Affiches",m:"700 \xD7 500 mm",s:"Couch\xE9 mat, 200 g/m\xB2",f:"n-af",tipo:"plano",im:["affh","pecas/n_av"],alt:"Les deux affiches NOSI"},{k:"n-ph",onde:"Sur les r\xE9seaux",n:"Publications et reels",m:"1080 \xD7 1920 px",s:"Boucles anim\xE9es",f:"n-ph",tipo:"palco",q:"tel",seg:9,alt:"Deux t\xE9l\xE9phones avec les publications anim\xE9es de NOSI"},{k:"n-le",onde:"Dans GRIDX",n:"\xC9cran int\xE9rieur",m:"2160 \xD7 1080 px",s:"Boucle anim\xE9e",f:"n7",tipo:"sitio",de:"LED",seg:10,abre:1,pan:[.4,.52],alt:"L\u2019animation NOSI sur le grand \xE9cran int\xE9rieur"},{k:"n-an",onde:"Dans GRIDX",n:"Banni\xE8res",m:"1000 \xD7 3000 mm",s:"Toile polyester, 210 g/m\xB2",f:"n4",tipo:"foto",im:"galeria",y:[.1,.2],pan:[.25,.62],alt:"Banni\xE8res NOSI suspendues dans la galerie GRIDX"},{k:"n-li",onde:"Dans GRIDX",n:"Ascenseurs",m:"1080 \xD7 1920 px",s:"Boucles anim\xE9es",f:"n7",tipo:"sitio",de:"LIFT",seg:9,pan:[.22,.74],alt:"L\u2019animation NOSI sur les \xE9crans des ascenseurs"},{k:"n-mu",onde:"Dans GRIDX",n:"Mur imprim\xE9",m:"12,40 \xD7 2,55 m",s:"Vinyle adh\xE9sif mat",f:"n5",tipo:"foto",im:"mur",y:[.4,.46],pan:[.22,.8],alt:"Mur imprim\xE9 NOSI et panneau sur pied"},{k:"n-mx",onde:"Dans GRIDX",n:"Mur des losanges",m:"Deux losanges",s:"Vinyle adh\xE9sif mat",f:"n5",tipo:"foto",im:"murx",y:[.3,.4],pan:[.3,.7],alt:"NOSI imprim\xE9 dans les deux losanges du mur bleu de GRIDX"},{k:"n-fa",onde:"En fa\xE7ade",n:"\xC9cran d\u2019angle",m:"1920 \xD7 1320 px",s:"Boucle anim\xE9e",f:"n7",tipo:"sitio",de:"FACH",seg:10,abre:1,alt:"L\u2019animation NOSI sur l\u2019\xE9cran d\u2019angle de la fa\xE7ade GRIDX"}]}};var En=(n,e,t,i,s,r,a)=>({L:[["Format",n],["Support",e],["Impression",t],["Finition",i],["Tirage propos\xE9",s],["Calcul",r],["Pourquoi",a]],n:"Papier, impression et tirage sont propos\xE9s. Rien n\u2019a \xE9t\xE9 produit."}),Jn=(n,e,t,i="Format du fichier anim\xE9.")=>({L:[["Format",n],["Dur\xE9e",e+", en boucle, sans son"],["Couleur","RVB"],["Fichier","Une version par format, recompos\xE9e"],["Pourquoi",t]],n:i}),Ah="Film PVC polym\xE8re mat, 70 \xB5m",Mc="Toile polyester 210 g/m\xB2, ignifug\xE9e M1",cM={mag:En("210 \xD7 280 mm, 20 pages","Couch\xE9 mat, 150 g/m\xB2. Couverture 250 g/m\xB2","Offset, quadri recto verso","Piqu\xE9 \xE0 cheval, deux agrafes. Couverture pellicul\xE9e mate","3 000 exemplaires","22 enseignes \xD7 100, plus 800 pour l\u2019accueil et l\u2019h\xF4tel (hypoth\xE8se)","L\u2019offset garde la finesse des photos et la m\xEAme couleur du premier au dernier exemplaire."),"g-fa":Jn("1920 \xD7 1320 px, deux faces","23 s","Se lit depuis la route : peu de mots, gestes lents."),"g-ex":Jn("1080 \xD7 1920 px","23 s","Le format vertical suit le visiteur qui marche vers l\u2019entr\xE9e."),"g-le":Jn("2160 \xD7 1080 px","23 s","Le format large laisse passer la voiture d\u2019un losange \xE0 l\u2019autre."),"g-pk":Jn("1080 \xD7 1920 px","24,4 s","On arrive en voiture : la coupe d\u2019une 911 accueille celle du visiteur."),"n-pk":Jn("1080 \xD7 1920 px","18 s","Le soleil s\u2019ouvre sur la sc\xE8ne : la soir\xE9e commence d\xE8s le parking."),"n-cl":En("Mobile 2800 \xD7 2000 mm et 2 \xD7 1000 \xD7 3000 mm",Mc+". Mobile en carton alv\xE9olaire, 16 mm","Sublimation. Mobile en UV \xE0 plat, recto verso","Jonc alu haut et bas, c\xE2bles acier au plafond","1 mobile et 2 banni\xE8res","Une pi\xE8ce par point d\u2019accroche sous la verri\xE8re","Le soleil flotte entre les deux losanges : c\u2019est l\u2019affiche, en volume."),"g-mu":Jn("4 \xD7 1080 \xD7 1920 px","23 s","Quatre \xE9crans lus en marchant : une ann\xE9e par \xE9cran, puis les dates."),"g-ph":Jn("1080 \xD7 1920 et 1080 \xD7 1080 px","23 s","Le m\xEAme mouvement que sur la fa\xE7ade, recadr\xE9 pour le t\xE9l\xE9phone.","Publications propos\xE9es pour le compte de GRIDX."),"g-co":En("210 \xD7 105 mm","Non couch\xE9 blanc, 350 g/m\xB2","Num\xE9rique, quadri recto verso, num\xE9ro du billet","Souche perfor\xE9e. En option, logo marqu\xE9 \xE0 l\u2019argent \xE0 chaud","350 exemplaires","300 invit\xE9s au vernissage (hypoth\xE8se), plus 50 de r\xE9serve","Sous 500 exemplaires, le num\xE9rique \xE9vite les plaques. Le non couch\xE9 se sent en main."),"g-af":En("500 \xD7 700 et 700 \xD7 500 mm","Couch\xE9 mat, 200 g/m\xB2","Num\xE9rique grand format, quadri","Coupe au format, cadre clic-clac noir","80 exemplaires, 40 par format","20 emplacements \xD7 2 formats \xD7 2 poses en 13 semaines (hypoth\xE8se)","Le mat \xE9vite les reflets, et l\u2019affiche est chang\xE9e \xE0 mi-parcours."),"g-ac":En("90 \xD7 135 mm","Carte PVC mate, 0,76 mm. Ruban polyester","Num\xE9rique, donn\xE9es variables, recto verso","Coins arrondis, fente oblongue, mousqueton m\xE9tal","40 exemplaires","25 personnes d\u2019\xE9quipe et 10 partenaires (hypoth\xE8se), plus 5 de r\xE9serve","Chaque nom change : le num\xE9rique le permet sans frais de plaque."),"g-an":En("2 \xD7 1000 \xD7 3000 mm et mobile 3000 \xD7 2400 mm",Mc+". Mobile en carton alv\xE9olaire, 16 mm","Sublimation. Mobile en UV \xE0 plat, recto verso","Jonc alu haut et bas, c\xE2bles acier au plafond","2 banni\xE8res et 1 mobile","Une pi\xE8ce par point d\u2019accroche sous la verri\xE8re","Le textile tombe droit et ne brille pas. Le carton reste l\xE9ger au-dessus du public."),"g-su":En("4 \xD7 1000 \xD7 1700 mm",Mc,"Sublimation, quadri","Jonc alu haut et bas, c\xE2bles acier au plafond","4 pi\xE8ces","Une par ann\xE9e, 1963, 1993 et 2018, plus une pour les dates","La galerie devient une chronologie que l\u2019on traverse en marchant."),"g-ga":En("12,40 \xD7 2,55 m et 2,67 \xD7 2,55 m",Ah,"Latex, quadri, en l\xE9s de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose pour les 13 semaines","Le film reste stable et la lamination prot\xE8ge du passage. Cotes estim\xE9es d\u2019apr\xE8s photo."),"n-fa":Jn("1920 \xD7 1320 px, deux faces","18 s","Le soleil tourne l\u2019angle du b\xE2timent : on le suit depuis la route."),"n-le":Jn("2160 \xD7 1080 px","18 s","Le format large donne de la place au coucher du soleil."),"n-mi":Jn("4 \xD7 1080 \xD7 1920 px","15,6 s","Le soleil saute d\u2019un \xE9cran \xE0 l\u2019autre : quatre \xE9crans, un seul mouvement."),"n-li":Jn("1080 \xD7 1920 px","18 s","Une boucle courte, le temps d\u2019attendre l\u2019ascenseur."),"n-ph":Jn("1080 \xD7 1920 et 1080 \xD7 1350 px","18 s","Le m\xEAme soleil que sur la fa\xE7ade, recadr\xE9 pour le t\xE9l\xE9phone.","Publications propos\xE9es pour le compte de GRIDX."),"n-cr":En("90 \xD7 130 mm, ruban 900 \xD7 20 mm","Carte PVC mate, 0,76 mm. Ruban polyester satin","Num\xE9rique, donn\xE9es variables. Ruban en sublimation","Mousqueton m\xE9tal et fermoir de s\xE9curit\xE9","190 exemplaires, quatre acc\xE8s","58 VIP, 12 artistes, 60 \xE9quipe, 40 invit\xE9s et 20 de r\xE9serve (hypoth\xE8se)","La couleur du bandeau dit l\u2019acc\xE8s de loin, avant le nom."),"n-pu":En("250 \xD7 25 mm","Tyvek, 75 g/m\xB2","Num\xE9rique, quadri, num\xE9rotation continue","Fermeture adh\xE9sive inviolable, pr\xE9d\xE9coup\xE9e","3 800 exemplaires, dont 80 VIP","3 600 entr\xE9es, dont 58 VIP (hypoth\xE8se), plus 5 % de r\xE9serve environ","R\xE9siste \xE0 l\u2019eau et se d\xE9truit si on l\u2019enl\xE8ve : un bracelet, une personne."),"n-ti":{L:[["Format","1080 \xD7 1920 px"],["Support","\xC9cran de t\xE9l\xE9phone"],["Couleur","RVB, fond sombre"],["Tirage propos\xE9","Aucun : 3 600 billets num\xE9riques"],["Calcul","Un billet par entr\xE9e (hypoth\xE8se)"],["Pourquoi","Rien \xE0 imprimer : le papier reste pour ce que l\u2019on garde."]],n:"Code factice, non valable pour l\u2019acc\xE8s."},"n-af":En("700 \xD7 500 et 500 \xD7 700 mm","Couch\xE9 mat, 200 g/m\xB2","Num\xE9rique grand format, quadri","Coupe au format, cadre clic-clac noir","120 exemplaires, 60 par format","30 emplacements \xD7 2 formats, plus une s\xE9rie de r\xE9serve (hypoth\xE8se)","Court tirage : le num\xE9rique \xE9vite la gravure des plaques."),"n-an":En("950 \xD7 1700 et 1000 \xD7 3000 mm",Mc,"Sublimation, quadri","Jonc alu haut et bas, c\xE2bles acier au plafond","3 pi\xE8ces","Une par visuel, une par point d\u2019accroche","Le textile est l\xE9ger, tombe droit et ne brille pas sous les projecteurs."),"n-mu":En("12,40 \xD7 2,55 m et 2,67 \xD7 2,55 m",Ah,"Latex, quadri, en l\xE9s de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose, retir\xE9e apr\xE8s la soir\xE9e","Le film se pose et se retire sans ab\xEEmer le mur. Cotes estim\xE9es d\u2019apr\xE8s photo."),"n-mx":En("Deux losanges, \xE0 la mesure du mur",Ah+", d\xE9coup\xE9 \xE0 la forme","Latex, quadri","Lamination mate, pose \xE0 sec","1 pose","Un seul mur \xE9quip\xE9 de cette forme","La forme du X existe d\xE9j\xE0 sur le mur : l\u2019affiche l\u2019habite.")},_c=(n,e)=>{let t=cM[e]||{L:[["Format",n.m],["Support",n.s]],n:""};return`<button type="button" class="ma" aria-expanded="false" aria-label="Infos techniques, ${n.n}"><span>Infos techniques</span><i></i></button><div class="fi" inert role="group" aria-label="Infos techniques, ${n.n}"><p class="ft">${n.n}<button type="button" class="fx" aria-label="Fermer"></button></p><dl>${[...n.onde?[["Emplacement",n.onde]]:[],...t.L].map(([i,s])=>`<div><dt>${i}</dt><dd>${s}</dd></div>`).join("")}</dl>${t.n?`<p class="fn">${t.n}</p>`:""}</div>`};var Vp=()=>"data:image/webp;base64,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";var ct=(n,e="",t="")=>`<path class="${e}" d="${n}" ${t}/>`,Bn=(n,e,t,i="",s="")=>`<circle class="${i}" cx="${n}" cy="${e}" r="${t}" ${s}/>`,uM="M4 21 15.5 12.4V30.4L4 39Z",hM="M18.2 18 29.8 9.3V31.3L18.2 40Z",dM="M32.5 12.4 44 21V39L32.5 30.4Z",bc=[["Exposition",ct(uM,"sobe")+ct(hM,"desce")+ct(dM,"sobe d2")],["Visite guid\xE9e",ct("M6 41H20V27H34V13","traco")+Bn(6,41,2.4,"cheio")+ct("M34 5 42 11V17L34 23 26 17V11Z","pulsa")+Bn(6,41,2.6,"cheio anda")],["Dates",ct("M6 10H42V42H6ZM6 19H42M15 5V13M33 5V13")+ct("M10 26.5 16 22V30.5L10 35Z","cheio dia")+Bn(24,28,.8,"cheio")+Bn(35,28,.8,"cheio")+Bn(24,36,.8,"cheio")+Bn(35,36,.8,"cheio")],["Horaires",Bn(24,24,19)+ct("M24 24V11","gira")+ct("M24 24V16","gira lento")+Bn(24,24,1.4,"cheio")+ct("M24 5V8M43 24H40M24 43V40M5 24H8")],["Lieu",`<g class="poisa">${ct("M24 37 11 21.5V13L24 4 37 13V21.5Z")}${ct("M20 17 28 11V18L20 24Z","cheio")}</g>`+ct("M13 39.5 5 43.5H43L35 39.5")],["Invitation",ct("M4 13H31V36H4Z")+ct("M9 29V24L15 19.5V24.5ZM17 29H26","")+`<g class="solta">${ct("M34 13H44V36H34Z")}${ct("M37 20H41M37 24H41")}</g>`],["Photographie",`<g class="aperta">${ct("M4 15V7H12M36 7H44V15M44 33V41H36M12 41H4V33")}</g>`+Bn(24,24,9)+ct("M20 25.5V20.5L28 15.8V27.5L20 32Z","cheio obt",'transform="translate(0 0)"')],["La 911",ct("M10 32.5H5C3.4 32.5 3.2 30 3.5 27.6 4 24.4 7 23.6 10.5 22.4 15 18.4 19.6 15.6 25 15.6 30.4 15.6 33.4 18.6 36.6 22 41 22.7 44.6 24.4 44.8 28.6 44.9 31 44.4 32.5 42.6 32.5H40.4M18.6 32.5H31.6","desenha",'pathLength="1"')+`<g class="roda">${Bn(14.3,32.5,4.2)}${ct("M14.3 28.3V36.7M10.1 32.5H18.5")}</g><g class="roda">${Bn(36,32.5,4.2)}${ct("M36 28.3V36.7M31.8 32.5H40.2")}</g>`],["Catalogue",ct("M24 12V41M24 12 5 7V36L24 41 43 36V7Z")+ct("M24 12 43 7V36L24 41","vira")+ct("M10 15 19 17.4M10 21 19 23.4")],["Accessibilit\xE9",`<g class="rola">${Bn(20,7,3.4,"cheio")}${ct("M20 14V27H31L36.5 38.5H41M20 19.5H29")}${ct("M15.4 22.6A10.6 10.6 0 1 0 30 36.4","")}</g>`+ct("M5 45H43")]],Sc="url(#so)",Xa="url(#es)",ui=(n,e="",t=Sc)=>ct(n,e,`fill="${t}"`),Yi=(n,e,t,i="",s=Sc)=>Bn(n,e,t,i,`fill="${s}"`),gs="#17181C",Tc=[["Billet",`<g class="balanca">${ui("M8 11H40A4 4 0 0 1 44 15V20A4 4 0 0 0 44 28V33A4 4 0 0 1 40 37H8A4 4 0 0 1 4 33V28A4 4 0 0 0 4 20V15A4 4 0 0 1 8 11Z")}${ct("M30 14V34","trac",`stroke="${gs}" stroke-width="2" stroke-dasharray="2.5 3" fill="none"`)}${Yi(17,24,6,"pulsa",gs)}</g>`],["Bracelet",`<g class="balanca">${ct("M24 11C34 11 43 15 43 21V29C43 35 34 39 24 39S5 35 5 29V21C5 15 14 11 24 11Z","",`fill="${Sc}"`)}<ellipse cx="24" cy="20" rx="14.5" ry="5.2" fill="${gs}"/>${Yi(24,32,3.6,"pulsa",gs)}</g>`],["Sc\xE8ne",ui("M4 9 13 15V25L4 31Z","abreE")+ui("M44 9 35 15V25L44 31Z","abreD")+Yi(24,20,8.5,"pulsa",Xa)+ui("M5 36H43A2 2 0 0 1 45 38V40A2 2 0 0 1 43 42H5A2 2 0 0 1 3 40V38A2 2 0 0 1 5 36Z")],["DJ",`<g class="gira">${Yi(21,25,18)}${ct("M21 12A13 13 0 0 1 34 25","",`fill="none" stroke="${gs}" stroke-width="2.2" stroke-linecap="round"`)}${Yi(21,25,5,"",gs)}</g>`+ct("M42 6V22L33 30","braco",'fill="none" stroke="#FFD9A8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"')],["Coucher du soleil",`<g clip-path="url(#hz)">${Yi(24,24,14,"poe",Xa)}</g>`+ui("M5 32H43A2 2 0 0 1 43 36H5A2 2 0 0 1 5 32Z")+ui("M13 39.5H35A1.7 1.7 0 0 1 35 43H13A1.7 1.7 0 0 1 13 39.5Z","onda")],["Loge VIP",Yi(24,16,9,"pulsa",Xa)+ui("M6 22H14A3 3 0 0 1 17 25V29H31V25A3 3 0 0 1 34 22H42A3 3 0 0 1 45 25V36A3 3 0 0 1 42 39H6A3 3 0 0 1 3 36V25A3 3 0 0 1 6 22Z")+ui("M9 40H14V44H9ZM34 40H39V44H34Z")],["Bar",ct("M10 8H38L34.5 40A3.5 3.5 0 0 1 31 43H17A3.5 3.5 0 0 1 13.5 40Z","",'fill="#FFD9A8" fill-opacity=".28"')+`<g clip-path="url(#cp)">${ui("M0 18Q12 14 24 18T48 18 72 18V48H0Z","liq")}</g>`+Yi(37,9,7,"balanca",Xa)],["Horaires",Yi(24,24,20)+ct("M24 24V10","gira",`stroke="${gs}" stroke-width="3.2" stroke-linecap="round"`)+ct("M24 24V16","gira lento",`stroke="${gs}" stroke-width="3.2" stroke-linecap="round"`)],["Acc\xE8s",ui("M7 5H27A3 3 0 0 1 30 8V15H25V10H12V38H25V33H30V40A3 3 0 0 1 27 43H7A3 3 0 0 1 4 40V8A3 3 0 0 1 7 5Z")+ui("M17 21H34V14L45 24 34 34V27H17Z","entra",Xa)],["Line-up",[[5,1],[13.5,2],[22,3],[30.5,4],[39,5]].map(([n,e])=>`<rect class="eq e${e}" x="${n}" y="6" width="5.6" height="36" rx="2.8" fill="${Sc}"/>`).join("")]],Ya=(n,e=!0)=>n.map(([t,i],s)=>`<li style="--i:${s}"><svg viewBox="0 0 48 48" ${e?'aria-hidden="true"':`role="img" aria-label="${t}"`}>${i}</svg>${e?`<span>${t}</span>`:""}</li>`).join(""),wh='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="so" gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="40" y2="46"><stop stop-color="#FFC079"/><stop offset=".5" stop-color="#F58A46"/><stop offset="1" stop-color="#E8433C"/></linearGradient><linearGradient id="es" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="24" y2="38"><stop stop-color="#FFD9A8"/><stop offset="1" stop-color="#F1703F"/></linearGradient><clipPath id="hz"><path d="M0 0H48V30H0Z"/></clipPath><clipPath id="cp"><path d="M12 12H36L33 39A2 2 0 0 1 31 41H17A2 2 0 0 1 15 39Z"/></clipPath></defs></svg>';var Ot=(n,e)=>`${n} \xD7 ${e} mm`,hi=(...n)=>["Format","Tirage propos\xE9","Support","Impression","Finition","Pourquoi"].map((e,t)=>[e,n[t]]);var Gp=n=>hi("500 \xD7 700 et 700 \xD7 500 mm",n,"Couch\xE9 mat, 200 g/m\xB2","Num\xE9rique grand format, quadri","Coupe au format, cadre clic-clac noir viss\xE9 au mur","Court tirage : le num\xE9rique \xE9vite la gravure des plaques. Le mat \xE9vite les reflets."),Wp=(n,e)=>hi(n,e,"Toile polyester 210 g/m\xB2, ignifug\xE9e M1","Sublimation, quadri","Fourreaux et jonc alu haut et bas, c\xE2bles acier au plafond","Le textile est l\xE9ger, tombe droit et ne brille pas sous les projecteurs."),qp=hi("12,40 \xD7 2,55 m et 2,67 \xD7 2,55 m, cotes estim\xE9es d\u2019apr\xE8s photo","1 pose par mur","Film PVC polym\xE8re mat, 70 \xB5m","Latex, quadri, en l\xE9s de 1,30 m","Lamination mate apr\xE8s s\xE9chage, raccords de 10 mm","Le polym\xE8re reste stable dans le temps et la lamination prot\xE8ge du passage."),Xp=n=>hi("A4 paysage, "+Ot(297,210),n,"PVC expans\xE9 blanc, 3 mm","UV \xE0 plat, quadri","Lamination mate, gliss\xE9 dans le tr\xE9pied noir","Rigide et l\xE9ger : le panneau se change \xE0 la main, sans outil."),Ac={id:"911",nome:"The Shape of Speed",sub:"Galleria 610, exposition",G:[["Invitation-billet",5,hi(Ot(210,105),"350 exemplaires","Non couch\xE9 blanc, 350 g/m\xB2","Num\xE9rique, quadri recto verso, num\xE9ro du billet","Souche perfor\xE9e. En option, logo marqu\xE9 \xE0 l\u2019argent \xE0 chaud","Sous 500 exemplaires, le num\xE9rique \xE9vite les plaques. Le non couch\xE9 se sent en main."),[["g_ir","Recto"],["g_iv","Verso"]]],["Affiches",6,Gp("80 exemplaires, 40 par format"),[["g_ah",Ot(700,500)],["g_av",Ot(500,700)]]],["Badges",1,hi(Ot(90,135),"40 exemplaires","Carte PVC mate, 0,76 mm","Num\xE9rique, donn\xE9es variables, recto verso","Coins arrondis, fente oblongue pour le tour de cou","Chaque nom change : le num\xE9rique le permet sans frais de plaque."),[["g_b_van_woensel","Recto"],["g_b_corea","Recto"],["g_b_endres","Recto"],["g_b_quitin","Recto"],["g_b_rippinger","Recto"],["g_b_sanchez","Recto"],["g_b_poncin","Recto"],["g_b_verso","Verso"]]],["Banni\xE8res",0,Wp("1000 \xD7 1700 et 1000 \xD7 3000 mm","6 pi\xE8ces, une par visuel"),[["g_k0",Ot(1e3,1700)],["g_k1",Ot(1e3,1700)],["g_k2",Ot(1e3,1700)],["g_k3",Ot(1e3,1700)],["g_k4",Ot(1e3,3e3)],["g_k5",Ot(1e3,3e3)]]],["Mobile",0,hi(Ot(3e3,2400),"1 pi\xE8ce","Carton alv\xE9olaire, 16 mm","UV \xE0 plat, quadri recto verso","D\xE9coupe \xE0 la forme, c\xE2bles acier au plafond","Rigide et tr\xE8s l\xE9ger, donc simple \xE0 suspendre sous la verri\xE8re."),[["g_mo","Trois losanges, "+Ot(3e3,2400)]]],["Murs",4,qp,[["g_mp","Mur principal, 12,40 \xD7 2,55 m"],["g_ml","Mur lat\xE9ral, 2,67 \xD7 2,55 m"]]],["Panneau sur pied",1,Xp("4 exemplaires"),[["g_tr",Ot(297,210)]]]],M:[["9:interior","Galerie, 2160 \xD7 1080 px",1],["9:vertical","Entr\xE9e, 1080 \xD7 1920 px"],["9:horizontal","\xC9cran large, 1920 \xD7 1080 px",1],["9:quadrado","Publication, 1080 \xD7 1080 px"],["9:mupi1","\xC9cran 1 sur 4",1],["9:mupi2","\xC9cran 2 sur 4"],["9:mupi3","\xC9cran 3 sur 4"],["9:mupi4","\xC9cran 4 sur 4"],["9:quina","Fa\xE7ade d\u2019angle, 1920 \xD7 1320 px",1],["9:tA_quina","Losanges, fa\xE7ade d\u2019angle"],["9:tB_quina","Coupe, fa\xE7ade d\u2019angle"],["9:tA_interior","Losanges, galerie",1],["9:tA_vertical","Losanges, vertical"],["9:tB_interior","Coupe, galerie",1],["9:tB_vertical","Coupe, vertical"],["9:tA_horizontal","Losanges, \xE9cran large",1],["9:tB_horizontal","Coupe, \xE9cran large"]],MF:[["Pi\xE8ces","17 boucles, trois sc\xE9narios"],["Dur\xE9e","22 \xE0 24,4 s, sans son"],["Couleur","RVB"],["Principe","Une composition par format, jamais un recadrage"],["Pourquoi","Un \xE9cran se lit en passant : gestes lents, peu de mots."]]},wc={id:"nosi",nome:"NOSI, Sunset Sessions",sub:"GRIDX Arena, \xE9v\xE9nement",G:[["Affiches",2,Gp("120 exemplaires, 60 par format"),[["n_ah",Ot(700,500)],["n_av",Ot(500,700)]]],["Billet mobile",0,[["Format","1080 \xD7 1920 px"],["Support","\xC9cran de t\xE9l\xE9phone"],["Couleur","RVB, fond sombre"],["Usage","Code \xE0 scanner \xE0 l\u2019entr\xE9e"],["Pourquoi","Rien \xE0 imprimer : le papier reste pour ce que l\u2019on garde."]],[["n_bi","1080 \xD7 1920 px"]]],["Badges et tours de cou",8,hi("90 \xD7 130 mm et 900 \xD7 20 mm","190 exemplaires, quatre acc\xE8s","Carte PVC mate, 0,76 mm. Ruban polyester satin","Num\xE9rique, donn\xE9es variables. Ruban en sublimation","Mousqueton m\xE9tal et fermoir de s\xE9curit\xE9","La couleur du bandeau dit l\u2019acc\xE8s de loin, avant le nom."),[["n_c_vip","VIP"],["n_c_artista","Artiste"],["n_c_equipa","\xC9quipe"],["n_c_convidado","Invit\xE9"],["n_c_verso","Verso"],["n_la","Tour de cou, "+Ot(900,20)]]],["Bracelets",1,hi(Ot(250,25),"3 800 exemplaires, dont 80 VIP","Tyvek, 75 g/m\xB2","Num\xE9rique, quadri, num\xE9rotation continue","Fermeture adh\xE9sive inviolable, pr\xE9d\xE9coup\xE9e","R\xE9siste \xE0 l\u2019eau et se d\xE9truit si on l\u2019enl\xE8ve : un bracelet, une personne."),[["n_pv","VIP"],["n_pp","Public"]]],["Banni\xE8res",4,Wp("950 \xD7 1700 et 1000 \xD7 3000 mm","3 pi\xE8ces, une par visuel"),[["n_k0",Ot(950,1700)],["n_k1",Ot(1e3,3e3)],["n_k2",Ot(1e3,3e3)]]],["Murs",5,qp,[["n_pa","Mur principal, 12,40 \xD7 2,55 m"],["n_pl","Mur lat\xE9ral, 2,67 \xD7 2,55 m"],["n_px","Mur du X, dans la galerie"]]],["Panneau sur pied",7,Xp("4 exemplaires"),[["n_tr",Ot(297,210)]]],["Mobile",5,hi("Trois formes, "+Ot(2800,2e3),"1 pi\xE8ce","Carton alv\xE9olaire, 16 mm","UV \xE0 plat, quadri recto verso","D\xE9coupe \xE0 la forme, c\xE2bles acier au plafond","Le soleil flotte entre les deux losanges : c\u2019est l\u2019affiche, en volume."),[["n_mo","Losanges et soleil"]]],["\xC9crans de sc\xE8ne",9,[["Format","Trois \xE9crans, une seule image"],["Couleur","RVB"],["Fichier","Au pixel des \xE9crans de l\u2019Arena"],["Emplacement","Derri\xE8re la sc\xE8ne"],["Pourquoi","Le X de GRIDX encadre le DJ, vu du fond de la salle."]],[["n_ef","Visuel d\u2019ouverture"],["n_ex","Losanges, pendant le concert"]]],["GRIDX Arena",2,[["Format","Sc\xE8ne 3D en temps r\xE9el"],["Support","Navigateur, ordinateur et t\xE9l\xE9phone"],["Parcours","Visite guid\xE9e, puis libre"],["Interaction","Choix des loges"]],[["n_ar","Vue g\xE9n\xE9rale"]],1]],M:[["n:interior","Galerie, 2160 \xD7 1080 px",1],["n:feed","Publication, 1080 \xD7 1350 px"],["v:horizontal","Sur sc\xE8ne, \xE9cran large",1],["v:vertical","Sur sc\xE8ne, vertical"],["n:vertical","Entr\xE9e, 1080 \xD7 1920 px",1],["m:0","\xC9cran 1 sur 4"],["m:1","\xC9cran 2 sur 4"],["m:2","\xC9cran 3 sur 4"],["m:3","\xC9cran 4 sur 4"],["n:quina","Fa\xE7ade d\u2019angle, 1920 \xD7 1320 px",1],["n:horizontal","\xC9cran large, 1920 \xD7 1080 px"]],MF:[["Pi\xE8ces","11 boucles, trois sc\xE9narios"],["Dur\xE9e","15,6 \xE0 18 s, sans son"],["Couleur","RVB"],["Principe","Le m\xEAme soleil, recompos\xE9 pour chaque format"],["Pourquoi","Un soleil qui se couche se comprend sans lire."]]},TT=["GRIDX Magazine, num\xE9ro 06",8,[...hi("210 \xD7 280 mm, 20 pages","3 000 exemplaires","Couch\xE9 mat, 150 g/m\xB2. Couverture 250 g/m\xB2","Offset, quadri recto verso","Piqu\xE9 \xE0 cheval, deux agrafes. Couverture pellicul\xE9e mate","L\u2019offset tient la finesse des photos et la m\xEAme couleur du premier au dernier exemplaire."),["Typographie","Utile Display et Matter"]]];var Za={g_ah:[992,709],g_av:[750,1050],g_b_corea:[432,648],g_b_endres:[432,648],g_b_poncin:[432,648],g_b_quitin:[432,648],g_b_rippinger:[432,648],g_b_sanchez:[432,648],g_b_van_woensel:[432,648],g_b_verso:[432,648],g_ea:[1e3,688],g_eh:[1e3,563],g_ei:[1e3,500],g_ev:[560,996],g_k0:[560,952],g_k1:[560,952],g_k2:[560,952],g_k3:[560,952],g_k4:[420,1260],g_k5:[420,1260],g_m0:[560,996],g_m1:[560,996],g_m2:[560,996],g_m3:[560,996],g_m4:[560,996],g_m5:[560,996],g_ml:[732,699],g_mo:[1e3,800],g_mp:[1984,408],g_tr:[882,624],n_ah:[1e3,714],n_av:[760,1064],n_bi:[560,996],n_c_artista:[460,664],n_c_convidado:[460,664],n_c_equipa:[460,664],n_c_verso:[460,664],n_c_vip:[460,664],n_eq:[1e3,688],n_k0:[560,996],n_k1:[420,1260],n_k2:[420,1260],n_la:[2e3,44],n_mu:[560,996],n_pa:[2e3,411],n_pl:[760,726],n_pp:[1400,140],n_pv:[1400,140],n_px:[760,1013],n_tr:[882,624],g_ir:[1100,550],g_iv:[1100,550],n_ar:[1100,536],n_mo:[2800,2e3],n_ex:[2200,684],n_ef:[2200,752]};var pM=n=>`img/pecas/${n}.webp`,mM=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),Ir=n=>{let[e,t]=n.split(":");return e==="9"?[M911[t].w,M911[t].h]:e==="m"?[1080,1920]:e==="v"?t==="vertical"?[1080,1920]:[1920,1080]:{quina:[1920,1320],interior:[2160,1080],horizontal:[1920,1080],feed:[1080,1350],vertical:[1080,1920]}[t]},Yp=n=>n[1]===":"?Ir(n):Za[n],gM=[[Ac,bc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[wc,Tc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]];function Lr(n,e){let t=n.w,i=n.h,s=Math.min(1.06,n.sobe+n.hov),r=n.fo.length;n.fo.forEach((a,o)=>{let l=Math.max(0,Math.min(1,s*1.35-(r-1-o)*.117)),c=l*l*(3-2*l),u=o-(r-1)/2,h=n.fw[o];a.style.transform=`translate3d(${t*.5-h/2+u*t*(.05+c*.15)}px,${i*(.2+.04*o)-c*i*(.5-Math.abs(u+.5)*.06)}px,0) rotate(${c*(u*6+(e?1:-1)*2)}deg)`}),n.fr.style.transform=`perspective(${t*2.4}px) rotateX(${-s*24}deg)`}var Zp=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("");var Jp=(n,e,t,i)=>{let s=[],r=[],a=0;for(let o of n){let l=Yp(o[0])[0]/Yp(o[0])[1];r.length&&(o[0][1]===":"&&e>700?o[2]:a+l>e/t*1.12)&&(s.push([r,a]),r=[],a=0),r.push([o,l]),a+=l}return s.push([r,a]),s.map(([o,l])=>{let c=Math.min(t*1.18,(e-i*(o.length-1))/l);return`<div class="li">${o.map(([[u,h],d])=>`<figure style="width:${(d*c).toFixed(1)}px">${u[1]===":"?`<canvas data-m="${u}" role="img" aria-label="${h}" style="height:${c.toFixed(1)}px"></canvas>`:`<img src="${pM(u)}" loading="lazy" decoding="async" alt="${h}" style="height:${c.toFixed(1)}px" class="${/^g_mo$|^n_mo$|^n_ex$/.test(u)?"nu":""}">`}<figcaption>${h}</figcaption></figure>`).join("")}</div>`}).join("")};function Kp(n,e,t,i){let[s,r]=gM[n];return`<header><p class="g">${s.nome}</p><p>${mM(s)} pi\xE8ces</p><button type="button" id="dfecha">Fermer</button></header>`+s.G.map(([a,o,l,c,u])=>`<section><div class="fx ca"><ul class="ics ${s.id}">${Ya([r[o]],!1)}</ul><h2 class="g">${a}</h2><dl>${Zp(l)}</dl>${u?'<button type="button" class="bt" id="dar">Entrer dans l\u2019Arena</button>':""}</div><div class="gx">${Jp(c,e,t,i)}</div></section>`).join("")+`<section><div class="fx ca"><h2 class="g">Pictogrammes</h2><dl><div><dt>S\xE9rie</dt><dd>${r.length} signes anim\xE9s</dd></div><div><dt>Fichier</dt><dd>SVG vectoriel, \xE9cran et impression</dd></div></dl></div><ul class="ics gde ${s.id}">${Ya(r)}</ul></section><section class="mo"><div class="fx ca"><h2 class="g">Motion</h2><dl>${Zp(s.MF)}</dl></div><div class="gx">${Jp(s.M,e,t,i)}</div></section><p class="nt">Tirages, supports et proc\xE9d\xE9s : propositions de l\u2019auteur. Projet conceptuel.</p>`}var jp=n=>`img/pecas/${n}.webp`,Qp=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),xM=[[Ac,bc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[wc,Tc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]],vM="M0 8.5C0 4 3 1 7.5 1H34C38 1 40 2.2 42.5 5L46.5 9.5C48.5 11.7 50.5 13 54 13H92.5C97 13 100 16 100 20.5V72C100 76.5 97 79 92.5 79H7.5C3 79 0 76.5 0 72Z",yM="M0 6.5C0 2.5 2.5 0 6.5 0H40C44 0 46 1.2 48.5 3.7L51 6.2C53.5 8.7 55.5 9.5 59 9.5H93.5C97.5 9.5 100 12 100 16V49.5C100 53.5 97.5 56 93.5 56H6.5C2.5 56 0 53.5 0 49.5Z",$p=n=>{let[e,t,i,s]=xM[n];return(n?"":wh+`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="pfu" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0126582)" d="${vM}"/></clipPath><clipPath id="pfr" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0178571)" d="${yM}"/></clipPath></svg>`)+`<section class="dz p${e.id}" id="d${n}"><div class="dl"><p class="n">Dossier<b>${e.nome}</b></p><div><h2>Toute la campagne, pi\xE8ce par pi\xE8ce.</h2><p>${Qp(e)} pi\xE8ces, de l\u2019invitation aux animations, avec leurs formats, supports et tirages. Ouvrez le dossier, puis touchez une pi\xE8ce pour la voir en grand.</p></div></div>
  <button type="button" class="pasta" aria-label="Ouvrir le dossier ${e.nome}, ${Qp(e)} pi\xE8ces"><span class="tr"><img src="${jp(s)}" alt=""></span>${i.map(r=>`<img class="fo" src="${jp(r)}" alt="" style="aspect-ratio:${Za[r][0]}/${Za[r][1]}">`).join("")}<span class="fr"><span class="vd"></span><b class="g">${e.nome}</b><small>Ouvrir le dossier</small><i class="mais"><svg viewBox="0 0 16 16"><path d="M8 2V14M2 8H14"/></svg></i></span></button><ul class="ics gde ${e.id==="911"?"i911":"nosi"}">${Ya(t)}</ul></section>`},em=n=>({e:n.querySelector(".pasta"),fo:[...n.querySelectorAll(".fo")],fr:n.querySelector(".fr"),sobe:0,hov:0,w:1,h:1,fw:[1,1,1,1]});function tm(n,e){n.sec.style.setProperty("--pw",e+"px"),n.w=e,n.h=e*.79,n.fw=n.fo.map(t=>{let[i,s]=t.style.aspectRatio.split("/").map(Number),r=e*.5*i/s,a=Math.min(1,e*.62/r);return t.style.height=e*.5*a+"px",r*a}),Lr(n,n.i)}var nm=(...n)=>Kp(...n).replaceAll('class="ics 911"','class="ics i911"').replace('class="ics gde 911"','class="ics gde i911"');var Rc=Array.from({length:20},(n,e)=>"p"+String(e+1).padStart(2,"0")),fm=async n=>{let e=new Image;e.src=PAGINAS[n],await e.decode();let t=document.createElement("canvas");return t.width=e.naturalWidth,t.height=e.naturalHeight,t.getContext("2d").drawImage(e,0,0),t},at=n=>document.querySelector(n),Ki=n=>[...document.querySelectorAll(n)],Ht=document.documentElement,vs=at("#corpo"),en=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),_n=(n,e,t)=>n+(e-n)*t,Cn=n=>(n=en(n),n*n*n*(n*(n*6-15)+10)),qe=matchMedia("(prefers-reduced-motion: reduce)").matches,Zi="power3.inOut",Hs=()=>new Promise(n=>(window.requestIdleCallback||(e=>setTimeout(e,30)))(n,{timeout:300})),xs=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=`js/${n}.js`,i.onload=e,i.onerror=t,document.head.append(i)}),MM=[{t:"rev",id:"r1",f:[0,5],zi:9,sitio:"FACH9",leg:["GRIDX Magazine, num\xE9ro 06","210 \xD7 280 mm, 20 pages"],nota:["Vingt pages au format 210 \xD7 280 mm, mises en page sp\xE9cialement pour cette candidature. La grille, les marges, les colonnes, la hi\xE9rarchie des titres et le rythme des doubles pages ont \xE9t\xE9 pens\xE9s pour ce projet. L\u2019identit\xE9 est celle de GRIDX&nbsp;; la mise en page est la mienne.","Num\xE9ro fictif, projet conceptuel."]},{t:"txt",n:"(01)",s:"Exposition 911",h:"The Shape of Speed",p:"Trois g\xE9n\xE9rations de 911, trois losanges, une seule coupe. Elle ouvre une page du magazine, puis elle sort&nbsp;: sur la fa\xE7ade, sous la verri\xE8re, dans la main.",o:[["Identit\xE9 de l\u2019exposition","Logo, grille, couleur"],["Animations","Fa\xE7ade, galerie, parking"],["Signal\xE9tique","Mur, banni\xE8res, mobile"],["Imprim\xE9s","Affiches, invitation, badges"]]},{t:"pcs",q:911,L:[["g-ex","me"],["g-le","me"],["g-pk","gr"],["g-mu","gr"],["g-co","me","claro"],["g-ph","me","claro"],["g-an","gr"],["g-ac","gr","claro"],["g-su","gr"],["g-af","gr","claro"],["g-ga","gr"]]},{t:"dos",i:0},{t:"rev",id:"r2",grelha:1,zi:17,sitio:"FACH",k:"n-fa",leg:["GRIDX Magazine, num\xE9ro 06","Pages 18 et 19"]},{t:"txt",n:"(02)",s:"\xC9v\xE9nement",h:"NOSI, Sunset Sessions",p:"Un DJ luxembourgeois pass\xE9 des sc\xE8nes locales \xE0 Tomorrowland. Sunset Sessions imagine son retour \xE0 la maison : un soleil entre deux losanges, de la page 18 jusqu\u2019au bracelet.",o:[["Identit\xE9 de l\u2019\xE9v\xE9nement","Affiche, soleil, losanges"],["Animations","Fa\xE7ade, galerie, ascenseurs"],["Signal\xE9tique","Banni\xE8res, murs imprim\xE9s"],["Acc\xE8s","Billet, badges, bracelets"]]},{t:"pcs",q:"nosi",L:[["n-mi","gr"],["n-cr","me","claro"],["n-ph","me","claro"],["n-an","gr"],["n-ti","me al","claro"],["n-af","me al","claro"],["n-cl","gr"],["n-pu","me pe","claro"],["n-mx","me pe"],["n-mu","gr"],["n-li","me"],["n-le","me"],["n-pk","gr"]]},{t:"dos",i:1},{t:"txt",n:"(03)",s:"GRIDX Arena",h:"Et maintenant, r\xE9servez votre&nbsp;place.",p:"La r\xE9servation commence sur le site de GRIDX et se termine devant la sc\xE8ne. Suivez le point : il vous emm\xE8ne jusqu\u2019\xE0 votre place, puis au billet.",o:[["Format","Sc\xE8ne 3D en temps r\xE9el"],["R\xE9servation","Simul\xE9e, prix fictifs"]]},{t:"arena"},{t:"txt",n:"(04)",s:"Profil",perfil:1,h:"David Cruz",p:"N\xE9 au Luxembourg, j\u2019ai grandi au Portugal. Apr\xE8s mes \xE9tudes \xE0 Lisbonne, je suis revenu en 2021 pour travailler en agence.",o:[["Exp\xE9rience","PC3 Creative, 2021\u20132025"],["&nbsp;","Projets ind\xE9pendants, 2025\u20132026"],["Formation","Master en design de communication, Lisbonne"],["Langues","Portugais, fran\xE7ais C1, anglais B2"],["Outils","Adobe CC, Figma, Framer, Wix, WordPress"],["IA","ChatGPT, Claude, Higgsfield"]]},{t:"proj",L:[{n:"Car Protect Center",s:"Une identit\xE9 visuelle inspir\xE9e des circuits automobiles.",p:["Pour l\u2019ouverture de son espace au GRIDX, Car Protect Center renouvelle son identit\xE9. Le d\xE9fi \xE9tait de moderniser cette marque haut de gamme et de cr\xE9er un signe lisible \xE0 toute \xE9chelle.","Deux lignes rouges parall\xE8les dessinent le monogramme CPC comme un circuit vu du ciel. Le signe se d\xE9cline sur la signal\xE9tique, les v\xEAtements et les supports num\xE9riques."],o:[["Client","Car Protect Center (CPC)"],["Espace physique","\xC0 GRIDX"],["R\xF4le","Refonte de l\u2019identit\xE9 visuelle"],["Discipline","Branding, motion design, communication visuelle"],["Cadre","Projet r\xE9el, en agence"]],im:[["cpc01","Atelier Car Protect Center avec l\u2019enseigne lumineuse"],["cpc02","Construction du logo CPC sur sa grille"],["cpc03","Monogramme CPC rouge sur une fa\xE7ade"],["cpc04","Enseigne lumineuse CPC"],["cpc05","Cartes de visite CPC"],["cpc06","Affiche CPC dans un parking"],["cpc07","V\xEAtements de travail CPC"],["cpc08","Ic\xF4ne CPC sur un t\xE9l\xE9phone"],["cpc09","Affiche CPC entre deux escaliers m\xE9caniques"],["cpc10","Site CPC sur un ordinateur portable"],["cpc11","Casquette et veste CPC"],["cpc12","Publication CPC avec une voiture rouge"]]},{n:"AITAX13",l:1,s:"Identit\xE9 visuelle et web design pour l\u2019intelligence fiscale.",p:["AITAX13 aide les multinationales \xE0 analyser leurs donn\xE9es fiscales pays par pays gr\xE2ce \xE0 l\u2019IA. Le d\xE9fi consistait \xE0 rendre ce sujet complexe accessible tout en inspirant confiance.","Le d\xE9grad\xE9 du cyan au bleu profond et les s\xE9ries de barres \xE9voquent les flux de donn\xE9es. Le X prolong\xE9 vers le 13 en indice devient un signe autonome."],o:[["Client","AITAX13"],["R\xF4le","Identit\xE9 visuelle et web design"],["Discipline","Branding, web design, communication visuelle, motion design"],["Cadre","Projet r\xE9el, en agence"]],im:[["axondes","Logo AITAX13 sur des ondes bleues, animation","2283/1457","aitax_ondes"],["ax01","Affichage AITAX13 dans un couloir","3/2"],["ax02","Construction du logo AITAX13"],["ax03","Site AITAX13 sur t\xE9l\xE9phone et ordinateur portable","3/2"],["axstation","Affichage anim\xE9 AITAX13 dans une station","1350/1920","aitax_station"],["ax04","Charte graphique AITAX13, logo","16/9"],["ax05","Coffret AITAX13","3/2"],["ax06","Casquette et sweat AITAX13","3/2"],["ax07","Publications AITAX13"],["ax08","Panneau AITAX13 sur une fa\xE7ade","3/2"],["ax09","Classeur AITAX13 ouvert","3/2"],["ax10","Charte graphique AITAX13, symbole, couleurs et typographie","16/9"],["ax11","Application AITAX13 sur un appareil","3/2"]]},{n:"ServiPay",l:1,s:"De la carte bancaire \xE0 la carte de visite.",p:["Comment rendre ServiPay reconnaissable d\xE8s le premier \xE9change avec un commer\xE7ant&nbsp;? Lors d\u2019un rendez-vous, tout tient parfois dans une carte de visite.","J\u2019ai repris les codes d\u2019une carte bancaire. Au recto, une puce et le symbole du sans contact. Au verso, les coordonn\xE9es du conseiller. Le d\xE9grad\xE9 rose et violet relie les supports imprim\xE9s aux interfaces de la boutique."],o:[["Client","ServiPay"],["R\xF4le","Design graphique, web design et motion design"],["Ann\xE9e","2026"],["Discipline","Fintech, paiement, web"],["Cadre","Projet r\xE9el, en agence"]],im:[["spcarte","Carte de visite ServiPay, de la carte bancaire \xE0 la main, animation","4/5","servipay_carte"],["sp01","Carte de visite ServiPay, recto et verso","3/2"],["sp02","Pochette et flyer ServiPay","3/2"],["spsite","Site ServiPay, animation","16/9","servipay_site"],["sp03","Cartes de visite ServiPay","16/9"],["sp04","Carte promotionnelle ServiPay tenue \xE0 deux mains"],["spshop","Boutique en ligne ServiPay, animation","16/9","servipay_boutique"],["spcamp","Campagne ServiPay pour les r\xE9seaux sociaux, animation","4/5","servipay_campagne.mp4"],["sp05","S\xE9rie de cartes de visite ServiPay","1220/1181"],["sppay","Page de paiement en ligne ServiPay, animation","16/9","servipay_paiement"]]}]},{t:"fim"}],on={};for(let n in Th)for(let e of Th[n].P)on[e.k]={...e,c:n};on.arena={n:"GRIDX Arena"};Object.assign(on["g-ac"],{tipo:"palco",q:"cr9"});Object.assign(on["g-an"],{im:"clara911",cx:[0,1]});Object.assign(on["n-an"],{cx:[0,1]});Object.assign(on["g-ga"],{cx:[.33,.84]});Object.assign(on["n-mu"],{cx:[.33,.85]});Object.assign(on["n-mx"],{cx:[.1,.66]});on["g-su"]={k:"g-su",c:"911",onde:"Dans la galerie de GRIDX",n:"Affiches suspendues, proposition",m:"1000 \xD7 1700 mm",tipo:"foto",im:"galeria911",cx:[0,1],alt:"Quatre affiches de l\u2019exposition 911 suspendues dans la galerie GRIDX"};on["n-mi"]={k:"n-mi",c:"nosi",onde:"Dans GRIDX",n:"Quatre \xE9crans, un seul mouvement",m:"4 \xD7 1080 \xD7 1920 px",tipo:"sitio",de:"MURON",alt:"Le soleil de NOSI passe d\u2019un \xE9cran \xE0 l\u2019autre sur les quatre \xE9crans de la galerie"};delete on["g-mu"].pan;on["g-pk"]={k:"g-pk",c:"911",onde:"Parking de GRIDX",n:"Grand \xE9cran du parking",m:"1080 \xD7 1920 px, 24,4 s",tipo:"sitio",de:"EST9",alt:"La coupe d\u2019une 911 sur le grand \xE9cran vertical du parking de GRIDX"};on["n-pk"]={k:"n-pk",c:"nosi",onde:"Parking de GRIDX",n:"Grand \xE9cran du parking",m:"1080 \xD7 1920 px, 18 s",tipo:"sitio",de:"EST",alt:"Le soleil de NOSI s\u2019ouvre sur la sc\xE8ne, sur le grand \xE9cran vertical du parking de GRIDX"};on["n-cl"]={k:"n-cl",c:"nosi",onde:"Sous la verri\xE8re de GRIDX",n:"Mobile et banni\xE8res",m:"2800 \xD7 2000 et 1000 \xD7 3000 mm",tipo:"foto",im:"clara",cx:[0,1],alt:"Mobile de NOSI, deux losanges et un soleil, suspendu avec deux banni\xE8res sous la verri\xE8re de GRIDX"};var _M={clara911:1.0526,clara:1.0526,galeria:1.947,galeria911:1.947,mur:1.3333,mur911:1.3333,murx:1.4943};on["n-fa"].de="FACH";var Ch=(n,e)=>{n.setAttribute("aria-expanded",e),e&&n.classList.add("visto");let t=n.nextElementSibling;t.inert=!e,(n.closest(".pc")||n.closest(".st")).classList.toggle("ab",e),e&&(t.scrollTop=0)};document.addEventListener("click",n=>{let e=n.target.closest(".ma"),t=n.target.closest(".fx");Ki(".ma[aria-expanded=true]").forEach(i=>i!==e&&(t||!n.target.closest(".fi"))&&Ch(i,!1)),e&&Ch(e,e.getAttribute("aria-expanded")!=="true")});addEventListener("keydown",n=>{n.key==="Escape"&&Ki(".ma[aria-expanded=true]").forEach(e=>{Ch(e,!1),e.focus({preventScroll:!0})})});var SM=["Ce magazine n\u2019existe pas. | Je l\u2019ai imagin\xE9 pour vous.","Vingt pages pour d\xE9couvrir GRIDX au printemps&nbsp;: l\u2019automobile, la table, l\u2019art, le sport, la mode et la musique.","Puis deux de ses histoires sortent du papier."],bM=`<section id="contact"><p class="n">(06)<b>Contact</b></p>
<div class="ca"><h2>Une identit\xE9.<br>De multiples expressions.</h2><div class="lt"><p>\xAB&nbsp;Ce qui me s\xE9duit chez GRIDX, c\u2019est son univers contemporain, technologique et r\xE9solument tourn\xE9 vers l\u2019avenir.</p><p>Au-del\xE0 du lieu lui-m\xEAme, je suis particuli\xE8rement sensible \xE0 la richesse et \xE0 la modularit\xE9 de son identit\xE9 visuelle. Une identit\xE9 forte, mais suffisamment ouverte pour permettre de multiples expressions cr\xE9atives, \xE0 travers diff\xE9rents univers, supports et exp\xE9riences.</p><p>En tant que designer, j\u2019y vois un environnement stimulant, propice \xE0 l\u2019exp\xE9rimentation, \xE0 l\u2019innovation et \xE0 l\u2019expression cr\xE9ative.</p><p>C\u2019est cette conviction qui m\u2019a donn\xE9 envie d\u2019imaginer une candidature diff\xE9rente, en explorant le potentiel de votre identit\xE9 \xE0 travers ma propre sensibilit\xE9 graphique.</p><p>Non seulement pour vous montrer ce que je sais faire, mais aussi ce que nous pourrions cr\xE9er ensemble.&nbsp;\xBB</p><p class="as">David Cruz</p></div></div>
<div class="cb"><div><h2>Fin de la lettre.<br>Et si on en parlait&nbsp;?</h2><p>Merci d\u2019avoir pris le temps de la lire.</p></div><div><ul><li><a href="mailto:davidcruzstudio@gmail.com">davidcruzstudio@gmail.com</a></li><li><a href="tel:+352661669912">+352 661 669 912</a></li><li>Portfolio <a href="https://davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li><li>Instagram <a href="https://www.instagram.com/davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li></ul><p class="mi">Cr\xE9ation et direction artistique&nbsp;: David Cruz. Projet conceptuel ind\xE9pendant, non command\xE9 par GRIDX. GRIDX et ses \xE9l\xE9ments de marque restent la propri\xE9t\xE9 de leurs titulaires respectifs. Les \xE9v\xE9nements pr\xE9sent\xE9s sont fictifs. Les cr\xE9ations originales de David Cruz restent prot\xE9g\xE9es par le droit d\u2019auteur.</p></div></div></section>`,dt,Ve,vt,Pc={c0:0,c1:0},Ji=[],Zt=[];for(let n of MM){if(n.t==="txt"&&vs.insertAdjacentHTML("beforeend",`<section class="tt" id="s${n.n.slice(2,3)}"><p class="n">${n.n}<b>${n.s}</b></p><div class="c"><h2>${n.h}</h2><p>${n.p}</p><ul class="o">${n.o.map(([e,t])=>`<li>${e}<span>${t}</span></li>`).join("")}</ul></div></section>`),n.t==="rev"){vs.insertAdjacentHTML("beforeend",`<section class="rv" id="${n.id}"><div class="st"><img class="pz" alt=""><div class="fa" id="p-${n.id}"></div><p class="le">${n.leg[0]}<span>${n.leg[1]}</span></p><p class="di"></p>${n.nota?`<div class="no"><p>${n.nota[0]}</p><p class="mi">${n.nota[1]}</p></div><div class="mg">${_c({n:"GRIDX Magazine, num\xE9ro 06"},"mag")}</div><div class="mot">${SM.map(i=>`<p>${i.split(" ").map(s=>s==="|"?"<br>":`<span>${s}</span>`).join(" ")}</p>`).join("")}</div>`:""}</div></section>`);let e=at("#"+n.id),t={...n,e,st:e.firstElementChild,fa:e.querySelector(".fa"),S:Oa(Ba[n.sitio]),s:0,ent:0,P:0,pz:e.querySelector(".pz"),no:e.querySelector(".no"),le:e.querySelector(".le"),di:e.querySelector(".di"),mg:e.querySelector(".mg")};t.fa.append(t.S.el),t.fa.insertAdjacentHTML("beforeend",_c(on[n.k||"g-fa"],n.k||"g-fa")),Zt.push(t)}if(n.t==="arena"&&vs.insertAdjacentHTML("beforeend",'<section class="rv" id="c-arena"><div class="st">  <canvas id=\"mac\" aria-hidden=\"true\"></canvas>  <div id=\"gx\"><div class=\"pag\">    <div class=\"he\"><div class=\"fo\"></div><i class=\"so\"></i><div class=\"hx\"><b>NOSI, Sunset Sessions</b><span>12 juin 2027, GRIDX Arena [CONCEPT]</span><em>Réserver mon billet</em></div></div>    <div class=\"ic\"><img src=\"img/gxi.webp\" alt=\"\"><p><span>Mobilité</span><span>Shopping</span><span>Événements</span><span>Gastronomie</span><span>Musées</span><span>Hôtel</span></p></div>    <div class=\"di\"><img src=\"img/gxa.webp\" alt=\"\"><p>GRIDX est la première destination multi-expériences d’Europe, au Luxembourg. Art digital, gastronomie, artisanat, shopping, mobilité et événements, réunis en un seul lieu.</p><img src=\"img/gxb.webp\" alt=\"\"></div>    <h3>Événements</h3>    <div class=\"ev\"><article class=\"n1\"><canvas width=\"900\" height=\"900\"></canvas><header><span>12 juin 2027</span><b>NOSI, Sunset Sessions</b><span>GRIDX Arena [CONCEPT]</span></header><em>Réserver mon billet</em></article>      <article><img src=\"img/gx1.webp\" alt=\"\"><header><span>4 – 17 janvier 2027</span><b>Reset Yourself</b></header></article><article><img src=\"img/gx2.webp\" alt=\"\"><header><span>28 novembre 2026 – 3 janvier 2027</span><b>The Lost Package</b></header></article>      <article><img src=\"img/gx3.webp\" alt=\"\"><header><b>Carte cadeau</b></header></article><article><img src=\"img/gx4.webp\" alt=\"\"><header><span>12 décembre 2026 – 31 mars 2027</span><b>Automotive Legends</b></header></article></div>  </div><nav><span class=\"me\">Menu</span><svg viewBox=\"448.481 106.564 183.038 45.853\" aria-hidden=\"true\"></svg><span>[CONCEPT] FR</span></nav></div>  <div id=\"ar3\"></div>  <div id=\"tel1\" aria-hidden=\"true\"><img src=\"img/ticket.webp\" alt=\"\"></div><p id=\"tfi\">Votre billet est prêt.<span>Billet fictif, réservation simulée</span></p>  <ol id=\"pas\"><li>1&ensp;Choisir sa place</li><li>2&ensp;Confirmer</li><li>3&ensp;Votre billet</li></ol>  <button type=\"button\" id=\"hs\"><i></i><svg viewBox=\"0 0 24 28\" aria-hidden=\"true\"><path d=\"M8.300 14.500V4.200a2 2 0 0 1 4 0v7.600l6.400 1.300c1.500.3 2.500 1.700 2.300 3.200l-.9 6.200c-.3 2-2 3.500-4 3.500h-3.300c-1.400 0-2.700-.6-3.600-1.700L3.700 17.900c-.7-.9-.6-2.200.3-2.900.8-.7 2-.6 2.700.1Z\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"1.300\" stroke-linejoin=\"round\"/></svg><span></span></button>  <div id=\"fb\"><button class=\"bt\" id=\"entra\" type=\"button\">Explorer librement l’Arena</button><button type=\"button\" id=\"segue\">Continuer</button></div></div></section>'),n.t==="proj"&&n.L.length&&vs.insertAdjacentHTML("beforeend",`<section id="projets"><p class="n">(05)<b>Portfolio</b></p>${n.L.map(e=>`<article class="pjt${e.l?" lg":""}"><div class="pt"><h2>${e.n}</h2><p class="sb">${e.s}</p>${e.p.map(t=>`<p>${t}</p>`).join("")}<ul class="o">${e.o.map(([t,i])=>`<li>${t}<span>${i}</span></li>`).join("")}</ul></div><div class="des" role="group" aria-label="Images du projet ${e.n}"><div class="fio">${[0,1].map(t=>e.im.map(([i,s,r,a])=>`<button type="button"${r?` style="aspect-ratio:${r}"`:""}${a?` data-h="${a}" data-k="${t}"`:""}${t?' tabindex="-1" aria-hidden="true"':""} aria-label="Agrandir : ${s}"><img data-s="${i}" alt="${s}" draggable="false"></button>`).join("")).join("")}</div><button type="button" class="pa" aria-pressed="false">Pause</button></div></article>`).join("")}<p class="pl"><a href="https://davidcruz.studio" target="_blank" rel="noopener">Voir tout le portfolio sur davidcruz.studio</a></p></section>`),n.t==="dos"&&vs.insertAdjacentHTML("beforeend",$p(n.i)),n.t==="fim"&&vs.insertAdjacentHTML("beforeend",bM),n.t==="pcs"){let e=document.createElement("section");e.className="pcs",vs.append(e);for(let[t,i,s]of n.L){let r=on[t];e.insertAdjacentHTML("beforeend",`<figure class="pc ${i}${r.tipo==="foto"?" foto":""}" id="p-${t}" data-f="${s||""}"><div class="q" role="img" aria-label="${r.alt}"></div><div class="mz">${_c(r,t)}</div><figcaption>${r.n}<span>${r.m}</span></figcaption></figure>`);let a=at("#p-"+t),o={p:r,el:a,q:a.querySelector(".q"),t:0,on:!1,zi:0};if(Ji.push(o),r.tipo==="sitio")o.S=Oa(Ba[r.de]),o.q.append(o.S.el);else if(r.tipo==="foto"){o.q.style.setProperty("--ar",_M[r.im]),o.q.innerHTML=`<picture><source media="(min-width:801px)" srcset="img/${r.im}.webp"><img loading="lazy" src="img/${r.im}_m.webp" alt=""></picture>`;let l=o.im=o.q.querySelector("img")}else if(r.tipo==="plano"){o.q.innerHTML=r.im.map(l=>`<img src="img/${l}.webp" alt="">`).join("");for(let l of o.q.children)l.onload=()=>Ms()}else r.q!=="tel"&&o.q.append(o.cv=document.createElement("canvas"))}}}Ki(".tt").at(-1).insertAdjacentHTML("beforeend",'<div class="re"><img src="img/portrait.webp" alt="David Cruz"></div>');Ki(".tt").at(-1).id="profil";var ja=[],TM=n=>qe||vt&&/station|site|boutique|paiement/.test(n),Rh=(n,e)=>{if(/mp4$/.test(n)){let s=document.createElement("video"),r={f:s,ok:!1,on:!1,pz:a=>{r.on=a,r.ok&&(a?s.play().catch(()=>0):s.pause())}};return s.muted=s.loop=s.playsInline=!0,s.preload="auto",s.setAttribute("muted",""),s.setAttribute("aria-hidden","true"),s.oncanplay=()=>{r.ok||(r.ok=!0,s.classList.add("ok"),r.pz(r.on))},s.src=`projets/${n}`,ja.push(r),r}let t=document.createElement("iframe"),i={f:t,ok:!1,on:!1,pz:s=>{i.on=s,i.ok&&t.contentWindow?.postMessage(s?"ax:va":"ax:para","*")}};return t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="",t.src=`projets/${n}.html${e?"#c":""}`,ja.push(i),i};addEventListener("message",n=>{if(n.data!=="ax:pronto")return;let e=ja.find(t=>t.f.contentWindow===n.source);e&&(e.ok=!0,e.f.classList.add("ok"),e.pz(e.on))});var AM=n=>{let e=pt.el,t=e.firstElementChild;setTimeout(()=>{if(!pt.on||e.firstElementChild!==t)return;let i=Rh(n,!0);i.f.className="gi",i.f.style.width=t.offsetWidth+"px",i.f.style.height=t.offsetHeight+"px",pt.ax=i,i.on=!0,e.append(i.f)},900)},pm=Ki(".des").map(n=>{let e=n.querySelector(".fio"),t=n.querySelector(".pa"),i={e:n,fio:e,x:0,v:0,on:!1,sobre:!1,foco:!1,pausa:qe,ag:null},s=()=>{let l=e.scrollWidth/2||1;i.x=(i.x%l+l)%l,e.style.transform=`translate3d(${-i.x}px,0,0)`};i.passo=l=>{if(!(!i.on||pt.on)){if(!i.ag){let c=i.pausa||i.sobre||i.foco?0:vt?34:46;if(i.v+=(c-i.v)*(1-Math.exp(-l*1.9)),Math.abs(i.v)<.05)return;i.x+=i.v*l}s()}},new IntersectionObserver(([l],c)=>{l.isIntersecting&&(c.disconnect(),e.querySelectorAll("img").forEach(u=>{u.decoding="async",u.src=`img/${u.dataset.s}${vt?"_m":""}.webp`}))},{rootMargin:"150% 0px"}).observe(n),new IntersectionObserver(([l])=>{i.on=l.isIntersecting}).observe(n),e.querySelectorAll("[data-h]").forEach(l=>{let c=l.dataset.h;if(TM(c))return;let u=null,h=l!==e.firstElementChild;h||l.classList.add("es"),new IntersectionObserver(([d])=>{d.isIntersecting&&!u&&(u=Rh(c,h),l.append(u.f),h||setTimeout(()=>u.ok||l.classList.remove("es"),5e3))},{rootMargin:"60% 30%"}).observe(l),new IntersectionObserver(([d])=>{l._v=d.isIntersecting,u?u.pz(l._v):l._v&&(u=Rh(c,h),l.append(u.f),u.on=!0)},{threshold:.12}).observe(l)});let r=()=>{t.textContent=i.pausa?"Lecture":"Pause",t.setAttribute("aria-pressed",i.pausa)};r(),t.onclick=()=>{i.pausa=!i.pausa,r()},n.addEventListener("pointerenter",l=>{l.pointerType==="mouse"&&(i.sobre=!0)}),n.addEventListener("pointerleave",()=>{i.sobre=!1}),e.addEventListener("focusin",l=>{if(!l.target.matches(":focus-visible"))return;i.foco=!0;let c=l.target;i.x=c.offsetLeft,i.v=0,n.scrollLeft=0,s()}),e.addEventListener("focusout",()=>{i.foco=!1});let a=0;e.addEventListener("pointerdown",l=>{l.button||(i.ag={x:l.clientX,t:performance.now(),v:0},a=0)}),addEventListener("pointermove",l=>{if(!i.ag)return;let c=l.clientX-i.ag.x,u=performance.now();c&&(a+=Math.abs(c),i.x-=c,i.ag.v=_n(i.ag.v,-c/Math.max(8,u-i.ag.t)*1e3,.5),i.ag.x=l.clientX,i.ag.t=u,s())});let o=()=>{i.ag&&(i.v=performance.now()-i.ag.t<90?en(i.ag.v,-1600,1600):0,i.ag=null)};return addEventListener("pointerup",o),addEventListener("pointercancel",o),n.addEventListener("wheel",l=>{Math.abs(l.deltaX)<=Math.abs(l.deltaY)||(l.preventDefault(),i.x+=l.deltaX,s())},{passive:!1}),e.onclick=l=>{let c=l.target.closest("button");if(!c||a>6)return;let u=c.firstElementChild;pt.abre(u.currentSrc||u.src,u.alt,u.getBoundingClientRect()),c.dataset.h&&!qe&&AM(c.dataset.h)},i.pinta=s,i}),wM=Ki(".dz").map((n,e)=>{let t=em(n);t.i=e,t.sec=n,new IntersectionObserver(([s],r)=>{s.isIntersecting&&(r.disconnect(),qe?(t.sobe=1,Lr(t,e)):(gsap.to(t,{sobe:1,duration:1.7,ease:Zi,onUpdate:()=>Lr(t,e)}),gsap.fromTo(n.querySelectorAll(".ics li"),{opacity:0,y:14},{opacity:1,y:0,duration:.9,ease:Zi,stagger:.05,delay:.35})))},{threshold:.35}).observe(n.querySelector(".pasta"));let i=s=>{!qe&&t.sobe>.9&&gsap.to(t,{hov:s,duration:.8,ease:Zi,onUpdate:()=>Lr(t,e)})};return t.e.onpointerenter=s=>s.pointerType==="mouse"&&i(.1),t.e.onpointerleave=()=>i(0),t.e.onclick=()=>gn.abre(e,t.e),t}),gn={on:!1,abre(n,e){let t=at("#dos"),i=vt?0:Math.min(300,dt*.24),s=t.clientWidth-(vt?40:96+i);if(gn.on=!0,gn.de=e,t.className="d"+n,t.style.setProperty("--ld",i+"px"),t.innerHTML=nm(n,s,vt?210:Math.min(Ve*.42,460),vt?10:14),t.scrollTop=0,t.inert=!1,Ht.classList.add("preso"),t.style.visibility="visible",qe)gsap.set(t,{clipPath:"none"});else{let a=e.getBoundingClientRect();gsap.fromTo(t,{clipPath:`inset(${Math.max(0,a.top)}px ${Math.max(0,dt-a.right)}px ${Math.max(0,Ve-a.bottom)}px ${Math.max(0,a.left)}px)`},{clipPath:"inset(0px 0px 0px 0px)",duration:1,ease:Zi}),gsap.fromTo([...t.querySelectorAll("figure")].slice(0,14),{opacity:0,y:30},{opacity:1,y:0,duration:.9,ease:Zi,stagger:.04,delay:.45})}Gt.arma(t),t.querySelector("#dfecha").onclick=()=>gn.fecha(),t.querySelector("#dfecha").focus({preventScroll:!0});let r=t.querySelector("#dar");r&&(r.onclick=()=>{gn.fecha(),xt.abre()})},fecha(){if(!gn.on)return;gn.on=!1;let n=at("#dos");n.inert=!0,Ht.classList.remove("preso"),gsap.to(n,{opacity:0,duration:qe?0:.45,onComplete:()=>{n.style.visibility="hidden",n.style.opacity="",n.innerHTML="",Gt.L=[]}}),gn.de?.focus({preventScroll:!0})}},im=(n,e,t)=>{let[i,s]=e.split(":"),[r]=Ir(e),a=n.getContext("2d"),o=n.width/r;if(a.setTransform(o,0,0,o,0,0),i==="9"){let l=window.M9(s);l.pinta(a,t%l.T)}else i==="n"?NOSI.pinta(a,s,t%NOSI.T):i==="m"?MUPIS.pinta(a,+s,t%MUPIS.T):VIVO.pinta(a,s,t%VIVO.T,qe)},Gt={L:[],g:null,arma(n){Gt.io?.disconnect(),Gt.L=[...n.querySelectorAll("canvas[data-m]")].map(e=>{let[t,i]=Ir(e.dataset.m),s=Math.min(devicePixelRatio,2),r=Math.min(t,e.parentNode.clientWidth*s);return e.width=Math.round(r),e.height=Math.round(r*i/t),{cv:e,k:e.dataset.m,t:0,on:!1}}),Gt.io=new IntersectionObserver(e=>e.forEach(t=>{let i=Gt.L.find(s=>s.cv===t.target);i&&(i.on=t.isIntersecting)}),{root:n,rootMargin:"60px"}),Gt.L.forEach(e=>Gt.io.observe(e.cv))},passo(n,e){if(!Qa)return;if(Gt.g){Gt.g.t+=n,im(Gt.g.cv,Gt.g.k,qe?7:Gt.g.t);return}if(!gn.on)return;let t=Gt.L.filter(i=>i.on);t.forEach((i,s)=>{qe&&i.f||(i.t+=n,!(i.f&&t.length>1&&(s+e)%Math.min(3,t.length))&&(i.f=1,im(i.cv,i.k,qe?7:i.t+1)))})}};at("#dos").addEventListener("click",n=>{let e=n.target.closest(".gx figure")?.querySelector("canvas");if(e){let i=Gt.L.find(s=>s.cv===e);pt.abre("",e.getAttribute("aria-label"),e.getBoundingClientRect(),i);return}let t=n.target.closest(".gx figure")?.querySelector("img");t&&pt.abre(t.currentSrc||t.src,t.alt,t.getBoundingClientRect())});addEventListener("keydown",n=>n.key==="Escape"&&!pt.on&&gn.fecha());var Qa=!1,St=null,ys=document.createElement("canvas"),EM=null,Ic,Ka,Lc,Dc,Nc,Ph={e:0,s:0},mm={r:0},Ih={e:0,s:0,ch:2.7,nomes:["g1","g2","g3"],verso:"gv",fita:"gl",co:[1.5,2.35,.6],ca:[-1.1,2.4,.7],rt:.72},kn=Hp(),Lh={e:0},Dh=document.createElement("canvas"),CM={};window.M9=n=>CM[n]||=A911(M911[n]);Zt[0].st.prepend(ys);EM=Zt[0];var $a=at("#c-arena"),Nh=()=>{let n=Math.min(dt*(vt?.94:.6),Ve*.58*1.5),e=n/1.5;return{x:(dt-n)/2,y:(Ve-e)/2,w:n,h:e}},zn={v0:.028,vl:.46,g0:.5,gl:.116,pl:.64,q0:.672,q1:.93},RM={q0:.1,q1:.86},eo=(n,e)=>n.e.offsetTop+n.P+e*(n.e.offsetHeight-Ve-n.P),PM=n=>en((scrollY-n.e.offsetTop-n.P)/(n.e.offsetHeight-Ve-n.P));function Ms(){dt=Ht.clientWidth,Ve=innerHeight,vt=dt<=800;for(let e of Zt)e.P=e.grelha?0:Ve*2.7,e.e.style.height=Ve*(e.grelha?3.8:vt?9.4:11)+e.P+"px";St?.mede(dt,Ve,Nh());let n=Zt[0].no;if(St&&!vt){let e={...St.v};Object.assign(St.v,{zi:0,f:0,s:0,dy:0,e:1}),St.pinta();let t=dt/2-St.rect().w/2,i=Math.min(290,t-72);n.style.width=i+"px",n.style.left=(t-i)/2+"px",Object.assign(St.v,e),n.style.top="";let s=St.larg()*.54,r=Math.min(dt/2-24,s+72);to.forEach((a,o)=>{a.style.left=dt/2+(o?r-44:-r)+"px",a.style.top=Ve/2-22+"px",a.style.setProperty("--so","0px")}),Pc={c0:0,c1:0}}else if(vt){n.style.left=n.style.width="";let e=52,t=62,i=44,s=n.offsetHeight,r=Ve-e-t-s-i,a=Math.min(r-72,dt*.7*4/3),o=(r-a)/4;n.style.top=e+o+"px";let l=e+s+2*o,c=Ve-t-o-i;St&&(St.v.hc=a),Pc={c0:l+a/2-Ve/2,c1:(e+c)/2-Ve/2},to.forEach((u,h)=>{u.style.left=dt/2+(h?10:-54)+"px",u.style.top=c+"px",u.style.setProperty("--so",(h?-32:32)+"px")})}wM.forEach(e=>tm(e,vt?Math.min(dt-60,420):Math.min(dt*.355,Ve*.74))),$a.style.height=Ve*1.7+"px",kn.mede(dt,Ve,vt),Pt.i>=0&&Fc();for(let e of Ji){let t=e.q.clientWidth,i=e.p.q,s=0;if(e.n=1,vt&&e.p.tipo==="plano"){let a=34;e.P=[...e.q.children].map(o=>{let l=(o.naturalWidth||5)/(o.naturalHeight||7),c=t*(l>1?.88:.74),u={l:c,h:c/l,y:a};return a+=c/l+34,u}),s=a}else vt&&(i==="cr"||i==="cr9")?s=t*1.36:vt&&i==="tel"?s=t*1.06:vt&&i==="bi9"?s=t*.86:vt&&i==="pul"&&(s=t*.92);e.q.style.height=s?s+"px":"",e.q.style.background=e.n>1?"none":"",e.E||=[0,0,0]}for(let e of Ji){e.w=e.q.clientWidth,e.h=e.q.clientHeight;let t={bi9:Ic,tel:Ka,cr:Lc,cr9:Dc,pul:Nc}[e.p.q];t&&(t.mede(e.w,e.h,1.25,e.n),t.janela?.(e.w,e.h))}}var IM=new IntersectionObserver(n=>n.forEach(e=>{let t=Ji.find(i=>i.el===e.target);t.on=e.isIntersecting,t.on?t.vi||(t.vi=1,t.el.classList.add("vi")):(t.t=0,t.E=[0,0,0])}),{rootMargin:"0px",threshold:0});Ji.forEach(n=>IM.observe(n.el));function LM(n,e,t){let{p:i,w:s,h:r}=n,a=n.q.getBoundingClientRect();(en((Ve-a.top)/Math.min(Ve,a.height))>.18||n.t)&&(n.t+=e);let l=qe?6:n.t,c=Cn(l/2.2),u=en((Ve-a.top)/(Ve+a.height))-.5;if(n.n>1||n.P&&vt){let h=n.P&&vt?n.P.length:n.n;for(let d=0;d<h;d++){let p=n.P&&vt?n.P[d]:{y:d*r/h,h:r/h};a.top+p.y+Math.min(p.h,Ve)*.2<Ve&&(n.E[d]=qe?1:en((n.E[d]||0)+e/1.5))}}if(n.S){let h=s/r<1&&i.pan?_n(i.pan[0],i.pan[1],.5-.5*Math.cos(l*Math.PI/9)):null;n.S.enq(s,r,1,_n(1.09,1.02,c),h),Qa&&(n.S.n>1||t%2===0)&&n.S.pinta(qe?8:l+1.2,n.S.n>1&&!qe?t%2:-1)}else if(i.tipo==="foto"){let h=n.im;if(!h.naturalWidth||n.fw===s&&n.fh===r&&n.fs===h.currentSrc)return;n.fw=s,n.fh=r,n.fs=h.currentSrc;let d=h.naturalWidth/h.naturalHeight,p=Math.max(s/d,r),g=p*d,v=i.cx||[.2,.8],f=en(r/2-(v[0]+v[1])/2*p,r-p,0);h.style.width=g+"px",h.style.transform=`translate3d(${(s-g)/2}px,${f}px,0)`}else if(i.tipo==="plano"&&vt)[...n.q.children].forEach((h,d)=>{let p=n.P?.[d];if(!p)return;let g=Cn(n.E[d]||0);h.style.height=p.h+"px",h.style.boxShadow="0 18px 40px -18px #0007",h.style.transform=`translate3d(${(s-p.l)/2}px,${p.y+(1-g)*26}px,0) rotate(${(1-g)*(d%2?2:-2)}deg)`});else if(i.tipo==="plano"&&n.el.classList.contains("al")){let h=[...n.q.children],d=h.map(y=>(y.naturalWidth||5)/(y.naturalHeight||7)),p=h.length>1,g=r*.035,v=p?Math.min((r*.88-g)/d.reduce((y,b)=>y+(b>1?5:7),0),s*.8/7):0,f=Math.min(r*.88,s*.8/d[0]),m=p?(r-g-d.reduce((y,b)=>y+(b>1?5:7),0)*v)/2:(r-f)/2;h.forEach((y,b)=>{let _=p?(d[b]>1?5:7)*v:f,E=qe?1:Cn((l+.15)/(1.7-b*.2)-b*.08),A=qe?0:Math.sin(l*.6+b*1.7)*r*.004*E;y.style.height=_+"px",y.style.boxShadow="0 18px 40px -18px #0007",y.style.transform=`translate3d(${(s-_*d[b])/2}px,${m+(1-E)*r*.12+A}px,0) rotate(${(1-E)*(b%2?3:-3)}deg)`,m+=_+g})}else if(i.tipo==="plano"){let h=[...n.q.children],d=h.map(y=>(y.naturalWidth||5)/(y.naturalHeight||7)),p=s*.05,g=d.map(y=>y>1?.7:1),v=d.reduce((y,b,_)=>y+b*g[_],0),f=Math.min(r*.68,(s*.8-p*(h.length-1))/v),m=(s-f*v-p*(h.length-1))/2;h.forEach((y,b)=>{let _=f*g[b],E=qe?1:Cn((l+.15)/(1.7-b*.25)-b*.08),A=qe?0:Math.sin(l*.6+b*1.7)*r*.006*E;y.style.height=_+"px",y.style.boxShadow="0 18px 40px -18px #0007",y.style.transform=`translate3d(${m}px,${r/2-_/2+(1-E)*r*.2+A}px,0) rotate(${(1-E)*(b%2?4:-4)}deg)`,m+=_*d[b]+p})}else if(i.q==="bi9"&&Ic)Ic.pinta(l+.8,qe);else if(i.q==="cr"&&Lc)Ph.e=qe?1:en(l/1.5),Ph.E=n.E,Lc.passo(e,l,qe);else if(i.q==="cr9"&&Dc)Ih.e=qe?1:en(l/1.8),Ih.E=n.E,Dc.passo(e,l,qe);else if(i.q==="pul"&&Nc)mm.r=qe?1:en((l-.3)/3.8),Nc.pinta(l,qe);else if(i.q==="tel"&&Ka&&Qa){Dh.parentNode!==n.q&&n.q.append(Dh),Lh.e=qe?1:en(l/1.2),Lh.E=n.E;let h=t%2,d=Ka.fones[h];(!qe||d.uma!==i.c)&&((h?hp:up)(d.c,qe?1:l,i.c==="nosi"),d.t.needsUpdate=!0,d.uma=i.c),Ka.pinta(l,qe)}}var di={i:-1,P:Ki(".mot p")};function gm(n,e,t){let i=Sn?e<Ve*.72?0:e<Ve*1.5?1:e<Ve*2.22?2:3:-1;if(i===di.i&&!t)return;let s=di.P[di.i],r=di.P[i];di.i=i;let a=qe||t?0:1;if(gsap.killTweensOf([...di.P,...di.P.flatMap(o=>[...o.children]),n]),di.P.forEach(o=>{o!==s&&o!==r&&gsap.set(o,{autoAlpha:0})}),s&&gsap.to(s,{autoAlpha:0,duration:.5*a,ease:"sine.inOut"}),r){let o=r.querySelectorAll("span");gsap.set(r,{autoAlpha:1,delay:s?.42*a:0}),gsap.fromTo(o,{opacity:0},{opacity:1,duration:.9*a,ease:"sine.inOut",stagger:{amount:Math.min(1.1,o.length*.09)*a},delay:(s?.45:.15)*a})}gsap.to(n,{ent:i===3?1:0,duration:(i===3?1.6:.9)*a,ease:Zi})}function xm(n,e){let t=n.e.getBoundingClientRect(),i=en((-t.top-n.P)/(t.height-Ve-n.P));if(!n.grelha&&(t.bottom>-Ve&&gm(n,-t.top),i<.6&&!Yt.on&&(Yt.feito=qe),!Yt.feito&&Sn&&St&&t.bottom>-Ve*1.5&&i>=zn.pl&&(n.s>.616||t.bottom<Ve))){n.s=zn.pl,scrollTo(0,eo(n,zn.pl)),Object.assign(St.v,{e:1,f:10,s:1,j:0,op:1,zo:0,zi:n.zi,zy:.42,oc:-1,dy:0}),ys.parentNode!==n.st&&(n.st.prepend(ys),St.suja()),ys.style.visibility="inherit",St.pinta(),n.fa.style.visibility=n.pz.style.visibility="hidden",Yt.corre(n);return}if(t.top>Ve||t.bottom<0)return;n.s+=(i-n.s)*(qe?1:1-Math.exp(-e*13)),Math.abs(i-n.s)<2e-4&&(n.s=i);let s=n.s;if(St&&ys.parentNode!==n.st){if(t.top>Ve*.6&&t.top>0)return;n.st.prepend(ys),St.suja()}if(!St)return;let r=St.v,a=n.grelha?RM:zn,o=en((s-zn.v0)/zn.vl)*10,l=Math.min(9,Math.floor(o)),c=o-l,u=l+_n(c,c*c*(3-2*c),.25),h=n.grelha?1:en((s-zn.g0)/zn.gl),d=en((s-a.q0)/(a.q1-a.q0)),p=Cn(d/.42),g=Cn((d-.42)/.2),v=Cn((d-.64)/.36);n.gr=h>=1&&d<=0,n.q=v,Object.assign(r,{e:n.grelha?1:n.ent,f:n.grelha?10:u,s:h,j:0,op:1-Cn(d/.34),zo:0,zi:n.zi,zy:.42,oc:d>0?n.zi:-1,dy:n.grelha?0:_n(Pc.c0,Pc.c1,Cn(u)*(1-Cn(u-9)))}),ys.style.visibility=r.op>.003&&r.e>.001?"inherit":"hidden",r.op>.003&&St.pinta();{let S=Math.round(r.f),P=O=>String(O).padStart(2,"0"),w=S===0?"01":S>=10?"20":`${P(S*2)}\u2013${P(S*2+1)}`;n.di.textContent!==w&&(n.di.textContent=w);let D=(1-en(h*6))*(n.grelha?0:Cn((n.ent-.5)/.5));n.le.style.opacity=n.di.style.opacity=D,n.mg&&(n.mg.style.opacity=D,n.mg.style.visibility=D>.02?"inherit":"hidden")}if(n.no){let S=Cn((n.ent-.55)/.45)*(1-Cn((s-.004)/.03));n.no.style.opacity=S,n.no.style.visibility=S>.01?"inherit":"hidden"}n.grelha||DM(n);let f=St.px(n.zi),m=Math.min(Ve*.76,dt*.8*4/3),y=m*.75,b=_n(f.w,y,p),_=_n(f.x,dt/2,p),E=_n(f.y,Ve/2,p),A=n.pz.style;n.pz.style.visibility=d>0&&g<1?"inherit":"hidden",d>0&&(n.pz.src||(n.pz.src=PAGINAS[Rc[n.zi]]),A.width=y+"px",A.height=m+"px",A.transform=`translate(${_-b/2}px,${E-b*2/3}px) scale(${b/y})`,A.boxShadow=`0 ${24*p}px ${60*p}px -${20*p}px #0006`),n.fa.style.visibility=g>0?"inherit":"hidden";let x=v>=1;if(n.fa.classList.toggle("cheia",x),g>0){n.t=(n.t||0)+e,n.S.enq(dt,Ve,1,1,vt?.66:null);let S=new DOMMatrix(n.S.el.style.transform),P=(715*S.a+S.e)/dt,w=_n(Math.max(y/dt,m/Ve),1,v),D=_n(y,dt,v),O=_n(m,Ve,v),I=(dt-D)/2,F=(Ve-O)/2,k=Math.max(I+D-w*dt,Math.min(I,dt/2-w*dt*_n(P,.5,v))),W=(Ve-w*Ve)/2;n.fa.style.opacity=g,n.fa.style.transform=x?"none":`translate(${k}px,${W}px) scale(${w})`,n.fa.style.clipPath=x?"none":`inset(${(F-W)/w}px ${(k+w*dt-I-D)/w}px ${(W+w*Ve-F-O)/w}px ${(I-k)/w}px)`,Qa&&n.S.pinta(qe?8:n.t+1.2,qe||n.t<.1?-1:Dr%2)}else n.t=0}var an=n=>{let e=Zt[0],t=r=>eo(e,zn.v0+.046*r),i=en((an.on?an.n:Math.round(e.f0||0))+n,0,10);if(!Sn||Yt.on||an.on&&i===an.n)return;an.n=i,an.tw?.kill(),an.on=!0;let s={y:scrollY};an.tw=gsap.to(s,{y:i?t(i):eo(e,0),duration:qe?0:1.4,ease:"sine.inOut",onUpdate:()=>scrollTo(0,s.y),onComplete:()=>{an.on=!1},onInterrupt:()=>{an.on=!1}})};at("#r1 .st").insertAdjacentHTML("beforeend",["Page pr\xE9c\xE9dente","Page suivante"].map((n,e)=>`<button type="button" class="se" aria-label="${n}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${e?"M3 10h13M11 5l5 5-5 5":"M17 10H4M9 5l-5 5 5 5"}"/></svg></button>`).join(""));var to=Ki(".se");to.forEach((n,e)=>{n.onclick=()=>an(e?1:-1)});for(let n of["wheel","touchmove"])addEventListener(n,()=>an.on&&an.tw.kill(),{passive:!0});addEventListener("keydown",n=>{n.metaKey||n.ctrlKey||n.altKey||!/^Arrow(Left|Right)$/.test(n.key)||Zt[0].ent<.9||Zt[0].s>zn.g0||scrollY>Zt[0].e.offsetHeight||(n.preventDefault(),an(n.key==="ArrowRight"?1:-1))});var DM=n=>{let e=n.ent>.9&&n.s<zn.g0-.002;n.f0=en((n.s-zn.v0)/zn.vl)*10;let t=[n.f0>.5,n.f0<9.5];t.forEach((i,s)=>{to[s].classList.toggle("on",e&&i),to[s].classList.toggle("so",i&&!t[1-s])})},pt={on:!1,el:null,abre(n,e,t,i){let s=pt.el,r=pt.im;if(Gt.g=null,i){let[o,l]=Ir(i.k),c=Math.min(1,1600/Math.max(o,l));r=document.createElement("canvas"),r.width=o*c,r.height=l*c,r.naturalWidth=o*2,r.naturalHeight=l*2,r.complete=!0,r.setAttribute("role","img"),r.setAttribute("aria-label",e),Gt.g={cv:r,k:i.k,t:i.t+1}}s.firstElementChild.replaceWith(r),pt.on=!0,pt.de=document.activeElement,pt.y=scrollY,r.src=n,r.alt=e,s.inert=!1,Ht.classList.add("preso"),gsap.killTweensOf([s,r]),gsap.to(s,{autoAlpha:1,duration:qe?0:.5}),s.querySelector("button").focus({preventScroll:!0});let a=()=>{let o=r.naturalWidth/r.naturalHeight||.75,l=Math.min(Ve*(vt?.8:.92),(dt-(vt?24:160))/o,r.naturalHeight*(vt?.7:.8)),c=l*o;r.style.width=c+"px",!qe&&t&&gsap.fromTo(r,{x:t.left+t.width/2-dt/2,y:t.top+t.height/2-Ve/2,scale:t.width/c},{x:0,y:0,scale:1,duration:.85,ease:Zi})};r.complete&&r.naturalWidth?a():r.onload=a,pt.c=t},fecha(){if(!pt.on)return;if(pt.on=!1,pt.ax){let i=pt.ax;pt.ax=null,i.f.remove(),ja.splice(ja.indexOf(i),1)}let n=pt.el,e=n.firstElementChild,t=pt.c;n.inert=!0,setTimeout(()=>{pt.on||(Gt.g=null)},700),!qe&&t&&gsap.to(e,{x:t.left+t.width/2-dt/2,y:t.top+t.height/2-Ve/2,scale:t.width/e.offsetWidth,duration:.6,ease:Zi}),gsap.to(n,{autoAlpha:0,duration:qe?0:.5,delay:qe?0:.15}),!gn.on&&!Yt.on&&Ht.classList.remove("preso"),scrollTo(0,pt.y),pt.de?.focus?.({preventScroll:!0})}};{let n=pt.el=document.createElement("div");n.id="pg",n.inert=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-label","Page en grand"),n.innerHTML='<img alt=""><button type="button" class="xx" aria-label="Fermer"></button>',pt.im=n.firstElementChild,document.body.append(n),n.onclick=t=>{t.target!==n.firstElementChild&&pt.fecha()},addEventListener("keydown",t=>{t.key==="Escape"&&pt.on&&(t.stopImmediatePropagation(),pt.fecha())},!0);let e=(t,i)=>{if(!t.gr||Yt.on)return-1;let s=t.st.getBoundingClientRect();return Rc.findIndex((r,a)=>{let o=St.px(a);return Math.abs(i.clientX-s.left-o.x)<o.w/2&&Math.abs(i.clientY-s.top-o.y)<o.w*2/3})};for(let t of Zt)t.st.addEventListener("pointermove",i=>{t.st.style.cursor=e(t,i)>=0?"zoom-in":""}),t.st.addEventListener("click",i=>{let s=e(t,i);if(s<0)return;at("#ng").classList.add("visto");let r=St.px(s),a=t.st.getBoundingClientRect().top;pt.abre(PAGINAS[Rc[s]],`Page ${s+1} du magazine`,{left:r.x-r.w/2,top:a+r.y-r.w*2/3,width:r.w,height:r.w*4/3})})}var Sn=!1,Uh=(()=>{let n=performance.getEntriesByType?.("navigation")[0]?.type,e=0,t=history.state?.sitio;try{e=sessionStorage.getItem("intro"),t||=JSON.parse(sessionStorage.getItem("sitio"))}catch{}return{viu:!!e||n==="reload",p:t}})(),vm=()=>Ki("#corpo>section:not(.pcs),#corpo .pc").filter(n=>n.offsetHeight),sm=0,ym=()=>{if(!Sn||Yt.on)return;let n=vm(),e=0;n.forEach((s,r)=>{s.getBoundingClientRect().top<=Ve*.4&&(e=r)});let t=n[e].getBoundingClientRect(),i={k:e,o:-t.top/t.height};try{history.replaceState({sitio:i},"")}catch{}try{sessionStorage.setItem("sitio",JSON.stringify(i))}catch{}};addEventListener("scroll",()=>{clearTimeout(sm),sm=setTimeout(ym,180)},{passive:!0});addEventListener("pagehide",ym);function Fh(n){if(!Sn)return;an.tw?.kill(),Yt.feito=!0,scrollTo(0,n),Zt.forEach(t=>{t.s=PM(t)});let e=Zt[0];gm(e,scrollY-e.e.offsetTop,1),e.ent=di.i===3?1:0}var Mm=()=>{let n=Uh.p,e=n&&vm()[n.k];if(e){let t=e.getBoundingClientRect();Fh(Math.max(0,scrollY+t.top+n.o*t.height))}};function no(){Sn=!0,no.fim?.(),no.fim=null,Ht.classList.remove("preso");try{sessionStorage.setItem("intro",1)}catch{}}var _m,NM=new Promise(n=>{_m=n});async function UM(){await Promise.race([NM,new Promise(n=>setTimeout(n,3500))]),gsap.timeline().fromTo("#intro",{clipPath:"inset(0% 0 0% 0)"},{clipPath:"inset(0% 0 100% 0)",duration:1.2,ease:Zi},0).add(no,1).add(()=>{let n=at("#intro");n.style.display="none",n.style.clipPath="",at("#ab").src="about:blank"},1.3)}var Ur=(n=()=>{},e=0)=>new Promise(t=>{let i=0,s=async()=>{i||(i=1,removeEventListener("message",r),n(),e&&(await Promise.race([e,new Promise(a=>setTimeout(a,3500))]),Ht.classList.remove("preso"),Sn=!0,Mm(),Sn=!1,Ht.classList.add("preso")),UM().then(t))},r=a=>{a.source===at("#ab").contentWindow&&(a.data==="abertura:frase"&&n(),a.data==="abertura:fim"&&s())};addEventListener("message",r),Ur.salta=s,at("#ab").src="abertura.html"+(e?"?curta":""),setTimeout(s,4e4)}),Yt={feito:qe,on:!1,corre(n){Yt.feito=Yt.on=!0,Ht.classList.add("preso");let e=at("#c-planta"),t=Tp(Nh(),Ve,dt),i=St.px(7),s=St.px(8),r=Nh(),a=at("#plan"),o=i.x-i.w/2,l=i.y-i.w*2/3,c=(s.x+s.w/2-o)/r.w;e.style.visibility="visible";let u={p:0},h=()=>{let v=Cn(u.p);e.style.setProperty("--v",en(v*1.6)),a.style.transform=`translate(${_n(o,r.x,v)}px,${_n(l,r.y,v)}px) scale(${_n(c,1,v)/1.5})`};t.tl.pause(0),h();let d=()=>{t.tl.kill(),gsap.killTweensOf(u),e.style.visibility="hidden",Yt.on=!1,Ht.classList.remove("preso"),removeEventListener("keydown",p),at("#passa").onclick=null,g.kill(),gsap.set("#lado,#fios",{opacity:""}),Yt.feito=!0},p=v=>v.key==="Escape"&&d();addEventListener("keydown",p),at("#passa").onclick=d,Yt.P=t,Yt.linha=null;let g=gsap.timeline().to(u,{p:1,duration:1,ease:"none",onUpdate:h}).add(()=>t.tl.play()).to({},{duration:t.fim+.3}).add(()=>{gsap.to("#lado",{opacity:0,duration:.4}),gsap.to("#fios",{opacity:0,duration:.5}),t.volta(r)}).to(u,{p:0,duration:.95,ease:"none",onUpdate:h},"+=.9").add(d)}};vs.querySelector("#r1 .st").insertAdjacentHTML("beforeend",'<div id="c-planta"><div id="plan"><div id="pagina" role="img" aria-label="Double page Porsche 911, pages 08 et 09 du magazine"><img src="img/dupla_g.webp" alt=""></div><svg id="fios" aria-hidden="true"></svg></div><div id="lado"><p class="leg"><span>Anatomie d\u2019une double page</span><span>08\u201309</span></p><div id="ns"></div></div><button type="button" id="passa">Passer</button></div>');var Eh=!1;function Sm(){if(!Sn||Eh||Yt.on||Pt.on)return;if(qe){scrollTo(0,0);return}Eh=!0,Sn=!1,Yt.feito=!1,an.tw?.kill(),Ht.classList.add("preso");let n=at("#intro");n.style.display="",n.style.background="#000",gsap.fromTo(n,{autoAlpha:0},{autoAlpha:1,duration:.6,onComplete:()=>{scrollTo(0,0),Zt[0].s=Zt[0].ent=0,di.i=-1,gsap.set(di.P,{autoAlpha:0}),Oh(),Ur();let e=t=>{t.type==="wheel"&&t.deltaY<12||t.type==="keydown"&&!["ArrowDown","PageDown"," ","Escape","Enter"].includes(t.key)||Ur.salta()};for(let t of["wheel","touchmove","keydown"])addEventListener(t,e,{passive:!0});no.fim=()=>{for(let t of["wheel","touchmove","keydown"])removeEventListener(t,e);Eh=!1}}})}at("#top a").onclick=n=>{n.preventDefault(),Fr(),Sm()};var rm=0,Dr=0,_s=0,am=0,Pt={i:-1,on:!1,tw:null},mn=at("#hs"),Fc=()=>{let n=kn.pontos[Pt.i];if(mn.classList.toggle("on",!!n&&!Pt.on),!n)return;mn.lastElementChild.textContent=n.x,mn.setAttribute("aria-label",n.x);let[e,t,i,s]=n.p(dt,Ve,vt);mn.classList.toggle("bo",!!i),mn.classList.toggle("gd",!i),mn.style.setProperty("--w",(i||0)+"px"),mn.style.setProperty("--h",(s||0)+"px"),mn.style.transform=`translate(${e}px,${t}px)`,mn.classList.toggle("esq",e>dt*.62)},Oh=()=>{Pt.tw?.kill(),Pt.i=-1,Pt.on=!1,_s=0,mn.classList.remove("on"),at("#segue").classList.remove("on")},Vs=!1,om=0,Oc=()=>{if(!Vs){Vs=!0,Ht.classList.remove("fechada");try{sessionStorage.setItem("arena",1)}catch{}}};try{Vs=!!sessionStorage.getItem("arena")}catch{}Ht.classList.toggle("fechada",!Vs);var Cc=n=>{n>0&&!Vs&&!Pt.on&&Pt.i>=0&&mn.classList.contains("on")&&$a.getBoundingClientRect().top<Ve*.3&&(mn.classList.remove("ola"),mn.offsetWidth,mn.classList.add("ola"))},bm=0;addEventListener("wheel",n=>{performance.now()-(Cc.t||0)>900&&(Cc.t=performance.now(),Cc(n.deltaY))},{passive:!0});addEventListener("touchstart",n=>{bm=n.touches[0].clientY},{passive:!0});addEventListener("touchend",n=>Cc(bm-n.changedTouches[0].clientY-30),{passive:!0});function Bh(n){let e=kn.pontos[n],t=e?e.l:kn.cap.dur;Pt.i=n,Pt.on=!0,mn.classList.remove("on"),Pt.tw?.kill(),gsap.ticker.lagSmoothing(0);let i={l:_s};Pt.tw=gsap.to(i,{l:t,duration:qe?0:kn.tempo(_s,t),ease:"none",onUpdate:()=>{_s=i.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),Pt.on=!1,_s=t,n||Ht.classList.remove("preso"),e||Oc(),Fc()}})}mn.onclick=()=>{Pt.on||Bh(Pt.i+1)};var FM=()=>{Ht.classList.remove("preso"),Pt.i===0&&Pt.on&&(Pt.tw.kill(),gsap.ticker.lagSmoothing(500,33),Pt.on=!1,_s=kn.pontos[0].l,Fc());let n={y:scrollY};gsap.to(n,{y:at("#profil").getBoundingClientRect().top+scrollY,duration:qe?0:1.3,ease:"power2.inOut",onUpdate:()=>scrollTo(0,n.y)})};at("#segue").onclick=FM;function OM(n){am+=n;let e=$a.getBoundingClientRect();e.top<Ve*3&&kn.pede(),e.top>Ve*.6&&Pt.i>=0&&Oh(),e.top<Ve&&e.bottom>0?(Pt.i<0&&e.top<=2&&e.bottom>Ve*.7&&kn.pronto&&!Yt.on&&(scrollTo(0,$a.offsetTop),qe||Ht.classList.add("preso"),Bh(0)),!Vs&&Pt.i<0&&!kn.pronto&&Sn&&(om+=n,om>14&&Oc()),at("#segue").classList.toggle("on",Vs&&!Pt.on),xt.on||kn.pinta(Math.max(_s,.35),am,n,Dr),e.bottom<48&&at("#top").classList.remove("some")):kn.dorme()}var xt={on:!1,el:at("#livre"),abre(){if(xt.on)return;xt.on=!0,xt.ant=document.activeElement,kn.larga(),Ht.classList.add("preso"),xt.el.className="on",xt.el.inert=!1;let n=document.createElement("iframe");n.title="GRIDX Arena en 3D",n.src="arena/index.html?libre"+(vt||matchMedia("(pointer:coarse)").matches?"&leve":""),xt.el.prepend(xt.f=n),clearTimeout(xt.t),xt.t=setTimeout(()=>xt.el.classList.contains("ok")||xt.el.classList.add("falha"),45e3),at("#fecha3").focus()},fecha(){xt.on&&(xt.on=!1,clearTimeout(xt.t),xt.el.className="",xt.el.inert=!0,Ht.classList.remove("preso"),xt.f.remove(),xt.ant?.focus?.({preventScroll:!0}))}};addEventListener("message",n=>{!xt.f||n.source!==xt.f.contentWindow||(n.data==="arena:livre"&&(xt.el.classList.remove("falha"),xt.el.classList.add("ok"),xt.f.focus()),n.data==="arena:semgl"&&xt.el.classList.add("falha"),n.data==="arena:fecha"&&xt.fecha())});at("#entra").onclick=xt.abre;at("#fecha3").onclick=xt.fecha;addEventListener("keydown",n=>n.key==="Escape"&&xt.fecha());var Fi=at("#menu"),Nr=at("#bmenu"),Fr=()=>{Fi.classList.remove("on"),Fi.inert=!0,Nr.setAttribute("aria-expanded",!1),Nr.textContent="Menu",Uc.classList.remove("men")};Nr.onclick=()=>{if(Fi.classList.contains("on")){Fr();return}Sn&&(Fi.classList.add("on"),Fi.inert=!1,Nr.setAttribute("aria-expanded",!0),Nr.textContent="Fermer",Uc.classList.add("men"))};Fi.onclick=n=>{let e=n.target.closest("[data-v]");if(e){let t=e.dataset.v;(t==="profil"||t==="projets"||t==="contact")&&Oc();let i=t==="r1"?eo(Zt[0],0):at("#"+t).getBoundingClientRect().top+scrollY;Fr(),Fh(i),t!=="c-arena"&&Oh()}else n.target===Fi&&Fr()};addEventListener("keydown",n=>{n.key==="Escape"&&Fi.classList.contains("on")&&(Fr(),Nr.focus())});addEventListener("wheel",()=>Fi.classList.contains("on")&&Fr(),{passive:!0});var Uc=at("#top"),lm=null,cm=!1;function BM(){let n=i=>{let s=i.getBoundingClientRect();return s.top<=27&&s.bottom>=27},e=n($a)||Zt.some(i=>i.q>.93&&n(i.st))||Ji.some(i=>i.on&&!i.el.dataset.f&&i.w>dt*.85&&n(i.q));e!==lm&&(lm=e,Uc.classList.toggle("esc",e));let t=!e&&!Zt.some(i=>n(i.st));t!==cm&&(cm=t,Uc.classList.toggle("liso",t))}function Tm(n){requestAnimationFrame(Tm);let e=Math.min(.05,(n-rm)/1e3||0);if(rm=n,Dr++,Dr%4===0&&BM(),Zt.forEach(t=>xm(t,e)),Sn){OM(e);for(let t of Ji)t.on&&!gn.on&&LM(t,e,Dr)}(gn.on||Gt.g)&&Gt.passo(e,Dr),Sn&&!gn.on&&pm.forEach(t=>t.passo(e)),Ja()}var um=at("#desce"),zM=at("#ng");function Ja(){let n=Fi.classList.contains("on")||pt.on||Yt.on||gn.on||!Sn,e=!n&&St?Zt.find(s=>{let r=s.e.getBoundingClientRect();return s.gr&&r.top<=4&&r.bottom>=Ve-4}):null,t=!n&&scrollY<24,i=t?1:e?2:0;if(e){let s=0;for(let a=0;a<20;a++){let o=St.px(a);s=Math.max(s,o.y+o.w*2/3)}let r=Math.round((s+Ve)/2)+"px";r!==Ja.y&&(Ja.y=r,Ht.style.setProperty("--dy",r))}i!==Ja.k&&(Ja.k=i,um.classList.toggle("on",i>0),um.classList.toggle("gr",i===2),zM.classList.toggle("on",i===2))}history.scrollRestoration="manual";(async()=>{Ht.classList.add("preso"),Ms(),await yp(),qe&&(at("#intro").style.display="none",no()),requestAnimationFrame(Tm);let n=null,e,t=new Promise(s=>{e=s});!qe&&Uh.viu?n=Ur(void 0,t):qe||await new Promise(s=>{n=Ur(s)}),await(async()=>{await xs("paginas"),St=ep(ys,Rc,fm,vt?900:1300),Ms(),qe&&Mm();for(let s of[0,1,2,3,8,9,10,11,4,5,6,7,18,19,12,13,14,15,16,17])await St.enche(s),await Hs(),s===11&&_m()})(),Uh.viu||await n,await Promise.all([xs("nosi"),xs("expo911"),xs("mupis"),xs("vivo")]),await Promise.all([A911.carrega(FOTOS911),NOSI.carrega(),MUPIS.carrega(),VIVO.carrega()]),Qa=window.MOTOR=!0,await Hs(),await Promise.all([xs("cartoes"),xs("telefone")]),await xs("cartoes911");{let s=document.createElement("canvas");s.width=2400,s.height=53;let r=s.getContext("2d");r.fillStyle="#0c0c0c",r.fillRect(0,0,2400,53),r.fillStyle="#fff",r.textBaseline="middle";for(let a=0;a<4;a++)r.font="30px Titulo,TituloA,serif",r.fillText("GALLERIA 610",a*600+30,28),r.font="17px Texto",r.fillText("THE SHAPE OF SPEED",a*600+290,28);CARTOES.gl=s.toDataURL(),CARTOES.gv=Vp(at)}Ic=pp(Ec("bi9").cv,CARTOES),await Hs(),Dc=xh(Ec("cr9").cv,CARTOES,Ih),Ms(),await Hs(),Nc=mp(Ec("pul").cv,CARTOES,mm),await Hs(),Lc=xh(Ec("cr").cv,CARTOES,Ph),await Hs(),kn.poeMac(),await Hs(),Ka=vp(Dh,TELEFONE,Lh),Ms(),window.site3.tudo=1,e()})();var Ec=n=>Ji.find(e=>e.p.q===n),hm,dm=0;addEventListener("resize",()=>{clearTimeout(hm),hm=setTimeout(()=>{(Ht.clientWidth!==dm||!vt)&&(dm=Ht.clientWidth,Ms())},120)});addEventListener("load",Ms);window.site3={DES:pm,MO:Gt,abreFim:Oc,arS:n=>{_s=n},marca:Fc,PG:pt,DO:gn,filme:Ur,vira:an,recomeca:Sm,revs:Zt,vivos:Ji,anda:xm,mede:Ms,desenha:fm,PL:Yt,AF:Pt,L3:xt,yde:eo,salto:Fh,arVai:Bh,rev:()=>St};})();
