(()=>{var Zd=0,ku=1,Jd=2;var ci=1,Fl=2,Ni=3,Hn=0,Ot=1,en=2,Ys=0,Pr=1,Hu=2,Vu=3,Gu=4,jd=5;var Zs=100,Kd=101,Qd=102,$d=103,ef=104,tf=200,nf=201,sf=202,rf=203,Wu=204,qu=205,af=206,of=207,lf=208,cf=209,uf=210,hf=211,df=212,ff=213,pf=214,tl=0,nl=1,il=2,yr=3,sl=4,rl=5,al=6,ol=7,Ol=0,mf=1,gf=2,Ui=0,Xu=1,Yu=2,Zu=3,Ua=4,Ju=5,ju=6,Ku=7;var Qu=300,$i=301,_s=302,Js=303,Fa=304,ps=1e3,Si=1001,ll=1002,Gt=1003,Bl=1004;var $u=1005;var Sn=1006,xf=1007;var js=1008;var Pn=1009,eh=1010,th=1011,Ir=1012,zl=1013,ui=1014,Vn=1015,hi=1016,kl=1017,Hl=1018,Ks=1020,nh=35902,ih=35899,sh=1021,rh=1022,di=1023,Ai=1026,Fi=1027,Vl=1028,Gl=1029,Ss=1030,Wl=1031;var ql=1033,Oa=33776,Ba=33777,za=33778,ka=33779,Xl=35840,Yl=35841,Zl=35842,Jl=35843,jl=36196,Kl=37492,Ql=37496,$l=37488,ec=37489,Ha=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,uc=37816,hc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,xc=36494,vc=36495,yc=36283,Mc=36284,Va=36285,_c=36286;var oa=2300,cl=2301,Qo=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402;var vf=3200;var Ga=0,yf=1,es="",zt="srgb",la="srgb-linear",ca="linear",wt="srgb";var $o=7680;var Mf=519,_f=512,Sf=513,bf=514,ah=515,Af=516,Tf=517,oh=518,lh=519,wf=35044;var ch="300 es",Zn=2e3,Mr=2001;function b0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return true;return false}var A0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(A0.Float16Array=Float16Array);function T0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ef(){let n=_r("canvas");return n.style.display="block",n}var fd={},Sr=null;function uh(...n){let e="THREE."+n.shift();Sr?Sr("log",e,...n):console.log(e,...n)}function Rf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Rf(n);let e="THREE."+n.shift();if(Sr)Sr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=Rf(n);let e="THREE."+n.shift();if(Sr)Sr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Jn(...n){let e=n.join(" ");e in fd||(fd[e]=true,Ze(...n))}function Cf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Pf={[tl]:tl,[il]:al,[sl]:sl,[yr]:rl,[nl]:nl,[al]:il,[ol]:ol,[rl]:yr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?false:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,ul=180/Math.PI;function Lr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function w0(n,e){return(n%e+e)%e}function nu(n,e,t){return(1-t)*n+t*e}function Sc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function R0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Me=class{static{this.prototype.isVector2=true}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=true,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],h=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==u||d!==m){let p=l*h+c*u+d*m+f*v;p<0&&(h=-h,u=-u,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let M=Math.acos(p),_=Math.sin(M);g=Math.sin(g*M)/_,o=Math.sin(o*M)/_,l=l*g+h*o,c=c*g+u*o,d=d*g+m*o,f=f*g+v*o}else{l=l*g+h*o,c=c*g+u*o,d=d*g+m*o,f=f*g+v*o;let M=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=M,c*=M,d*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+d*f+l*u-c*h,e[t+1]=l*m+d*h+c*f-o*u,e[t+2]=c*m+d*u+o*h-l*f,e[t+3]=d*m-o*f-l*h-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=true){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),f=o(r/2),h=l(i/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"YXZ":this._x=h*d*f+c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"ZXY":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f-h*u*m;break;case"ZYX":this._x=h*d*f-c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f+h*u*m;break;case"YZX":this._x=h*d*f+c*u*m,this._y=c*u*f+h*d*m,this._z=c*d*m-h*u*f,this._w=c*d*f-h*u*m;break;case"XZY":this._x=h*d*f-c*u*m,this._y=c*u*f-h*d*m,this._z=c*d*m+h*u*f,this._w=c*d*f+h*u*m;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===true&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],h=i+o+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=true}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*d,this.y=i+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new W,pd=new Cn,Qe=class{static{this.prototype.isMatrix3=true}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],h=i[2],u=i[5],m=i[8],v=s[0],p=s[3],g=s[6],M=s[1],_=s[4],y=s[7],T=s[2],A=s[5],x=s[8];return r[0]=a*v+o*M+l*T,r[3]=a*p+o*_+l*A,r[6]=a*g+o*y+l*x,r[1]=c*v+d*M+f*T,r[4]=c*p+d*_+f*A,r[7]=c*g+d*y+f*x,r[2]=h*v+u*M+m*T,r[5]=h*p+u*_+m*A,r[8]=h*g+u*y+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,h=o*l-d*r,u=c*r-a*l,m=t*f+i*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-d*i)*v,e[2]=(o*i-s*a)*v,e[3]=h*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=u*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return false;return true}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new Qe,md=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function C0(){let n={enabled:true,workingColorSpace:la,spaces:{},convert:function(s,r,a){return this.enabled===false||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[la]:{primaries:e,whitePoint:i,transfer:ca,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var pt=C0();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=_r("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,br=class{constructor(e=null){this.isTextureSource=true,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Lr(),this.data=e,this.dataReady=true,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===true&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ru(s[a].image)):r.push(ru(s[a]))}else r=ru(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var I0=0,au=new W,vn=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Si,s=Si,r=Sn,a=js,o=di,l=Pn,c=n.DEFAULT_ANISOTROPY,d=es){super(),this.isTexture=true,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Lr(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=true,this.matrix=new Qe,this.generateMipmaps=true,this.mipmapsAutoUpdate=true,this.premultiplyAlpha=false,this.flipY=true,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=false,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=false,this.normalized=false}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=true,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===true&&(this.version++,this.source.needsUpdate=true)}set needsPMREMUpdate(e){e===true&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Qu;vn.DEFAULT_ANISOTROPY=1;var It=class{static{this.prototype.isVector4=true}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(u+1)/2,T=(g+1)/2,A=(d+h)/4,x=(f+v)/4,S=(m+p)/4;return _>y&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=x/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(f-v)/M,this.z=(h-d)/M,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:false,internalFormat:null,minFilter:Sn,depthBuffer:true,stencilBuffer:false,resolveColorBuffer:true,resolveDepthBuffer:true,resolveStencilBuffer:true,storeMultisampledColorBuffer:true,storeMultisampledDepthBuffer:true,storeMultisampledStencilBuffer:true,depthTexture:null,samples:0,count:1,depth:1,multiview:false,useArrayDepthTexture:false},i),this.isRenderTarget=true,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=false,this.viewport=new It(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=true,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:false,flipY:false,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==true&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=true,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends dl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=true}},ua=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=true,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Si,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=true,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Si,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mt=class n{static{this.prototype.isMatrix4=true}constructor(e,t,i,s,r,a,o,l,c,d,f,h,u,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,f,h,u,m,v,p)}set(e,t,i,s,r,a,o,l,c,d,f,h,u,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=f,g[14]=h,g[3]=u,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*d,u=a*f,m=o*d,v=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=u+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+u*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,u=l*f,m=c*d,v=c*f;t[0]=h+v*o,t[4]=m*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=u*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,u=l*f,m=c*d,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*d,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,u=a*f,m=o*d,v=o*f;t[0]=l*d,t[4]=m*c-u,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=u*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,u=a*c,m=o*l,v=o*c;t[0]=l*d,t[4]=v-h*f,t[8]=m*f+u,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=u*f+m,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,u=a*c,m=o*l,v=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=h*f+v,t[5]=a*d,t[9]=u*f-m,t[2]=m*f-u,t[6]=o*d,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L0,e,D0)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),us.crossVectors(i,Nn),us.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),us.crossVectors(i,Nn)),us.normalize(),Ao.crossVectors(Nn,us),s[0]=us.x,s[4]=Ao.x,s[8]=Nn.x,s[1]=us.y,s[5]=Ao.y,s[9]=Nn.y,s[2]=us.z,s[6]=Ao.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],h=i[9],u=i[13],m=i[2],v=i[6],p=i[10],g=i[14],M=i[3],_=i[7],y=i[11],T=i[15],A=s[0],x=s[4],S=s[8],P=s[12],w=s[1],D=s[5],O=s[9],L=s[13],U=s[2],B=s[6],G=s[10],R=s[14],z=s[3],H=s[7],I=s[11],q=s[15];return r[0]=a*A+o*w+l*U+c*z,r[4]=a*x+o*D+l*B+c*H,r[8]=a*S+o*O+l*G+c*I,r[12]=a*P+o*L+l*R+c*q,r[1]=d*A+f*w+h*U+u*z,r[5]=d*x+f*D+h*B+u*H,r[9]=d*S+f*O+h*G+u*I,r[13]=d*P+f*L+h*R+u*q,r[2]=m*A+v*w+p*U+g*z,r[6]=m*x+v*D+p*B+g*H,r[10]=m*S+v*O+p*G+g*I,r[14]=m*P+v*L+p*R+g*q,r[3]=M*A+_*w+y*U+T*z,r[7]=M*x+_*D+y*B+T*H,r[11]=M*S+_*O+y*G+T*I,r[15]=M*P+_*L+y*R+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],h=e[10],u=e[14],m=e[3],v=e[7],p=e[11],g=e[15],M=l*u-c*h,_=o*u-c*f,y=o*h-l*f,T=a*u-c*d,A=a*h-l*d,x=a*f-o*d;return t*(v*M-p*_+g*y)-i*(m*M-p*T+g*A)+s*(m*_-v*T+g*x)-r*(m*y-v*A+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],h=e[10],u=e[11],m=e[12],v=e[13],p=e[14],g=e[15],M=t*o-i*a,_=t*l-s*a,y=t*c-r*a,T=i*l-s*o,A=i*c-r*o,x=s*c-r*l,S=d*v-f*m,P=d*p-h*m,w=d*g-u*m,D=f*p-h*v,O=f*g-u*v,L=h*g-u*p,U=M*L-_*O+y*D+T*w-A*P+x*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(o*L-l*O+c*D)*B,e[1]=(s*O-i*L-r*D)*B,e[2]=(v*x-p*A+g*T)*B,e[3]=(h*A-f*x-u*T)*B,e[4]=(l*w-a*L-c*P)*B,e[5]=(t*L-s*w+r*P)*B,e[6]=(p*y-m*x-g*_)*B,e[7]=(d*x-h*y+u*_)*B,e[8]=(a*O-o*w+c*S)*B,e[9]=(i*w-t*O-r*S)*B,e[10]=(m*A-v*y+g*M)*B,e[11]=(f*y-d*A-u*M)*B,e[12]=(o*P-a*D-l*S)*B,e[13]=(t*D-i*P+s*S)*B,e[14]=(v*_-m*T-p*M)*B,e[15]=(d*T-f*_+h*M)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,f=o+o,h=r*c,u=r*d,m=r*f,v=a*d,p=a*f,g=o*f,M=l*c,_=l*d,y=l*f,T=i.x,A=i.y,x=i.z;return s[0]=(1-(v+g))*T,s[1]=(u+y)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(u-y)*A,s[5]=(1-(h+g))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(m+_)*x,s[9]=(p-M)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,d=1/o,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Zn,l=false){let c=this.elements,d=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Zn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Mr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Zn,l=false){let c=this.elements,d=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),u=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Zn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Mr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return false;return true}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sr=new W,si=new Mt,L0=new W(0,0,0),D0=new W(1,1,1),us=new W,Ao=new W,Nn=new W,xd=new Mt,vd=new Cn,wi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=true,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=true){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===true&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N0=0,yd=new W,rr=new Cn,Xi=new Mt,To=new W,Qr=new W,U0=new W,F0=new Cn,Md=new W(1,0,0),_d=new W(0,1,0),Sd=new W(0,0,1),bd={type:"added"},O0={type:"removed"},ar={type:"childadded",child:null},ou={type:"childremoved",child:null},lu=true,cu=true,bn=class n extends Ti{constructor(){super(),this.isObject3D=true,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new wi,i=new Cn,s=new W(1,1,1);function r(){i.setFromEuler(t,false)}function a(){t.setFromQuaternion(i,void 0,false)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:true,enumerable:true,value:e},rotation:{configurable:true,enumerable:true,value:t},quaternion:{configurable:true,enumerable:true,value:i},scale:{configurable:true,enumerable:true,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Qe}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=false,this.layers=new ha,this.visible=true,this.castShadow=false,this.receiveShadow=false,this.frustumCulled=true,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=false,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,true)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?To.copy(e):To.set(e,t,i);let s=this.parent;this.updateWorldMatrix(true,false),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Qr,To,this.up):Xi.lookAt(To,Qr,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Xi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bd),ar.child=e,this.dispatchEvent(ar),ar.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O0),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(true,false),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(true,false),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(false,true),e.dispatchEvent(bd),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(true,false),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Qr,e,U0),e}getWorldScale(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Qr,F0,e),e}getWorldDirection(e){this.updateWorldMatrix(true,false);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return true}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===false)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=true}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===true&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=false,e=true);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=false){let s=this.parent;if(e===true&&s!==null&&s.updateWorldMatrix(true,false)===true&&(i=true),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===true&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=false,i=true),t===true){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(false,true,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==true&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=true){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===true)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=e}};bn.DEFAULT_UP=new W(0,1,0);var Vt=class extends bn{constructor(){super(),this.isGroup=true,this.type="Group"}},B0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=false,this._hand.visible=false,this._hand.joints={},this._hand.inputState={pinching:false}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=false,this._targetRay.visible=false,this._targetRay.hasLinearVelocity=false,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=false,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=false,this._grip.visible=false,this._grip.hasLinearVelocity=false,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=false,this._grip.angularVelocity=new W,this._grip.eventsEnabled=false),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=false),this._grip!==null&&(this._grip.visible=false),this._hand!==null&&(this._hand.visible=false),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=true;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=true,g.jointRadius=p.radius),g.visible=p!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&h>u+m?(c.inputState.pinching=false,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=u-m&&(c.inputState.pinching=true,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=true,r.linearVelocity?(l.hasLinearVelocity=true,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=false,r.angularVelocity?(l.hasAngularVelocity=true,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=false,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=true,s.linearVelocity?(o.hasLinearVelocity=true,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=false,s.angularVelocity?(o.hasAngularVelocity=true,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=false,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=false,i.visible=false,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Os={h:0,s:0,l:0};function uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=true,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=w0(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uu(a,r,e+1/3),this.g=uu(a,r,e),this.b=uu(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=If[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return pt.workingToColorSpace(xn.copy(this),e),Math.round(ct(xn.r*255,0,255))*65536+Math.round(ct(xn.g*255,0,255))*256+Math.round(ct(xn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=zt){pt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Os),ri.s===0&&(ri.h=Os.h),Os.s===0&&(Os.h=ri.h);let i=nu(ri.h,Os.h,t),s=nu(ri.s,Os.s,t),r=nu(ri.l,Os.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new nt;nt.NAMES=If;var On=class extends bn{constructor(){super(),this.isScene=true,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new W,Yi=new W,hu=new W,Zi=new W,or=new W,lr=new W,Ad=new W,du=new W,fu=new W,pu=new W,mu=new It,gu=new It,xu=new It,da=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ai.subVectors(s,t),Yi.subVectors(i,t),hu.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Yi),l=ai.dot(hu),c=Yi.dot(Yi),d=Yi.dot(hu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,u=(c*l-o*d)*h,m=(a*d-o*l)*h;return r.set(1-u-m,m,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?false:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(e,t),gu.fromBufferAttribute(e,i),xu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mu,r.x),a.addScaledVector(gu,r.y),a.addScaledVector(xu,r.z),a}static isFrontFacing(e,t,i,s){return ai.subVectors(i,t),Yi.subVectors(e,t),ai.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ai.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),du.subVectors(e,i);let l=or.dot(du),c=lr.dot(du);if(l<=0&&c<=0)return t.copy(i);fu.subVectors(e,s);let d=or.dot(fu),f=lr.dot(fu);if(d>=0&&f<=d)return t.copy(s);let h=l*f-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(or,a);pu.subVectors(e,r);let u=or.dot(pu),m=lr.dot(pu);if(m>=0&&u<=m)return t.copy(r);let v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(lr,o);let p=d*m-u*f;if(p<=0&&f-d>=0&&u-m>=0)return Ad.subVectors(r,s),o=(f-d)/(f-d+(u-m)),t.copy(s).addScaledVector(Ad,o);let g=1/(p+v+h);return a=v*g,o=h*g,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=true,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=false){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=false){e.updateWorldMatrix(false,false);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===true&&r!==void 0&&e.isInstancedMesh!==true&&e.isBatchedMesh!==true)for(let a=0,o=r.count;a<o;a++)e.isMesh===true?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wo.copy(i.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?false:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($r),Eo.subVectors(this.max,$r),cr.subVectors(e.a,$r),ur.subVectors(e.b,$r),hr.subVectors(e.c,$r),!vu(z0,cr,ur,hr,Eo)))return false;hs.subVectors(ur,cr),ds.subVectors(hr,ur),Bs.subVectors(cr,hr);let t=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,hs.z,0,-hs.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return vu(t,cr,ur,hr,Eo)?(Ro.crossVectors(hs,ds),t=[Ro.x,Ro.y,Ro.z],vu(t,cr,ur,hr,Eo)):false}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new W,new W,new W,new W,new W,new W,new W,new W],oi=new W,wo=new Ei,cr=new W,ur=new W,hr=new W,hs=new W,ds=new W,Bs=new W,$r=new W,Eo=new W,Ro=new W,zs=new W,z0=[1,0,0,0,1,0,0,0,1];function vu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zs.fromArray(n,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),d=i.dot(zs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return false}return true}var Kt=new W,Co=new Me,k0=0,Qt=class extends Ti{constructor(e,t,i=false){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=true,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===true&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):E0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):R0(e,this.array)}};var fa=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var pa=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ft=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},H0=new Ei,ea=new W,yu=new W,ms=class{constructor(e=new W,t=-1){this.isSphere=true,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):H0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return false;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===true?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(yu)),this.expandByPoint(ea.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},V0=0,Yn=new Mt,Mu=new bn,dr=new W,Un=new Ei,ta=new Ei,Mi=new W,Po=new W,Io=new W,on=class n extends Ti{constructor(){super(),this.isBufferGeometry=true,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=false,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=false}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(b0(e)?pa:fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=true);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=true}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=true),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=true,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return Mu.lookAt(e),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=true}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,Un.min),Io.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ta.setFromBufferAttribute(o),this.morphTargetsRelative?(Po.addVectors(Un.min,ta.min),Io.addVectors(Un.max,ta.max),Un.expandByPoint(Po),Un.expandByPoint(Io)):(Un.expandByPoint(ta.min),Un.expandByPoint(ta.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Mi.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(e,c),Mi.add(dr)),s=Math.max(s,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new W,l[P]=new W;let d=new W,f=new W,h=new W,u=new Me,m=new Me,v=new Me,p=new W,g=new W;function M(P,w,D){c[P]=c[w]=c[D]=1,d.fromBufferAttribute(i,P),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,D),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,D),f.sub(d),h.sub(d),m.sub(u),v.sub(u);let O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(O),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(O),o[P].add(p),o[w].add(p),o[D].add(p),l[P].add(g),l[w].add(g),l[D].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,w=_.length;P<w;++P){let D=_[P],O=D.start,L=D.count;for(let U=O,B=Math.min(e.count,O+L);U<B;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new W,T=new W,A=new W,x=new W;function S(P){A.fromBufferAttribute(s,P),x.copy(A);let w=o[P];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,w);let O=T.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,w=i.count;P<w;++P)c[P]&&S(P);this._transformed=true}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,d=new W,f=new W;if(e)for(let h=0,u=e.count;h<u;h+=3){let m=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=true}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,f=o.normalized,h=new c.constructor(l.length*d),u=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*d;for(let g=0;g<d;g++)h[m++]=c[u++]}return new Qt(h,d,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){let h=c[d],u=e(h,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===true?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==true){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=false;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){let u=c[f];d.push(u.toJSON(e.data))}d.length>0&&(s[l]=d,r=true)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],f=r[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _u=new W,G0=new W,W0=new Qe,li=class{constructor(e=new W(1,0,0),t=0){this.isPlane=true,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=_u.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=true){let s=e.delta(_u),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===true&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W0.getNormalMatrix(e),s=this.coplanarPoint(_u).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},q0=0,Ri=class extends Ti{constructor(){super(),this.isMaterial=true,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=Pr,this.side=Hn,this.vertexColors=false,this.opacity=1,this.transparent=false,this.alphaHash=false,this.blendSrc=Wu,this.blendDst=qu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=true,this.depthWrite=true,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=false,this.clippingPlanes=null,this.clipIntersection=false,this.clipShadows=false,this.shadowSide=null,this.colorWrite=true,this.precision=null,this.polygonOffset=false,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=false,this.alphaToCoverage=false,this.premultipliedAlpha=false,this.forceSinglePass=false,this.allowOverride=true,this.visible=true,this.toneMapped=true,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===false&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===true&&this.version++}};var ji=new W,Su=new W,Lo=new W,Do=new W,pl=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Su.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(Su);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=Do.dot(this.direction),l=-Do.dot(Lo),c=Do.lengthSq(),d=Math.abs(1-a*a),f,h,u,m;if(d>0)if(f=a*l-o,h=a*o-l,m=r*d,f>=0)if(h>=-m)if(h<=m){let v=1/d;f*=v,h*=v,u=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Su).addScaledVector(Lo,h),u}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?false:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-a.x,h=e.y-a.y,u=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=i.x-a.x,M=i.y-a.y,_=i.z-a.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(d),x,S,P,w,D,O,L,U,B,G,R,z;if(y>=T&&y>=A?(P=l,O=f,B=m,z=g,l>=0?(x=c,S=d,w=h,D=u,L=v,U=p,G=M,R=_):(x=d,S=c,w=u,D=h,L=p,U=v,G=_,R=M)):T>=A?(P=c,O=h,B=v,z=M,c>=0?(x=d,S=l,w=u,D=f,L=p,U=m,G=_,R=g):(x=l,S=d,w=f,D=u,L=m,U=p,G=g,R=_)):(P=d,O=u,B=p,z=_,d>=0?(x=l,S=c,w=f,D=h,L=m,U=v,G=g,R=M):(x=c,S=l,w=h,D=f,L=v,U=m,G=M,R=g)),P===0)return null;let H=x/P,I=S/P,q=1/P,Z=w-H*O,te=D-I*O,F=L-H*B,j=U-I*B,ce=G-H*z,_e=R-I*z,se=ce*j-_e*F,he=Z*_e-te*ce,we=F*te-j*Z;if(s){if(se<0||he<0||we<0)return null}else if((se<0||he<0||we<0)&&(se>0||he>0||we>0))return null;let ue=se+he+we;if(ue===0)return null;let Ie=q*(se*O+he*B+we*z);return(ue>0?Ie<0:Ie>0)?null:this.at(Ie/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=true,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Td=new Mt,ks=new pl,No=new ms,wd=new W,Uo=new W,Fo=new W,Oo=new W,Ed=new W,Rd=new W,Cd=new W,Bo=new Me,zo=new Me,ko=new Me,bu=new It,Ho=new It,Pd=new W,Vo=new W,Ne=class extends bn{constructor(e=new on,t=new Bn){super(),this.isMesh=true,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ho.setScalar(0);for(let c=0,d=a.length;c<d;c++){let f=l[c];f!==0&&(bu.fromBufferAttribute(a[c],t),o?Ho.addScaledVector(bu,f):Ho.addScaledVector(bu.sub(i),f))}i.add(Ho)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(No.containsPoint(ks.origin)===false&&(ks.intersectSphere(No,wd)===null||ks.origin.distanceToSquared(wd)>(e.far-e.near)**2))&&(Td.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Td),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===false)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let p=h[m],g=a[p.materialIndex],M=Math.max(p.start,u.start),_=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=M,T=_;y<T;y+=3){let A=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=Go(this,g,e,i,c,d,f,A,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let p=m,g=v;p<g;p+=3){let M=o.getX(p),_=o.getX(p+1),y=o.getX(p+2);s=Go(this,a,e,i,c,d,f,M,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){let p=h[m],g=a[p.materialIndex],M=Math.max(p.start,u.start),_=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=M,T=_;y<T;y+=3){let A=y,x=y+1,S=y+2;s=Go(this,g,e,i,c,d,f,A,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let p=m,g=v;p<g;p+=3){let M=p,_=p+1,y=p+2;s=Go(this,a,e,i,c,d,f,M,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function X0(n,e,t,i,s,r,a,o){let l;if(e.side===Ot?l=i.intersectTriangle(a,r,s,true,o):l=i.intersectTriangle(s,r,a,e.side===Hn,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Vo);return c<t.near||c>t.far?null:{distance:c,point:Vo.clone(),object:n}}function Go(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Uo),n.getVertexAttribute("position",l,Fo),n.getVertexAttribute("position",c,Oo);let d=X0(n,e,t,i,Uo,Fo,Oo,Pd);if(d){let f=new W;da.getBarycoord(Pd,Uo,Fo,Oo,f),s&&(n.getVertexAttribute("uv",o,Bo),n.getVertexAttribute("uv",l,zo),n.getVertexAttribute("uv",c,ko),d.uv=new Me().addScaledVector(Bo,f.x).addScaledVector(zo,f.y).addScaledVector(ko,f.z)),r&&(n.getVertexAttribute("uv1",o,Bo),n.getVertexAttribute("uv1",l,zo),n.getVertexAttribute("uv1",c,ko),d.uv1=new Me().addScaledVector(Bo,f.x).addScaledVector(zo,f.y).addScaledVector(ko,f.z)),a&&(n.getVertexAttribute("normal",o,Ed),n.getVertexAttribute("normal",l,Rd),n.getVertexAttribute("normal",c,Cd),d.normal=new W().addScaledVector(Ed,f.x).addScaledVector(Rd,f.y).addScaledVector(Cd,f.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};da.getNormal(Uo,Fo,Oo,h.normal),d.face=h,d.barycoord=f}return d}var ma=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Gt,d=Gt,f,h){super(null,a,o,l,c,d,s,r,f,h),this.isDataTexture=true,this.image={data:e,width:t,height:i},this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}};var ga=class extends Qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=true,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=true,e}},fr=new Mt,Id=new Mt,Wo=[],Ld=new Ei,Y0=new Mt,na=new Ne,ia=new ms,xa=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=true,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),Ld.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fr),ia.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),e.ray.intersectsSphere(ia)!==false))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),Id.multiplyMatrices(i,fr),na.matrixWorld=Id,na.raycast(e,Wo);for(let a=0,o=Wo.length;a<o;a++){let l=Wo[a];l.instanceId=r,l.object=this,t.push(l)}Wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ma(new Float32Array(s*this.count),s,this.count,Vl,Vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new ms,Z0=new Me(.5,.5),qo=new W,gs=class{constructor(e=new li,t=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=false){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],h=r[6],u=r[7],m=r[8],v=r[9],p=r[10],g=r[11],M=r[12],_=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-d,g-m,T-M).normalize(),s[1].setComponents(c+a,u+d,g+m,T+M).normalize(),s[2].setComponents(c+o,u+f,g+v,T+_).normalize(),s[3].setComponents(c-o,u-f,g-v,T-_).normalize(),i)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,u-h,g-p,T-y).normalize();else if(s[4].setComponents(c-l,u-h,g-p,T-y).normalize(),t===Zn)s[5].setComponents(c+l,u+h,g+p,T+y).normalize();else if(t===Mr)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=Z0.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return false;return true}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(qo.x=s.normal.x>0?e.max.x:e.min.x,qo.y=s.normal.y>0?e.max.y:e.min.y,qo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qo)<0)return false}return true}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return false;return true}clone(){return new this.constructor().copy(this)}},Dd=new Mt,ml=class n{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return true;return false}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return true;return false}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return true;return false}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return true;return false}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return true;return false}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var va=class extends vn{constructor(e=[],t=$i,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=true,this.flipY=false}get images(){return this.image}set images(e){this.image=e}},jn=class extends vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=true,this.needsUpdate=true}};var Qi=class extends vn{constructor(e,t,i=ui,s,r,a,o=Gt,l=Gt,c,d=Ai,f=1){if(d!==Ai&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=true,this.flipY=false,this.generateMipmaps=false,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ya=class extends Qi{constructor(e,t=ui,i=$i,s,r,a=Gt,o=Gt,l,c=Ai){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=true,this.isCubeTexture=true}get images(){return this.image}set images(e){this.image=e}},Ma=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=true}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ci=class n extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],f=[],h=0,u=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function m(v,p,g,M,_,y,T,A,x,S,P){let w=y/x,D=T/S,O=y/2,L=T/2,U=A/2,B=x+1,G=S+1,R=0,z=0,H=new W;for(let I=0;I<G;I++){let q=I*D-L;for(let Z=0;Z<B;Z++){let te=Z*w-O;H[v]=te*M,H[p]=q*_,H[g]=U,c.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[g]=A>0?1:-1,d.push(H.x,H.y,H.z),f.push(Z/x),f.push(1-I/S),R+=1}}for(let I=0;I<S;I++)for(let q=0;q<x;q++){let Z=h+q+B*I,te=h+q+B*(I+1),F=h+(q+1)+B*(I+1),j=h+(q+1)+B*I;l.push(Z,te,j),l.push(te,F,j),z+=6}o.addGroup(u,z,P),u+=z,h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class n extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=false,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],h=[],u=[],m=0,v=[],p=i/2,g=0;M(),a===false&&(e>0&&_(true),t>0&&_(false)),this.setIndex(d),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function M(){let y=new W,T=new W,A=0,x=(t-e)/i;for(let S=0;S<=r;S++){let P=[],w=S/r,D=w*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,U=L*l+o,B=Math.sin(U),G=Math.cos(U);T.x=D*B,T.y=-w*i+p,T.z=D*G,f.push(T.x,T.y,T.z),y.set(B,x,G).normalize(),h.push(y.x,y.y,y.z),u.push(L,1-w),P.push(m++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let w=v[P][S],D=v[P+1][S],O=v[P+1][S+1],L=v[P][S+1];(e>0||P!==0)&&(d.push(w,D,L),A+=3),(t>0||P!==r-1)&&(d.push(D,O,L),A+=3)}c.addGroup(g,A,0),g+=A}function _(y){let T=m,A=new Me,x=new W,S=0,P=y===true?e:t,w=y===true?1:-1;for(let O=1;O<=s;O++)f.push(0,p*w,0),h.push(0,w,0),u.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let U=O/s*l+o,B=Math.cos(U),G=Math.sin(U);x.x=P*G,x.y=p*w,x.z=P*B,f.push(x.x,x.y,x.z),h.push(0,w,0),A.x=B*.5+.5,A.y=G*.5*w+.5,u.push(A.x,A.y),m++}for(let O=0;O<s;O++){let L=T+O,U=D+O;y===true?d.push(U,U+1,L):d.push(U+1,U,L),S+=3}c.addGroup(g,S,y===true?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=false,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=false;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=true,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],h=i[s+1]-d,u=(a-d)/h;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=false){let i=new W,s=[],r=[],a=[],o=new W,l=new Mt;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ct(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(t===true){let u=Math.acos(ct(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends zn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=false,l=0){super(),this.isEllipseCurve=true,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===true&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*d-u*f+this.aX,c=h*f+u*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gl=class extends Tr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=true,this.type="ArcCurve"}};function dh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,u=(o-a)/d-(l-a)/(d+f)+(l-o)/f;h*=d,u*=d,s(a,o,h,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Nd=new W,Ud=new W,Au=new dh,Tu=new dh,wu=new dh,xl=class extends zn{constructor(e=[],t=false,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=true,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),c=Ud);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Au.initNonuniformCatmullRom(c.x,f.x,h.x,d.x,m,v,p),Tu.initNonuniformCatmullRom(c.y,f.y,h.y,d.y,m,v,p),wu.initNonuniformCatmullRom(c.z,f.z,h.z,d.z,m,v,p)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,f.x,h.x,d.x,this.tension),Tu.initCatmullRom(c.y,f.y,h.y,d.y,this.tension),wu.initCatmullRom(c.z,f.z,h.z,d.z,this.tension));return i.set(Au.calc(l),Tu.calc(l),wu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function J0(n,e){let t=1-n;return t*t*e}function j0(n,e){return 2*(1-n)*n*e}function K0(n,e){return n*n*e}function ra(n,e,t,i){return J0(n,e)+j0(n,t)+K0(n,i)}function Q0(n,e){let t=1-n;return t*t*t*e}function $0(n,e){let t=1-n;return 3*t*t*n*e}function eg(n,e){return 3*(1-n)*n*n*e}function tg(n,e){return n*n*n*e}function aa(n,e,t,i,s){return Q0(n,e)+$0(n,t)+eg(n,i)+tg(n,s)}var Sa=class extends zn{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=true,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(aa(e,s.x,r.x,a.x,o.x),aa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends zn{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=true,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(aa(e,s.x,r.x,a.x,o.x),aa(e,s.y,r.y,a.y,o.y),aa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends zn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=true,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends zn{constructor(e=new W,t=new W){super(),this.isLineCurve3=true,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends zn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=true,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ra(e,s.x,r.x,a.x),ra(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends zn{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=true,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ra(e,s.x,r.x,a.x),ra(e,s.y,r.y,a.y),ra(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends zn{constructor(e=[]){super(),this.isSplineCurve=true,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Fd(o,l.x,c.x,d.x,f.x),Fd(o,l.y,c.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:xl,CubicBezierCurve:Sa,CubicBezierCurve3:vl,EllipseCurve:Tr,LineCurve:ba,LineCurve3:yl,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ml,SplineCurve:Ta}),_l=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=false,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===true?"LineCurve":"LineCurve3";this.curves.push(new Lu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=true,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vs=class extends _l{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ba(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Aa(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Sa(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ta(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Tr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends Vs{constructor(e){super(e),this.uuid=Lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}};function ng(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lf(n,0,s,t,true),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=og(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,f=l;for(let h=t;h<s;h+=t){let u=n[h],m=n[h+1];u<o&&(o=u),m<l&&(l=m),u>d&&(d=u),m>f&&(f=m)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return wa(r,a,t,o,l,c,0),a}function Lf(n,e,t,i,s){let r;if(s===vg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Od(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Od(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(Ra(r),r=r.next),r}function Gs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=false,!t.steiner&&(wr(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;i=true}else t=t.next;while(i||t!==e);return e}function wa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&dg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?sg(n,i,s,r):ig(n)){e.push(l.i,n.i,c.i),Ra(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=rg(Gs(n),e),wa(n,e,t,i,s,r,2)):a===2&&ag(n,e,t,i,s,r):wa(Gs(n),e,t,i,s,r,1);break}}}function ig(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return false;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),u=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=d&&m.x<=h&&m.y>=f&&m.y<=u&&sa(s,o,r,l,a,c,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return false;m=m.next}return true}function sg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ht(s,r,a)>=0)return false;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,h=a.y,u=Math.min(o,l,c),m=Math.min(d,f,h),v=Math.max(o,l,c),p=Math.max(d,f,h),g=Du(u,m,e,t,i),M=Du(v,p,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=g&&y&&y.z<=M;){if(_.x>=u&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&sa(o,d,l,f,c,h,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&sa(o,d,l,f,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return false;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=u&&_.x<=v&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&sa(o,d,l,f,c,h,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return false;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&sa(o,d,l,f,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return false;y=y.nextZ}return true}function rg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!wr(i,s)&&Nf(i,t,t.next,s)&&Ea(i,s)&&Ea(s,i)&&(e.push(i.i,t.i,s.i),Ra(t),Ra(t.next),t=n=s),t=t.next}while(t!==n);return Gs(t)}function ag(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mg(a,o)){let l=Uf(a,o);a=Gs(a,a.next),l=Gs(l,l.next),wa(a,e,t,i,s,r,0),wa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function og(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Lf(n,o,l,i,false);c===c.next&&(c.steiner=true),s.push(pg(c))}s.sort(lg);for(let r=0;r<s.length;r++)t=cg(s[r],t);return t}function lg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function cg(n,e){let t=ug(n,e);if(!t)return e;let i=Uf(t,n);return Gs(i,i.next),Gs(t,t.next)}function ug(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(wr(n,t))return t;do{if(wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Df(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Ea(t,n)&&(f<d||f===d&&(t.x>a.x||t.x===a.x&&hg(a,t)))&&(a=t,d=f)}t=t.next}while(t!==o);return a}function hg(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function dg(n,e,t,i){let s=n;do s.z===0&&(s.z=Du(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fg(s)}function fg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Du(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function pg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Df(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function sa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Df(n,e,t,i,s,r,a,o)}function mg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!gg(n,e)&&(Ea(n,e)&&Ea(e,n)&&xg(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||wr(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wr(n,e){return n.x===e.x&&n.y===e.y}function Nf(n,e,t,i){let s=Yo(Ht(n,e,t)),r=Yo(Ht(n,e,i)),a=Yo(Ht(t,i,n)),o=Yo(Ht(t,i,e));return!!(s!==r&&a!==o||s===0&&Xo(n,t,e)||r===0&&Xo(n,i,e)||a===0&&Xo(t,n,i)||o===0&&Xo(t,e,i))}function Xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Yo(n){return n>0?1:n<0?-1:0}function gg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,n,e))return true;t=t.next}while(t!==n);return false}function Ea(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function xg(n,e){let t=n,i=false,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Uf(n,e){let t=Nu(n.i,n.x,n.y),i=Nu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Od(n,e,t,i){let s=Nu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:false}}function vg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Uu=class{static triangulate(e,t,i=2){return ng(e,t,i)}},bi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Bd(e),zd(i,e);let a=e.length;t.forEach(Bd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,zd(i,t[l]);let o=Uu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var xs=class n extends on{constructor(e=new Pi([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ft(s,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:true,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:yg,_,y=false,T,A,x,S;if(g){_=g.getSpacedPoints(d),y=true,h=false;let ne=g.isCatmullRomCurve3?g.closed:false;T=g.computeFrenetFrames(d,ne),A=new W,x=new W,S=new W}h||(p=0,u=0,m=0,v=0);let P=o.extractPoints(c),w=P.shape,D=P.holes;!bi.isClockWise(w)&&(w=w.reverse());for(let ne=0,de=D.length;ne<de;ne++){let re=D[ne];bi.isClockWise(re)&&(D[ne]=re.reverse())}function L(ne){let re=10000000000000001e-36,xe=ne[0];for(let pe=1;pe<=ne.length;pe++){let Le=pe%ne.length,De=ne[Le],qe=De.x-xe.x,et=De.y-xe.y,tt=qe*qe+et*et,k=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(xe.x),Math.abs(xe.y)),Et=re*k*k;if(tt<=Et){ne.splice(Le,1),pe--;continue}xe=De}}L(w),D.forEach(L);let U=D.length,B=w;for(let ne=0;ne<U;ne++){let de=D[ne];w=w.concat(de)}function G(ne,de,re){return de||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(de,re)}let R=w.length;function z(ne,de,re){let xe,pe,Le,De=ne.x-de.x,qe=ne.y-de.y,et=re.x-ne.x,tt=re.y-ne.y,k=De*De+qe*qe,Et=De*tt-qe*et;if(Math.abs(Et)>Number.EPSILON){let je=Math.sqrt(k),vt=Math.sqrt(et*et+tt*tt),ge=de.x-qe/je,bt=de.y+De/je,ze=re.x-tt/vt,Ve=re.y+et/vt,C=((ze-ge)*tt-(Ve-bt)*et)/(De*tt-qe*et);xe=ge+De*C-ne.x,pe=bt+qe*C-ne.y;let b=xe*xe+pe*pe;if(b<=2)return new Me(xe,pe);Le=Math.sqrt(b/2)}else{let je=false;De>Number.EPSILON?et>Number.EPSILON&&(je=true):De<-Number.EPSILON?et<-Number.EPSILON&&(je=true):Math.sign(qe)===Math.sign(tt)&&(je=true),je?(xe=-qe,pe=De,Le=Math.sqrt(k)):(xe=De,pe=qe,Le=Math.sqrt(k/2))}return new Me(xe/Le,pe/Le)}let H=[];for(let ne=0,de=B.length,re=de-1,xe=ne+1;ne<de;ne++,re++,xe++)re===de&&(re=0),xe===de&&(xe=0),H[ne]=z(B[ne],B[re],B[xe]);let I=[],q,Z=H.concat();for(let ne=0,de=U;ne<de;ne++){let re=D[ne];q=[];for(let xe=0,pe=re.length,Le=pe-1,De=xe+1;xe<pe;xe++,Le++,De++)Le===pe&&(Le=0),De===pe&&(De=0),q[xe]=z(re[xe],re[Le],re[De]);I.push(q),Z=Z.concat(q)}let te;if(p===0)te=bi.triangulateShape(B,D);else{let ne=[],de=[];for(let re=0;re<p;re++){let xe=re/p,pe=u*Math.cos(xe*Math.PI/2),Le=m*Math.sin(xe*Math.PI/2)+v;for(let De=0,qe=B.length;De<qe;De++){let et=G(B[De],H[De],Le);he(et.x,et.y,-pe),xe===0&&ne.push(et)}for(let De=0,qe=U;De<qe;De++){let et=D[De];q=I[De];let tt=[];for(let k=0,Et=et.length;k<Et;k++){let je=G(et[k],q[k],Le);he(je.x,je.y,-pe),xe===0&&tt.push(je)}xe===0&&de.push(tt)}}te=bi.triangulateShape(ne,de)}let F=te.length,j=m+v;for(let ne=0;ne<R;ne++){let de=h?G(w[ne],Z[ne],j):w[ne];y?(x.copy(T.normals[0]).multiplyScalar(de.x),A.copy(T.binormals[0]).multiplyScalar(de.y),S.copy(_[0]).add(x).add(A),he(S.x,S.y,S.z)):he(de.x,de.y,0)}for(let ne=1;ne<=d;ne++)for(let de=0;de<R;de++){let re=h?G(w[de],Z[de],j):w[de];y?(x.copy(T.normals[ne]).multiplyScalar(re.x),A.copy(T.binormals[ne]).multiplyScalar(re.y),S.copy(_[ne]).add(x).add(A),he(S.x,S.y,S.z)):he(re.x,re.y,f/d*ne)}for(let ne=p-1;ne>=0;ne--){let de=ne/p,re=u*Math.cos(de*Math.PI/2),xe=m*Math.sin(de*Math.PI/2)+v;for(let pe=0,Le=B.length;pe<Le;pe++){let De=G(B[pe],H[pe],xe);he(De.x,De.y,f+re)}for(let pe=0,Le=D.length;pe<Le;pe++){let De=D[pe];q=I[pe];for(let qe=0,et=De.length;qe<et;qe++){let tt=G(De[qe],q[qe],xe);y?he(tt.x,tt.y+_[d-1].y,_[d-1].x+re):he(tt.x,tt.y,f+re)}}}ce(),_e();function ce(){let ne=s.length/3;if(h){let de=0,re=R*de;for(let xe=0;xe<F;xe++){let pe=te[xe];we(pe[2]+re,pe[1]+re,pe[0]+re)}de=d+p*2,re=R*de;for(let xe=0;xe<F;xe++){let pe=te[xe];we(pe[0]+re,pe[1]+re,pe[2]+re)}}else{for(let de=0;de<F;de++){let re=te[de];we(re[2],re[1],re[0])}for(let de=0;de<F;de++){let re=te[de];we(re[0]+R*d,re[1]+R*d,re[2]+R*d)}}i.addGroup(ne,s.length/3-ne,0)}function _e(){let ne=s.length/3,de=0;se(B,de),de+=B.length;for(let re=0,xe=D.length;re<xe;re++){let pe=D[re];se(pe,de),de+=pe.length}i.addGroup(ne,s.length/3-ne,1)}function se(ne,de){let re=ne.length;for(;--re>=0;){let xe=re,pe=re-1;pe<0&&(pe=ne.length-1);for(let Le=0,De=d+p*2;Le<De;Le++){let qe=R*Le,et=R*(Le+1),tt=de+xe+qe,k=de+pe+qe,Et=de+pe+et,je=de+xe+et;ue(tt,k,Et,je)}}}function he(ne,de,re){l.push(ne),l.push(de),l.push(re)}function we(ne,de,re){Ie(ne),Ie(de),Ie(re);let xe=s.length/3,pe=M.generateTopUV(i,s,xe-3,xe-2,xe-1);He(pe[0]),He(pe[1]),He(pe[2])}function ue(ne,de,re,xe){Ie(ne),Ie(de),Ie(xe),Ie(de),Ie(re),Ie(xe);let pe=s.length/3,Le=M.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);He(Le[0]),He(Le[1]),He(Le[3]),He(Le[1]),He(Le[2]),He(Le[3])}function Ie(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function He(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Mg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lu[s.type]().fromJSON(s)),new n(i,e.options)}},yg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],f=e[i*3+2],h=e[s*3],u=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-f),new Me(h,1-m),new Me(v,1-g)]:[new Me(o,1-l),new Me(d,1-f),new Me(u,1-m),new Me(p,1-g)]}};function Mg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xt=class n extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,f=e/o,h=t/l,u=[],m=[],v=[],p=[];for(let g=0;g<d;g++){let M=g*h-a;for(let _=0;_<c;_++){let y=_*f-r;m.push(y,-M,0),v.push(0,0,1),p.push(_/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let _=M+c*g,y=M+c*(g+1),T=M+1+c*(g+1),A=M+1+c*g;u.push(_,y,A),u.push(y,T,A)}this.setIndex(u),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ii=class n extends on{constructor(e=new Pi([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===false)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ft(s,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(a,2));function c(d){let f=s.length/3,h=d.extractPoints(t),u=h.shape,m=h.holes;bi.isClockWise(u)===false&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let M=m[p];bi.isClockWise(M)===true&&(m[p]=M.reverse())}let v=bi.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let M=m[p];u=u.concat(M)}for(let p=0,g=u.length;p<g;p++){let M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,g=v.length;p<g;p++){let M=v[p],_=M[0]+f,y=M[1]+f,T=M[2]+f;i.push(_,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _g(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function _g(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Ca=class n extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],d=[],f=[],h=new W,u=new W,m=new W;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let g=0;g<=s;g++){let M=g/s*r;u.x=(e+t*Math.cos(p))*Math.cos(M),u.y=(e+t*Math.cos(p))*Math.sin(M),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),m.subVectors(u,h).normalize(),d.push(m.x,m.y,m.z),f.push(g/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,M=(s+1)*(v-1)+p-1,_=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(g,M,y),l.push(M,_,y)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Li=class extends Ri{constructor(e){super(),this.isShadowMaterial=true,this.type="ShadowMaterial",this.color=new nt(0),this.transparent=true,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(kd(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function yn(n){let e={};for(let t=0;t<n.length;t++){let i=Qs(n[t]);for(let s in i)e[s]=i[s]}return e}function kd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===true?e.texture.colorSpace:pt.workingColorSpace}var Ff={clone:Qs,merge:yn},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Di=class extends Ri{constructor(e){super(),this.isShaderMaterial=true,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Ag,this.linewidth=1,this.wireframe=false,this.wireframeLinewidth=1,this.fog=false,this.lights=false,this.clipping=false,this.forceSinglePass=true,this.extensions={clipCullDistance:false,multiDraw:false},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=false,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===true&&(i[s]=true);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new It().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sl=class extends Di{constructor(e){super(e),this.isRawShaderMaterial=true,this.type="RawShaderMaterial"}},St=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=true,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=true,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=true,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bl=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=true,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=false,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=true,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends vs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,o=2*t-i;break;case Iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=e,l=2*i-t;break;case Iu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(i-t)/(s-t),v=m*m,p=v*m,g=-h*p+2*h*v-h*m,M=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*m+1,_=(-1-u)*p+(1.5+u)*v+.5*m,y=u*p-u*v;for(let T=0;T!==o;++T)r[T]=g*a[d+T]+M*a[c+T]+_*a[l+T]+y*a[f+T];return r}},wl=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),f=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*d;return r}},El=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends vs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let m=(i-t)/(s-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let h=o*2,u=e-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=u*h+m*2,M=f[g],_=f[g+1],y=e*h+m*2,T=d[y],A=d[y+1],x=wg(i,t,M,T,s);r[m]=Of(x,v,_,A,p)}return r}};function Of(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Tg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function wg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Tg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Zo(e.settings)&&(i.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break;case Ru:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Zo(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Zo(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=true,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=false);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=false);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=false;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=false;break}a=l}if(s!==void 0&&T0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=false;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=false,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=true;else{let f=o*i,h=f-i,u=f+i;for(let m=0;m!==i;++m){let v=t[f+m];if(v!==t[h+m]||v!==t[u+m]){l=true;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let u=0;u!==i;++u)t[h+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=cl;var ys=class extends kn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=oa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Cl.prototype.ValueTypeName="color";var Pl=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends vs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ia=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends kn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=oa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Ll.prototype.ValueTypeName="vector";var el={enabled:false,files:{},add:function(n,e){this.enabled!==false&&(Gd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==false&&!Gd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Gd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return false}}var Dl=class{constructor(e,t,i){let s=this,r=false,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===false&&s.onStart!==void 0&&s.onStart(d,a,o),r=true},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=false,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=c.length;f<h;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Dl,Er=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=false,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=new WeakMap,Nl=class extends Er{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=el.get(`image:${e}`);if(a!==void 0){if(a.complete===true)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=mr.get(a);f===void 0&&(f=[],mr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=_r("img");function l(){d(),t&&t(this);let f=mr.get(this)||[];for(let h=0;h<f.length;h++){let u=f[h];u.onLoad&&u.onLoad(this)}mr.delete(this),r.manager.itemEnd(e)}function c(f){d(),s&&s(f),el.remove(`image:${e}`);let h=mr.get(this)||[];for(let u=0;u<h.length;u++){let m=h[u];m.onError&&m.onError(f)}mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,false),o.removeEventListener("error",c,false)}return o.addEventListener("load",l,false),o.addEventListener("error",c,false),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),el.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ws=class extends Er{constructor(e){super(e)}load(e,t,i,s){let r=new vn,a=new Nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=true,t!==void 0&&t(r)},i,s),r}},Rr=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=true,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Eu=new Mt,Wd=new W,qd=new W,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=true,this.needsUpdate=false,this._frustum=new gs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(false).object,delete e.camera.matrix,e}},Jo=new W,jo=new Cn,_i=new W,Da=class extends bn{constructor(){super(),this.isCamera=true,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Zn,this._reversedDepth=false}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jo,jo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=false){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Jo,jo,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,jo,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new W,Xd=new Me,Yd=new Me,kt=class extends Da{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=true,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ul*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,Yd),t.subVectors(Yd,Xd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fu=class extends La{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=true}},qs=class extends Rr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=true,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Na=class extends Da{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=true,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ou=class extends La{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=true}},Kn=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=true,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Xs=class extends Rr{constructor(e,t){super(e,t),this.isAmbientLight=true,this.type="AmbientLight"}};var gr=-90,xr=1,Cr=class extends bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(gr,xr,e,t);s.layers=this.layers,this.add(s);let r=new kt(gr,xr,e,t);r.layers=this.layers,this.add(r);let a=new kt(gr,xr,e,t);a.layers=this.layers,this.add(a);let o=new kt(gr,xr,e,t);o.layers=this.layers,this.add(o);let l=new kt(gr,xr,e,t);l.layers=this.layers,this.add(l);let c=new kt(gr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=false;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=false;let p=false;e.isWebGLRenderer===true?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,h,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=true}},Ul=class extends kt{constructor(e=[]){super(),this.isArrayCamera=true,this.isMultiViewCamera=false,this.cameras=e,this.perCameraFrustumCulled=false}};var ph="\\[\\]\\.:\\/",Eg=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Rg="[^"+ph.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",mh),Pg=/(WCOD+)?/.source.replace("WCOD",Rg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Dg=new RegExp("^"+Cg+Pg+Ig+Lg+"$"),Ng=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],Bu=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=true}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=true}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=true}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=true}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=true}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=true}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(i)||Ko.includes(t.objectIndex)||Ko.includes(s)||Ko.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===true?o=this.Versioning.NeedsUpdate:e.isObject3D===true&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Bu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var zu=class{static{this.prototype.isMatrix2=true}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function gh(n,e,t,i){let s=Ug(i);switch(t){case sh:return n*e;case Vl:return n*e/s.components*s.byteLength;case Gl:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case Wl:return n*e*2/s.components*s.byteLength;case rh:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case ql:return n*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case za:case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Jl:return Math.max(n,16)*Math.max(e,8)/4;case Xl:case Zl:return Math.max(n,8)*Math.max(e,8)/2;case jl:case Kl:case $l:case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ql:case Ha:case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yc:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Va:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(n){switch(n){case Pn:case eh:return{byteLength:1,components:1};case Ir:case th:case hi:return{byteLength:2,components:1};case kl:case Hl:return{byteLength:2,components:4};case ui:case zl:case Vn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let n=null,e=false,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==true&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=true)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=false},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Og(n){let e=new WeakMap;function t(l,c){let d=l.array,f=l.usage,h=d.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,d,f),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=n.HALF_FLOAT;else if(d instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){let f=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,f);else{h.sort(s);let u=0;for(let m=1;m<h.length;m++){let v=h[u],p=h[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++u,h[u]=p)}h.length=u+1;for(let m=0,v=h.length;m<v;m++){let p=h[m];n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kg=`#ifdef USE_IRIDESCENCE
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
#endif`,Qg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ax=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ANISOTROPY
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nx=`PhysicalMaterial material;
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
#endif`,Ux=`uniform sampler2D dfgLUT;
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
}`,Fx=`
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,av=`#ifdef USE_NORMALMAP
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
#endif`,ov=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sv=`float getShadowMask() {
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
}`,bv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wv=`#ifdef USE_SKINNING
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
#endif`,Ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bv=`uniform sampler2D t2D;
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`uniform float backgroundBlurriness;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`#include <common>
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
}`,Wv=`#if DEPTH_PACKING == 3200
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
}`,qv=`#define DISTANCE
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
}`,Xv=`#define DISTANCE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`uniform float scale;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Qv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define MATCAP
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
}`,ny=`#define MATCAP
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
}`,iy=`#define NORMAL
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
}`,sy=`#define NORMAL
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
}`,ry=`#define PHONG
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
}`,ay=`#define PHONG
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
}`,oy=`#define STANDARD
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
}`,ly=`#define STANDARD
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
}`,cy=`#define TOON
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
}`,uy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,py=`uniform vec3 color;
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
}`,my=`uniform float rotation;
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
}`,gy=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Hg,alphatest_fragment:Vg,alphatest_pars_fragment:Gg,aomap_fragment:Wg,aomap_pars_fragment:qg,batching_pars_vertex:Xg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Jg,bsdfs:jg,iridescence_fragment:Kg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ax,common:ox,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:ux,emissivemap_fragment:hx,emissivemap_pars_fragment:dx,colorspace_fragment:fx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:vx,envmap_physical_pars_fragment:Cx,envmap_vertex:yx,fog_vertex:Mx,fog_pars_vertex:_x,fog_fragment:Sx,fog_pars_fragment:bx,gradientmap_pars_fragment:Ax,lightmap_pars_fragment:Tx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Rx,lights_toon_fragment:Px,lights_toon_pars_fragment:Ix,lights_phong_fragment:Lx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Nx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Fx,lights_fragment_maps:Ox,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Hx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Gx,map_fragment:Wx,map_pars_fragment:qx,map_particle_fragment:Xx,map_particle_pars_fragment:Yx,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Jx,morphinstance_vertex:jx,morphcolor_vertex:Kx,morphnormal_vertex:Qx,morphtarget_pars_vertex:$x,morphtarget_vertex:ev,normal_fragment_begin:tv,normal_fragment_maps:nv,normal_pars_fragment:iv,normal_pars_vertex:sv,normal_vertex:rv,normalmap_pars_fragment:av,clearcoat_normal_fragment_begin:ov,clearcoat_normal_fragment_maps:lv,clearcoat_pars_fragment:cv,iridescence_pars_fragment:uv,opaque_fragment:hv,packing:dv,premultiplied_alpha_fragment:fv,project_vertex:pv,dithering_fragment:mv,dithering_pars_fragment:gv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:vv,shadowmap_pars_fragment:yv,shadowmap_pars_vertex:Mv,shadowmap_vertex:_v,shadowmask_pars_fragment:Sv,skinbase_vertex:bv,skinning_pars_vertex:Av,skinning_vertex:Tv,skinnormal_vertex:wv,specularmap_fragment:Ev,specularmap_pars_fragment:Rv,tonemapping_fragment:Cv,tonemapping_pars_fragment:Pv,transmission_fragment:Iv,transmission_pars_fragment:Lv,uv_pars_fragment:Dv,uv_pars_vertex:Nv,uv_vertex:Uv,worldpos_vertex:Fv,background_vert:Ov,background_frag:Bv,backgroundCube_vert:zv,backgroundCube_frag:kv,cube_vert:Hv,cube_frag:Vv,depth_vert:Gv,depth_frag:Wv,distance_vert:qv,distance_frag:Xv,equirect_vert:Yv,equirect_frag:Zv,linedashed_vert:Jv,linedashed_frag:jv,meshbasic_vert:Kv,meshbasic_frag:Qv,meshlambert_vert:$v,meshlambert_frag:ey,meshmatcap_vert:ty,meshmatcap_frag:ny,meshnormal_vert:iy,meshnormal_frag:sy,meshphong_vert:ry,meshphong_frag:ay,meshphysical_vert:oy,meshphysical_frag:ly,meshtoon_vert:cy,meshtoon_frag:uy,points_vert:hy,points_frag:dy,shadow_vert:fy,shadow_frag:py,sprite_vert:my,sprite_frag:gy},Xa=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=true;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=true}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Di({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:Ys});r.uniforms.tEquirect.value=t;let a=new Ne(s,r),o=t.minFilter;return t.minFilter===js&&(t.minFilter=Sn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=true,i=true,s=true){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Ne(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$i||e.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===false?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(n,e,t){return new Xa(n,{minFilter:js,generateMipmaps:e,type:hi,colorSpace:la,depthBuffer:t})}function Nr(n,e,t){return new Di({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Ot,blending:Ys,depthTest:false,depthWrite:false})}function zf(n){return Nr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(n){return Nr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xy=256,Hf=256,vy=512,yh=class{constructor(e){this._cubeMapGenerator=new Tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sc(6/r),16),xy),o=Math.min(2*a,Hf),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wc(a,false,false),i.texture.minFilter=Sn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yy());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===_s?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Sc(s),Hf),vy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,true,false)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yy(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Bi={basic:{uniforms:yn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:yn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:yn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:yn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:yn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new nt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:yn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:yn([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:yn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:yn([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:yn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:yn([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:yn([Ce.common,Ce.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:yn([Ce.lights,Ce.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Bi.physical={uniforms:yn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var bc={r:0,b:0,g:0},My=new Mt,op=new Qe;op.set(-1,0,0,0,1,0,0,0,1);function _y(n,e,t,i,s,r){let a=new nt(0),o=s===true?0:1,l,c,d=null,f=0,h=null,u=new WeakMap,m=null;function v(T){let A=T.isScene===true?T.background:null;if(A&&A.isTexture){let x=A.mapping;(x===$i||x===_s||x===Js||x===Fa)&&T.backgroundBlurriness>0&&A.isPMREMTexture===false?A=p(T):A=e.get(A)}return A}function p(T){let A=T.background,x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==S){let P=A.image;if(!(P&&(A.isCubeTexture===true?P.length===6&&P.includes(void 0)===false:P.height>0)))return null;m===null&&(m=new yh(n)),x.renderTarget=m.fromTexture(A,S,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let A=false,x=v(T);x===null?_(a,o):x&&x.isColor&&(_(x,1),A=true);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(true),t.buffers.depth.setMask(true),t.buffers.color.setMask(true),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(T,A){let x=v(A);x&&x.isCubeTexture?(c===void 0&&(c=new Ne(new Ci(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:Qs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Ot,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(My.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===false&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==wt,(d!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=true,d=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ne(new Xt(2,2),new Di({name:"BackgroundMaterial",uniforms:Qs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Hn,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===true&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=true,d=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function _(T,A){T.getRGB(bc,fh(n)),t.buffers.color.setClear(bc.r,bc.g,bc.b,A,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:g,addToRenderList:M,dispose:y}}function Sy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=false;function o(D,O,L,U,B){let G=false,R=f(D,U,L,O);r!==R&&(r=R,c(r.object)),G=u(D,U,L,B),G&&m(D,U,L,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=false,y(D,O,L,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function f(D,O,L,U){let B=U.wireframe===true,G=i[O.id];G===void 0&&(G={},i[O.id]=G);let R=D.isInstancedMesh===true?D.id:0,z=G[R];z===void 0&&(z={},G[R]=z);let H=z[L.id];H===void 0&&(H={},z[L.id]=H);let I=H[B];return I===void 0&&(I=h(l()),H[B]=I),I}function h(D){let O=[],L=[],U=[];for(let B=0;B<t;B++)O[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:false,newAttributes:O,enabledAttributes:L,attributeDivisors:U,object:D,attributes:{},index:null}}function u(D,O,L,U){let B=r.attributes,G=O.attributes,R=0,z=L.getAttributes();for(let H in z)if(z[H].location>=0){let q=B[H],Z=G[H];if(Z===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),q===void 0||q.attribute!==Z||Z&&q.data!==Z.data)return true;R++}return r.attributesNum!==R||r.index!==U}function m(D,O,L,U){let B={},G=O.attributes,R=0,z=L.getAttributes();for(let H in z)if(z[H].location>=0){let q=G[H];q===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let Z={};Z.attribute=q,q&&q.data&&(Z.data=q.data),B[H]=Z,R++}r.attributes=B,r.attributesNum=R,r.index=U}function v(){let D=r.newAttributes;for(let O=0,L=D.length;O<L;O++)D[O]=0}function p(D){g(D,0)}function g(D,O){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),B[D]!==O&&(n.vertexAttribDivisor(D,O),B[D]=O)}function M(){let D=r.newAttributes,O=r.enabledAttributes;for(let L=0,U=O.length;L<U;L++)O[L]!==D[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function _(D,O,L,U,B,G,R){R===true?n.vertexAttribIPointer(D,O,L,B,G):n.vertexAttribPointer(D,O,L,U,B,G)}function y(D,O,L,U){v();let B=U.attributes,G=L.getAttributes(),R=O.defaultAttributeValues;for(let z in G){let H=G[z];if(H.location>=0){let I=B[z];if(I===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let q=I.normalized,Z=I.itemSize,te=e.get(I);if(te===void 0)continue;let F=te.buffer,j=te.type,ce=te.bytesPerElement,_e=j===n.INT||j===n.UNSIGNED_INT||I.gpuType===zl;if(I.isInterleavedBufferAttribute){let se=I.data,he=se.isInterleavedBuffer===true?se.stride:se.itemSize,we=I.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)g(H.location+ue,se.meshPerAttribute);D.isInstancedMesh!==true&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue);n.bindBuffer(n.ARRAY_BUFFER,F);for(let ue=0;ue<H.locationSize;ue++)_(H.location+ue,Z/H.locationSize,j,q,he*ce,(we+Z/H.locationSize*ue)*ce,_e)}else{if(I.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)g(H.location+se,I.meshPerAttribute);D.isInstancedMesh!==true&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let se=0;se<H.locationSize;se++)p(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,F);for(let se=0;se<H.locationSize;se++)_(H.location+se,Z/H.locationSize,j,q,Z*ce,Z/H.locationSize*se*ce,_e)}}else if(R!==void 0){let q=R[z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(H.location,q);break;case 3:n.vertexAttrib3fv(H.location,q);break;case 4:n.vertexAttrib4fv(H.location,q);break;default:n.vertexAttrib1fv(H.location,q)}}}}M()}function T(){P();for(let D in i){let O=i[D];for(let L in O){let U=O[L];for(let B in U){let G=U[B];for(let R in G)d(G[R].object),delete G[R];delete U[B]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let L in O){let U=O[L];for(let B in U){let G=U[B];for(let R in G)d(G[R].object),delete G[R];delete U[B]}}delete i[D.id]}function x(D){for(let O in i){let L=i[O];for(let U in L){let B=L[U];if(B[D.id]===void 0)continue;let G=B[D.id];for(let R in G)d(G[R].object),delete G[R];delete B[D.id]}}}function S(D){for(let O in i){let L=i[O],U=D.isInstancedMesh===true?D.id:0,B=L[U];if(B!==void 0){for(let G in B){let R=B[G];for(let z in R)d(R[z].object),delete R[z];delete B[G]}delete L[U],Object.keys(L).length===0&&delete i[O]}}}function P(){w(),a=true,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=false}return{setup:o,reset:P,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function by(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ay(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===true){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==di&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Vn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.reversedDepthBuffer===true&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===true&&f===false;t.reversedDepthBuffer===true&&f===false&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===true&&f===true&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:true,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:A}}function Ty(n){let e=this,t=null,i=0,s=false,r=false,a=new li,o=new Qe,l={value:null,needsUpdate:false};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||i!==0||s;return s=h,i=f.length,u},this.beginShadows=function(){r=true,d(null)},this.endShadows=function(){r=false},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,u){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!p)r?d(null):c();else{let M=r?0:i,_=M*4,y=g.clippingState||null;l.value=y,y=d(m,h,_,u);for(let T=0;T!==_;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,u,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,m!==true||p===null){let g=u+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,y=u;_!==v;++_,y+=4)a.copy(f[_]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=true}return e.numPlanes=v,e.numIntersection=0,p}}var Vf=256,wy=3,Ey=20,lp=256,cp=16,Ry=3,Cy=new W,Py=new nt,Qn=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Cy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(true);t>0&&(d.texture.mipmapsAutoUpdate=false);let f=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=true,l.autoClearColor=true,l.autoClearDepth=true,l.autoClearStencil=true,v===null&&(e.background=l.getClearColor(Py));let p=new Cr(i,s,d);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=m,e.background=v,t>0&&(d.texture.mipmapsAutoUpdate=true,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vf,Sc(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===_s?this._setSize(e.image.length===0?Vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=wc(e,false,false),i=Math.log2(e)-wy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=true,t}_getSourceTarget(e=false){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===false)&&(i!==null&&i.dispose(),this._sourceTarget=wc(t,true,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Iy(),this._integrationMaterial=Ly());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ry)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Iy(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function Ly(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function Dy(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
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
	`)}function Ny(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,u=false){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Js||u===Fa)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new Xa(m.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==true){let u=h.mapping,m=u===Js||u===Fa,v=u===$i||u===_s;if(m||v){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Qn(n)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return m&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Qn(n)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,u){return u===Js?h.mapping=$i:u===Fa&&(h.mapping=_s),h}function l(h){let u=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&u++;return u===m}function c(h){let u=h.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(h){let u=h.target;u.removeEventListener("dispose",d);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Uy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Jn("WebGLRenderer: "+i+" extension not supported."),s}}}function Fy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===true&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function d(m){let v=m.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=v!==null?v.count:p.count-1,_=p.count>=65535?pa:fa,y=new _(Math.ceil(M/3)*6,1),T=y.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,P=0;S<M;S+=3){let w=x[S+0],D=x[S+1],O=x[S+2];T[P++]=w,T[P++]=D,T[P++]=D,T[P++]=O,T[P++]=O,T[P++]=w}}else{g=p.version;for(let x=0,S=0;x<M;x+=3){let P=x+0,w=x+1,D=x+2;T[S++]=P,T[S++]=w,T[S++]=w,T[S++]=D,T[S++]=D,T[S++]=P}}y.version=g;let A=r.get(m);A&&e.remove(A),r.set(m,y)}function h(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:d,getWireframeAttribute:h,dispose:u}}function Oy(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function c(f,h,u){u!==0&&(n.drawElementsInstanced(i,h,r,f*a,u),t.update(h,i,u))}function d(f,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,u);let v=0;for(let p=0;p<u;p++)v+=h[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function By(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:true,reset:s,update:i}}function zy(n,e,t){let i=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==f){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;u===true&&(_=1),m===true&&(_=2),v===true&&(_=3);let y=o.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*f),x=new ua(A,y,T,f);x.type=Vn,x.needsUpdate=true;let S=_*4;for(let w=0;w<f;w++){let D=p[w],O=g[w],L=M[w],U=y*T*4*w;for(let B=0;B<D.count;B++){let G=B*S;u===true&&(s.fromBufferAttribute(D,B),A[U+G+0]=s.x,A[U+G+1]=s.y,A[U+G+2]=s.z,A[U+G+3]=0),m===true&&(s.fromBufferAttribute(O,B),A[U+G+4]=s.x,A[U+G+5]=s.y,A[U+G+6]=s.z,A[U+G+7]=0),v===true&&(s.fromBufferAttribute(L,B),A[U+G+8]=s.x,A[U+G+9]=s.y,A[U+G+10]=s.z,A[U+G+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Me(y,T)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===true&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ky(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===false&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Hy={[Xu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[Ua]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Ku]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function Vy(n,e,t,i,s,r){let a=new Fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,resolveDepthBuffer:false,resolveStencilBuffer:false}),o=null,l=null,c=null,d=new on;d.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let f=new Sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:false,depthWrite:false}),h=new Ne(d,f),u=new Na(-1,1,1,-1,0,1),m=null,v=null,p=false,g,M=null,_=[],y=false,T=performance.now();this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let S=0;S<_.length;S++){let P=_[S];P.setSize&&P.setSize(A,x)}},this.setEffects=function(A){_=A,y=_.length>0&&_[0].isRenderPass===true;let x=a.width,S=a.height;_.length>0&&o===null&&(o=new Fn(x,S,{type:hi,depthBuffer:false,stencilBuffer:false}),l=new Fn(x,S,{type:hi,depthBuffer:false,stencilBuffer:false}));let P=s===true&&_.some(w=>w.needsDepthTexture===true);P!==(a.depthTexture!==null)&&(P===true&&c===null&&(c=new Qi(x,S),r===true&&(c.format=Fi,c.type=Ks)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let w=0;w<_.length;w++){let D=_[w];D.setSize&&D.setSize(x,S),P&&D.needsDepthTexture===true&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(A,x){if(p||A.toneMapping===Ui&&_.length===0)return false;if(M=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===false&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=Ui,true},this.hasRenderPass=function(){return y},this.end=function(A){A.toneMapping=g,p=true;let x=performance.now(),S=(x-T)/1e3;T=x;let P=a,w=o;for(let D=0;D<_.length;D++){let O=_[D];O.enabled!==false&&(O.render(A,w,P,S),O.needsSwap!==false&&(P=w,w=w===o?l:o))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,f.defines={},pt.getTransfer(m)===wt&&(f.defines.SRGB_TRANSFER="");let D=Hy[v];D&&(f.defines[D]=""),f.needsUpdate=true}f.uniforms.tDiffuse.value=P.texture,A.setRenderTarget(M),A.render(h,u),M=null,p=false},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var up=new vn,hp=new Qi(1,1),dp=new ya(1),fp=new ua,pp=new fl,mp=new va,Gf=[],Wf=[],qf=new Float32Array(16),Xf=new Float32Array(9),Yf=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function tn(n,e){if(n.length!==e.length)return false;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return false;return true}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ec(n,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,false,e),nn(t,e)}else{if(tn(t,i))return;Yf.set(i),n.uniformMatrix2fv(this.addr,false,Yf),nn(t,i)}}function Zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,false,e),nn(t,e)}else{if(tn(t,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,false,Xf),nn(t,i)}}function Jy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,false,e),nn(t,e)}else{if(tn(t,i))return;qf.set(i),n.uniformMatrix4fv(this.addr,false,qf),nn(t,i)}}function jy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function e1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Rc(n){return n.version===0&&(n.compareFunction=lh,n.needsUpdate=true),n}function s1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rc(hp):r=up,t.setTexture2D(e||r,s)}function r1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pp,s)}function a1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rc(dp):r=mp,t.setTextureCube(e||r,s)}function o1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fp,s)}function l1(n){switch(n){case 5126:return Gy;case 35664:return Wy;case 35665:return qy;case 35666:return Xy;case 35674:return Yy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return jy;case 35667:case 35671:return Ky;case 35668:case 35672:return Qy;case 35669:case 35673:return $y;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(n,e){n.uniform1fv(this.addr,e)}function u1(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function h1(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function d1(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function f1(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,false,t)}function p1(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,false,t)}function m1(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,false,t)}function g1(n,e){n.uniform1iv(this.addr,e)}function x1(n,e){n.uniform2iv(this.addr,e)}function v1(n,e){n.uniform3iv(this.addr,e)}function y1(n,e){n.uniform4iv(this.addr,e)}function M1(n,e){n.uniform1uiv(this.addr,e)}function _1(n,e){n.uniform2uiv(this.addr,e)}function S1(n,e){n.uniform3uiv(this.addr,e)}function b1(n,e){n.uniform4uiv(this.addr,e)}function A1(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rc(hp):a=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T1(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function w1(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rc(dp):a=mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function E1(n,e,t){let i=this.cache,s=e.length,r=Ec(t,s);tn(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fp,r[a])}function R1(n){switch(n){case 5126:return c1;case 35664:return u1;case 35665:return h1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return M1;case 36294:return _1;case 36295:return S1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return E1}}var Mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}},_h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R1(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Zf(n,e){n.seq.push(e),n.map[e.id]=e}function C1(n,e,t){let i=n.name,s=i.length;for(xh.lastIndex=0;;){let r=xh.exec(i),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zf(t,c===void 0?new Mh(o,n,e):new _h(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Sh(o),Zf(t,f)),t=f}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);C1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==false&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var P1=37297,I1=0;function L1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var jf=new Qe;function D1(n){pt._getMatrix(jf,pt.workingColorSpace,n);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case ca:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+L1(n.getShaderSource(e),o)}else return r}function N1(n,e){let t=D1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U1={[Xu]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[Ua]:"ACESFilmic",[ju]:"AgX",[Ku]:"Neutral",[Ju]:"Custom"};function F1(n,e){let t=U1[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new W;function O1(){pt.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function z1(n){let e=[];for(let t in n){let i=n[t];i!==false&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qa(n){return n!==""}function Qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $f(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(n){return n.replace(H1,V1)}function V1(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(n){return n.replace(G1,W1)}function W1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var q1={[ci]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function X1(n){return q1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y1={[_s]:"ENVMAP_MODE_REFRACTION"};function Z1(n){return n.envMap===false?"ENVMAP_MODE_REFLECTION":Y1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J1={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function j1(n){return n.envMap===false?"ENVMAP_BLENDING_NONE":J1[n.combine]||"ENVMAP_BLENDING_NONE"}function K1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=X1(t),c=t.envMapPMREM===true?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Z1(t),f=j1(t),h=B1(t),u=z1(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qa).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(v=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===false?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?at.tonemapping_pars_fragment:"",t.toneMapping!==Ui?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),O1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=bh(a),a=Qf(a,t),a=$f(a,t),o=bh(o),o=Qf(o,t),o=$f(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==true&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+v+a,_=g+p+o,y=Jf(s,s.VERTEX_SHADER,M),T=Jf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,y),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===true&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(w){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",U=D.trim(),B=O.trim(),G=L.trim(),R=true,z=true;if(s.getProgramParameter(m,s.LINK_STATUS)===false)if(R=false,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,T);else{let H=Kf(s,y,"vertex"),I=Kf(s,T,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+H+`
`+I)}else U!==""?Ze("WebGLProgram: Program Info Log:",U):(B===""||G==="")&&(z=false);z&&(w.diagnostics={runnable:R,programLog:U,vertexShader:{log:B,prefix:v},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(T),x=new Dr(s,m),S=k1(s,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let P=t.rendererExtensionParallelShaderCompile===false;return this.isReady=function(){return P===false&&(P=s.getProgramParameter(m,P1)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var Q1=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===false&&(s.add(t),t.usedTimes++),s.has(i)===false&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Th(e),t.set(e,i)),i}},Th=class{constructor(e){this.id=Q1++,this.code=e,this.usedTimes=0}};function $1(n){return n===Ss||n===Ha||n===Va}function eM(n,e,t,i,s,r){let a=new ha,o=new Ah,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,P,w,D,O){let L=w.fog,U=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,R=e.get(x.envMap||B,G),z=h[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let I=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=I!==void 0?I.length:0,Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let te,F,j,ce;if(z){let Re=Bi[z];te=Re.vertexShader,F=Re.fragmentShader}else{te=x.vertexShader,F=x.fragmentShader;let Re=o.getVertexShaderStage(x),rt=o.getFragmentShaderStage(x);o.update(x,Re,rt),j=Re.id,ce=rt.id}let _e=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),he=D.isInstancedMesh===true,we=D.isBatchedMesh===true,ue=!!x.map,Ie=!!x.matcap,He=!!R,ne=He&&R.isPMREMTexture===true,de=!!x.aoMap,re=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===false,pe=!!x.normalMap,Le=!!x.displacementMap,De=!!x.emissiveMap,qe=!!x.metalnessMap,et=!!x.roughnessMap,tt=x.anisotropy>0,k=x.clearcoat>0,Et=x.diffuseRoughness>0,je=x.dispersion>0,vt=x.retroreflectivity>0,ge=x.iridescence>0,bt=x.sheen>0,ze=x.transmission>0,Ve=tt&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,b=k&&!!x.clearcoatNormalMap,X=k&&!!x.clearcoatRoughnessMap,oe=Et&&!!x.diffuseRoughnessMap,ie=ge&&!!x.iridescenceMap,ye=ge&&!!x.iridescenceThicknessMap,ae=bt&&!!x.sheenColorMap,K=bt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,me=!!x.specularColorMap,Ae=!!x.specularIntensityMap,N=ze&&!!x.transmissionMap,ee=ze&&!!x.thicknessMap,le=!!x.gradientMap,ve=!!x.alphaMap,Te=x.alphaTest>0,Ee=!!x.alphaHash,Ye=!!x.extensions,fe=Ui;x.toneMapped&&(_e===null||_e.isXRRenderTarget===true)&&(fe=n.toneMapping);let st=ne?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ke={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:F,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:ce,isRawShaderMaterial:x.isRawShaderMaterial===true,glslVersion:x.glslVersion,precision:H,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:he,instancingColor:he&&D.instanceColor!==null,instancingMorph:he&&D.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===true?_e.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Ie,envMap:He,envMapMode:He&&R.mapping,envMapPMREM:ne,envMapMaxLod:ne?st.length-1:null,envMapSize:ne?st[0].width:null,aoMap:de,lightMap:re,bumpMap:xe,normalMap:pe,displacementMap:Le,emissiveMap:De,normalMapObjectSpace:pe&&x.normalMapType===yf,normalMapTangentSpace:pe&&x.normalMapType===Ga,packedNormalMap:pe&&x.normalMapType===Ga&&$1(x.normalMap.format),metalnessMap:qe,roughnessMap:et,anisotropy:tt,anisotropyMap:Ve,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:Et,diffuseRoughnessMap:oe,dispersion:je,retroreflection:vt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ye,sheen:bt,sheenColorMap:ae,sheenRoughnessMap:K,specularMap:Q,specularColorMap:me,specularIntensityMap:Ae,transmission:ze,transmissionMap:N,thicknessMap:ee,gradientMap:le,opaque:x.transparent===false&&x.blending===Pr&&x.alphaToCoverage===false,alphaMap:ve,alphaTest:Te,alphaHash:Ee,combine:x.combine,mapUv:ue&&u(x.map.channel),aoMapUv:de&&u(x.aoMap.channel),lightMapUv:re&&u(x.lightMap.channel),bumpMapUv:xe&&u(x.bumpMap.channel),normalMapUv:pe&&u(x.normalMap.channel),displacementMapUv:Le&&u(x.displacementMap.channel),emissiveMapUv:De&&u(x.emissiveMap.channel),metalnessMapUv:qe&&u(x.metalnessMap.channel),roughnessMapUv:et&&u(x.roughnessMap.channel),anisotropyMapUv:Ve&&u(x.anisotropyMap.channel),clearcoatMapUv:C&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(x.sheenRoughnessMap.channel),specularMapUv:Q&&u(x.specularMap.channel),specularColorMapUv:me&&u(x.specularColorMap.channel),specularIntensityMapUv:Ae&&u(x.specularIntensityMap.channel),transmissionMapUv:N&&u(x.transmissionMap.channel),thicknessMapUv:ee&&u(x.thicknessMap.channel),alphaMapUv:ve&&u(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pe||tt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===true&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===true&&!!U.attributes.uv&&(ue||ve),fog:!!L,useFog:x.fog===true,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===false&&(x.flatShading===true||U.attributes.normal===void 0&&pe===false&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===true,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:D.isSkinnedMesh===true,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:ue&&x.map.isVideoTexture===true&&pt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===true&&pt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===Ot,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===true&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===true||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===false&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let S=h[x.type],P;if(S){let w=Bi[S];P=Ff.clone(w.uniforms)}else P=x.uniforms;return P}function _(x,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new K1(n,S,x,s),c.push(P),d.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:M,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function tM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function nM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function np(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ip(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,v,p,g){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:u,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:g},n[e]=M):(M.id=h.id,M.object=h,M.geometry=u,M.material=m,M.materialVariant=a(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=p,M.group=g),e++,M}function l(h,u,m,v,p,g,M){M.reversedDepth===true&&(p=-p);let _=o(h,u,m,v,p,g);m.transmission>0?i.push(_):m.transparent===true?s.push(_):t.push(_)}function c(h,u,m,v,p,g){let M=o(h,u,m,v,p,g);m.transmission>0?i.unshift(M):m.transparent===true?s.unshift(M):t.unshift(M)}function d(h,u){t.length>1&&t.sort(h||nM),i.length>1&&i.sort(u||np),s.length>1&&s.sort(u||np)}function f(){for(let h=e,u=n.length;h<u;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function iM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ip,n.set(i,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function sM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new nt};break;case"SpotLight":t={position:new W,direction:new W,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function rM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var aM=0;function oM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function lM(n){let e=new sM,t=rM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Mt,a=new Mt;function o(c){let d=0,f=0,h=0,u=0,m=0,v=0,p=0,g=0,M=0,_=0,y=0,T=0,A=0,x=0,S=0,P=0;c.sort(oM);for(let D=0,O=c.length;D<O;D++){let L=c[D],U=L.color,B=L.intensity,G=L.distance,R=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?R=L.shadow.map.texture:R=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=U.r*B,f+=U.g*B,h+=U.b*B;else if(L.isSunLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,I=t.get(L);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=I,i.sunShadowMap[m]=R;let q=H.getViewportCount();for(let Z=0;Z<q;Z++)i.sunShadowMatrix[v+Z]=H.getMatrix(Z),i.sunShadowCascade[v+Z]=H._cascadeData[Z];v+=q,m++}i.sun[u]=z,u++}else if(L.isDirectionalLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,I=t.get(L);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=R,i.directionalShadowMatrix[p]=L.shadow.matrix,T++}i.directional[p]=z,p++}else if(L.isSpotLight){let z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(U).multiplyScalar(B),z.distance=G,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[M]=z;let H=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,H.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[M]=H.matrix,L.castShadow){let I=t.get(L);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,i.spotShadow[M]=I,i.spotShadowMap[M]=R,x++}M++}else if(L.isRectAreaLight){let z=e.get(L);z.color.copy(U).multiplyScalar(B),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=z,_++}else if(L.isPointLight){let z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let H=L.shadow,I=t.get(L);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=R,i.pointShadowMatrix[g]=L.shadow.matrix,A++}i.point[g]=z,g++}else if(L.isHemisphereLight){let z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(B),z.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[y]=z,y++}}_>0&&(n.has("OES_texture_float_linear")===true?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;let w=i.hash;(w.sunLength!==u||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==M||w.rectAreaLength!==_||w.hemiLength!==y||w.numSunShadows!==m||w.numDirectionalShadows!==T||w.numPointShadows!==A||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(i.sun.length=u,i.directional.length=p,i.spot.length=M,i.rectArea.length=_,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,w.sunLength=u,w.directionalLength=p,w.pointLength=g,w.spotLength=M,w.rectAreaLength=_,w.hemiLength=y,w.numSunShadows=m,w.numDirectionalShadows=T,w.numPointShadows=A,w.numSpotShadows=x,w.numSpotMaps=S,i.version=aM++)}function l(c,d){let f=0,h=0,u=0,m=0,v=0,p=0,g=d.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let y=c[M];if(y.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function sp(n){let e=new lM(n),t=[],i=[],s=[];function r(f){d.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sp(n),e.set(s,[o])):r>=a.length?(o=new sp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`,dM=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],fM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],rp=new Mt,Wa=new W,vh=new W;function pM(n,e,t){let i=new gs,s=new Me,r=new Me,a=new It,o=new bl,l=new Al,c={},d=t.maxTextureSize,f={[Hn]:Ot,[Ot]:Hn,[en]:en},h=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:uM,fragmentShader:hM}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new on;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(m,h),p=this;this.enabled=false,this.autoUpdate=true,this.needsUpdate=false,this.type=ci;let g=this.type;this.render=function(A,x,S){if(p.enabled===false||p.autoUpdate===false&&p.needsUpdate===false||A.length===0)return;this.type===Fl&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ci);let P=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ys),O.buffers.depth.getReversed()===true?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(true),O.setScissorTest(false);let L=g!==this.type;L&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=true):U.material.needsUpdate=true)});for(let U=0,B=A.length;U<B;U++){let G=A[U],R=G.shadow;if(R===void 0){Ze("WebGLShadowMap:",G,"has no shadow.");continue}if(R.autoUpdate===false&&R.needsUpdate===false)continue;s.copy(R.mapSize);let z=R.getFrameExtents();s.multiply(z),r.copy(R.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/z.x),s.x=r.x*z.x,R.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/z.y),s.y=r.y*z.y,R.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=H,R.map===null||L===true){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Ni){if(G.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Fn(s.x,s.y,{format:Ss,type:hi,minFilter:Sn,magFilter:Sn,generateMipmaps:false}),R.map.texture.name=G.name+".shadowMap",R.map.depthTexture=new Qi(s.x,s.y,Vn),R.map.depthTexture.name=G.name+".shadowMapDepth",R.map.depthTexture.format=Ai,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Gt,R.map.depthTexture.magFilter=Gt}else G.isPointLight?(R.map=new Xa(s.x),R.map.depthTexture=new ya(s.x,ui)):(R.map=new Fn(s.x,s.y),R.map.depthTexture=new Qi(s.x,s.y,ui)),R.map.depthTexture.name=G.name+".shadowMap",R.map.depthTexture.format=Ai,this.type===ci?(R.map.depthTexture.compareFunction=H?oh:ah,R.map.depthTexture.minFilter=Sn,R.map.depthTexture.magFilter=Sn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Gt,R.map.depthTexture.magFilter=Gt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==true&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let I=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();G.isPointLight!==true&&R.updateMatrices(G,S);let q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:S.layers;for(let Z=0;Z<I;Z++){let te=R.getCamera(Z);if(G.isPointLight){let F=R.camera,j=R.matrix,ce=G.distance||F.far;ce!==F.far&&(F.far=ce,F.updateProjectionMatrix()),Wa.setFromMatrixPosition(G.matrixWorld),F.position.copy(Wa),vh.copy(F.position),vh.add(dM[Z]),F.up.copy(fM[Z]),F.lookAt(vh),F.updateMatrixWorld(),j.makeTranslation(-Wa.x,-Wa.y,-Wa.z),rp.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),R._frustum.setFromProjectionMatrix(rp,F.coordinateSystem,F.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(R.map),n.clear());let F=R.getViewport(Z);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),O.viewport(a)}i=R.getFrustum(Z),y(x,S,te,G,q,this.type)}R.isPointLightShadow!==true&&this.type===Ni&&M(R,S),R.needsUpdate=false}g=this.type,p.needsUpdate=false,n.setRenderTarget(P,w,D)};function M(A,x){let S=e.update(v);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=true,u.needsUpdate=true),A.mapPass===null?A.mapPass=new Fn(s.x,s.y,{format:Ss,type:hi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(x,null,S,h,v,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(x,null,S,u,v,null)}function _(A,x,S,P){let w=null,D=S.isPointLight===true?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=S.isPointLight===true?l:o,n.localClippingEnabled&&x.clipShadows===true&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===true){let O=w.uuid,L=x.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let B=U[L];B===void 0&&(B=w.clone(),U[L]=B,x.addEventListener("dispose",T)),w=B}if(w.visible=x.visible,w.wireframe=x.wireframe,P===Ni?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===true?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===true&&w.isMeshDistanceMaterial===true){let O=n.properties.get(w);O.light=S}return w}function y(A,x,S,P,w,D){if(A.visible===false)return;if(A.layers.test(w)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Ni)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let U=e.update(A),B=A.material;if(Array.isArray(B)){let G=U.groups;for(let R=0,z=G.length;R<z;R++){let H=G[R],I=B[H.materialIndex];if(I&&I.visible){let q=_(A,I,P,D);A.onBeforeShadow(n,A,x,S,U,q,H),n.renderBufferDirect(S,null,U,q,A,H),A.onAfterShadow(n,A,x,S,U,q,H)}}}else if(B.visible){let G=_(A,B,P,D);A.onBeforeShadow(n,A,x,S,U,G,null),n.renderBufferDirect(S,null,U,G,A,null),A.onAfterShadow(n,A,x,S,U,G,null)}}let L=A.children;for(let U=0,B=L.length;U<B;U++)y(L[U],x,S,P,w,D)}function T(A){A.target.removeEventListener("dispose",T);for(let S in c){let P=c[S],w=A.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function mM(n,e){function t(){let N=false,ee=new It,le=null,ve=new It(0,0,0,0);return{setMask:function(Te){le!==Te&&!N&&(n.colorMask(Te,Te,Te,Te),le=Te)},setLocked:function(Te){N=Te},setClear:function(Te,Ee,Ye,fe,st){st===true&&(Te*=fe,Ee*=fe,Ye*=fe),ee.set(Te,Ee,Ye,fe),ve.equals(ee)===false&&(n.clearColor(Te,Ee,Ye,fe),ve.copy(ee))},reset:function(){N=false,le=null,ve.set(-1,0,0,0)}}}function i(){let N=false,ee=false,le=null,ve=null,Te=null;return{setReversed:function(Ee){if(ee!==Ee){let Ye=e.get("EXT_clip_control");Ee?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),ee=Ee;let fe=Te;Te=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(Ee){Ee?se(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Ee){le!==Ee&&!N&&(n.depthMask(Ee),le=Ee)},setFunc:function(Ee){if(ee&&(Ee=Pf[Ee]),ve!==Ee){switch(Ee){case tl:n.depthFunc(n.NEVER);break;case nl:n.depthFunc(n.ALWAYS);break;case il:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case sl:n.depthFunc(n.EQUAL);break;case rl:n.depthFunc(n.GEQUAL);break;case al:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ee}},setLocked:function(Ee){N=Ee},setClear:function(Ee){Te!==Ee&&(Te=Ee,ee&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){N=false,le=null,ve=null,Te=null,ee=false}}}function s(){let N=false,ee=null,le=null,ve=null,Te=null,Ee=null,Ye=null,fe=null,st=null;return{setTest:function(ke){N||(ke?se(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!N&&(n.stencilMask(ke),ee=ke)},setFunc:function(ke,Re,rt){(le!==ke||ve!==Re||Te!==rt)&&(n.stencilFunc(ke,Re,rt),le=ke,ve=Re,Te=rt)},setOp:function(ke,Re,rt){(Ee!==ke||Ye!==Re||fe!==rt)&&(n.stencilOp(ke,Re,rt),Ee=ke,Ye=Re,fe=rt)},setLocked:function(ke){N=ke},setClear:function(ke){st!==ke&&(n.clearStencil(ke),st=ke)},reset:function(){N=false,ee=null,le=null,ve=null,Te=null,Ee=null,Ye=null,fe=null,st=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},f={},h={},u=new WeakMap,m=[],v=null,p=false,g=null,M=null,_=null,y=null,T=null,A=null,x=null,S=new nt(0,0,0),P=0,w=false,D=null,O=null,L=null,U=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=false,z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),R=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),R=z>=2);let I=null,q={},Z=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),F=new It().fromArray(Z),j=new It().fromArray(te);function ce(N,ee,le,ve){let Te=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(N,Ee),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<le;Ye++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(ee+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ee}let _e={};_e[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(yr),pe(false),Le(ku),se(n.CULL_FACE),re(Ys);function se(N){d[N]!==true&&(n.enable(N),d[N]=true)}function he(N){d[N]!==false&&(n.disable(N),d[N]=false)}function we(N,ee){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?false:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,true):h[N]===ee?false:(n.bindFramebuffer(N,ee),h[N]=ee,true)}function ue(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Ie(N,ee){let le=m,ve=false;if(N){le=u.get(ee),le===void 0&&(le=[],u.set(ee,le));let Te=N.textures;if(le.length!==Te.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++)le[Ee]=n.COLOR_ATTACHMENT0+Ee;le.length=Te.length,ve=true}}else le[0]!==n.BACK&&(le[0]=n.BACK,ve=true);ve&&n.drawBuffers(le)}function He(N){return v!==N?(n.useProgram(N),v=N,true):false}let ne={[Zs]:n.FUNC_ADD,[Kd]:n.FUNC_SUBTRACT,[Qd]:n.FUNC_REVERSE_SUBTRACT};ne[$d]=n.MIN,ne[ef]=n.MAX;let de={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[Wu]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[af]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[qu]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[of]:n.ONE_MINUS_DST_ALPHA,[hf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function re(N,ee,le,ve,Te,Ee,Ye,fe,st,ke){if(N===Ys){p===true&&(he(n.BLEND),p=false);return}if(p===false&&(se(n.BLEND),p=true),N!==jd){if(N!==g||ke!==w){if((M!==Zs||T!==Zs)&&(n.blendEquation(n.FUNC_ADD),M=Zs,T=Zs),ke)switch(N){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}_=null,y=null,A=null,x=null,S.set(0,0,0),P=0,g=N,w=ke}return}Te=Te||ee,Ee=Ee||le,Ye=Ye||ve,(ee!==M||Te!==T)&&(n.blendEquationSeparate(ne[ee],ne[Te]),M=ee,T=Te),(le!==_||ve!==y||Ee!==A||Ye!==x)&&(n.blendFuncSeparate(de[le],de[ve],de[Ee],de[Ye]),_=le,y=ve,A=Ee,x=Ye),(fe.equals(S)===false||st!==P)&&(n.blendColor(fe.r,fe.g,fe.b,st),S.copy(fe),P=st),g=N,w=false}function xe(N,ee){N.side===en?he(n.CULL_FACE):se(n.CULL_FACE);let le=N.side===Ot;ee&&(le=!le),pe(le),N.blending===Pr&&N.transparent===false?re(Ys):re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ve=N.stencilWrite;o.setTest(ve),ve&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===true?se(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Le(N){N!==Zd?(se(n.CULL_FACE),N!==O&&(N===ku?n.cullFace(n.BACK):N===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),O=N}function De(N){N!==L&&(R&&n.lineWidth(N),L=N)}function qe(N,ee,le){N?(se(n.POLYGON_OFFSET_FILL),(U!==ee||B!==le)&&(U=ee,B=le,a.getReversed()&&(ee=-ee,le=-le),n.polygonOffset(ee,le))):he(n.POLYGON_OFFSET_FILL)}function et(N){N?se(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function tt(N){N===void 0&&(N=n.TEXTURE0+G-1),I!==N&&(n.activeTexture(N),I=N)}function k(N,ee,le){le===void 0&&(I===null?le=n.TEXTURE0+G-1:le=I);let ve=q[le];ve===void 0&&(ve={type:void 0,texture:void 0},q[le]=ve),(ve.type!==N||ve.texture!==ee)&&(I!==le&&(n.activeTexture(le),I=le),n.bindTexture(N,ee||_e[N]),ve.type=N,ve.texture=ee)}function Et(){let N=q[I];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ge(){try{n.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function bt(){try{n.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function X(){try{n.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function oe(){try{n.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ie(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ye(N,ee){f[N]!==ee&&(n.pixelStorei(N,ee),f[N]=ee)}function ae(N){F.equals(N)===false&&(n.scissor(N.x,N.y,N.z,N.w),F.copy(N))}function K(N){j.equals(N)===false&&(n.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function Q(N,ee){let le=c.get(ee);le===void 0&&(le=new WeakMap,c.set(ee,le));let ve=le.get(N);ve===void 0&&(ve=n.getUniformBlockIndex(ee,N.name),n.uniformBlockBinding(ee,ve,ve),le.set(N,ve))}function me(N,ee,le){let Te=c.get(ee).get(N);l[Te]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,le),l[Te]=le)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(true,true,true,true),n.clearColor(0,0,0,0),n.depthMask(true),n.depthFunc(n.LESS),a.setReversed(false),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,false),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},I=null,q={},h={},l={},u=new WeakMap,m=[],v=null,p=false,g=null,M=null,_=null,y=null,T=null,A=null,x=null,S=new nt(0,0,0),P=0,w=false,D=null,O=null,L=null,U=null,B=null,F.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:he,bindFramebuffer:we,getBoundFramebuffer:ue,drawBuffers:Ie,useProgram:He,setBlending:re,setMaterial:xe,setFlipSided:pe,setCullFace:Le,setLineWidth:De,setPolygonOffset:qe,setScissorTest:et,activeTexture:tt,bindTexture:k,unbindTexture:Et,compressedTexImage2D:je,compressedTexImage3D:vt,texImage2D:X,texImage3D:oe,pixelStorei:ye,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:C,texStorage3D:b,texSubImage2D:ge,texSubImage3D:bt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ve,scissor:ae,viewport:K,reset:Ae}}function gM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?false:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,f=new Set,h,u=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=false;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return p?new OffscreenCanvas(C,b):_r("canvas")}function M(C,b,X){let oe=1,ie=Ve(C);if((ie.width>X||ie.height>X)&&(oe=X/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(oe*ie.width),ae=Math.floor(oe*ie.height);h===void 0&&(h=g(ye,ae));let K=b?g(ye,ae):h;return K.width=ye,K.height=ae,K.getContext("2d").drawImage(C,0,0,ye,ae),Ze("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ye+"x"+ae+")."),K}else return"data"in C&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function _(C){return C.type===Vn&&(e.has("OES_texture_float_linear")===false||e.has("EXT_color_buffer_float")===false)?false:C.generateMipmaps}function y(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,b,X,oe,ie,ye=false){if(C!==null){if(n[C]!==void 0)return n[C];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;oe&&(ae=e.get("EXT_texture_norm16"),ae||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8),X===n.UNSIGNED_SHORT&&ae&&(K=ae.R16_EXT),X===n.SHORT&&ae&&(K=ae.R16_SNORM_EXT)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),b===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8),X===n.UNSIGNED_SHORT&&ae&&(K=ae.RG16_EXT),X===n.SHORT&&ae&&(K=ae.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_SHORT&&ae&&(K=ae.RGB16_EXT),X===n.SHORT&&ae&&(K=ae.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ye?ca:pt.getTransfer(ie);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=Q===wt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ae&&(K=ae.RGBA16_EXT),X===n.SHORT&&ae&&(K=ae.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(C,b){let X;return C?b===null||b===ui||b===Ks?X=n.DEPTH24_STENCIL8:b===Vn?X=n.DEPTH32F_STENCIL8:b===Ir&&(X=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===Ks?X=n.DEPTH_COMPONENT24:b===Vn?X=n.DEPTH_COMPONENT32F:b===Ir&&(X=n.DEPTH_COMPONENT16),X}function S(C,b){return _(C)===true||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=new WeakRef(C);i.get(C).__ref=b,m.add(b),v.register(C,b,b)}function w(C){let b=i.get(C).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function D(C){L(C.target)}function O(C){U(C.target)}function L(C){C.removeEventListener("dispose",D),w(C),G(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&f.delete(C)}function U(C){C.removeEventListener("dispose",O),w(C),z(C)}function B(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===true?U(b):L(b))}m.clear(),f.clear()}function G(C){let b=i.get(C);if(b.__webglInit===void 0)return;let X=C.source,oe=u.get(X);if(oe){let ie=oe[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(C),Object.keys(oe).length===0&&u.delete(X)}i.remove(C)}function R(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let X=C.source,oe=u.get(X);delete oe[b.__cacheKey],a.memory.textures--}function z(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&L(X),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ye=0;ye<b.__webglFramebuffer[ie].length;ye++)n.deleteFramebuffer(b.__webglFramebuffer[ie][ye]);else n.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[ie]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let oe=C.textures;for(let ie=0,ye=oe.length;ie<ye;ie++){let ae=i.get(oe[ie]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(oe[ie])}i.remove(C)}let H=0;function I(){H=0}function q(){return H}function Z(C){H=C}function te(){let C=H;return C>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function F(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function j(C,b){let X=i.get(C);if(C.isVideoTexture&&bt(C),C.isRenderTargetTexture===false&&C.isExternalTexture!==true&&C.version>0&&X.__version!==C.version){let oe=C.image;if(oe===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===false)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{re(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function ce(C,b){let X=i.get(C);if(C.isRenderTargetTexture===false&&C.version>0&&X.__version!==C.version){re(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function _e(C,b){let X=i.get(C);if(C.isRenderTargetTexture===false&&C.version>0&&X.__version!==C.version){re(X,C,b);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function se(C,b){let X=i.get(C);if(C.version>0&&X.__version!==C.version){xe(X,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let he={[ps]:n.REPEAT,[Si]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},we={[Gt]:n.NEAREST,[Bl]:n.NEAREST_MIPMAP_NEAREST,[$u]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[xf]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},ue={[_f]:n.NEVER,[lh]:n.ALWAYS,[Sf]:n.LESS,[ah]:n.LEQUAL,[bf]:n.EQUAL,[oh]:n.GEQUAL,[Af]:n.GREATER,[Tf]:n.NOTEQUAL};function Ie(C,b){let X=b.magFilter,oe=b.minFilter;if(b.type===Vn&&b.format!==Ai&&b.format!==Fi&&e.has("OES_texture_float_linear")===false&&((X!==Gt||oe!==Gt&&oe!==Bl)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Gt,oe=oe!==Gt&&oe!==Sn&&b.mipmaps.length>0?Bl:Gt),n.texParameteri(C,n.TEXTURE_WRAP_S,he[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,he[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,he[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,we[X]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,we[oe]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===true){if(b.magFilter===Gt||b.minFilter!==$u&&b.minFilter!==js||b.type===Vn&&e.has("OES_texture_float_linear")===false)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(C,b){let X=false;C.__webglInit===void 0&&(C.__webglInit=true,b.addEventListener("dispose",D),P(b));let oe=b.source,ie=u.get(oe);ie===void 0&&(ie={},u.set(oe,ie));let ye=F(b);if(ye!==C.__cacheKey){ie[ye]===void 0&&(ie[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=true),ie[ye].usedTimes++;let ae=ie[C.__cacheKey];ae!==void 0&&(ie[C.__cacheKey].usedTimes--,ae.usedTimes===0&&R(b)),C.__cacheKey=ye,C.__webglTexture=ie[ye].texture}return X}function ne(C,b,X){return Math.floor(Math.floor(C/X)/b)}function de(C,b,X,oe){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,oe,b.data);else{ye.sort((Ae,N)=>Ae.start-N.start);let ae=0;for(let Ae=1;Ae<ye.length;Ae++){let N=ye[ae],ee=ye[Ae],le=N.start+N.count,ve=ne(ee.start,b.width,4),Te=ne(N.start,b.width,4);ee.start<=le+1&&ve===Te&&ne(ee.start+ee.count-1,b.width,4)===ve?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++ae,ye[ae]=ee)}ye.length=ae+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ae=0,N=ye.length;Ae<N;Ae++){let ee=ye[Ae],le=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Te=le%b.width,Ee=Math.floor(le/b.width),Ye=ve,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Te,Ee,Ye,fe,X,oe,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function re(C,b,X){let oe=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(oe=n.TEXTURE_3D);let ie=He(C,b),ye=b.source;t.bindTexture(oe,C.__webglTexture,n.TEXTURE0+X);let ae=i.get(ye);if(ye.version!==ae.__version||ie===true){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===false){let fe=pt.getPrimaries(pt.workingColorSpace),st=b.colorSpace===es?null:pt.getPrimaries(b.colorSpace),ke=b.colorSpace===es||fe===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=M(b.image,false,s.maxTextureSize);Q=ze(b,Q);let me=r.convert(b.format,b.colorSpace),Ae=r.convert(b.type),N=A(b.internalFormat,me,Ae,b.normalized,b.colorSpace,b.isVideoTexture);Ie(oe,b);let ee,le=b.mipmaps,ve=b.isVideoTexture!==true,Te=ae.__version===void 0||ie===true,Ee=ye.dataReady,Ye=S(b,Q);if(b.isDepthTexture)N=x(b.format===Fi,b.type),Te&&(ve?t.texStorage2D(n.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Ae,null));else if(b.isDataTexture)if(le.length>0){ve&&Te&&t.texStorage2D(n.TEXTURE_2D,Ye,N,le[0].width,le[0].height);for(let fe=0,st=le.length;fe<st;fe++)ee=le[fe],ve?Ee&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,Ae,ee.data):t.texImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,me,Ae,ee.data);b.generateMipmaps=false}else ve?(Te&&t.texStorage2D(n.TEXTURE_2D,Ye,N,Q.width,Q.height),Ee&&de(b,Q,me,Ae)):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Ae,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ve&&Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,N,le[0].width,le[0].height,Q.depth);for(let fe=0,st=le.length;fe<st;fe++)if(ee=le[fe],b.format!==di)if(me!==null)if(ve){if(Ee)if(b.layerUpdates.size>0){let ke=gh(ee.width,ee.height,b.format,b.type);for(let Re of b.layerUpdates){let rt=ee.data.subarray(Re*ke/ee.data.BYTES_PER_ELEMENT,(Re+1)*ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Re,ee.width,ee.height,1,me,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,Q.depth,0,ee.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,me,Ae,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,Q.depth,0,me,Ae,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ve&&Te&&t.texStorage2D(n.TEXTURE_2D,Ye,N,le[0].width,le[0].height);for(let fe=0,st=le.length;fe<st;fe++)ee=le[fe],b.format!==di?me!==null?ve?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,ee.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ee&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,Ae,ee.data):t.texImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,me,Ae,ee.data)}else if(b.isDataArrayTexture)if(ve){if(Te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,N,Q.width,Q.height,Q.depth),Ee)if(b.layerUpdates.size>0){let fe=gh(Q.width,Q.height,b.format,b.type);for(let st of b.layerUpdates){let ke=Q.data.subarray(st*fe/Q.data.BYTES_PER_ELEMENT,(st+1)*fe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,Q.width,Q.height,1,me,Ae,ke)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Ae,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,me,Ae,Q.data);else if(b.isData3DTexture)ve?(Te&&t.texStorage3D(n.TEXTURE_3D,Ye,N,Q.width,Q.height,Q.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Ae,Q.data)):t.texImage3D(n.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,me,Ae,Q.data);else if(b.isFramebufferTexture){if(Te)if(ve)t.texStorage2D(n.TEXTURE_2D,Ye,N,Q.width,Q.height);else{let fe=Q.width,st=Q.height;for(let ke=0;ke<Ye;ke++)t.texImage2D(n.TEXTURE_2D,ke,N,fe,st,0,me,Ae,null),fe>>=1,st>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==fe){fe.appendChild(Q),f.add(b),fe.onpaint=rt=>{let jt=rt.changedElements;for(let ni of f)jt.includes(ni.image)&&(ni.needsUpdate=true)},fe.requestPaint();return}let st;try{st=fe.getElementImageDefaultSize(Q)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;fe.requestPaint();return}let ke=Math.ceil(st.width),Re=Math.ceil(st.height);if(ke===0||Re===0)return;(Te||C.__width!==ke||C.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=ke,C.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:ke,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(ve&&Te){let fe=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,Ye,N,fe.width,fe.height)}for(let fe=0,st=le.length;fe<st;fe++)ee=le[fe],ve?Ee&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,me,Ae,ee):t.texImage2D(n.TEXTURE_2D,fe,N,me,Ae,ee);b.generateMipmaps=false}else if(ve){if(Te){let fe=Ve(Q);t.texStorage2D(n.TEXTURE_2D,Ye,N,fe.width,fe.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ae,Q)}else t.texImage2D(n.TEXTURE_2D,0,N,me,Ae,Q);_(b)&&b.mipmapsAutoUpdate===true&&y(oe),ae.__version=ye.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xe(C,b,X){if(b.image.length!==6)return;let oe=He(C,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let ye=i.get(ie);if(ie.version!==ye.__version||oe===true){t.activeTexture(n.TEXTURE0+X);let ae=pt.getPrimaries(pt.workingColorSpace),K=b.colorSpace===es?null:pt.getPrimaries(b.colorSpace),Q=b.colorSpace===es||ae===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,Ae=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Re=0;Re<6;Re++)!me&&!Ae?N[Re]=M(b.image[Re],true,s.maxCubemapSize):N[Re]=Ae?b.image[Re].image:b.image[Re],N[Re]=ze(b,N[Re]);let ee=N[0],le=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Te=A(b.internalFormat,le,ve,b.normalized,b.colorSpace),Ee=b.isVideoTexture!==true,Ye=ye.__version===void 0||oe===true,fe=ie.dataReady,st=S(b,ee);Ie(n.TEXTURE_CUBE_MAP,b);let ke;if(b.isDepthTexture){if(Te=x(b.format===Fi,b.type),Ye)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Te,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ee.width,ee.height,0,le,ve,null)}else if(me){Ee&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Te,ee.width,ee.height);for(let Re=0;Re<6;Re++){ke=N[Re].mipmaps;for(let rt=0;rt<ke.length;rt++){let jt=ke[rt];b.format!==di?le!==null?Ee?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,jt.width,jt.height,le,jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,Te,jt.width,jt.height,0,jt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,jt.width,jt.height,le,ve,jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,Te,jt.width,jt.height,0,le,ve,jt.data)}}}else{if(ke=b.mipmaps,Ee&&Ye){ke.length>0&&st++;let Re=Ve(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ae){Ee?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,N[Re].width,N[Re].height,le,ve,N[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,N[Re].width,N[Re].height,0,le,ve,N[Re].data);for(let rt=0;rt<ke.length;rt++){let ni=ke[rt].image[Re].image;Ee?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,ni.width,ni.height,le,ve,ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,Te,ni.width,ni.height,0,le,ve,ni.data)}}else{Ee?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,le,ve,N[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,le,ve,N[Re]);for(let rt=0;rt<ke.length;rt++){let jt=ke[rt];Ee?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,le,ve,jt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,Te,le,ve,jt.image[Re])}}}_(b)&&b.mipmapsAutoUpdate===true&&y(n.TEXTURE_CUBE_MAP),ye.__version=ie.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function pe(C,b,X,oe,ie,ye){let ae=r.convert(X.format,X.colorSpace),K=r.convert(X.type),Q=A(X.internalFormat,ae,K,X.normalized,X.colorSpace),me=i.get(b),Ae=i.get(X);if(Ae.__renderTarget=b,!me.__hasExternalTextures){let N=Math.max(1,b.width>>ye),ee=Math.max(1,b.height>>ye);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ye,Q,N,ee,b.depth,0,ae,K,null):t.texImage2D(ie,ye,Q,N,ee,0,ae,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,Ae.__webglTexture,0,vt(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,Ae.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(C,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let oe=b.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ye=x(b.stencilBuffer,ie),ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(b),ye,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(b),ye,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ye,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,C)}else{let oe=b.textures;for(let ie=0;ie<oe.length;ie++){let ye=oe[ie],ae=r.convert(ye.format,ye.colorSpace),K=r.convert(ye.type),Q=A(ye.internalFormat,ae,K,ye.normalized,ye.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(b),Q,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(C,b,X){let oe=b.isWebGLCubeRenderTarget===true;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(b.depthTexture);ie.__renderTarget=b;let ye=oe?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=true),oe?se(b.depthTexture,0):j(b.depthTexture,0);let ae=ie.__webglTexture,K=vt(b),Q=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,me=b.depthTexture.format===Fi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ai)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,ae,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,ae,0);else if(b.depthTexture.format===Fi)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,ae,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(C){let b=i.get(C),X=C.isWebGLCubeRenderTarget===true;if(b.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),oe){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=oe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)De(b.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?De(b.__webglFramebuffer[0],C,0):De(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[oe]),b.__webglDepthbuffer[oe]===void 0)b.__webglDepthbuffer[oe]=n.createRenderbuffer(),Le(b.__webglDepthbuffer[oe],C,false);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Le(b.__webglDepthbuffer,C,false);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(C,b,X){let oe=i.get(C);b!==void 0&&pe(oe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&qe(C)}function tt(C){let b=C.texture,X=i.get(C),oe=i.get(b);C.addEventListener("dispose",O),P(C);let ie=C.textures,ye=C.isWebGLCubeRenderTarget===true,ae=ie.length>1;if(ae||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=b.version,a.memory.textures++),ye){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[K][Q]=n.createFramebuffer()}else X.__webglFramebuffer[K]=n.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)X.__webglFramebuffer[K]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ae)for(let K=0,Q=ie.length;K<Q;K++){let me=i.get(ie[K]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===false){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<ie.length;K++){let Q=ie[K];X.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let me=r.convert(Q.format,Q.colorSpace),Ae=r.convert(Q.type),N=A(Q.internalFormat,me,Ae,Q.normalized,Q.colorSpace,C.isXRRenderTarget===true),ee=vt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,X.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Le(X.__webglDepthRenderbuffer,C,true)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)pe(X.__webglFramebuffer[K][Q],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else pe(X.__webglFramebuffer[K],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let K=0,Q=ie.length;K<Q;K++){let me=ie[K],Ae=i.get(me),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Ae.__webglTexture),Ie(N,me),pe(X.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+K,N,0),_(me)&&y(N)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,oe.__webglTexture),Ie(K,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)pe(X.__webglFramebuffer[Q],C,b,n.COLOR_ATTACHMENT0,K,Q);else pe(X.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,K,0);_(b)?y(K):b.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&qe(C)}function k(C){let b=C.textures;for(let X=0,oe=b.length;X<oe;X++){let ie=b[X];if(_(ie)&&ie.mipmapsAutoUpdate===true){let ye=T(C),ae=i.get(ie).__webglTexture;t.bindTexture(ye,ae),y(ye),t.unbindTexture()}}}let Et=[];function je(C){if(C.samples>0){if(ge(C)===false){let b=C.textures,X=C.width,oe=C.height,ie=n.COLOR_BUFFER_BIT,ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(C),K=b.length>1;if(K)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let me=0;me<b.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Ae=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,n.NEAREST),l===true&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===false&&Et.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Ae=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===false&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function vt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===true&&b.__useRenderToTexture!==false}function bt(C){let b=a.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function ze(C,b){let X=C.colorSpace,oe=C.format,ie=C.type;return C.isCompressedTexture===true||C.isVideoTexture===true||X!==la&&X!==es&&(pt.getTransfer(X)===wt?(oe!==di||ie!==Pn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",X)),b}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=I,this.getTextureUnits=q,this.setTextureUnits=Z,this.setTexture2D=j,this.setTexture2DArray=ce,this.setTexture3D=_e,this.setTextureCube=se,this.rebindTextures=et,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge,this.dispose=B}function xM(n,e){function t(i,s=es){let r,a=pt.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ih)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eh)return n.BYTE;if(i===th)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===zl)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===sh)return n.ALPHA;if(i===rh)return n.RGB;if(i===di)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Fi)return n.DEPTH_STENCIL;if(i===Vl)return n.RED;if(i===Gl)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Wl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===Oa||i===Ba||i===za||i===ka)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===Yl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===Kl||i===Ql||i===$l||i===ec||i===Ha||i===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===Kl)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ql)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return r.COMPRESSED_R11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ha)return r.COMPRESSED_RG11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===uc||i===hc||i===dc||i===fc||i===pc||i===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===Mc||i===Va||i===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Di({vertexShader:vM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,m=null,v=typeof XRWebGLBinding<"u",p=new wh,g={},M=t.getContextAttributes(),_=null,y=null,T=[],A=[],x=new Me,S=null,P=null,w=new kt;w.viewport=new It;let D=new kt;D.viewport=new It;let O=[w,D],L=new Ul,U=null,B=null;this.cameraAutoUpdate=true,this.enabled=false,this.isPresenting=false,this.getController=function(F){let j=T[F];return j===void 0&&(j=new Ar,T[F]=j),j.getTargetRaySpace()},this.getControllerGrip=function(F){let j=T[F];return j===void 0&&(j=new Ar,T[F]=j),j.getGripSpace()},this.getHand=function(F){let j=T[F];return j===void 0&&(j=new Ar,T[F]=j),j.getHandSpace()};function G(F){let j=A.indexOf(F.inputSource);if(j===-1)return;let ce=T[j];ce!==void 0&&(ce.update(F.inputSource,F.frame,c||a),ce.dispatchEvent({type:F.type,data:F.inputSource}))}function R(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",z);for(let F=0;F<T.length;F++){let j=A[F];j!==null&&(A[F]=null,T[F].disconnect(j))}U=null,B=null,p.reset();for(let F in g)delete g[F];if(e.setRenderTarget(_),u=null,h=null,f=null,s=null,y=null,te.stop(),i.isPresenting=false,e.setPixelRatio(S),e.setSize(x.width,x.height,false),P!==null){let F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===true&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===true&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",R),s.addEventListener("inputsourceschange",z),M.xrCompatible!==true&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,_e=null,se=null;M.depth&&(se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?Fi:Ai,_e=M.stencil?Ks:ui);let he={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(he),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,false),y=new Fn(h.textureWidth,h.textureHeight,{format:di,type:Pn,depthTexture:new Qi(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===false,resolveStencilBuffer:h.ignoreDepthValues===false,storeMultisampledDepthBuffer:h.ignoreDepthValues===false,storeMultisampledStencilBuffer:h.ignoreDepthValues===false})}else{let ce={antialias:M.antialias,alpha:true,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,false),y=new Fn(u.framebufferWidth,u.framebufferHeight,{format:di,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===false,resolveStencilBuffer:u.ignoreDepthValues===false,storeMultisampledDepthBuffer:u.ignoreDepthValues===false,storeMultisampledStencilBuffer:u.ignoreDepthValues===false})}y.isXRRenderTarget=true,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=true,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(F){for(let j=0;j<F.removed.length;j++){let ce=F.removed[j],_e=A.indexOf(ce);_e>=0&&(A[_e]=null,T[_e].disconnect(ce))}for(let j=0;j<F.added.length;j++){let ce=F.added[j],_e=A.indexOf(ce);if(_e===-1){for(let he=0;he<T.length;he++)if(he>=A.length){A.push(ce),_e=he;break}else if(A[he]===null){A[he]=ce,_e=he;break}if(_e===-1)break}let se=T[_e];se&&se.connect(ce)}}function H(F,j){j===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(j.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let j=F.near,ce=F.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),L.near=D.near=w.near=j,L.far=D.far=w.far=ce,(U!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=F.layers.mask|6,w.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let _e=F.parent,se=L.cameras;H(L,_e);for(let he=0;he<se.length;he++)H(se[he],_e);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),I(F,L,_e)};function I(F,j,ce){ce===null?F.matrix.copy(j.matrixWorld):(F.matrix.copy(ce.matrixWorld),F.matrix.invert(),F.matrix.multiply(j.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(true),F.projectionMatrix.copy(j.projectionMatrix),F.projectionMatrixInverse.copy(j.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ul*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(F){l=F,h!==null&&(h.fixedFoveation=F),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=F)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(F){return g[F]};let q=null;function Z(F,j){if(d=j.getViewerPose(c||a),m=j,d!==null){let ce=d.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let _e=false;ce.length!==L.cameras.length&&(L.cameras.length=0,_e=true);for(let ue=0;ue<ce.length;ue++){let Ie=ce[ue],He=null;if(u!==null)He=u.getViewport(Ie);else{let de=f.getViewSubImage(h,Ie);He=de.viewport,ue===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let ne=O[ue];ne===void 0&&(ne=new kt,ne.layers.enable(ue),ne.viewport=new It,O[ue]=ne),ne.matrix.fromArray(Ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(He.x,He.y,He.width,He.height),ue===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),_e===true&&L.cameras.push(ne)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let ue=f.getDepthInformation(ce[0]);ue&&ue.isValid&&ue.texture&&p.init(ue,s.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let ue=0;ue<ce.length;ue++){let Ie=ce[ue].camera;if(Ie){let He=g[Ie];He||(He=new Ma,g[Ie]=He);let ne=f.getCameraImage(Ie);He.sourceTexture=ne}}}}for(let ce=0;ce<T.length;ce++){let _e=A[ce],se=T[ce];_e!==null&&se!==void 0&&se.update(_e,j,c||a)}q&&q(F,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let te=new ap;te.setAnimationLoop(Z),this.setAnimationLoop=function(F){q=F},this.dispose=function(){}}},MM=new Mt,gp=new Qe;gp.set(-1,0,0,0,1,0,0,0,1);function _M(n,e){function t(p,g){p.matrixAutoUpdate===true&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,fh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=false:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&u(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,M,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=false)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ot&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ot&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=e.get(g),_=M.envMap,y=M.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===false&&p.envMapRotation.value.premultiply(gp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ot&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function SM(n,e,t,i){let s={},r={};function a(M,_){let y=_.program;i.uniformBlockBinding(M,y,s[M.id])}function o(M,_){let y=s[M.id];y===void 0&&(m(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p));let T=_.program;i.updateUBOMapping(M,T);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let _=n.createBuffer(),y=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(M){let _=s[M.id],y=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,x=y.length;A<x;A++){let S=y[A];if(Array.isArray(S))for(let P=0,w=S.length;P<w;P++)d(S[P],A,P,T);else d(S,A,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,_,y,T){if(h(M,_,y,T)===true){let A=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let w=x[P],D=v(w,true);f(w,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,M.__data)}}function f(M,_,y){typeof M=="number"||typeof M=="boolean"?_[y]=M:M.isMatrix3?(_[y]=M.elements[0],_[y+1]=M.elements[1],_[y+2]=M.elements[2],_[y+3]=0,_[y+4]=M.elements[3],_[y+5]=M.elements[4],_[y+6]=M.elements[5],_[y+7]=0,_[y+8]=M.elements[6],_[y+9]=M.elements[7],_[y+10]=M.elements[8],_[y+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-y),y):M.toArray(_,y)}function h(M,_,y,T){let A=M.value,x=_+"_"+y;if(Array.isArray(A)){T[x]===void 0&&(T[x]=[]);let S=T[x],P=false;for(let w=0;w<A.length;w++)u(A[w],S,w)===true&&(P=true);return P}return u(A,T,x)}function u(M,_,y){if(_[y]===void 0)return typeof M=="number"||typeof M=="boolean"?_[y]=M:ArrayBuffer.isView(M)?_[y]=M.slice():_[y]=M.clone(),true;{let T=_[y];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return _[y]=M,true}else{if(ArrayBuffer.isView(M))return true;if(T.equals(M)===false)return T.copy(M),true}}return false}function m(M){let _=M.uniforms,y=0,T=16;for(let x=0,S=_.length;x<S;x++){let P=Array.isArray(_[x])?_[x]:[_[x]];for(let w=0,D=P.length;w<D;w++){let O=P[w],L=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(_[x])||Array.isArray(O.value),B=y;for(let R=0,z=L.length;R<z;R++){let H=L[R],I=v(H,U),q=y%T,Z=q%I.boundary,te=q+Z;y+=Z,te!==0&&T-te<I.storage&&(y+=T-te),R===0&&(B=y),y+=I.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((y-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let A=y%T;return A>0&&(y+=T-A),M.__size=y,M.__cache={},this}function v(M,_){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),_===true&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let _=M.target;_.removeEventListener("dispose",p),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var bM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function AM(){return Oi===null&&(Oi=new ma(bM,16,16,Ss,hi),Oi.name="DFG_LUT",Oi.minFilter=Sn,Oi.magFilter=Sn,Oi.wrapS=Si,Oi.wrapT=Si,Oi.generateMipmaps=false,Oi.needsUpdate=true),Oi}var zi=class{constructor(e={}){let{canvas:t=Ef(),context:i=null,depth:s=true,stencil:r=false,alpha:a=false,antialias:o=false,premultipliedAlpha:l=true,preserveDrawingBuffer:c=false,powerPreference:d="default",failIfMajorPerformanceCaveat:f=false,reversedDepthBuffer:h=false,outputBufferType:u=Pn}=e;this.isWebGLRenderer=true;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=u,p=new Set([ql,Wl,Gl]),g=new Set([Pn,ui,Ir,Ks,kl,Hl]),M=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,A=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:true,diagnostics:{keywords:false},onShaderError:null},this.autoClear=true,this.autoClearColor=true,this.autoClearDepth=true,this.autoClearStencil=true,this.sortObjects=true,this.clippingPlanes=[],this.localClippingEnabled=false,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=false,O=null,L=null,U=null,B=null;this._outputColorSpace=zt;let G=0,R=0,z=null,H=-1,I=null,q=new It,Z=new It,te=null,F=new nt(0),j=0,ce=t.width,_e=t.height,se=1,he=null,we=null,ue=new It(0,0,ce,_e),Ie=new It(0,0,ce,_e),He=false,ne=new gs,de=new ml,re=false,xe=false,pe=new Mt,Le=new W,De=new It,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:true},et=false;function tt(){return z===null?se:1}let k=i;function Et(E,V){return t.getContext(E,V)}let je,vt,ge,bt,ze,Ve,C,b,X,oe,ie,ye,ae,K,Q,me,Ae,N,ee,le,ve,Te,Ee;try{let E={alpha:true,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,false),t.addEventListener("webglcontextrestored",ke,false),t.addEventListener("webglcontextcreationerror",Re,false),k===null){let V="webgl2";if(k=Et(V,E),k===null)throw Et(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(E){throw t.removeEventListener("webglcontextlost",st,false),t.removeEventListener("webglcontextrestored",ke,false),t.removeEventListener("webglcontextcreationerror",Re,false),Xe("WebGLRenderer: "+E.message),E}function Ye(){je=new Uy(k),je.init(),ve=new xM(k,je),vt=new Ay(k,je,e,ve),ge=new mM(k,je),vt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(true),L=k.createFramebuffer(),U=k.createFramebuffer(),B=k.createFramebuffer(),bt=new By(k),ze=new tM,Ve=new gM(k,je,ge,ze,vt,ve,bt),C=new Ny(w),b=new Og(k),Te=new Sy(k,b),X=new Fy(k,b,bt,Te),oe=new ky(k,X,b,Te,bt),N=new zy(k,vt,Ve),Q=new Ty(ze),ie=new eM(w,C,je,vt,Te,Q),ye=new _M(w,ze),ae=new iM,K=new cM(je),Ae=new _y(w,C,ge,oe,m,l),me=new pM(w,oe,vt),Ee=new SM(k,bt,vt,ge),ee=new by(k,je,bt),le=new Oy(k,je,bt),bt.programs=ie.programs,w.capabilities=vt,w.extensions=je,w.properties=ze,w.renderLists=ae,w.shadowMap=me,w.state=ge,w.info=bt}v!==Pn&&(P=new Vy(v,t.width,t.height,o,s,r));let fe=new Eh(w,k);this.xr=fe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(E){E===void 0||E===se||(se=E,this.setSize(ce,_e,false))},this.getSize=function(E){return E.set(ce,_e)},this.setSize=function(E,V,$=true){if(fe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=E,_e=V,t.width=Math.floor(E*se),t.height=Math.floor(V*se),$===true&&(t.style.width=E+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ce*se,_e*se).floor()},this.setDrawingBufferSize=function(E,V,$){ce=E,_e=V,se=$,t.width=Math.floor(E*$),t.height=Math.floor(V*$),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(v===Pn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===true){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,V,$,Y){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,V,$,Y),ge.viewport(q.copy(ue).multiplyScalar(tt()).round())},this.getScissor=function(E){return E.copy(Ie)},this.setScissor=function(E,V,$,Y){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,V,$,Y),ge.scissor(Z.copy(Ie).multiplyScalar(tt()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(E){ge.setScissorTest(He=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){we=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=true,V=true,$=true){let Y=0;if(E){let J=false;if(z!==null){let Se=z.texture.format;J=p.has(Se)}if(J){let Se=z.texture.type,Fe=g.has(Se),be=Ae.getClearColor(),Pe=Ae.getClearAlpha(),Ge=be.r,Ke=be.g,ft=be.b;Fe?(M[0]=Ge,M[1]=Ke,M[2]=ft,M[3]=Pe,k.clearBufferuiv(k.COLOR,0,M)):(_[0]=Ge,_[1]=Ke,_[2]=ft,_[3]=Pe,k.clearBufferiv(k.COLOR,0,_))}else Y|=k.COLOR_BUFFER_BIT}V&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(true)),$&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(true,false,false)},this.clearDepth=function(){this.clear(false,true,false)},this.clearStencil=function(){this.clear(false,false,true)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",st,false),t.removeEventListener("webglcontextrestored",ke,false),t.removeEventListener("webglcontextcreationerror",Re,false),P!==null&&P.dispose(),Ae.dispose(),ae.dispose(),K.dispose(),Ve.dispose(),ze.dispose(),C.dispose(),oe.dispose(),X.dispose(),Te.dispose(),Ee.dispose(),ie.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",id),fe.removeEventListener("sessionend",sd),Ns.stop()};function st(E){E.preventDefault(),uh("WebGLRenderer: Context Lost."),D=true}function ke(){uh("WebGLRenderer: Context Restored."),D=false;let E=bt.autoReset,V=me.enabled,$=me.autoUpdate,Y=me.needsUpdate,J=me.type;Ye(),bt.autoReset=E,me.enabled=V,me.autoUpdate=$,me.needsUpdate=Y,me.type=J}function Re(E){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){let V=E.target;V.removeEventListener("dispose",rt),jt(V)}function jt(E){ni(E),ze.remove(E)}function ni(E){let V=ze.get(E).programs;V!==void 0&&(V.forEach(function($){ie.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,$,Y,J,Se){V===null&&(V=qe);let Fe=J.isMesh&&J.matrixWorld.determinantAffine()<0,be=M0(E,V,$,Y,J);ge.setMaterial(Y,Fe);let Pe=$.index,Ge=1;if(Y.wireframe===true){if(Pe=X.getWireframeAttribute($),Pe===void 0)return;Ge=2}let Ke=$.drawRange,ft=$.attributes.position,Be=Ke.start*Ge,ht=(Ke.start+Ke.count)*Ge;Se!==null&&(Be=Math.max(Be,Se.start*Ge),ht=Math.min(ht,(Se.start+Se.count)*Ge)),Pe!==null?(Be=Math.max(Be,0),ht=Math.min(ht,Pe.count)):ft!=null&&(Be=Math.max(Be,0),ht=Math.min(ht,ft.count));let qt=ht-Be;if(qt<0||qt===1/0)return;Te.setup(J,Y,be,$,Pe);let Pt,Rt=ee;if(Pe!==null&&(Pt=b.get(Pe),Rt=le,Rt.setIndex(Pt)),J.isMesh)Y.wireframe===true?(ge.setLineWidth(Y.wireframeLinewidth*tt()),Rt.setMode(k.LINES)):Rt.setMode(k.TRIANGLES);else if(J.isLine){let pn=Y.linewidth;pn===void 0&&(pn=1),ge.setLineWidth(pn*tt()),J.isLineSegments?Rt.setMode(k.LINES):J.isLineLoop?Rt.setMode(k.LINE_LOOP):Rt.setMode(k.LINE_STRIP)}else J.isPoints?Rt.setMode(k.POINTS):J.isSprite&&Rt.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Rt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let pn=J._multiDrawStarts,Oe=J._multiDrawCounts,_n=J._multiDrawCount,At=Pe?b.get(Pe).bytesPerElement:1,Us=ze.get(Y).currentProgram.getUniforms();for(let mn=0;mn<_n;mn++)Us.setValue(k,"_gl_DrawID",mn),Rt.render(pn[mn]/At,Oe[mn])}else if(J.isInstancedMesh)Rt.renderInstances(Be,qt,J.count);else if($.isInstancedBufferGeometry){let pn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,pn);Rt.renderInstances(Be,qt,Oe)}else Rt.render(Be,qt)};function nd(E,V,$,Y){O!==null&&E.isNodeMaterial&&O.setObject(Y,E),re===true&&Q.setState(E,$,false),E.transparent===true&&E.side===en&&E.forceSinglePass===false?(E.side=Ot,E.needsUpdate=true,Kr(E,V,Y),E.side=Hn,E.needsUpdate=true,Kr(E,V,Y),E.side=en):Kr(E,V,Y)}this.compile=function(E,V,$=null){$===null&&($=E),O!==null&&O.renderStart(E,V,$),A=K.get($),A.init(V),S.push(A),$.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),E!==$&&E.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),xe=this.localClippingEnabled,re=Q.init(this.clippingPlanes,xe),re===true&&Q.setGlobalState(this.clippingPlanes,V),O!==null&&me.render(A.state.shadowsArray,$,V);let Y=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Se=J.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let be=Se[Fe];nd(be,$,V,J),Y.add(be)}else nd(Se,$,V,J),Y.add(Se)}),A=S.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(E,V,$=null){let Y=this.compile(E,V,$);return new Promise(J=>{function Se(){if(Y.forEach(function(Fe){let Pe=ze.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&Y.delete(Fe)}),Y.size===0){J(E);return}setTimeout(Se,10)}je.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let $c=null;function v0(E){$c&&$c(E)}function id(){Ns.stop()}function sd(){Ns.start()}let Ns=new ap;Ns.setAnimationLoop(v0),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(E){$c=E,fe.setAnimationLoop(E),E===null?Ns.stop():Ns.start()},fe.addEventListener("sessionstart",id),fe.addEventListener("sessionend",sd),this.render=function(E,V){if(V!==void 0&&V.isCamera!==true){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===true)return;O!==null&&O.renderStart(E,V);let $=fe.enabled===true&&fe.isPresenting===true,Y=P!==null&&(z===null||$)&&P.begin(w,z);if(E.matrixWorldAutoUpdate===true&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===true&&V.updateMatrixWorld(),fe.enabled===true&&fe.isPresenting===true&&(P===null||P.isCompositing()===false)&&(fe.cameraAutoUpdate===true&&fe.updateCamera(V),V=fe.getCamera()),E.isScene===true&&E.onBeforeRender(w,E,V,z),A=K.get(E,S.length),A.init(V),A.state.textureUnits=Ve.getTextureUnits(),S.push(A),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?de.setFromArrayCamera(V):ne.setFromProjectionMatrix(pe,Zn,V.reversedDepth),xe=this.localClippingEnabled,re=Q.init(this.clippingPlanes,xe),T=ae.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,fe.enabled===true&&fe.isPresenting===true){let Fe=w.xr.getDepthSensingMesh();Fe!==null&&eu(Fe,V,-1/0,w.sortObjects)}eu(E,V,0,w.sortObjects),T.finish(),O!==null&&O.updateLights(A.state.lightsArray),w.sortObjects===true&&T.sort(he,we),et=fe.enabled===false||fe.isPresenting===false||fe.hasDepthSensing()===false,et&&Ae.addToRenderList(T,E),this.info.autoReset===true&&this.info.reset(),re===true&&Q.beginShadows();let J=A.state.shadowsArray;if(me.render(J,E,V),re===true&&Q.endShadows(),(Y&&P.hasRenderPass())===false){let Fe=T.opaque,be=T.transmissive;if(A.setupLights(),V.isArrayCamera){let Pe=V.cameras;if(be.length>0)for(let Ge=0,Ke=Pe.length;Ge<Ke;Ge++){let ft=Pe[Ge];ad(Fe,be,E,ft)}et&&Ae.render(E);for(let Ge=0,Ke=Pe.length;Ge<Ke;Ge++){let ft=Pe[Ge];rd(T,E,ft,ft.viewport)}}else be.length>0&&ad(Fe,be,E,V),et&&Ae.render(E),rd(T,E,V)}z!==null&&R===0&&(Ve.updateMultisampleRenderTarget(z),Ve.updateRenderTargetMipmap(z)),Y&&P.end(w),E.isScene===true&&E.onAfterRender(w,E,V),Te.resetDefaultState(),H=-1,I=null,S.pop(),S.length>0?(A=S[S.length-1],Ve.setTextureUnits(A.state.textureUnits),re===true&&Q.setGlobalState(w.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function eu(E,V,$,Y){if(E.visible===false)return;if(E.layers.test(V.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===true&&E.update(V);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Fe=V.isArrayCamera?de:ne;if(!E.frustumCulled||E.intersectsFrustum(Fe)){Y&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let be=oe.update(E),Pe=E.material;Pe.visible&&T.push(E,be,Pe,$,De.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Fe=V.isArrayCamera?de:ne;if(!E.frustumCulled||E.intersectsFrustum(Fe)){let be=oe.update(E),Pe=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),De.copy(be.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Pe)){let Ge=be.groups;for(let Ke=0,ft=Ge.length;Ke<ft;Ke++){let Be=Ge[Ke],ht=Pe[Be.materialIndex];ht&&ht.visible&&T.push(E,be,ht,$,De.z,Be,V)}}else Pe.visible&&T.push(E,be,Pe,$,De.z,null,V)}}}let Se=E.children;for(let Fe=0,be=Se.length;Fe<be;Fe++)eu(Se[Fe],V,$,Y)}function rd(E,V,$,Y){let{opaque:J,transmissive:Se,transparent:Fe}=E;A.setupLightsView($),re===true&&Q.setGlobalState(w.clippingPlanes,$),Y&&ge.viewport(q.copy(Y)),J.length>0&&So(J,V,$),Se.length>0&&So(Se,V,$),Fe.length>0&&So(Fe,V,$),ge.buffers.depth.setTest(true),ge.buffers.depth.setMask(true),ge.buffers.color.setMask(true),ge.setPolygonOffset(false)}function ad(E,V,$,Y){if(($.isScene===true?$.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Be=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new Fn(1,1,{generateMipmaps:true,type:Be?hi:Pn,minFilter:js,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:false,resolveStencilBuffer:false,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,colorSpace:pt.workingColorSpace})}let Se=A.state.transmissionRenderTarget[Y.id],Fe=Y.viewport||q;Se.setSize(Fe.z*w.transmissionResolutionScale,Fe.w*w.transmissionResolutionScale);let be=w.getRenderTarget(),Pe=w.getActiveCubeFace(),Ge=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(F),j=w.getClearAlpha(),j<1&&w.setClearColor(16777215,.5),w.clear(),et&&Ae.render($);let Ke=w.toneMapping;w.toneMapping=Ui;let ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),re===true&&Q.setGlobalState(w.clippingPlanes,Y),So(E,$,Y),Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se),je.has("WEBGL_multisampled_render_to_texture")===false){let Be=false;for(let ht=0,qt=V.length;ht<qt;ht++){let Pt=V[ht],{object:Rt,geometry:pn,material:Oe,group:_n}=Pt;if(Oe.side===en&&Rt.layers.test(Y.layers)){let At=Oe.side;Oe.side=Ot,Oe.needsUpdate=true,od(Rt,$,Y,pn,Oe,_n),Oe.side=At,Oe.needsUpdate=true,Be=true}}Be===true&&(Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se))}w.setRenderTarget(be,Pe,Ge),w.setClearColor(F,j),ft!==void 0&&(Y.viewport=ft),w.toneMapping=Ke}function So(E,V,$){let Y=V.isScene===true?V.overrideMaterial:null;for(let J=0,Se=E.length;J<Se;J++){let Fe=E[J],{object:be,geometry:Pe,group:Ge}=Fe,Ke=Fe.material;Ke.allowOverride===true&&Y!==null&&(Ke=Y),be.layers.test($.layers)&&od(be,V,$,Pe,Ke,Ge)}}function od(E,V,$,Y,J,Se){O!==null&&J.isNodeMaterial&&O.setObject(E,J),E.onBeforeRender(w,V,$,Y,J,Se),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(w,V,$,Y,E,Se),J.transparent===true&&J.side===en&&J.forceSinglePass===false?(J.side=Ot,J.needsUpdate=true,w.renderBufferDirect($,V,Y,J,E,Se),J.side=Hn,J.needsUpdate=true,w.renderBufferDirect($,V,Y,J,E,Se),J.side=en):w.renderBufferDirect($,V,Y,J,E,Se),E.onAfterRender(w,V,$,Y,J,Se)}function ld(E){let V=0;for(let $ of E)$.texture!==null&&V++;return V}function Kr(E,V,$){V.isScene!==true&&(V=qe);let Y=ze.get(E),J=A.state.lights,Se=A.state.shadowsArray,Fe=J.state.version,be=ie.getParameters(E,J.state,Se,V,$,A.state.lightProbeGridArray),Pe=ie.getProgramCacheKey(be),Ge=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let Ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=C.get(E.envMap||Y.environment,Ke),Y.envMapRotation=Y.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",rt),Ge=new Map,Y.programs=Ge,Y.programVariants=new Map);let ft=Ge.get(Pe);if(ft!==void 0){if(Y.currentProgram===ft&&Y.lightsStateVersion===Fe)return ud(E,be),ft}else be.uniforms=ie.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,$,be),E.onBeforeCompile(be,w),ft=ie.acquireProgram(be,Pe),Ge.set(Pe,ft),Y.uniforms=be.uniforms;let Be=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===true)&&(Be.clippingPlanes=Q.uniform),ud(E,be),Y.needsLights=S0(E),Y.lightsStateVersion=Fe,Y.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=ld(A.state.lightProbeGridArray),Y.currentProgram=ft,Y.uniformsList=null,ft}function y0(E,V,$,Y,J){let Se=ze.get(E),Fe=Se.currentProgram.id+","+Y+","+J,be=Se.programVariants.get(Fe);return be===void 0?(be=Kr(E,V,$),Se.programVariants.set(Fe,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=J),be}function cd(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Dr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function ud(E,V){let $=ze.get(E);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function M0(E,V,$,Y,J){V.isScene!==true&&(V=qe),Ve.resetTextureUnits();let Se=V.fog,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,be=z===null?w.outputColorSpace:z.isXRRenderTarget===true?z.texture.colorSpace:pt.workingColorSpace,Pe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ge=C.get(Y.envMap||Fe,Pe),Ke=Y.vertexColors===true&&!!$.attributes.color&&$.attributes.color.itemSize===4,ft=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,qt=!!$.morphAttributes.color,Pt=Ui;Y.toneMapped&&(z===null||z.isXRRenderTarget===true)&&(Pt=w.toneMapping);let Rt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pn=Rt!==void 0?Rt.length:0,Oe=ze.get(Y),_n=A.state.lights;if(re===true&&(xe===true||E!==I)){let Nt=E===I&&Y.id===H;Q.setState(Y,E,Nt)}let At=false,Us=false;Y.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==_n.state.version||J.isBatchedMesh&&Oe.batching===false||!J.isBatchedMesh&&Oe.batching===true||J.isBatchedMesh&&Oe.batchingColor===true&&J._colorsTexture===null||J.isBatchedMesh&&Oe.batchingColor===false&&J._colorsTexture!==null||J.isInstancedMesh&&Oe.instancing===false||!J.isInstancedMesh&&Oe.instancing===true||J.isSkinnedMesh&&Oe.skinning===false||!J.isSkinnedMesh&&Oe.skinning===true||J.isInstancedMesh&&Oe.instancingColor===true&&J.instanceColor===null||J.isInstancedMesh&&Oe.instancingColor===false&&J.instanceColor!==null||J.isInstancedMesh&&Oe.instancingMorph===true&&J.morphTexture===null||J.isInstancedMesh&&Oe.instancingMorph===false&&J.morphTexture!==null||Oe.envMap!==Ge||Y.fog===true&&Oe.fog!==Se||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Q.numPlanes||Oe.numIntersection!==Q.numIntersection)||Oe.vertexAlphas!==Ke||Oe.vertexTangents!==ft||Oe.morphTargets!==Be||Oe.morphNormals!==ht||Oe.morphColors!==qt||Oe.morphTargetsCount!==pn||Oe.numLightProbeGrids!==ld(A.state.lightProbeGridArray)?At=true:(Oe.outputColorSpace!==be||Oe.toneMapping!==Pt)&&(Us=true):(At=true,Oe.__version=Y.version);let mn=Oe.currentProgram;(At===true||Us===true)&&(mn=Us===true?y0(Y,V,J,be,Pt):Kr(Y,V,J),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,mn,Oe));let bo=false,cs=false,Fs=false,yt=mn.getUniforms(),an=Oe.uniforms;if(ge.useProgram(mn.program)&&(bo=true,cs=true,Fs=true),Y.id!==H&&(H=Y.id,cs=true),bo||I!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==true&&(E._reversedDepth=true,E.updateProjectionMatrix()),yt.setValue(k,"projectionMatrix",E.projectionMatrix),yt.setValue(k,"viewMatrix",E.matrixWorldInverse);let $t=yt.map.cameraPosition;$t!==void 0&&$t.setValue(k,Le.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&yt.setValue(k,"isOrthographic",E.isOrthographicCamera===true),I!==E&&(I=E,cs=true,Fs=true)}if(Oe.needsLights&&(_n.state.sunShadowMap.length>0&&yt.setValue(k,"sunShadowMap",_n.state.sunShadowMap,Ve),_n.state.directionalShadowMap.length>0&&yt.setValue(k,"directionalShadowMap",_n.state.directionalShadowMap,Ve),_n.state.spotShadowMap.length>0&&yt.setValue(k,"spotShadowMap",_n.state.spotShadowMap,Ve),_n.state.pointShadowMap.length>0&&yt.setValue(k,"pointShadowMap",_n.state.pointShadowMap,Ve)),J.isSkinnedMesh){yt.setOptional(k,J,"bindMatrix"),yt.setOptional(k,J,"bindMatrixInverse");let Nt=J.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),yt.setValue(k,"boneTexture",Nt.boneTexture,Ve))}J.isBatchedMesh&&(yt.setOptional(k,J,"batchingTexture"),yt.setValue(k,"batchingTexture",J._matricesTexture,Ve),yt.setOptional(k,J,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",J._indirectTexture,Ve),yt.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",J._colorsTexture,Ve));let ii=$.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&N.update(J,$,mn),(cs||Oe.receiveShadow!==J.receiveShadow)&&(Oe.receiveShadow=J.receiveShadow,yt.setValue(k,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=AM()),cs){if(yt.setValue(k,"toneMappingExposure",w.toneMappingExposure),Oe.needsLights&&_0(an,Fs),Se&&Y.fog===true&&ye.refreshFogUniforms(an,Se),ye.refreshMaterialUniforms(an,Y,se,_e,A.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Nt=y,$t=0;for(let yi of A.state.lightProbeGridArray)yi.texture!==null&&(Nt.textures[$t]=yi.texture,Nt.min[$t]=yi.boundingBox.min,Nt.max[$t]=yi.boundingBox.max,Nt.resolution[$t]=yi.resolution,Nt.intensity[$t]=yi.intensity,$t++);for(let yi in Nt)Nt[yi].length=$t;an.probesSH.value=Nt.textures,an.probesMin.value=Nt.min,an.probesMax.value=Nt.max,an.probesResolution.value=Nt.resolution,an.probesIntensity.value=Nt.intensity}Dr.upload(k,cd(Oe),an,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===true&&(Dr.upload(k,cd(Oe),an,Ve),Y.uniformsNeedUpdate=false),Y.isSpriteMaterial&&yt.setValue(k,"center",J.center),yt.setValue(k,"modelViewMatrix",J.modelViewMatrix),yt.setValue(k,"normalMatrix",J.normalMatrix),yt.setValue(k,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Nt=Y.uniformsGroups;for(let $t=0,yi=Nt.length;$t<yi;$t++){let dd=Nt[$t];Ee.update(dd,mn),Ee.bind(dd,mn)}}return mn}function _0(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function S0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===true}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,V,$){let Y=ze.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===false,Y.__autoAllocateDepthBuffer===false&&(Y.__useRenderToTexture=false),ze.get(E.texture).__webglTexture=V,ze.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=true},this.setRenderTargetFramebuffer=function(E,V){let $=ze.get(E);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,$=0){z=E,G=V,R=$;let Y=null,J=false,Se=false;if(E){let be=ze.get(E);if(be.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),q.copy(E.viewport),Z.copy(E.scissor),te=E.scissorTest,ge.viewport(q),ge.scissor(Z),ge.setScissorTest(te),H=-1;return}else if(be.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(be.__hasExternalTextures)Ve.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ke=E.depthTexture;if(be.__boundDepthTexture!==Ke){if(Ke!==null&&ze.has(Ke)&&(E.width!==Ke.image.width||E.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Se=true);let Ge=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?Y=Ge[V][$]:Y=Ge[V],J=true):E.samples>0&&Ve.useMultisampledRTT(E)===false?Y=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[$]:Y=Ge,q.copy(E.viewport),Z.copy(E.scissor),te=E.scissorTest}else q.copy(ue).multiplyScalar(se).round(),Z.copy(Ie).multiplyScalar(se).round(),te=He;if($!==0&&(Y=L),ge.bindFramebuffer(k.FRAMEBUFFER,Y)&&ge.drawBuffers(E,Y),ge.viewport(q),ge.scissor(Z),ge.setScissorTest(te),J){let be=ze.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,$)}else if(Se){let be=V;for(let Pe=0;Pe<E.textures.length;Pe++){let Ge=ze.get(E.textures[Pe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pe,Ge.__webglTexture,$,be)}}else if(E!==null&&$!==0){let be=ze.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,$)}H=-1};function hd(E){let V=ze.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=vt.textureFormatReadable(E.format),V.__typeReadable=vt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,$,Y,J,Se,Fe,be=0){if(!(E&&E.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ge=ge.getBoundFramebuffer(k.READ_FRAMEBUFFER);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Pe);try{let Ke=E.textures[be],ft=Ke.format,Be=Ke.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ht=hd(Ke);if(ht.__formatReadable===false){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===false){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Y&&$>=0&&$<=E.height-J&&k.readPixels(V,$,Y,J,ve.convert(ft),ve.convert(Be),Se)}finally{ge.bindFramebuffer(k.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,V,$,Y,J,Se,Fe,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(V>=0&&V<=E.width-Y&&$>=0&&$<=E.height-J){let Ge=ge.getBoundFramebuffer(k.READ_FRAMEBUFFER);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Pe);let Ke=E.textures[be],ft=Ke.format,Be=Ke.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ht=hd(Ke);if(ht.__formatReadable===false)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===false)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,qt),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(V,$,Y,J,ve.convert(ft),ve.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);let Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Cf(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,qt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(qt),k.deleteSync(Pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,$=0){let Y=Math.pow(2,-$),J=Math.floor(E.image.width*Y),Se=Math.floor(E.image.height*Y),Fe=V!==null?V.x:0,be=V!==null?V.y:0;Ve.setTexture2D(E,0),ge.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Fe,be,J,Se),ge.unbindTexture()},this.copyTextureToTexture=function(E,V,$=null,Y=null,J=0,Se=0){let Fe,be,Pe,Ge,Ke,ft,Be,ht,qt,Pt=E.isCompressedTexture?E.mipmaps[Se]:E.image;if($!==null)Fe=$.max.x-$.min.x,be=$.max.y-$.min.y,Pe=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,Ke=$.min.y,ft=$.isBox3?$.min.z:0;else{let yt=Math.pow(2,-J);Fe=Math.floor(E.width*yt),be=Math.floor(E.height*yt),E.isDataArrayTexture?Pe=Pt.depth:E.isData3DTexture?Pe=Math.floor(Pt.depth*yt):Pe=1,Ge=0,Ke=0,ft=0}Y!==null?(Be=Y.x,ht=Y.y,qt=Y.z):(Be=0,ht=0,qt=0);let Rt=ve.convert(V.format),pn=ve.convert(V.type),Oe;V.isData3DTexture?(Ve.setTexture3D(V,0),Oe=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),Oe=k.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),Oe=k.TEXTURE_2D),ge.activeTexture(k.TEXTURE0),ge.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),ge.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ge.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let _n=ge.getParameter(k.UNPACK_ROW_LENGTH),At=ge.getParameter(k.UNPACK_IMAGE_HEIGHT),Us=ge.getParameter(k.UNPACK_SKIP_PIXELS),mn=ge.getParameter(k.UNPACK_SKIP_ROWS),bo=ge.getParameter(k.UNPACK_SKIP_IMAGES);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),ge.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,ft);let cs=E.isDataArrayTexture||E.isData3DTexture,Fs=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let yt=ze.get(E),an=ze.get(V),ii=ze.get(yt.__renderTarget),Nt=ze.get(an.__renderTarget);ge.bindFramebuffer(k.READ_FRAMEBUFFER,ii.__webglFramebuffer),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let $t=0;$t<Pe;$t++)cs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,J,ft+$t),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,Se,qt+$t)),k.blitFramebuffer(Ge,Ke,Ge+Fe,Ke+be,Be,ht,Be+Fe,ht+be,k.DEPTH_BUFFER_BIT,k.NEAREST);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||ze.has(E)){let yt=ze.get(E),an=ze.get(V);ge.bindFramebuffer(k.READ_FRAMEBUFFER,U),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let ii=0;ii<Pe;ii++)cs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,J,ft+ii):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,J),Fs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,an.__webglTexture,Se,qt+ii):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,an.__webglTexture,Se),J!==0?k.blitFramebuffer(Ge,Ke,Ge+Fe,Ke+be,Be,ht,Be+Fe,ht+be,k.COLOR_BUFFER_BIT,k.NEAREST):Fs?k.copyTexSubImage3D(Oe,Se,Be,ht,qt+ii,Ge,Ke,Fe,be):k.copyTexSubImage2D(Oe,Se,Be,ht,Ge,Ke,Fe,be);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Fs?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Oe,Se,Be,ht,qt,Fe,be,Pe,Rt,pn,Pt.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Oe,Se,Be,ht,qt,Pt.width,Pt.height,Pe,Rt,Pt.data):k.texSubImage3D(Oe,Se,Be,ht,qt,Fe,be,Pe,Rt,pn,Pt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Be,ht,Fe,be,Rt,pn,Pt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Be,ht,Pt.width,Pt.height,Rt,Pt.data):k.texSubImage2D(k.TEXTURE_2D,Se,Be,ht,Fe,be,Rt,pn,Pt);ge.pixelStorei(k.UNPACK_ROW_LENGTH,_n),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Us),ge.pixelStorei(k.UNPACK_SKIP_ROWS,mn),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,bo),Se===0&&V.generateMipmaps===true&&V.mipmapsAutoUpdate===true&&k.generateMipmap(Oe),ge.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){G=0,R=0,z=null,ge.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var bs=class extends On{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ci;e.deleteAttribute("uv");let t=new St({side:Ot}),i=new St,s=new qs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new xa(e,i,6),o=new bn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ne(e,Or(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(e,Or(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new Ne(e,Or(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let f=new Ne(e,Or(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Ne(e,Or(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let u=new Ne(e,Or(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Or(n){return new Pa({color:0,emissive:16777215,emissiveIntensity:n})}var Je=matchMedia("(pointer:coarse)").matches||innerWidth<=800||/iP(hone|ad|od)/.test(navigator.userAgent),fi=n=>Math.min(devicePixelRatio||1,Je?1.6:n),Gn=n=>Je?Math.min(n,512):n,ts=(n,e)=>{n.dispose(),n.forceContextLoss(),e.width=e.height=0,e.remove()},Br=Je?"img/m/":"img/";var Rh=n=>Math.max(0,Math.min(1,n)),TM="#f4f4f3";function xp(n,e){let t=n.getContext("2d"),i=Array(e),s=new W,r=new Mt,a=new Mt,o=1,l=1,c=1,d=document.createElement("canvas");d.width=d.height=128;{let h=d.getContext("2d"),u=h.createImageData(128,128),m=v=>{let p=Rh(Math.min(v,127-v)/46);return p*p*p*(p*(p*6-15)+10)};for(let v=0;v<16384;v++)u.data[v*4+3]=62*m(v%128)*m(v>>7);h.putImageData(u,0,0)}let f=(h,u,m,v,p,g,M)=>{let _=h?h.width:100,y=h?h.height:100,T=u*_,A=Math.max(.01,(m-u)*_),x=.7*c/Math.max(.5,Math.hypot(p.x-v.x,p.y-v.y))*A;if(t.globalAlpha=M,t.setTransform((p.x-v.x)/A,(p.y-v.y)/A,(v.X-v.x)/y,(v.Y-v.y)/y,v.x,v.y),h){let S=Math.min(A+x,_-T);t.drawImage(h,T,0,S,y,0,0,S,y)}else t.fillStyle=TM,t.fillRect(0,0,A+x,y);g>.004&&(t.globalAlpha=M*g,t.fillStyle="#000",t.fillRect(0,0,A+(m<.999?0:x),y))};return{pagina:(h,u)=>{i[h]=u},mede(h,u){o=h,l=u,c=Math.min(devicePixelRatio||1,2),n.width=Math.round(h*c),n.height=Math.round(u*c)},pinta(h,u,m,v){t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(0,0,n.width,n.height),t.imageSmoothingQuality="high",u.updateMatrixWorld(),h.updateMatrixWorld(true),a.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse);let p=[],g=Math.min(9,Math.floor(v.f)),M=v.s>0,_=1e9,y=-1e9,T=1e9,A=-1e9;m.forEach((S,P)=>{if(!S.visible||!M&&Math.abs((P>>1)-g)>1)return;let w=S.geometry.attributes.position,D=w.count/2-1,O=P%2===1,L=[];r.multiplyMatrices(a,S.matrixWorld);let U=G=>(s.fromBufferAttribute(w,G).applyMatrix4(r),[(s.x+1)/2*n.width,(1-s.y)/2*n.height,s.z]),B=M&&v.s>=1?D:1;for(let G=0;G<=D;G+=B){let[R,z,H]=U(G),[I,q,Z]=U(G+D+1);L.push({x:R,y:z,X:I,Y:q,z:(H+Z)/2,u:G/D,px:w.getX(G),pz:w.getZ(G)}),(!M||v.s<.6)&&(_=Math.min(_,R,I),y=Math.max(y,R,I),T=Math.min(T,z),A=Math.max(A,q))}for(let G=1;G<L.length;G++){let R=L[G-1],z=L[G];if(z.x>R.x===O)continue;let I=z.px-R.px,q=z.pz-R.pz,Z=1-Math.abs(I)/(Math.hypot(I,q)||1),te=M?0:.13*Rh(1-R.u/.09)**2;p.push({i:P,a:O?z:R,b:O?R:z,u0:O?1-z.u:R.u,u1:O?1-R.u:z.u,z:M?-P:(R.z+z.z)/2,sob:Z*.34+te,op:S.material.opacity})}});let x=1-Rh(v.s*1.8);if(x>0&&y>_){let S=(y-_)*.02+6*c,P=y-_,w=A-T;t.globalAlpha=x,t.drawImage(d,0,0,128,128,_-P*.25+S,T-w*.25+S*1.6,P*1.5,w*1.5)}p.sort((S,P)=>P.z-S.z||S.i-P.i);for(let S of p)f(i[S.i],S.u0,S.u1,S.a,S.b,S.sob,S.op);t.setTransform(1,0,0,1,0,0),t.globalAlpha=1},larga(){i.length=0,n.width=n.height=0,n.remove()}}}var An=2.1,ns=2.8,Ya=10,Za=26,As=26,Ja=.011,pi=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),un=(n,e,t)=>n+(e-n)*t,Tn=n=>(n=pi(n),n*n*n*(n*(n*6-15)+10));function vp(n,e,t,i){let s=Je?null:new zi({canvas:n,antialias:true,alpha:true});s&&(s.shadowMap.enabled=true,s.shadowMap.type=ci);let r=new On,a=new kt(Za,1,.1,200);if(s){let I=new Qn(s);r.environment=I.fromScene(new bs,.04).texture,r.environmentIntensity=.12,I.dispose()}let o=new Kn(16777215,1.15);o.position.set(-3.4,5,8),o.castShadow=true,o.shadow.mapSize.set(2048,2048),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:24}),r.add(o,new Xs(16777215,.62));let l=new Vt;r.add(l);let c=new Ne(new Xt(60,60),new Li({opacity:.2}));c.receiveShadow=true,c.position.z=-.02,l.add(c);let d=s?s.capabilities.getMaxAnisotropy():1,f=Je&&xp(n,e.length),h=e.map((I,q)=>{let Z=document.createElement("canvas");Z.width=3,Z.height=4;let te=Z.getContext("2d");te.fillStyle="#f4f4f3",te.fillRect(0,0,3,4);let F=new jn(Z);F.colorSpace=zt,F.anisotropy=d;let j=new Xt(1,ns,As,1),ce=q%2===1;if(ce){let we=j.attributes.uv;for(let ue=0;ue<we.count;ue++)we.setX(ue,1-we.getX(ue))}let _e=q===0||q===e.length-1,se=new ln({map:F,emissive:16777215,emissiveMap:F,emissiveIntensity:.52,roughness:_e?.42:.62,clearcoat:_e?.25:0,clearcoatRoughness:.35,side:ce?Ot:Hn,transparent:true,shadowSide:en}),he=new Ne(j,se);return he.castShadow=he.receiveShadow=true,he.frustumCulled=false,l.add(he),he}),u=async I=>{let q=await t(e[I],i);if(H)return;if(f){f.pagina(I,q),M=true;return}let Z=h[I],te=Z.material.map,F=new jn(q);F.colorSpace=zt,F.anisotropy=d,s.initTexture(F),Z.material.map=Z.material.emissiveMap=F,te.dispose(),q.width=q.height=1,F.image=q,M=true},m=(I,q,Z,te,F,j)=>{let ce=I.geometry.attributes.position,_e=0,se=0,he=An/As;for(let we=0;we<=As;we++){let ue=we/As,Ie=Math.PI*Tn(pi(q*1.34-ue*.34*(1-j*.4)));we&&(_e+=Math.cos(Ie)*he,se+=Math.sin(Ie)*he);let He=se+un(te,F,(1-Math.cos(Ie))/2)*(1-j),ne=Z?-.0016:.0016;ce.setXYZ(we,_e-Math.sin(Ie)*ne,ns/2,He+Math.cos(Ie)*ne),ce.setXYZ(we+As+1,_e-Math.sin(Ie)*ne,-ns/2,He+Math.cos(Ie)*ne)}return ce.needsUpdate=true,I.geometry.computeVertexNormals(),[_e/2,se/2]},v=1,p=1,g=10,M=true,_=null,y=(I,q,Z)=>{v=I,p=q,s?(s.setPixelRatio(fi(2)),s.setSize(I,q,false)):f.mede(I,q),a.aspect=I/q,_=Z,M=true,g=Math.max(An*2/(I*(I<q?.86:.74)),ns/(q*.74))*q/(2*Math.tan(Za*Math.PI/360)),a.updateProjectionMatrix()},T=()=>2*g*Math.tan(Za*Math.PI/360)/p;function A(){let I=T(),q=v*I,Z=p*I,te=q/Z,[F,j]=te>1.25?[7,0]:te>.72?[5,0]:[4,1],ce=Math.ceil((20+j)/F),_e=p*.075*I,se=.13,he=.11,we=Math.min(q*.91/(F*(1+se)-se)/An,(Z-_e*1.6)/(ce*(1+he)-he)/ns),ue=An*we,Ie=ns*we;return h.map((He,ne)=>{let de=ne+j,re=de%F,xe=Math.floor(de/F);return{x:(re-(F-1)/2)*ue*(1+se),y:((ce-1)/2-xe)*Ie*(1+he)-_e*.2,k:we}})}let x=()=>Math.min(An,ns*v/p)*1.002*p/v/(2*Math.tan(Za*Math.PI/360)),S=I=>[I+(w.zi%2?-1:1)*An/2,-.1+(v/p>.75?(.5-w.zy)*ns:0)],P=()=>{let I=2*a.position.z*Math.tan(Za*Math.PI/360)/p,q=U(),Z=q+(w.zi%2?-1:1)*An/2;return{x:v/2+(Z-a.position.x)/I,y:p/2+w.dy-(-.1-a.position.y)/I,w:An/I}},w={f:0,s:0,j:0,op:1,zo:0,zi:9,zy:.5,oc:-1,dy:0,hc:0},D=I=>{let q=0;for(let Z=1;Z<=As;Z++)q+=Math.cos(Math.PI*Tn(pi(I*1.34-Z/As*.34)))/As;return q},O=I=>.5*(I-Math.sqrt(I*I+.16)),L=I=>(O(I)-O(1))/(O(-1)-O(1)),U=()=>{let I=pi(w.f,0,1),q=pi(w.f-(Ya-1),0,1);return q>0?An/2*(1-L(-D(q))):-An/2*(1-L(D(I)))},B=(I,q,Z)=>{let te=v<p,F=te?Math.max(.62,ns/((w.hc||p*.4)*T())):1,j=te?1:1.24,ce=Tn(pi(I*1.35))*(1-Tn(pi((q-.25)/.75)));return un(un(F,j,ce),1,Tn(Z*2))};function G(){let I=pi(w.f,0,1),q=pi(w.f-(Ya-1),0,1),Z=w.s,te=un(un(-.12,-.36,Tn(I*.9+.1)),0,Tn(Z*1.15))*(1-Tn(w.zo*1.7)),F=Tn(w.zo),j=F>0?Math.exp(un(Math.log(g),Math.log(x()),F)):g*B(I,q,Z),ce=U();{let[we,ue]=S(ce),Ie=F<=0?0:g===x()?F:(g-j)/(g-x());a.position.set(we*Ie,ue*Ie,j),a.rotation.set(0,0,0)}l.rotation.set(te,0,0);let _e=Math.cos(te);l.position.set(0,(-.1*_e-w.dy*T()*j/g)*(1-Tn(Z*1.6)),0);let se=A(),he=T();c.material.opacity=.2*(1-pi(Z*1.6)),h.forEach((we,ue)=>{let Ie=ue>>1,He=ue%2===1,ne=pi(w.f-Ie),de=Ya*Ja-(Ie-w.f)*Ja,re=Ya*Ja-(w.f-Ie-1)*Ja,xe=.3+(19-ue)/19*.3,pe=Tn((Z-xe)/(1-xe)),Le=Tn(Z/.5),De=Z>0?He?1:0:ne,[qe,et]=m(we,De,He,de,re,Z>0?1:0),tt=1,k=ce,Et=0,je=0;if(Z>0){let ge=se[ue],bt=ge.x,ze=ge.y,Ve=ge.k,C=1;if(w.j>0&&_){let b=w.j;if(ue===7||ue===8){let X=_.w*he/(An*2),oe=(_.x+_.w/2-v/2)*he,ie=-(_.y+_.h/2-p/2)*he;bt=un(bt,oe+(ue===7?-1:1)*An*X/2,b),ze=un(ze,ie,b),Ve=un(Ve,X,b),je=Math.sin(Math.PI*b)*.9+.02}else{let X=Tn(b*1.25);bt*=1+.16*X,ze*=1+.16*X,Ve*=1-.12*X,C=1-X}}tt=un(1,Ve,Le),k=un(un(ce+An/2*-1,0,Le),bt,pe)-qe*tt,Et=un(0,ze,pe),je+=ue*Ya*Ja/19*(1-Tn((Z-.94)/.06)),we.material.opacity=C,we.visible=C>.004&&w.oc!==ue,we.renderOrder=ue}else we.material.opacity=1,we.visible=true,we.renderOrder=0;let vt=Z>0?Le:0;we.material.emissiveIntensity=un(.52,1,vt),we.material.color.setScalar(1-vt),we.position.set(k,Et,je),we.scale.setScalar(tt),we.castShadow=w.j<.5}),n.style.opacity=w.op,s?s.render(r,a):f.pinta(r,a,h,w)}let R=I=>{let q=T(),Z=A(),te=Z[I],F=An*te.k/q,j=v/2+te.x/q,ce=p/2-te.y/q,_e=1,se=F;if(I===7||I===8){se=_.w/2;let he=_.x+_.w*(I===7?.25:.75),we=_.y+_.h/2;j=un(j,he,w.j),ce=un(ce,we,w.j),F=un(F,se,w.j)}else if(w.j>0){let he=Tn(w.j*1.25);j=v/2+(j-v/2)*(1+.16*he),ce=p/2+(ce-p/2)*(1+.16*he),F*=1-.12*he,_e=1-he}return{x:j,y:ce,w:F,W0:se,op:_e}},z="",H=false;return{v:w,larga:()=>{H=true,s?ts(s,n):f.larga()},larg:()=>An*2/T()/(v<p?1:1.17),mede:y,pinta:()=>{let I=[w.f,w.s,w.j,w.zo,w.zi,w.oc,w.op,w.dy,w.hc].join();I===z&&!M||(z=I,M=false,G())},r:s,enche:u,px:R,rect:P,suja:()=>{M=true}}}function Ka(n,e,t,i){let[[s,r],[a,o],[l,c],[d,f]]=i,h=a-l,u=d-l,m=s-a+l-d,v=o-c,p=f-c,g=r-o+c-f,M=h*p-u*v,_=(m*p-u*g)/M,y=(h*g-m*v)/M,T=a-s+_*a,A=d-s+y*d,x=o-r+_*o,S=f-r+y*f;n.style.transformOrigin="0 0",n.style.transform=`matrix3d(${[T/e,x/e,0,_/e,A/t,S/t,0,y/t,0,0,1,0,s,r,0,1].join(",")})`}var yp={f:"led",w:1600,h:1200,foco:[725,640,1e3,820],e:[{w:2160,h:1080,m:.85,fm:"interior",x:0,q:[[369.6,402.2],[1080.6,401.6],[1079.4,752.6],[375.6,759.4]]}],svg:'<path d="M388.6 734C440 752 520 757 585.5 751M585.5 751C660 790 800 785 864 749M864 749C930 765 1000 745 1048 723" fill="none" stroke="#5a1418" stroke-width="1.6"/><path d="M389 731V765M585.6 751V768M864.2 749V768M1048.5 721V757" stroke="#2b2a2c" stroke-width="4.4"/>'},Mp={f:"ext",w:1200,h:1600,foco:[612,700,700,1300],e:[{w:1080,h:1920,m:.8,fm:"vertical",x:0,q:[[490.4,380],[732.6,377.4],[733.6,803.8],[485.4,804.4]]}]},_p={f:"fach",w:1080,h:1080,foco:[715,330,620,620],e:[{w:720,h:1320,m:.8,fm:"quina",x:0,b:.9,q:[[576.6,158.9],[646.6,91.7],[647.2,375.2],[577,417.2]]},{w:1200,h:1320,m:.8,fm:"quina",x:720,q:[[646.6,91.7],[853.8,144.9],[853.8,408.8],[647.2,375.2]]}]},Ph=(n,e={})=>({w:1080,h:1920,m:.5,fm:"vertical",x:0,q:n,...e}),wM={f:"lift",w:1600,h:1200,foco:[775,660,1120,800],e:[Ph([[268.6,530.6],[384.6,530.6],[381.6,729.4],[267.8,729.4]],{d:3}),Ph([[1113,491.4],[1278.6,494.4],[1283.6,790.6],[1117.6,791.4]])]},Ih={f:"muro",w:1600,h:1200,foco:[607,590,1100,480],e:[[[125,529],[271,529],[269,769],[124,770]],[[423,469],[560,471],[560,705],[422,704]],[[704,537],[832,537],[832,766],[703,765]],[[966,476],[1090,478],[1089,702],[966,700]]].map((n,e)=>{let t=(n[0][0]+n[1][0])/2,i=(n[0][1]+n[3][1])/2;return Ph(n.map(([s,r])=>[s+Math.sign(s-t)*2.2,r+Math.sign(r-i)*2.2]),{fm:"mupi"+(e+1),x9:1})})},Sp={f:"est",w:1850,h:1040.5,foco:[540,600,1010,640],focoM:[430,616,430,640],e:[{w:1080,h:1920,m:.8,fm:"vertical",vivo:1,x:0,q:[[312.8,401.2],[450.6,422.8],[455.6,807.8],[319.4,831.2]]}]},EM=innerWidth<=800,ja=.4,RM=n=>Je?{...n,w:n.w*ja,h:n.h*ja,foco:n.foco.map(e=>e*ja),focoM:n.focoM?.map(e=>e*ja),vb:`0 0 ${n.w} ${n.h}`,e:n.e.map(e=>({...e,vivo:0,m:e.m*.5,q:e.q.map(t=>t.map(i=>i*ja))}))}:n,Pc=new Set,Ch=null,CM=0,PM=n=>{if(CM++%12===0||!Pc.has(Ch)){let e=t=>{let i=t.getBoundingClientRect();return Math.abs(i.top+i.bottom-innerHeight)};Ch=[...Pc].sort((t,i)=>e(t)-e(i))[0]}return n===Ch};function Qa(n){let e=RM(n),t=document.createElement("div");t.className="loc",t.style.width=e.w+"px",t.style.height=e.h+"px";let i=new Image;i.decoding="async";let s=`img/${e.f}${EM?"_m":""}.webp`,r=false,a=0;new IntersectionObserver(u=>{let m=u.at(-1).isIntersecting;if(m!==r){r=m,a=0,m?Pc.add(t):Pc.delete(t),m?i.src=s:i.removeAttribute("src");for(let{c:v,m:p,w:g,h:M}of o)v.canvas.width=m?Math.round(g*p):0,v.canvas.height=m?Math.round(M*p):0}},{rootMargin:Je?"40% 0px":"250% 0px"}).observe(t),i.alt="",i.style.width=e.w+"px",i.style.height=e.h+"px",t.append(i);let o=e.e.map(u=>{let m=document.createElement("canvas"),v=Math.round(u.w*u.m),p=Math.round(u.h*u.m);return m.width=m.height=0,u.b&&(m.style.filter=`brightness(${u.b})`),Ka(m,v,p,u.q),t.append(m),{...u,c:m.getContext("2d")}});if(e.svg){let u=document.createElementNS("http://www.w3.org/2000/svg","svg");u.setAttribute("viewBox",e.vb||`0 0 ${e.w} ${e.h}`),u.style.width=e.w+"px",u.style.height=e.h+"px",u.innerHTML=e.svg,t.append(u)}let l=e.e[0].q,c=(l[0][0]+l[1][0]+l[2][0]+l[3][0])/4,d=(l[0][1]+l[1][1]+l[2][1]+l[3][1])/4,f=Math.min(l[1][0]-l[0][0],l[2][0]-l[3][0])*.97,h=Math.min(l[3][1]-l[0][1],l[2][1]-l[1][1])*.97;return{el:t,n:o.length,pinta(u,m=-1){if(r){if(Je){let v=performance.now();if(a&&(v-a<48||!PM(t)))return;a=v,m=-1}for(let v=0;v<o.length;v++){if(m>=0&&v%2!==m)continue;let p=o[v],g=p.c;if(g.setTransform(p.m,0,0,p.m,0,0),p.mu>=0){g.save(),window.MUPIS.pinta(g,p.mu,(u%MUPIS.T+MUPIS.T)%MUPIS.T),g.restore();continue}if(g.save(),g.beginPath(),g.rect(0,0,p.w,p.h),g.clip(),g.translate(-p.x,0),p.vivo){window.VIVO.pinta(g,p.fm,u),g.restore();continue}let M=p.x9?window.M9(p.fm).T:NOSI.T,_=((u+(p.d||0))%M+M)%M;p.x9?window.M9(p.fm).pinta(g,_):NOSI.pinta(g,p.fm,_),g.restore()}}},enq(u,m,v=1,p=1,g=null){let[M,_,y,T]=innerWidth<=800&&e.focoM||e.foco;g!==null&&(M=g*e.w);let A=Math.max(u/e.w,m/e.h,Math.min(u/y,m/T))*p,x=Math.max(u/f,m/h),S=Math.exp(Math.log(x)+(Math.log(A)-Math.log(x))*v),P=x===A?v:(x-S)/(x-A),w=(H,I,q)=>Math.min(0,Math.max(q-I*A,H)),D=w(u/2-M*A,e.w,u),O=w(m/2-_*A,e.h,m),L=u/2-c*x,U=m/2-d*x,B=c*A+D,G=d*A+O,R=u/2+(B-u/2)*P,z=m/2+(G-m/2)*P;t.style.transform=`translate(${R-c*S}px,${z-d*S}px) scale(${S})`}}}var Cc=(n,e)=>({...n,e:n.e.map(t=>({...t,fm:e,x9:1,vivo:0}))}),IM={...Ih,e:Ih.e.map((n,e)=>({...n,x9:0,mu:e}))},$a={EST:Sp,EST9:Cc(Sp,"tB_vertical"),MURON:IM,LED:yp,EXT:Mp,FACH:_p,LIFT:wM,MURO:Ih,LED9:Cc(yp,"tA_interior"),EXT9:Cc(Mp,"vertical"),FACH9:Cc(_p,"quina")},LM=n=>Math.max(0,Math.min(1,n)),Ap=n=>(n=LM(n),n*n*n*(n*(n*6-15)+10)),DM={cor:"M12 20C5 15 3 12 3 8.6 3 6 5 4 7.4 4 9.300 4 11 5 12 6.700 13 5 14.700 4 16.600 4 19 4 21 6 21 8.600 21 12 19 15 12 20Z",bal:"M20.500 12A8.500 8.500 0 1 0 17 18.900L20.500 20Z",env:"M21 3 10 14M21 3 14.500 21 10 14 3 9.500Z",gua:"M6 3H18V21L12 16 6 21Z"},bp={},Lh=(n,e,t,i,s,r)=>{bp[e]||=new Path2D(DM[e]),n.save(),n.translate(t,i),n.scale(s,s),n.strokeStyle=r,n.lineWidth=1.7,n.lineJoin="round",n.stroke(bp[e]),n.restore()},Tp=(n,e,t,i,s,r,a)=>{n.save(),n.translate(i,s),n.scale(r,r),e?NOSI.pinta(n,t,(a%NOSI.T+NOSI.T)%NOSI.T):window.M9(t).pinta(n,a),n.restore()},Ic=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.fillText(e,t,i)},Lc="Texto,sans-serif",wp=(n,e)=>{Ic(n,"9:41",62,50,`600 25px ${Lc}`,e),n.strokeStyle=e,n.lineWidth=2,n.strokeRect(446,32,38,19),n.fillStyle=e,n.fillRect(450,36,26,11),n.fillRect(486,38,3,7)},NM=["M609.5263,122.0394c.3872.2911.6088.737.6075,1.2216-.0013.4846-.227.9279-.6155,1.2149l-8.0467,5.9546v11.7115c0,.6168-.2951,1.2029-.7904,1.5701l-11.1228,8.2429c-.2363.1749-.5154.2643-.7957.2643-.2056,0-.4112-.0481-.6035-.1442-.4553-.2296-.737-.6876-.737-1.1963l.0027-10.801c0-.6168.2964-1.2029.7917-1.5701l11.7383-8.6822-11.7529-8.8224c-.4887-.3672-.781-.9506-.781-1.5621v-11.3203c0-.51.2844-.9693.741-1.1976.4566-.2283.9933-.1803,1.4019.1269l19.9625,14.9892Z","M630.7358,137.9779l-11.7516-8.8224,11.7383-8.6822c.4953-.3672.7917-.9533.7917-1.5701l.0027-10.801c0-.5087-.2817-.9666-.737-1.1962-.4539-.2297-.9907-.1829-1.3992.1201l-11.1228,8.2429c-.4953.3672-.7904.9533-.7904,1.5701v11.7116l-8.0467,5.9546c-.3898.2884-.6141.7316-.6155,1.2163s.2203.9306.6075,1.2216l19.9625,14.9906c.2376.1789.5194.2697.8024.2697.2043,0,.4085-.0467.5995-.1429.4566-.2283.741-.6876.741-1.1976v-11.3204c-.0013-.6128-.2937-1.1976-.7824-1.5647Z"].map(n=>new Path2D(n)),Ep=(n,e,t,i,s)=>{n.save(),n.beginPath(),n.arc(t+23,i,23,0,7),n.fillStyle="#000",n.fill(),s==="#fff"&&(n.strokeStyle="#ffffff80",n.lineWidth=1.5,n.stroke()),n.translate(t+23,i),n.scale(.56,.56),n.translate(-608.95,-129.5),n.fillStyle="#fff",NM.forEach(r=>n.fill(r)),n.restore(),Ic(n,"gridx.luxembourg",t+58,i-2,`600 23px ${Lc}`,s),Ic(n,(e?"Sunset Sessions":"The Shape of Speed")+" [CONCEPT]",t+58,i+21,`400 18px ${Lc}`,s)};function UM(n,e){let i=Math.floor(e/6.5),s=92-Ap((e-i*6.5-4.6)/1.9)*880;n.fillStyle="#fff",n.fillRect(0,0,540,1170),n.save(),n.beginPath(),n.rect(0,92,540,980),n.clip();for(let r=i;r<i+3;r++){let a=s+(r-i)*880;a>1080||(Ep(n,1,22,a+40,"#111"),Tp(n,1,"feed",0,a+80,.5,e+1.5+r*5),["cor","bal","env"].forEach((o,l)=>Lh(n,o,20+l*56,a+770,1.55,"#111")),Lh(n,"gua",480,a+770,1.55,"#111"),Ic(n,"12 juin 2027, GRIDX",22,a+842,`400 22px ${Lc}`,"#444"))}n.restore(),n.fillStyle="#fff",n.fillRect(0,0,540,92),wp(n,"#111"),n.fillStyle="#fff",n.fillRect(0,1072,540,98),n.fillStyle="#111",n.fillRect(190,1148,160,5)}var Rp=(n,e,t,i,s)=>{n.save(),n.translate(0,i),n.beginPath(),n.rect(0,0,540,1170),n.clip(),n.fillStyle="#000",n.fillRect(0,0,540,1170),Tp(n,e,t,0,84,.5,s),Ep(n,e,22,1088,"#fff"),["cor","bal","env"].forEach((r,a)=>Lh(n,r,366+a*54,1070,1.45,"#fff")),n.restore()},Cp=n=>{wp(n,"#fff"),n.fillStyle="#fff",n.fillRect(190,1148,160,5)};function Pp(n,e,t){if(t)return UM(n,e);Rp(n,0,"tB_vertical",0,e),Cp(n)}function Ip(n,e,t){let s=Math.floor(e/9),r=Ap((e-s*9-7.4)/1.6);n.fillStyle="#000",n.fillRect(0,0,540,1170);for(let a=0;a<2;a++){let o=(a-r)*1170;o>1168||o<-1168||Rp(n,t,"vertical",o,e-(s+a)*9+(s+a)%2*9+1.2)}Cp(n)}var eo=n=>Math.max(0,Math.min(1,n)),ki=n=>(n=eo(n),n*n*n*(n*(n*6-15)+10)),Ts=(n,e,t)=>n+(e-n)*t;function Dp(n,e,t,i){let s=new zi({canvas:n,antialias:true,alpha:true}),r=new On,a=new Qn(s),o=new kt(e,1,.1,60);r.environment=a.fromScene(new bs,.03).texture,a.dispose(),r.environmentIntensity=.4;let l=new Kn(16777215,1.9);l.position.set(-2.6,3.4,5),l.castShadow=true,l.shadow.mapSize.set(Gn(1024),Gn(1024)),l.shadow.radius=8,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-4,right:4,top:3,bottom:-3,near:.5,far:16}),r.add(l),s.shadowMap.enabled=true,s.shadowMap.type=i?Ni:ci,i&&(l.position.set(-1.3,2.1,7),l.shadow.radius=22,l.shadow.blurSamples=24,l.shadow.bias=-4e-4,Object.assign(l.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:.5,far:14}),l.shadow.mapSize.set(Gn(768),Gn(768)));let c=new Ne(new Xt(20,20),new Li({opacity:t,color:0}));c.receiveShadow=true,r.add(c);let d=new Ws,f=p=>{let g=d.load(p);return g.colorSpace=zt,g.anisotropy=s.capabilities.getMaxAnisotropy(),g},h=0,u=0,m=1,v=1;return{larga:()=>ts(s,n),r:s,cena:r,cam:o,fundo:c,tex:f,mede(p,g){p=Math.ceil(p),g=Math.ceil(g),!(p===h&&g===u)&&(h=p,u=g,s.setPixelRatio(fi(2)),s.setSize(p,g,false),Object.assign(n.style,{width:p+"px",height:g+"px"}))},janela(p,g){m=p,v=g},tira(p,g,M=0){let _=Math.tan(e*Math.PI/360),y=m/v;o.aspect=y;let T=Math.max(g/2,p/2/y)/_;o.position.set(0,-M/v*T*_,T),o.updateProjectionMatrix(),s.setViewport(0,u-v,m,v),s.setScissor(0,u-v,m,v),s.setScissorTest(true),s.render(r,o)}}}function FM(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<9e3;r++){let a=i()*512,o=i()*512,l=i()*6.3,c=2+i()*9;e.strokeStyle=i()>.5?"#ffffff30":"#00000030",e.lineWidth=.6+i(),e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(l)*c,o+Math.sin(l)*c,a+Math.cos(l+.7)*c*1.6,o+Math.sin(l+.7)*c*1.6),e.stroke()}let s=new jn(n);return s.wrapS=s.wrapT=ps,s.repeat.set(4,2),s}var Lp=12;function Np(n,e){let t=Dp(n,24,.26),i=2.1,s=1.05,r=i*.25,a=FM(),o=t.tex(e.inv_r),l=t.tex(e.inv_v);t.fundo.position.z=-.42;let c=(w,D)=>new St({map:w,side:D,roughness:.93,bumpMap:a,bumpScale:1.6,envMapIntensity:.3}),d=c(o,Hn),f=c(l,Ot),h=new St({color:16777215,side:en,roughness:1}),u=(w,D,O)=>{let L=new Xt(1,1,O,48),U=L.attributes.position,B=L.attributes.uv,G=U.count,R=new Float32Array(G*2),z=new Float32Array(G*2);for(let te=0;te<G;te++){let F=Ts(w,D,B.getX(te)),j=(B.getY(te)-.5)*s;z[te*2]=F,z[te*2+1]=j,R[te*2]=F/i+.5,R[te*2+1]=j/s+.5}L.setAttribute("uv",new Qt(R,2));let H=L.clone();H.setAttribute("position",U);{let te=R.slice();for(let F=0;F<G;F++)te[F*2]=1-te[F*2];H.setAttribute("uv",new Qt(te,2))}let I=new Vt,q=new Ne(L,d),Z=new Ne(H,f);return q.castShadow=Z.castShadow=true,q.frustumCulled=Z.frustumCulled=false,I.add(q,Z),{G:I,g:L,gv:H,o:z,n:G}},m=u(-i/2,r,36),v=u(r,i/2,14),p=new Vt;{let w=new Xt(i,s),D=new Ne(w,d);D.castShadow=true,p.add(D)}let g=150,M=(w,D)=>{let O=new on,L=new Float32Array((g+1)*6),U=[];for(let R=0;R<g;R++)U.push(R*2,R*2+1,R*2+2,R*2+1,R*2+3,R*2+2);O.setAttribute("position",new Qt(L,3)),O.setIndex(U);let B=new Ne(O,h);B.frustumCulled=false;let G=[...Array(g+1)].map((R,z)=>w*(.006+.011*Math.abs(Math.sin(z*2.1+D)*Math.sin(z*.73+D*2))+(z%5?.004:0)));return{m:B,g:O,l:G}},_=M(1,1),y=M(-1,4);m.G.add(_.m),v.G.add(y.m);let T=new Vt,A=new Vt;T.add(m.G),A.add(v.G),t.cena.add(T,A,p);let x=(w,D,O)=>.018*Math.cos(w*1.5+.4)+O*.05*w*w;function S(w){let D=Ts(s/2+.02,-s/2-.3,w),O=ki(w*1.1)*.34,L=(U,B,G)=>{let R=eo((B-D)/(s*.75)),z=R*R*(3-2*R)*O*G,H=Math.cos(z),I=Math.sin(z),q=U-r,Z=B-D;return[r+q*H+Z*I,D-q*I+Z*H,x(U,B,0)+z*(.35+q*.9)*.55]};for(let[U,B]of[[m,-.16],[v,1]]){let G=U.g.attributes.position;for(let R=0;R<U.n;R++){let[z,H,I]=L(U.o[R*2],U.o[R*2+1],B);G.setXYZ(R,z,H,I)}G.needsUpdate=true,U.g.computeVertexNormals(),U.gv.setAttribute("normal",U.g.attributes.normal)}for(let[U,B]of[[_,-.16],[y,1]]){let G=U.g.attributes.position;for(let R=0;R<=g;R++){let z=(.5-R/g)*s,H=w>0?eo((z-D)/.04):0,[I,q,Z]=L(r,z,B),[te,F,j]=L(r+U.l[R]*H,z,B);G.setXYZ(R*2,I,q,Z),G.setXYZ(R*2+1,te,F,j)}G.needsUpdate=true,U.g.computeVertexNormals()}}let P=-1;return{larga:t.larga,mede:t.mede,janela:t.janela,pinta(w,D,O){let L=D?0:w%Lp,U=ki((L-2.5)/1.6)*Math.PI,B=D?0:eo((L-6.3)/1.9),G=B*B*(3-2*B),R=ki((L-7.9)/2.5),z=ki((L-7.7)/2.7),H=O?0:Math.sin(L/Lp*2*Math.PI);G!==P&&(P=G,S(G));let I=-.05+H*.025,q=-.16+H*.06,Z=Math.sin(U)*.25;T.position.set(R*.16,-R*2.5,Z+R*.15),T.rotation.set(I,q+U,-R*.12,"ZXY"),A.position.set(-R*.3,-R*2.9,Z+R*.3),A.rotation.set(I+R*.4,q+U,R*.35,"ZXY"),T.visible=A.visible=R<.999,p.visible=z>0,p.position.set(0,(1-z)*2.3,Ts(-.36,0,ki(z*2-1))),p.rotation.set(I-(1-z)*.5,q,(1-z)*-.1,"ZXY"),innerWidth<=800?t.tira(2.55,1.9,0):t.tira(3.15,1.9,46)}}}function Up(n,e,t){let i=Dp(n,20,.17,true),s=6.25,r=.625,a=128;i.fundo.position.z=-1.25;let o=new St({color:16184302,side:Ot,roughness:.8}),l=["p_vip","p_pub"].map((m,v)=>{let p=new Xt(1,1,a,1),g=new Ne(p,new St({map:i.tex(e[m]),side:Hn,roughness:.62})),M=new Ne(p,o),_=new Vt,y=new Vt;return g.castShadow=M.castShadow=true,g.frustumCulled=M.frustumCulled=false,_.add(g,M),y.add(_),i.cena.add(y),{g:p,G:_,O:y,s:v?1:-1}}),c=-1,d=3,f=1,h=m=>{let v=2*Math.PI*1.02*m,p=v>.001?s/v:0;for(let{g}of l){let M=g.attributes.position;for(let _=0;_<=a;_++){let y=(_/a-.5)*s,T=p?y/p:0,A=p?Math.sin(T)*p:y,x=p?Math.cos(T)*p-p+m*s/6.28+_/a*.012:0;M.setXYZ(_,A,r/2,x),M.setXYZ(_+a+1,A,-r/2,x)}M.needsUpdate=true,g.computeVertexNormals()}},u=m=>{let v=eo((d/f-1.1)/.8),p=Ts(.5,1.42,v),g=Ts(.86,.16,v),M=ki(m/.66),_=ki((m-.3)/.52),y=Ts(Ts(.5,.92,ki(m/.4)),g,ki((m-.62)/.38));return{q:M,x:p*_,y,a:ki((m-.18)/.6)}};return{larga:i.larga,mede:i.mede,janela(m,v){d=m,f=v,i.janela(m,v)},F:l,pose:u,enrola:h,pinta(m,v){let p=u(v?1:t.r),g=p.q;g!==c&&(c=g,h(g)),l.forEach(({G:M,O:_,s:y})=>{_.position.set(y*p.x,-y*p.y,0),_.rotation.set(.3*p.a,0,-y*.1*p.a),M.rotation.y=v?-.25:g*(y*m*.42-.25)}),i.tira(Ts(6.9,2*p.x+2.75,g),2*p.y+1.75,0)}}}var to=new W;function $n(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;to.copy(e),to[i]=0,to.normalize();let c=.5*a/(a+o),d=1-to.angleTo(n)/l;return Math.sign(to[t])===1?d*c:o/(a+o)+c+c*(1-d)}var no=class n extends Ci{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,d=new W(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,v=new W,p=.5/a;for(let g=0,M=0;g<f.length;g+=3,M+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=d.x*Math.sign(l.x)+c.x*r,f[g+1]=d.y*Math.sign(l.y)+c.y*r,f[g+2]=d.z*Math.sign(l.z)+c.z*r,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),u[M+0]=$n(v,c,"z","y",r,i),u[M+1]=1-$n(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),u[M+0]=1-$n(v,c,"z","y",r,i),u[M+1]=1-$n(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),u[M+0]=1-$n(v,c,"x","z",r,e),u[M+1]=$n(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),u[M+0]=1-$n(v,c,"x","z",r,e),u[M+1]=1-$n(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),u[M+0]=1-$n(v,c,"x","y",r,e),u[M+1]=1-$n(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),u[M+0]=$n(v,c,"x","y",r,e),u[M+1]=1-$n(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Op=n=>{let e=new zi({canvas:n,antialias:true,alpha:true}),t=new On,i=new Qn(e);return t.environment=i.fromScene(new bs,.03).texture,i.dispose(),[e,t]},Fp=(n,e,t)=>{let i=new Pi,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i},OM=(n,e,t,i)=>{let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++){let o=s.getX(a)/e+.5;r.setXY(a,i?1-o:o,s.getY(a)/t+.5)}return n};function Dh(n,e,t){let[i,s]=Op(n);s.environmentIntensity=.35,i.shadowMap.enabled=true,i.shadowMap.type=ci;let r=new kt(24,1,.1,100),a=1.8,o=t.ch||2.6,l=t.nomes||["b_vip","b_art","b_eq"],c=t.co||[2.75,.95,1.85],d=t.ca||[2.5,-.8,1.1],f=t.rt||1,h=new Kn(16777215,2.1);h.position.set(-3,4,7),h.castShadow=true,h.shadow.mapSize.set(Gn(2048),Gn(2048)),h.shadow.radius=9,h.shadow.normalBias=.02,Object.assign(h.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:22}),s.add(h,new Xs(16777215,1.25));let u=new Ne(new Xt(60,60),new Li({opacity:.2,color:0}));u.position.z=-1.1,u.receiveShadow=true,s.add(u);let m=new Ws,v=(R,z)=>{let H=m.load(R,z);return H.colorSpace=zt,H.anisotropy=i.capabilities.getMaxAnisotropy(),H},p=new St({color:13224396,metalness:1,roughness:.24,envMapIntensity:2.6}),g=34,M=.3,_=v(e[t.fita||"lany"]);_.wrapS=ps;let y=[-2.5,0,2.5],T=[4.2,6.1,5.1],A=v(e[t.verso||"b_verso"]),x=l.map((R,z)=>{let H=new Vt,I=new Ne(new xs(Fp(a,o,.09),{depth:.035,bevelEnabled:false,curveSegments:10}),new St({color:16052716,roughness:.5}));I.position.z=-.035,I.castShadow=true;let q=(he,we)=>{let ue=new Ne(OM(new Ii(Fp(a,o,.09),10),a,o),new ln({map:he,roughness:.75,clearcoat:0,envMapIntensity:0,specularIntensity:.25}));return we?(ue.rotation.y=Math.PI,ue.position.z=-.037):ue.position.z=.002,ue},Z=new Vt;Z.add(I,q(v(e[R])),q(A,true)),Z.position.y=-o/2-.2;let te=new Ne(new no(.4,.2,.1,4,.035),p),F=new Ne(new Ca(.1,.022,10,28),p),j=new Ne(new no(.16,.3,.04,3,.015),p);F.position.y=-.15,j.position.set(0,-.27,.03),te.castShadow=true,H.add(Z,te,F,j);let ce=new Xt(1,1,g,1),_e=_.clone();_e.repeat.set(1,1);let se=new Ne(ce,new St({map:_e,side:en,roughness:.8}));return se.castShadow=true,se.frustumCulled=false,s.add(H,se),{g:H,c:Z,fita:se,L:T[z],x:y[z],a:0,va:0,y:0,vy:0,at:0,w:Math.sqrt(9.8/T[z])*.72,f:z*1.9}}),S,P,w=1,D=6,O=0;function L(R,z,H,I=1){if(O=I>1?I:0,O){S=R,P=(z-12*(I-1))/I,i.setPixelRatio(fi(2)),i.setSize(R,z,false),r.aspect=S/P;let F=2.95/r.aspect/(2*Math.tan(12*Math.PI/180));D=F*Math.tan(12*Math.PI/180),r.position.set(0,0,F),r.updateProjectionMatrix(),x.forEach(j=>{j.x=0,j.L=1.2+Math.max(.5,D*2-o-.2-.62)});return}x.forEach(F=>{F.g.visible=F.fita.visible=true}),i.setClearColor(0,0),i.setScissorTest(false),S=R,P=z,i.setPixelRatio(fi(2)),i.setSize(R,z,false),r.aspect=R/z;let q=R<z,Z=q?6.9:7.8,te=Math.max(Z/r.aspect,6.2)/(2*Math.tan(12*Math.PI/180));r.position.set(0,0,te),D=te*Math.tan(12*Math.PI/180),r.updateProjectionMatrix(),x.forEach((F,j)=>{F.x=[-1,0,1][j]*(q?2.2:2.65),F.L=D+(q?[1.6,-2.1,-.1]:[2.25,.45,1.35])[j]*1,F.L=D+1.2-(q?d:c)[j]})}function U(R,z,H){if(x.forEach((I,q)=>{let Z=H?0:Math.sin(z*I.w*f+I.f)*(S<P?.03:.062)+Math.sin(z*.37+q)*.012,te=5.2;I.va+=(-te*(I.a-Z)-1.1*I.va)*R,I.a+=I.va*R,I.vy+=(-3*(I.y-Z*2.6)-1.3*I.vy)*R,I.y+=I.vy*R,I.at+=(I.a-I.at)*Math.min(1,R*3.2);let F=O?0:[0,.16,.08][q],j=Math.max(0,Math.min(1,((O?t.E[q]:t.e)-F)/(1-F))),ce=j*j*j*(j*(j*6-15)+10),_e=(1-ce)*8+t.s*9,se=I.x,he=D+1.2+_e,we=se+Math.sin(I.a)*I.L,ue=he-Math.cos(I.a)*I.L,Ie=se+Math.sin(I.at)*I.L*.55,He=he-Math.cos(I.at)*I.L*.55;{let de=5.4/f,re=Math.floor(z/de),xe=[.56,.44,.53][q],pe=Math.max(0,Math.min(1,(z/de-re-xe)/(.97-xe))),Le=H?0:re+pe*pe*pe*(pe*(pe*6-15)+10);I.gi!==void 0&&(I.vy+=Math.max(-.2,Math.min(.2,(Le-I.gi)*1.5))),I.gi=Le,I.c.rotation.y=((q===1?1:0)+Le)*Math.PI}I.g.position.set(we,ue,0),I.g.rotation.set(0,I.y,I.a*1.15);let ne=I.fita.geometry.attributes.position;for(let de=0;de<=g;de++){let re=de/g,xe=1-re,pe=xe*xe*se+2*xe*re*Ie+re*re*we,Le=xe*xe*he+2*xe*re*He+re*re*ue,De=2*xe*(Ie-se)+2*re*(we-Ie),qe=2*xe*(He-he)+2*re*(ue-He),et=Math.hypot(De,qe)||1,tt=I.y*re,k=-qe/et*Math.cos(tt)*.15,Et=De/et*Math.cos(tt)*.15,je=-Math.sin(tt)*.15;ne.setXYZ(de,pe+k,Le+Et,je),ne.setXYZ(de+g+1,pe-k,Le-Et,-je)}ne.needsUpdate=true,I.fita.geometry.computeVertexNormals(),I.fita.material.map.repeat.x=I.L/13.5}),O){let I=n.getBoundingClientRect();i.setScissorTest(true),i.setClearColor(15132130,1),x.forEach((q,Z)=>{let te=Z*(P+12);if(I.top+te>innerHeight||I.top+te+P<0)return;x.forEach(j=>{j.g.visible=j.fita.visible=j===q});let F=n.clientHeight-te-P;i.setViewport(0,F,S,P),i.setScissor(0,F,S,P),i.render(s,r)});return}i.render(s,r)}let B=null,G=R=>{let z=n.getBoundingClientRect();return((R.clientX-z.left)/z.width*2-1)*D*r.aspect};n.addEventListener("pointerdown",R=>{let z=G(R);B=O?x[Math.min(O-1,Math.floor((R.clientY-n.getBoundingClientRect().top)/(P+12)))]:x.reduce((H,I)=>Math.abs(I.x-z)<Math.abs(H.x-z)?I:H),B.px=z,n.setPointerCapture(R.pointerId)}),n.addEventListener("pointermove",R=>{let z=G(R);if(B){let H=z-B.px;B.px=z,B.va+=Math.max(-.4,Math.min(.4,H*.55)),B.vy+=H*2.4}});for(let R of["pointerup","pointercancel"])n.addEventListener(R,()=>{B=null});return{v:t,cs:x,mede:L,passo:U,larga:()=>ts(i,n)}}function Bp(n,e,t){let[i,s]=Op(n);s.environmentIntensity=.85;let r=new kt(20,1,.1,100),a=new Kn(16777215,1.4);a.position.set(-3,4,6),s.add(a),i.shadowMap.enabled=true,i.shadowMap.type=Ni,a.castShadow=true,a.shadow.mapSize.set(Gn(1024),Gn(1024)),a.shadow.radius=12,a.shadow.blurSamples=25,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});let o=new Ne(new Xt(30,30),new Li({opacity:.26,color:0}));o.position.z=-.55,o.receiveShadow=true,s.add(o);let l=M=>Uint8Array.from(atob(M),_=>_.charCodeAt(0)).buffer,c={aro:new St({color:5592666,metalness:1,roughness:.32}),botao:new St({color:5987424,metalness:1,roughness:.3}),moldura:new St({color:263173,roughness:.3}),corpo:new St({color:526346,roughness:.5}),antena:new St({color:3947841,roughness:.5,metalness:.3}),furos:new St({color:657930}),tras:new St({color:3816255,roughness:.6,metalness:.4}),ilha:new Bn({color:0})},d=e.map(({n:M,p:_,m:y,i:T})=>{let A=new on,x=new Int16Array(l(_)),S=new Int8Array(l(y)),P=new Float32Array(x.length);return x.forEach((w,D)=>{P[D]=w/20/500}),A.setAttribute("position",new Qt(P,3)),A.setAttribute("normal",new Qt(Float32Array.from(S,w=>w/127),3)),A.setIndex(new Qt(new Uint16Array(l(T)),1)),[M,A]}),f=731.5/500,h=1583.4/500,u=[0,1].map(M=>{let _=new Vt,y=document.createElement("canvas");y.width=540,y.height=1170;let T=new jn(y);T.colorSpace=zt,T.anisotropy=8;for(let[A,x]of d)if(A==="ecra"){let S=x.clone(),P=S.attributes.position,w=new Float32Array(P.count*2);for(let O=0;O<P.count;O++)w[O*2]=P.getX(O)/f+.5,w[O*2+1]=P.getY(O)/h+.5;S.setAttribute("uv",new Qt(w,2));let D=new Ne(S,new Bn({map:T,side:en,toneMapped:false}));D.position.z=.001,_.add(D)}else{let S=new Ne(x,c[A]);if(S.castShadow=A==="aro"||A==="corpo"||A==="tras",A==="ilha"){S.visible=false,x.computeBoundingBox();let P=x.boundingBox,w=P.max.x-P.min.x,D=P.max.y-P.min.y,O=new Pi,L=D/2;O.absarc(w/2-L,0,L,-Math.PI/2,Math.PI/2),O.absarc(-w/2+L,0,L,Math.PI/2,Math.PI*1.5);let U=new Ne(new Ii(O,24),new Bn({color:0}));U.position.set((P.max.x+P.min.x)/2,(P.max.y+P.min.y)/2,P.max.z+.02),_.add(U)}_.add(S)}return s.add(_),{g:_,c:y.getContext("2d"),t:T}}),m=false,v=0,p=1,g=1;return{v:t,fones:u,cam:r,larga:()=>ts(i,n),mede(M,_,y=1,T=1){if(v=T>1?T:0,v){p=M,g=(_-12*(T-1))/T,i.setPixelRatio(fi(2)),i.setSize(M,_,false),r.aspect=p/g,r.position.set(0,0,2.5/r.aspect/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix();return}u.forEach(A=>{A.g.visible=true}),i.setClearColor(0,0),i.setScissorTest(false),m=M/_<.95,i.setPixelRatio(fi(2)),i.setSize(M,_,false),r.aspect=M/_,r.position.set(0,0,y*Math.max(3.75,3.95/r.aspect)/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix()},pinta(M,_){let y=t.e,T=_?0:M;if(u.forEach(({g:A},x)=>{let S=x?1:-1;if(n.style.opacity=Math.min(1,y*1.6),A.position.set(S*(.94-(1-y)*.12),(1-y)*(x?-.35:.35)+Math.sin(T*.5+x*2)*.02,0),A.rotation.set(.02,-S*(.24+Math.sin(T*.42+x)*.07)+(1-y)*S*.5,0),v){let P=t.E[x],w=P*P*P*(P*(P*6-15)+10);A.position.x=0,A.position.y=-(1-w)*.3+Math.sin(T*.5+x*2)*.02,A.rotation.y=-S*(.2+Math.sin(T*.42+x)*.07)-(1-w)*S*.5}}),v){n.style.opacity=1;let A=n.getBoundingClientRect();i.setScissorTest(true),i.setClearColor(15132130,1),u.forEach(({g:x},S)=>{let P=S*(g+12);if(A.top+P>innerHeight||A.top+P+g<0)return;u.forEach(D=>{D.g.visible=D.g===x});let w=n.clientHeight-P-g;i.setViewport(0,w,p,g),i.setScissor(0,w,p,g),i.render(s,r)});return}i.render(s,r)}}}var BM=n=>`url(data:font/woff2;base64,@@${n}@@) format("woff2")`,ws=(n,e,t="")=>`@font-face{font-family:${n};${t}font-display:block;src:${BM(e)}}`,zM=ws("Titulo","UT")+ws("TituloA","UR")+ws("TituloB","UM")+ws("TituloM","UN")+ws("TituloI","UI")+ws("TituloR","TITULO")+ws("Texto","MS","font-weight:400;")+ws("Texto","MR","font-weight:600;"),T2=typeof document>"u"?zM:([...document.querySelectorAll("style")].map(n=>n.textContent).join("").match(/@font-face\{[^}]*\}/g)||[]).filter(n=>/family:(Titulo|Texto)/.test(n)).join("");var zp=()=>Promise.all(["40px Titulo","40px TituloA","40px TituloB","40px TituloM","40px TituloI","40px TituloR","400 40px Texto","600 40px Texto"].map(n=>document.fonts.load(n,"Aaé9’").catch(()=>0)));var In=(n,e="k")=>`<path class="t ${e}" pathLength="1" d="${n}"/>`,Nc=(n,e,t,i,s="mk")=>`<rect class="a ${s}" x="${n}" y="${e}" width="${t}" height="${i}"/>`,mi=(n,e,t,i="")=>`<text x="${n}" y="${e}" ${i}>${t}</text>`,hn=(n,e,t,i,s,r="k",a=4)=>{let o=n===t,l=a*.45;return In(o?`M${n-l} ${e}h${2*l}M${n-l} ${i}h${2*l}M${n} ${e}V${i}`:`M${n} ${e-l}v${2*l}M${t} ${e-l}v${2*l}M${n} ${e}H${t}`,r)+(s?mi(o?n+a*.7:(n+t)/2,o?(e+i)/2+a*.35:e-a*.7,s,o?"":'text-anchor="middle"'):"")},kp=["M4896.32 107.79 4657.11 287.21C4651.55 291.38 4645.98 302.5 4645.98 309.46V619.6C4645.98 626.55 4651.55 629.33 4657.11 625.16L4896.32 445.75C4901.89 441.58 4907.45 430.45 4907.45 423.5V113.36C4907.45 106.41 4901.89 103.62 4896.32 107.79Z","M5103.55 52.95 4931.1 180.15C4925.54 184.26 4919.97 195.2 4919.97 202.04V569.98C4919.97 576.82 4925.54 579.55 4931.1 575.45L5103.55 448.25C5109.11 444.15 5114.67 433.2 5114.67 426.36V58.42C5114.67 51.59 5109.11 48.85 5103.55 52.95Z","M5377.53 286.22 5138.32 106.81C5132.76 102.64 5127.19 105.43 5127.19 112.37V422.52C5127.19 429.47 5132.76 440.6 5138.32 444.77L5377.53 624.18C5383.1 628.35 5388.66 625.57 5388.66 618.62V308.48C5388.66 301.52 5383.1 290.39 5377.53 286.22Z"],Hp=n=>`<g style="stroke-width:calc(var(--s)*2.835)" transform="scale(.352778) translate(-4422.05 -28.35)">${In(n)}</g>`,kM=[14,76.67,139.33,224,286.67,349.33],zr={rub:["Rubrique","Utile Display Italic, 13 pt",[14,16.4,31,5],[20]],tit:["Titre","Utile Display, 36 pt",[14,23.6,58,12.4],[34]],sou:["Sous-titre","Utile Display, 17 / 19,5 pt",[14,38.4,41,13.4],[43.5,50.38]],sen:["Sous-titre anglais","Matter Italic, 11 / 13,5 pt",[14,56,33,9.4],[59.5,64.26]],leg:["Légende","Matter, 8,8 / 12,4 pt",[14,101,26,13],[104,108.37,112.75]],tdr:["Titre page droite","Utile Display, 26 / 28 pt",[371,24.4,35,20],[32,41.88]],ten:["Titre anglais","Matter Italic, 11 pt",[373.5,46,32.5,4.8],[49.5]],cit:["Citation","Utile Display, 17 / 20 pt",[359,121,47,14.4],[126,133.05]],cen:["Citation anglaise","Matter Italic, 9,5 / 13 pt",[383.5,137.8,22.5,9.2],[141,145.58]],ano:["Année","Utile Display, 24 pt",[14,212.2,17,7.8],[219]],mod:["Nom du modèle","Matter Bold, 8,8 pt",[34.5,215.6,27,4.6],[219]],txt:["Texte courant","Matter, 8,8 / 12,4 pt",[14,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],ten2:["Colonne anglaise","Matter Italic, 8,8 / 12,4 pt",[76.67,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],tps:["Ligne du temps","Utile Display 12 pt, Matter 8 pt",[14,253,182,7.2],[259]],fol:["Folio","Matter, 7 pt",[8,269.4,4,3.4],[272]],mas:["Masque en X","36,9°, pente 3:4",[79,91.3,0,0],[]]},Vp=(n,e,t,i)=>{let[s,r,[a,o,l,c],d]=zr[n];if(t[2])return Nc(a,o,l,c)+In(d.map(p=>`M${a} ${p}H${a+l}`).join(""),"r")+In(`M${t[0]} ${o}V${t[1]+e*1.5}`)+`<circle class="a p" cx="${t[0]}" cy="${o}" r="${e*.16}"/>`+mi(t[0],t[1]-e*.12,s)+mi(t[0],t[1]+e*.98,r,'class="v"');let f=t[0]<a+l/2,h=f?a:a+l,u=d.length?o+c/2:o,m=f?t[0]+e*.5:t[0]-e*.5,v=f?Math.min(m+e*1.6,h):Math.max(m-e*1.6,h);return(l?Nc(a,o,l,c):"")+(i?"":In(d.map(p=>`M${a} ${p}H${a+l}`).join(""),"r"))+In(`M${h} ${u}L${v} ${t[1]}H${m}`)+`<circle class="a p" cx="${h}" cy="${u}" r="${e*.16}"/>`+mi(t[0],t[1]-e*.12,s,f?'text-anchor="end"':"")+mi(t[0],t[1]+e*.98,r,`class="v"${f?' text-anchor="end"':""}`)},Gp=n=>In("M0 0H420V280H0Z")+In("M210 -4V284","r")+hn(0,-n*2.6,420,-n*2.6,"420","k",n)+hn(0,-n*.9,210,-n*.9,"","r",n)+hn(210,-n*.9,420,-n*.9,"","r",n)+mi(105,280+n*1.5,"210",'text-anchor="middle"')+mi(315,280+n*1.5,"210",'text-anchor="middle"')+hn(420+n*1.2,0,420+n*1.2,280,"280","k",n),HM=n=>kM.map(e=>Nc(e,14,56,252)).join("")+In("M14 0V280M196 0V280M224 0V280M406 0V280")+In("M0 266H420M0 14H420","r")+hn(0,-n*.9,14,-n*.9,"14","k",n)+hn(14,280+n*1.9,70,280+n*1.9,"56","k",n)+hn(76.67,280+n*1.9,132.67,280+n*1.9,"56","k",n)+hn(139.33,280+n*1.9,195.33,280+n*1.9,"56","k",n)+hn(70,-n*.9,76.67,-n*.9,"6,7","k",n)+hn(196,-n*.9,224,-n*.9,"28","k",n)+hn(406,-n*.9,420,-n*.9,"14","k",n),VM=n=>kp.map(Hp).join("")+In("M53.06 134.7L230 2M247 2L369 93.5M79 88V-6M340.9 88V-6M171.22 32V22M175.64 60V22","r")+In("M53.06 134.7H76M65.06 134.7A12 12 0 0 0 62.66 127.5")+mi(58,134.7+n*1.25,"36,9°")+hn(171.22,24,175.64,24,"","k",n)+mi(171.22-n*.5,24+n*.35,"4,4",'text-anchor="end"')+hn(79,-n*.9,340.9,-n*.9,"262","k",n),GM=[{n:"Format",b:"420 × 280 mm",p:"Une double page. Chaque page mesure 210 × 280.",c:[innerWidth<innerHeight?224:212,138],l:474,h:338,g:Gp,t:2.7},{n:"Marges, colonnes, gouttières",b:"14 / 56 / 6,7 mm",p:"Trois colonnes par page. Le français et l’anglais avancent côte à côte.",c:[210,141],l:456,h:338,g:HM,t:3.1},{n:"Masque en X",b:"36,9°",p:"Une pente de 3 pour 4, celle du X de GRIDX. 4,4 mm entre les formes, coins arrondis.",c:[212,116],l:366,h:268,g:VM,t:3.4}],Dc=(n,e,t,i,s,r,a)=>({n,b:e,p:t,c:i,l:s,h:r,it:a,t:1.7+a.length*.62,g:o=>a.map(([l,...c])=>`<g class="i">${Vp(l,o,c)}</g>`).join("")}),WM=[Dc("Page de gauche","13, 36, 17 et 11 pt","Quatre niveaux, un seul départ à 14 mm du bord. Le titre se lit en premier.",[40,44],176,112,[["rub",-6,18.9],["tit",-6,30.5],["sou",-6,45.1],["sen",-6,60.7]]),Dc("Page de droite","26, 17 et 11 pt","Alignée à droite, elle répond à la page de gauche en miroir.",[380,79],180,160,[["tdr",426,34.4],["ten",426,48.4],["cit",426,128.2],["cen",426,142.4]]),Dc("Les récits","8,8 / 12,4 pt","Les deux langues partagent les mêmes lignes de base.",[56,232],196,100,[["ano",-6,216.1],["mod",40,205,"v"],["txt",-6,235.6],["ten2",104,205,"v"]]),Dc("Repères","8,8, 12 et 7 pt","Les petits textes guident sans prendre la parole.",[72,190],250,200,[["leg",-7,107.5],["tps",-7,256.6],["fol",-7,271.1]])],qM=["rub","tit","sou","sen","leg","mas","ano","txt","tps","fol"],XM=["tdr","ten","cit","cen","mod","ten2"],YM=["rub","tit","sou","sen","leg","tdr","ten","cit","cen","ano","mod","txt","ten2","tps","fol"].map(n=>{let[e,t,[i,s,r,a],o]=zr[n],l=Math.max(58,r*1.35),c=t.lastIndexOf(", ");return{n:e,b:n==="tps"?"12 et 8 pt":t.slice(c>0&&!/^\d/.test(t.slice(c+2))?0:t.search(/\d/)),p:n==="tps"?"Utile Display et Matter":t.slice(0,t.search(/, \d/)),c:[Math.min(420-l/2+8,Math.max(l/2-8,i+r/2)),s+a/2],l,h:10,t:1.55,g:d=>Nc(i,s,r,a)+In(o.map(f=>`M${i} ${f+.35}H${i+r}`).join(""),"r")}});function Wp(n,e,t){let i=R=>document.querySelector(R),s=t/e<1,r=i("#plan"),a=i("#fios"),o=n.w/420,l=i("#pagina"),c=1.5;r.style.width=n.w*c+"px",r.style.height=n.h*c+"px";let d=s?{x:t/2,y:e*.36,w:t*.94,h:e*.5}:{x:t*.635,y:e*.5,w:t*.62,h:e*.86},f=s?13:Math.max(14,Math.min(17,t*.0104)),h=s?t*.74/420:Math.min(t*.56/420,e*.68/280),u=12.5/h,m=(R,z)=>{let H=u*3.1,q=R.map(te=>{let[,,[,F,,j]]=zr[te];return F+j/2}).slice();for(let te=1;te<q.length;te++)q[te]=Math.max(q[te],q[te-1]+H);let Z=q.at(-1)-282;if(Z>0){q[q.length-1]-=Z;for(let te=q.length-2;te>=0;te--)q[te]=Math.min(q[te],q[te+1]-H)}return R.map((te,F)=>`<g class="i">${Vp(te,u,[z<0?-u*1.6:420+u*1.6,q[F]],1)}</g>`).join("")},v={mod:[310,215.6,32,4.6],ten2:[349.33,222.8,56,17]},p=()=>{let R={};for(let H in v)R[H]=zr[H][2],zr[H][2]=v[H];let z=m(XM,1);for(let H in R)zr[H][2]=R[H];return z},g={n:"Anatomie d’une double page",b:"08–09",p:"",c:[210,140],l:420,h:280,z:h,vx:t/2,vy:s?d.y:e*.52,t:s?2.6:4.4,fim:1,g:()=>s?Gp(13/h):In("M0 0H420V280H0Z")+kp.map(Hp).join("")+m(qM,-1)+p()+hn(0,-u*1.3,210,-u*1.3,"210","k",u)+hn(210,-u*1.3,420,-u*1.3,"210","k",u)+hn(14,280+u*1.1,70,280+u*1.1,"","k",u)+mi(42,280+u*2.4,"56",'text-anchor="middle"')+hn(196,280+u*1.1,224,280+u*1.1,"","k",u)+mi(210,280+u*2.4,"14 + 14",'text-anchor="middle"')+""},M=[...GM,...s?YM:WM,g],_=M.map(R=>({x:R.c[0],y:R.c[1],z:R.z||Math.min(d.w/(s&&R.n==="Format"?500:R.l),d.h/R.h,o*4),vx:R.vx||d.x,vy:R.vy||d.y}));a.setAttribute("viewBox","0 0 420 280"),a.innerHTML=M.map((R,z)=>{let H=(R.fim?12.5:f)/_[z].z;return`<g style="--f:${H}px;--s:${(s?.7:R.fim?.9:1.15)/_[z].z}" class="ps">${R.g(H)}</g>`}).join(""),a.querySelectorAll(".ps").forEach(R=>R.querySelectorAll("text").forEach(z=>{z.style.fontSize=R.style.getPropertyValue("--f")}));let y=i("#ns");y.innerHTML=M.map(R=>`<div class="n"><div><h2>${R.n}</h2></div><div><b>${R.b}</b></div><div>${R.p?`<p>${R.p}</p>`:"<i></i>"}</div></div>`).join("");let T={x:210,y:140,z:o,vx:n.x+n.w/2,vy:n.y+n.h/2,cinza:0,cx:0,cy:0},A=[...a.querySelectorAll(".ps")],x=[...y.children],S="power3.inOut",P=gsap.timeline({paused:true,defaults:{ease:S}});A.forEach(R=>{gsap.set(R,{opacity:0}),gsap.set(R.querySelectorAll(".t"),{attr:{"stroke-dasharray":1,"stroke-dashoffset":1}}),gsap.set(R.querySelectorAll(".a,text"),{opacity:0})}),x.forEach(R=>gsap.set([...R.children].map(z=>z.firstChild),{yPercent:112})),gsap.set(x,{visibility:"hidden"});let w=.1,D=[],O=(R,z,H=.7)=>{let I=R.querySelectorAll(".t"),q=R.querySelectorAll(".a,text");I.length&&P.to(I,{attr:{"stroke-dashoffset":0},duration:H,stagger:{amount:.2}},z),q.length&&P.to(q,{opacity:1,duration:.5,stagger:{amount:.18},ease:"sine.inOut"},z+H*.45)};M.forEach((R,z)=>{let H=A[z],I=[...x[z].children].map(F=>F.firstChild),q=.95,Z=H.querySelectorAll(".i"),te=z===M.length-1;P.to(T,{..._[z],cx:s||te?0:1,cy:te?0:1,duration:q},w).set(H,{opacity:1},w+.2),R.n==="Marges, colonnes, gouttières"&&P.to(T,{cinza:1,duration:.8,ease:"sine.inOut"},w),R.n==="Masque en X"&&P.to(T,{cinza:0,duration:.8,ease:"sine.inOut"},w),Z.length?([...H.children].filter(F=>!F.classList.contains("i")).forEach(F=>{let j=F.matches(".t")?[F]:F.querySelectorAll(".t"),ce=F.matches(".a,text")?[F]:F.querySelectorAll(".a,text");j.length&&P.to(j,{attr:{"stroke-dashoffset":0},duration:.9},w+.4),ce.length&&P.to(ce,{opacity:1,duration:.6,ease:"sine.inOut"},w+.9)}),Z.forEach((F,j)=>O(F,w+(te?.55+j*.08:.6+j*.62)))):O(H,w+.35,.85),te&&!s||(P.set(x[z],{visibility:"inherit"},w+.25),I.forEach((F,j)=>P.to(F,{yPercent:0,duration:.7},w+.28+j*.08))),D.push(w+R.t*.82),w+=R.t,te||P.to(I,{yPercent:-112,duration:.5,stagger:.03},w-.22).to(H,{opacity:0,duration:.35,ease:"sine.inOut"},w-.2).set(x[z],{visibility:"hidden"},w+.35)});let L="",U,B=-1,G=()=>{let R=T.z/o/c,z=`translate(${T.vx-T.x*T.z}px,${T.vy-T.y*T.z}px) scale(${R})`;z!==L&&(L=z,r.style.willChange="transform",clearTimeout(U),U=setTimeout(()=>{r.style.willChange="auto"},180)),r.style.transform=z;let H=T.vx-T.x*T.z,I=T.vy-T.y*T.z,q=((T.cx?t*.285*T.cx:-t)-H)/R,Z=((T.cy?(s?70:96)*T.cy:-e)-I)/R;r.style.clipPath=`inset(${Z}px -9999px ${s&&T.cy?n.h*c-(e*.635-I)/R:-9999}px ${q}px)`;let te=+T.cinza.toFixed(3);te!==B&&(B=te,l.style.filter=te?`grayscale(${te}) contrast(${1-te*.14}) brightness(${1+te*.04})`:"none")};return P.eventCallback("onUpdate",G),G(),P.set({},{},w),{tl:P,pinta:G,volta:R=>{gsap.to(T,{x:210,y:140,z:o,vx:R.x+R.w/2,vy:R.y+R.h/2,duration:.95,ease:S,onUpdate:G})},fim:w,pts:D}}var Kp={14:{name:"14-inch",w:31.26,d:22.12,h:1.55,baseH:1.09,lidH:.46,lidD:21.4,screenW:30.24,screenH:19.64,chin:1.26,topBezel:.5,notchW:3.2,notchH:.87,padW:12.9,padD:8.1,padFront:.75,padGap:.45,r:1.05,bevel:.13,px:"3024 × 1964",diag:"14.2″",ppi:254,weight:"1.55 kg"},16:{name:"16-inch",w:35.57,d:24.81,h:1.68,baseH:1.18,lidH:.5,lidD:24.05,screenW:34.56,screenH:22.34,chin:1.3,topBezel:.41,notchW:3.2,notchH:.87,padW:16,padD:9.9,padFront:.9,padGap:.55,r:1.15,bevel:.14,px:"3456 × 2234",diag:"16.2″",ppi:254,weight:"2.14 kg"}},Qp={black:{label:"Space Black",body:2829105,rough:.52,pad:2829106,edge:3816003,etch:"#5c5c60"},silver:{label:"Silver",body:12369605,rough:.34,pad:11974847,edge:14474979,etch:"#8b8d92"}},io=1.9,so=.28,Hr=1.9,ZM=1.9,Nh=.13,JM=.1,Oc="#e4e4e7";function Vr(n,e,t){t=Math.min(t,n/2,e/2);let i=-n/2,s=-e/2,r=new Pi;return r.moveTo(i+t,s),r.lineTo(i+n-t,s),r.absarc(i+n-t,s+t,t,-Math.PI/2,0,false),r.lineTo(i+n,s+e-t),r.absarc(i+n-t,s+e-t,t,0,Math.PI/2,false),r.lineTo(i+t,s+e),r.absarc(i+t,s+e-t,t,Math.PI/2,Math.PI,false),r.lineTo(i,s+t),r.absarc(i+t,s+t,t,Math.PI,Math.PI*1.5,false),r}function qp(n,e,t,i=0,s=0){t=Math.min(t,n/2,e/2);let r=i-n/2,a=s-e/2,o=new Vs;return o.moveTo(r+t,a),o.lineTo(r+n-t,a),o.absarc(r+n-t,a+t,t,-Math.PI/2,0,false),o.lineTo(r+n,a+e-t),o.absarc(r+n-t,a+e-t,t,0,Math.PI/2,false),o.lineTo(r+t,a+e),o.absarc(r+t,a+e-t,t,Math.PI/2,Math.PI,false),o.lineTo(r,a+t),o.absarc(r+t,a+t,t,Math.PI,Math.PI*1.5,false),o.closePath(),o}function kr(n,e,t,i,s=.1,r=4,a=30){let o=Math.max(.002,t-s*2),l=new xs(Vr(n,e,i),{depth:o,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a,steps:1});return l.rotateX(-Math.PI/2),l.translate(0,-o/2,0),l}function jM(n,e,t,i,s=16,r=128){let a=Vr(n,e,t).getSpacedPoints(r),o=r,l=[0,i,0],c=[];for(let f=1;f<=s;f++){let h=f/s,u=i*(1-h*h);for(let m=0;m<o;m++)l.push(a[m].x*h,u,-a[m].y*h)}for(let f=0;f<o;f++)c.push(0,1+(f+1)%o,1+f);for(let f=1;f<s;f++){let h=1+(f-1)*o,u=1+f*o;for(let m=0;m<o;m++){let v=(m+1)%o;c.push(h+m,h+v,u+m,h+v,u+v,u+m)}}let d=new on;return d.setAttribute("position",new Ft(l,3)),d.setIndex(c),d.computeVertexNormals(),d}var Uh=(n,e,t,i=26)=>{let s=new Ii(Vr(n,e,t),i);return s.rotateX(-Math.PI/2),s},Uc=(n,e,t,i=26)=>{let s=new Ii(Vr(n,e,t),i);return s.rotateX(Math.PI/2),s},Xp=(n,e,t,i)=>{let s=new Ii(Vr(n,e,t),16);return s.rotateY(i*Math.PI/2),s};var Fh=(n,e)=>{let t=new Xt(n,e);return t.rotateX(Math.PI/2),t},Yp=(n,e)=>{let t=new Xt(n,e);return t.rotateX(-Math.PI/2),t},KM=(n,e)=>{let t=new Xt(n,e);return t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t},Gr=(n,e)=>{let t=document.createElement("canvas");return t.width=Math.max(2,Math.round(n)),t.height=Math.max(2,Math.round(e)),t.getContext("2d")};function Wr(n,{srgb:e=true,aniso:t=8}={}){let i=new jn(n);return e&&(i.colorSpace=zt),i.anisotropy=t,i.needsUpdate=true,i}function Hi(n,e,t,i,s,r){if(r=Math.min(r,i/2,s/2),n.beginPath(),n.roundRect){n.roundRect(e,t,i,s,r);return}n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}var Es=(n,e=500)=>`${e} ${n}px "SF Pro Display","SF Pro Text",-apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif`,QM="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z";function $M(n,e,t,i,s){let r=i/1e3;n.save(),n.translate(e-814*r/2,t-i/2),n.scale(r,r),n.fillStyle=s,n.fill(new Path2D(QM)),n.restore()}function $p(){let t=Gr(1024,512),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#1b1e24"),i.addColorStop(.17,"#2b2f37"),i.addColorStop(.31,"#59606d"),i.addColorStop(.46,"#3b404a"),i.addColorStop(.5,"#23262c"),i.addColorStop(.58,"#101115"),i.addColorStop(1,"#08080a"),t.fillStyle=i,t.fillRect(0,0,1024,512);let s=(a,o,l,c,d,f)=>{t.save(),t.filter=`blur(${f}px)`,t.fillStyle=`rgb(${d},${d},${d})`,Hi(t,a-l/2,o-c/2,l,c,c*.35),t.fill(),t.restore()};s(1024*.2,512*.27,1024*.22,512*.17,255,22),s(1024*.66,512*.3,1024*.17,512*.13,205,20),s(1024*.92,512*.36,1024*.1,512*.09,165,16),s(1024*.45,512*.505,1024*.6,512*.035,150,10);let r=Wr(t.canvas);return r.mapping=Js,r}function e_(n,e,t,i){let r=Gr(e*260,t*260),a=r.canvas.width,o=r.canvas.height,l=o*.075;return r.textAlign="center",r.textBaseline="middle",r.font=Es(o*.46,500),r.fillStyle=i,"letterSpacing"in r&&(r.letterSpacing=`${l}px`),r.fillText(n,a/2+l/2,o*.5),Wr(r.canvas)}function t_(n=512){let e=Gr(n,n);return $M(e,n/2,n/2,n*.94,"#ffffff"),Wr(e.canvas)}function Zp(n,e){let r=Gr(n*230,e*230),a=r.canvas.width,o=r.canvas.height;r.fillStyle="#000",r.fillRect(0,0,a,o),r.save(),Hi(r,.5,.5,a-1,o-1,.26*230),r.clip(),r.fillStyle="#fff";let l=23.23*.866,c=Math.floor((a-6.44*2)/23.23),d=Math.floor((o-6.44*2)/l),f=(a-c*23.23)/2+23.23/2,h=(o-d*l)/2+l/2;for(let u=0;u<=d;u++){let m=h+u*l;if(!(m<6.44||m>o-6.44))for(let v=0;v<=c;v++){let p=f+v*23.23+u%2*23.23*.5;p<6.44||p>a-6.44||(r.beginPath(),r.arc(p,m,6.44,0,Math.PI*2),r.fill())}}return r.restore(),Wr(r.canvas,{srgb:false,aniso:16})}var Fc=null;function n_(){if(Fc)return Fc;let n=256,e=Gr(n,n),t=n/2,i=(o,l)=>{e.fillStyle=l,e.beginPath(),e.arc(t,t,o,0,7),e.fill()},s=e.createRadialGradient(t,t,n*.22,t,t,n*.5);s.addColorStop(0,"rgba(20,22,28,0.95)"),s.addColorStop(1,"rgba(20,22,28,0)"),i(n*.5,s),i(n*.34,"#0b0d12"),e.strokeStyle="rgba(125,138,160,0.28)",e.lineWidth=n*.013,e.beginPath(),e.arc(t,t,n*.332,0,7),e.stroke(),s=e.createRadialGradient(t-n*.07,t-n*.07,n*.02,t,t,n*.27),s.addColorStop(0,"#22314a"),s.addColorStop(.55,"#0a1119"),s.addColorStop(1,"#05070b"),i(n*.27,s),i(n*.125,"#020305");let r=t-n*.1,a=t-n*.115;return s=e.createRadialGradient(r,a,0,r,a,n*.1),s.addColorStop(0,"rgba(195,220,255,0.55)"),s.addColorStop(1,"rgba(195,220,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(r,a,n*.1,0,7),e.fill(),Fc=Wr(e.canvas,{aniso:16}),Fc}function Jp(n,e,t,i,s){n.save(),n.translate(t,i),n.strokeStyle=Oc,n.fillStyle=Oc,n.lineWidth=Math.max(1.1,s*.085),n.lineCap="round",n.lineJoin="round";let r=()=>{n.beginPath(),n.moveTo(-s*.42,-s*.13),n.lineTo(-s*.22,-s*.13),n.lineTo(-s*.02,-s*.34),n.lineTo(-s*.02,s*.34),n.lineTo(-s*.22,s*.13),n.lineTo(-s*.42,s*.13),n.closePath(),n.fill()};switch(e){case"bright-lo":case"bright-hi":{let a=e==="bright-hi";n.beginPath(),n.arc(0,0,s*(a?.21:.16),0,7),n.fill();let o=a?.31:.26,l=a?.2:.13;for(let c=0;c<8;c++){let d=c*Math.PI/4;n.beginPath(),n.moveTo(Math.cos(d)*s*o,Math.sin(d)*s*o),n.lineTo(Math.cos(d)*s*(o+l),Math.sin(d)*s*(o+l)),n.stroke()}break}case"mission":{n.lineWidth=s*.075,Hi(n,-s*.44,-s*.32,s*.88,s*.64,s*.1),n.stroke(),Hi(n,-s*.3,-s*.18,s*.24,s*.16,s*.04),n.fill(),Hi(n,s*.06,-s*.18,s*.24,s*.16,s*.04),n.fill(),Hi(n,-s*.12,s*.04,s*.24,s*.16,s*.04),n.fill();break}case"search":{n.lineWidth=s*.1,n.beginPath(),n.arc(-s*.06,-s*.06,s*.28,0,7),n.stroke(),n.beginPath(),n.moveTo(s*.15,s*.15),n.lineTo(s*.4,s*.4),n.stroke();break}case"mic":{Hi(n,-s*.13,-s*.44,s*.26,s*.5,s*.13),n.fill(),n.lineWidth=s*.085,n.beginPath(),n.arc(0,-s*.06,s*.28,0,Math.PI),n.stroke(),n.beginPath(),n.moveTo(0,s*.22),n.lineTo(0,s*.42),n.stroke();break}case"moon":{let a=s*.42;n.beginPath(),n.arc(0,0,a,Math.PI*.32,Math.PI*1.68,false),n.quadraticCurveTo(a*.3,0,Math.cos(Math.PI*.32)*a,Math.sin(Math.PI*.32)*a),n.closePath(),n.fill();break}case"prev":case"next":{let a=e==="next"?1:-1;for(let o=0;o<2;o++){let l=(-.42+o*.42)*s*a;n.beginPath(),n.moveTo(l,-s*.32),n.lineTo(l+.4*s*a,0),n.lineTo(l,s*.32),n.closePath(),n.fill()}break}case"play":{n.beginPath(),n.moveTo(-s*.44,-s*.32),n.lineTo(-s*.06,0),n.lineTo(-s*.44,s*.32),n.closePath(),n.fill(),Hi(n,s*.1,-s*.32,s*.12,s*.64,s*.05),n.fill(),Hi(n,s*.32,-s*.32,s*.12,s*.64,s*.05),n.fill();break}case"mute":{r(),n.lineWidth=s*.09,n.beginPath(),n.moveTo(s*.14,-s*.18),n.lineTo(s*.44,s*.18),n.stroke(),n.beginPath(),n.moveTo(s*.44,-s*.18),n.lineTo(s*.14,s*.18),n.stroke();break}case"vol-":case"vol+":{r(),n.lineWidth=s*.085;let a=e==="vol+"?3:1;for(let o=1;o<=a;o++)n.beginPath(),n.arc(-s*.02,0,s*(.1+o*.13),-Math.PI*.36,Math.PI*.36),n.stroke();break}case"touchid":{n.lineWidth=s*.085,Hi(n,-s*.4,-s*.4,s*.8,s*.8,s*.24),n.stroke(),n.lineWidth=s*.075;for(let a=1;a<=3;a++)n.beginPath(),n.arc(0,s*.1,s*a*.11,Math.PI*1.12,Math.PI*1.88),n.stroke();break}case"globe":{n.lineWidth=s*.075,n.beginPath(),n.arc(0,0,s*.38,0,7),n.stroke(),n.beginPath(),n.ellipse(0,0,s*.17,s*.38,0,0,7),n.stroke(),n.beginPath(),n.moveTo(-s*.36,-s*.13),n.lineTo(s*.36,-s*.13),n.stroke(),n.beginPath(),n.moveTo(-s*.36,s*.13),n.lineTo(s*.36,s*.13),n.stroke();break}}n.restore()}var Lt=(n,e=1)=>({t:"letter",label:n,u:e}),Zt=(n,e,t=1)=>({t:"dual",top:n,bot:e,u:t}),jp=(n,e=1,t="c")=>({t:"word",word:n,u:e,al:t}),gi=(n,e,t,i,s=null)=>({t:"mod",sym:n,word:e,u:t,al:i,icon:s}),Bc=(n,e=1)=>({t:"glyph",glyph:n,u:e}),ei=(n,e,t=.975)=>({t:"fn",icon:n,fn:e,u:t}),i_=[{h:ZM,keys:[jp("esc",1.45,"l"),ei("bright-lo","F1"),ei("bright-hi","F2"),ei("mission","F3"),ei("search","F4"),ei("mic","F5"),ei("moon","F6"),ei("prev","F7"),ei("play","F8"),ei("next","F9"),ei("mute","F10"),ei("vol-","F11"),ei("vol+","F12"),{t:"touchid",u:1.35}]},{h:Hr,keys:[Zt("~","`"),Zt("!","1"),Zt("@","2"),Zt("#","3"),Zt("$","4"),Zt("%","5"),Zt("^","6"),Zt("&","7"),Zt("*","8"),Zt("(","9"),Zt(")","0"),Zt("_","-"),Zt("+","="),jp("delete",1.5,"r")]},{h:Hr,keys:[gi("⇥","tab",1.5,"l"),Lt("Q"),Lt("W"),Lt("E"),Lt("R"),Lt("T"),Lt("Y"),Lt("U"),Lt("I"),Lt("O"),Lt("P"),Zt("{","["),Zt("}","]"),Zt("|","\\")]},{h:Hr,keys:[gi("⇪","caps lock",1.75,"l"),Lt("A"),Lt("S"),Lt("D"),Lt("F"),Lt("G"),Lt("H"),Lt("J"),Lt("K"),Lt("L"),Zt(":",";"),Zt('"',"'"),gi("↩","return",1.75,"r")]},{h:Hr,keys:[gi("⇧","shift",2.25,"l"),Lt("Z"),Lt("X"),Lt("C"),Lt("V"),Lt("B"),Lt("N"),Lt("M"),Zt("<",","),Zt(">","."),Zt("?","/"),gi("⇧","shift",2.25,"r")]},{h:Hr,keys:[gi(null,"fn",1,"l","globe"),gi("^","control",1,"l"),gi("⌥","option",1,"l"),gi("⌘","command",1.25,"l"),{t:"blank",u:5},gi("⌘","command",1.25,"r"),gi("⌥","option",1,"r"),Bc("◀"),{t:"arrows",u:1},Bc("▶")]}],Oh=new Map;function s_(n,e,t){let i=JSON.stringify([n.t,n.label,n.top,n.bot,n.word,n.sym,n.icon,n.fn,n.glyph,n.al,e.toFixed(2),t.toFixed(2)]);if(Oh.has(i))return Oh.get(i);let s=96,r=Gr(e*s,t*s),a=r.canvas.width,o=r.canvas.height;r.fillStyle=Oc,r.strokeStyle=Oc,r.textBaseline="middle";let l=a*.1+3,c=a-a*.1-3;switch(n.t){case"letter":r.textAlign="center",r.font=Es(o*.3,500),r.fillText(n.label,a/2,o*.53);break;case"dual":r.textAlign="center",r.font=Es(o*.235,500),r.fillText(n.top,a/2,o*.335),r.fillText(n.bot,a/2,o*.695);break;case"word":r.font=Es(o*(n.word.length>4?.185:.205),500),n.al==="l"?(r.textAlign="left",r.fillText(n.word,l,o*.72)):n.al==="r"?(r.textAlign="right",r.fillText(n.word,c,o*.72)):(r.textAlign="center",r.fillText(n.word,a/2,o*.52));break;case"mod":{let f=n.al==="l";r.textAlign=f?"left":"right";let h=f?l:c;n.icon?Jp(r,n.icon,f?l+o*.11:c-o*.11,o*.36,o*.24):n.sym&&(r.font=Es(o*.225,400),r.fillText(n.sym,h,o*.36)),r.font=Es(o*(n.word.length>6?.155:.18),500),r.fillText(n.word,h,o*.73);break}case"glyph":r.textAlign="center",r.font=Es(o*.26,400),r.fillText(n.glyph,a/2,o*.55);break;case"fn":r.textAlign="center",r.font=Es(o*.155,500),r.fillText(n.fn,a/2,o*.235),Jp(r,n.icon,a/2,o*.615,o*.3);break;case"touchid":r.strokeStyle="rgba(255,255,255,0.16)",r.lineWidth=Math.max(1,o*.018),r.beginPath(),r.arc(a/2,o*.52,o*.24,0,Math.PI*2),r.stroke();break;default:break}let d=Wr(r.canvas,{aniso:16});return Oh.set(i,d),d}var Bh={screenTex:null,logoTex:null};function em(n,e){let t=new Vt,i={},s=ae=>new ln({color:ae,metalness:.58,roughness:e.rough,envMapIntensity:1.15,clearcoat:.12,clearcoatRoughness:.45,reflectivity:.6});i.body=s(e.body),i.edge=new ln({color:e.edge,metalness:.9,roughness:.2,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.05});let r=[i.body,i.edge];i.dark=new St({color:789518,metalness:.35,roughness:.62}),i.void=new St({color:328966,metalness:.2,roughness:.85}),i.bezel=new Bn({color:460553,toneMapped:false}),i.key=new ln({color:855312,metalness:.02,roughness:.7,clearcoat:.06,clearcoatRoughness:.6,envMapIntensity:.5}),i.pad=new ln({color:e.pad,metalness:.35,roughness:.15,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.35,reflectivity:.6}),i.rubber=new St({color:1315862,metalness:0,roughness:.92}),i.trim=new ln({color:1250070,metalness:.3,roughness:.62,envMapIntensity:.55,clearcoat:.35,clearcoatRoughness:.4});let a=n.baseH,o=6*Hr,l=n.d/2-n.padFront-n.padD/2,c=14.5*io+.55,d=o+.45,f=l-n.padD/2-n.padGap-d/2,h=f-o/2,u=n.padW+.09,m=n.padD+.09,v=a-JM,p=Vr(n.w,n.d,n.r);p.holes.push(qp(c,d,.34,0,-f)),p.holes.push(qp(u,m,.58,0,-l));let g=n.baseH-n.bevel*2,M=new xs(p,{depth:g,bevelEnabled:true,bevelSize:n.bevel,bevelThickness:n.bevel,bevelSegments:4,curveSegments:30,steps:1});M.rotateX(-Math.PI/2),M.translate(0,-g/2,0);let _=new Ne(M,r);_.position.y=n.baseH/2,_.castShadow=true,_.receiveShadow=true,t.add(_);let y=new Ne(Uh(c+.25,d+.25,.4),i.dark);y.position.set(0,v,f),y.receiveShadow=true,t.add(y);let T=new Ne(Uh(u+.25,m+.25,.6),i.void);T.position.set(0,a-.13,l),t.add(T);for(let[ae,K,Q,me]of[[c+.25,d+.25,.4,f],[u+.25,m+.25,.6,l]]){let Ae=new Ne(Uc(ae,K,Q),i.body);Ae.position.set(0,n.bevel+.02,me),t.add(Ae)}let A=.3,x=-.01,S=new Ne(kr(n.w-.03,n.d-.03,A,n.r-.015,.075,4,30),r);S.position.y=x+A/2,S.castShadow=true,t.add(S);let P=new Ne(jM(n.w-.21,n.d-.21,n.r-.1,-.055),new ln({color:e.body,metalness:.58,roughness:e.rough+.04,envMapIntensity:.7,side:en}));P.position.y=x-.004,t.add(P);let w=kr(1.25,1.25,.16,.625,.055,4,36);for(let ae of[-1,1])for(let K of[-1,1]){let Q=new Ne(w.clone(),i.rubber);Q.position.set(ae*(n.w/2-2.2),x-.08,K*(n.d/2-1.7)),t.add(Q)}let D=new Map,O=(ae,K)=>{let Q=ae.toFixed(3)+"x"+K.toFixed(3);return D.has(Q)||D.set(Q,kr(ae,K,Nh,.16,.035,3,12)),D.get(Q)},L=(ae,K,Q,me,Ae)=>{let N=new Ne(O(me,Ae),i.key);if(N.position.set(K,v+.008+Nh/2,Q),t.add(N),ae.t==="blank")return;let ee=new Ne(Yp(me,Ae),new St({map:s_(ae,me,Ae),transparent:true,roughness:.85,metalness:0,depthWrite:false,opacity:.95}));ee.position.set(K,v+.008+Nh+.004,Q),t.add(ee)},U=h;for(let ae of i_){let K=ae.h-so,Q=U+ae.h/2,me=-(14.5*io)/2;for(let Ae of ae.keys){let N=Ae.u*io-so,ee=me+Ae.u*io/2;if(Ae.t==="arrows"){let le=(K-so)/2;L(Bc("▲"),ee,Q-(le+so)/2,N,le),L(Bc("▼"),ee,Q+(le+so)/2,N,le)}else L(Ae,ee,Q,N,K);me+=Ae.u*io}U+=ae.h}let B=new Ne(Uh(n.padW,n.padD,.55),i.pad);B.position.set(0,a-.012,l),t.add(B);let G=1.18,R=d-.5,z=c/2+(n.w/2-n.bevel-c/2)/2,H=Zp(G,R),I=new St({color:526346,alphaMap:H,transparent:true,roughness:.95,metalness:0,envMapIntensity:.25,depthWrite:false});for(let ae of[-1,1]){let K=new Ne(Yp(G,R),I);K.position.set(ae*z,a+.004,f),t.add(K)}let q=new St({color:0,metalness:0,roughness:1,envMapIntensity:0}),Z=new St({color:e.body,metalness:.25,roughness:.3,envMapIntensity:1.8}),te=a*.5,F=(ae,K,Q,me,Ae)=>{let N=new Ne(Xp(Q+.09,me+.09,Ae+.045,ae),Z);N.position.set(ae*(n.w/2+.004),te,K),t.add(N);let ee=new Ne(Xp(Q,me,Ae,ae),q);ee.position.set(ae*(n.w/2+.008),te,K),t.add(ee)},j=n.w/31.26;F(-1,-6.6*j,.92,.34,.16),F(-1,-4.3*j,.94,.3,.14),F(-1,-2.1*j,.94,.3,.14),F(-1,3.9*j,.44,.44,.22),F(1,-5.9*j,2.7,.3,.13),F(1,-3.1*j,1.62,.5,.16),F(1,-.6*j,.94,.3,.14);let ce=.53,_e=.623,se=new _a(ce,ce,n.w*.235,48,1,true,Math.PI-_e,_e*2);se.rotateZ(Math.PI/2);let he=new Ne(se,new ln({color:e.edge,metalness:.9,roughness:.24,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.06,side:Ot}));he.position.set(0,a-.47,n.d/2-.1+ce),t.add(he);let we=n.d/2-n.lidD,ue=new Vt;ue.position.set(0,a,we),t.add(ue);let Ie=n.bevel*.55,He=new Ne(kr(n.w,n.lidD,n.lidH,n.r,Ie,4,30),r);He.position.set(0,n.lidH/2,n.lidD/2),He.castShadow=true,He.receiveShadow=true,ue.add(He);let ne=new Ne(Uc(n.w-.22,n.lidD-.22,n.r-.11),i.bezel);ne.position.set(0,-.008,n.lidD/2),ue.add(ne);let de=n.chin+n.screenH/2;i.screen=new Bn({color:394759,toneMapped:false}),i.screenOff=new ln({color:526604,metalness:.2,roughness:.09,clearcoat:1,envMapIntensity:1.4});let re=new Ne(Fh(n.screenW,n.screenH),i.screen);re.position.set(0,-.022,de),ue.add(re),i._screenMesh=re;let xe=new Ne(Uc(n.w-.22,n.lidD-.22,n.r-.11),new ln({color:16777215,metalness:0,roughness:.045,transparent:true,opacity:.055,envMapIntensity:1.9,depthWrite:false}));xe.position.set(0,-.052,n.lidD/2),ue.add(xe);let pe=n.topBezel*.88,Le=n.notchH+pe,De=new Ne(Uc(n.notchW,Le,.16),i.bezel);De.position.set(0,-.034,n.chin+n.screenH-n.notchH/2+pe/2),ue.add(De);let qe=new Ne(Fh(.52,.52),new Bn({map:n_(),transparent:true,depthWrite:false,toneMapped:false}));qe.position.set(0,-.042,n.chin+n.screenH-n.notchH*.5),ue.add(qe);let et=n.w*.09,tt=et*.19,k=new Ne(Fh(et,tt),new Bn({map:e_("MacBook Pro",et,tt,e.etch),transparent:true,depthWrite:false,toneMapped:false}));k.position.set(0,-.03,n.chin*.5),ue.add(k),Bh.logoTex||(Bh.logoTex=t_());let Et=n.w*.108,je=new Ne(KM(Et*.814,Et),new ln({map:Bh.logoTex,transparent:true,depthWrite:false,color:789519,metalness:1,roughness:.05,envMapIntensity:.85,clearcoat:1,clearcoatRoughness:.02}));je.position.set(0,n.lidH+.004,n.lidD/2),ue.add(je);let vt=new qs(10339583,55,34,2);vt.position.set(0,-3.2,de),ue.add(vt),i._spill=vt;let ge=we+n.d/2,bt=(we-n.d/2)/2+.03,ze=n.w-2*n.r,Ve=3.2,C=a+n.lidH/2,b=new Ne(kr(ze-Ve*2,ge,n.lidH,.16,.05,3,16),i.trim);b.position.set(0,C,bt),b.castShadow=true,t.add(b);for(let ae of[-1,1]){let K=new Ne(kr(Ve,ge,n.lidH,.2,.06,3,16),r);K.position.set(ae*(ze-Ve)/2,C,bt),K.castShadow=true,t.add(K)}let X=5.4,oe=.19,ie=Zp(X,oe),ye=new St({color:0,alphaMap:ie,transparent:true,roughness:1,metalness:0,envMapIntensity:0,depthWrite:false});for(let ae of[-1,1]){let K=new Ne(new Xt(X,oe).rotateY(Math.PI),ye);K.position.set(ae*7.7,C,bt-ge/2-.004),t.add(K)}return t.userData={mats:i,lid:ue,sp:n},t}var r_=n=>Math.max(0,Math.min(1,n)),zh=(n,e,t)=>n+(e-n)*t;var Yt=Kp[14],I2=Yt.d/2-Yt.lidD,ro=Yt.screenW/Yt.screenH,tm=Yt.notchH/Yt.screenW,nm=(n,e,t)=>{let i=n/Yt.screenW,s=.52*i*(1-t),r=Yt.notchW*i/2,a=Yt.notchH*i*(1-t),o=Math.min(.17*i,a/2.01),l=Math.min(.1*i,a/2.01),c=n/2;return t>=1?"none":`path("M0 ${s}Q0 0 ${s} 0H${c-r-l}Q${c-r} 0 ${c-r} ${l}V${a-o}Q${c-r} ${a} ${c-r+o} ${a}H${c+r-o}Q${c+r} ${a} ${c+r} ${a-o}V${l}Q${c+r} 0 ${c+r+l} 0H${n-s}Q${n} 0 ${n} ${s}V${e}H0Z")`};function im(n){let e=new zi({canvas:n,antialias:true,alpha:true});e.toneMapping=Ua,e.toneMappingExposure=1.25,e.shadowMap.enabled=true,e.shadowMap.type=Fl;let t=new On,i=new Qn(e),s=$p();t.environment=i.fromEquirectangular(s).texture,s.dispose(),i.dispose();let r=(L,U,B,G,R)=>{let z=new Kn(L,U);return z.position.set(B,G,R),t.add(z),z},a=r(16777215,3,16,30,18);r(12571903,.95,-30,3.5,8),r(16777215,.55,30,3,-3),r(16777215,2,-6,9,-26),r(16777215,.42,6,6,30),a.castShadow=true,a.shadow.mapSize.set(Gn(1024),Gn(1024)),Object.assign(a.shadow.camera,{near:1,far:140,left:-32,right:32,top:32,bottom:-32}),a.shadow.bias=-6e-4,a.shadow.normalBias=.02;let o=em(Yt,{...Qp.black,etch:"#b4b4ba"}),{lid:l,mats:c}=o.userData;t.add(o);let d=c._spill;d.color.set(16767416);let f=new kt(28,1,3,400),h=new W,u=new Cn,m=new Cn,v=new Mt,p=1,g=1,M=[1,1],_=(L,U,B=new W(0,1,0))=>new Cn().setFromRotationMatrix(v.lookAt(L,U,B)),y=-.022,T=Yt.screenW/2,A=Yt.chin,x=Yt.chin+Yt.screenH,S=()=>{let L=[];for(let U of[-1,1]){for(let B of[-.2,Yt.baseH])for(let G of[-1,1])L.push(new W(U*Yt.w/2,B,G*Yt.d/2));for(let B of[0,Yt.lidD])L.push(l.localToWorld(new W(U*Yt.w/2,0,B)),l.localToWorld(new W(U*Yt.w/2,Yt.lidH,B)))}return L},P=new W,w=new W,D=new W;function O(L,U,B){P.set(Math.sin(L)*Math.cos(U),Math.sin(U),Math.cos(L)*Math.cos(U)),w.set(Math.cos(L),0,-Math.sin(L)),D.crossVectors(P,w);let G=Math.tan(f.fov*Math.PI/360),R=G*f.aspect*(1-B),z=G*(1-B),H=S().map(F=>[F.dot(w),F.dot(D),F.dot(P)]),I=40,q=0,Z=0;for(let F=0;F<14;F++){let j=-1e9,ce=1e9,_e=-1e9,se=1e9;for(let[he,we,ue]of H)j=Math.max(j,(he-q)/(I-ue)),ce=Math.min(ce,(he-q)/(I-ue)),_e=Math.max(_e,(we-Z)/(I-ue)),se=Math.min(se,(we-Z)/(I-ue));q+=(j+ce)/2*I,Z+=(_e+se)/2*I,I*=zh(1,Math.max((j-ce)/2/R,(_e-se)/2/z),.85)}let te=w.clone().multiplyScalar(q).addScaledVector(D,Z);return{alvo:te,p:te.clone().addScaledVector(P,I)}}return{r:e,s:t,cam:f,larga:()=>ts(e,n),mede(L,U,B,G){p=L,g=U,M=[B,G],e.setPixelRatio(fi(1.75)),e.setSize(L,U,false),f.aspect=L/U,f.updateProjectionMatrix()},pinta({a:L,c:U,z:B}){l.rotation.x=-L*1.885,d.intensity=r_((L-.45)*2)*40,o.updateMatrixWorld(true);let G=Math.tan(f.fov*Math.PI/360),R=O(zh(-.62,-.14,U),zh(.62,.2,U),p<g?.1:.26),z=l.localToWorld(new W(0,y,(A+x)/2)),H=new W(0,-1,0).transformDirection(l.matrixWorld),I=new W(0,0,1).transformDirection(l.matrixWorld),q=Yt.screenH*g/M[1],Z=z.clone().addScaledVector(H,q/2/G);return u.copy(_(R.p,R.alvo)),m.copy(_(Z,z,I)),f.position.lerpVectors(R.p,Z,B),f.quaternion.slerpQuaternions(u,m,B),f.updateMatrixWorld(),e.render(t,f),[[-T,x],[T,x],[T,A],[-T,A]].map(([te,F])=>(h.set(te,y,F),l.localToWorld(h).project(f),[(h.x+1)/2*p,(1-h.y)/2*g]))}}}function sm(n,e,{antes:t=2,depois:i=7,ancora:s=0,aoAbrir:r=()=>{}}={}){let a=new Map,o=Array(e),l=-1,c=false,d=h=>{let u=a.get(h);a.delete(h),u?.close?.()},f=async h=>{if(a.has(h))return;a.set(h,null);let u=null;try{o[h]?u=await createImageBitmap(o[h]):(u=new Image,u.src=n(h),await u.decode())}catch{u=null}if(!a.has(h)){u?.close?.();return}if(!u){a.delete(h);return}a.set(h,u),r(h)};return{pega:h=>a.get(h)||null,get abertos(){return a.size},janela(h){if(h===l)return;l=h;let u=m=>m>=h-t&&m<=h+i||s&&m%s===0;for(let m of[...a.keys()])u(m)||d(m);for(let m=Math.max(0,h-t);m<e;m++)u(m)&&f(m)},async busca(){if(!(c||location.protocol==="file:")){c=true;for(let h=0;h<e;h+=6)await Promise.all([0,1,2,3,4,5].map(async u=>{let m=h+u;if(m<e)try{let v=await fetch(n(m));v.ok&&(o[m]=await v.blob())}catch{}}))}},limpa(){for(let h of[...a.keys()])d(h);l=-1}}}var rm=n=>[n.naturalWidth||n.width,n.naturalHeight||n.height];var a_=.3,kh=104,o_=26,am=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function om(n,{movel:e,aoPronto:t}){let i=document.createElement("canvas"),s=i.getContext("2d"),r={pronta:false,t:0},a=null,o=1,l=1,c=false,d="",f=null,h=-1,u=false;n.prepend(i);let m=g=>a?.contentWindow?.postMessage({arena:1,...g},"*"),p=sm(g=>`img/arena/${e?"m":"d"}${String(g).padStart(3,"0")}.webp`,kh,{depois:e?7:12,ancora:o_,aoAbrir:()=>{d=""}});return r.sequencia=p.busca,r.cena=()=>{a||e||u||(a=document.createElement("iframe"),a.name="arena-film",a.title="GRIDX Arena en 3D",a.tabIndex=-1,a.src="arena/index.html?film",a.style.opacity=0,n.insertBefore(a,i.nextSibling))},addEventListener("message",g=>{!a||g.source!==a.contentWindow||(g.data==="arena:pronta"&&(r.pronta=true,h=-1,t?.()),g.data==="arena:chegou"&&r.chegou?.(),g.data==="arena:semgl"&&(u=true,r.larga()))}),r.mede=(g,M)=>{o=g,l=M;let _=Math.min(1.5,devicePixelRatio||1);i.width=o*_,i.height=l*_,d=""},r.pinta=g=>{if(r.t=g,a&&(a.style.opacity=r.pronta?1:0),r.pronta){p.abertos&&r.limpa(),Math.abs(g-h)>.001&&(h=g,m({t:g}));return}i.width||r.mede(o,l);let M=am(g/a_,0,kh-1),_=Math.floor(M),y=_+1;for(p.janela(_);_>0&&!p.pega(_);)_--;for(;y<kh-1&&!p.pega(y);)y++;let T=p.pega(_),A=p.pega(y);if(!T)return;let x=A?am((M-_)/(y-_)):0,S=_+":"+x.toFixed(2);if(S===d)return;d=S;let P=(w,D)=>{let[O,L]=rm(w),U=Math.max(i.width/O,i.height/L),B=O*U,G=L*U;s.globalAlpha=D,s.drawImage(w,(i.width-B)/2,(i.height-G)/2,B,G)};P(T,1),x>.02&&P(A,x),s.globalAlpha=1},r.vai=(g,M,_)=>{r.chegou=_,m({vai:[g,M]})},r.viva=g=>{g!==f&&(f=g,m({ve:g?1:0}))},r.limpa=()=>{p.limpa(),d=""},r.larga=()=>{r.limpa(),a?.remove(),a=null,f=null,r.pronta=false},r.dorme=()=>{r.larga(),i.width=i.height=0},r}var wn=n=>document.querySelector(n),oo=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),ao=(n,e,t)=>n+(e-n)*t,$s=n=>(n=oo(n),n*n*n*(n*(n*6-15)+10)),l_="power3.inOut";function cm(n){let e=null,t=false,i=null,s=null,r,a,o,l,c=matchMedia("(pointer:coarse)").matches,d=31,f=5.4,h=5.4,u=9.4,m=7.7,v=12.6,p=17.5;wn("#gx nav svg").innerHTML=wn("#let").innerHTML+[".xa",".xb"].map(y=>`<path d="${wn(y).getAttribute("d")}"/>`).join("");let g=()=>0;function M(){let y={m:0,a:0,c:0,z:0,y:0,q:0,e:0,t:0,f:0},T=wn("#gx"),A=T.querySelector("nav"),x=T.querySelector(".pag"),S=wn("#ar3"),P=T.querySelector(".n1"),w=P.querySelector("canvas"),D=Math.max(a,o*ro),O=D/ro,L=l?a:a*.94,U=l?12:Math.max(12,L/100),B=(he,we)=>T.style.setProperty(he,we);T.classList.toggle("mb",l),B("--gf",U+"px"),B("--gc",L+"px"),B("--gh",O+"px"),B("--hb",Math.max(0,(O-o)/2)+"px"),B("--gl",l?L*.5+"px":Math.min(L*.22,o*.37)+"px"),T.style.width=D+"px",T.style.height=O+"px",M.f||(M.f=Qa($a.FACH),T.querySelector(".fo").append(M.f.el)),M.f.enq(D,O,1),s||=om(S,{movel:Je,aoPronto:()=>{r=true}}),s.mede(a,o),e?.mede(a,o,D,O);let G=P.offsetTop+P.offsetParent.offsetTop*(P.offsetParent===x?0:1),R=P.offsetHeight,z=P.offsetWidth,H=P.offsetLeft+(P.offsetParent===x?0:P.offsetParent.offsetLeft),I=P.querySelector("em"),q=Math.min(G+(o-O)/2-(o-R)/2-U*2.4,x.scrollHeight-O),Z=(o-O)/2,te={x:H+(a-D)/2,y:G-q+Z,w:z,h:R},F=T.querySelector(".hx em"),j=T.querySelector(".hx"),ce=gsap.timeline({paused:true,defaults:{ease:l_}}).to(y,{m:1,duration:1.15},0).to(y,{a:1,duration:2.3},.5).to(y,{c:1,duration:2.9,ease:"sine.inOut"},.4).to(y,{z:1,duration:2.2},3.1).to(y,{y:1,duration:2.2,ease:"sine.inOut"},h+.1).to(y,{q:1,duration:.5,ease:"sine.inOut"},m+.02).to(y,{e:1,duration:1.35},8.1).to(y,{t:f,duration:v-9,ease:"sine.inOut"},9).to(y,{t:d,duration:p,ease:"sine.inOut"},v).to(y,{f:1,duration:1.9,ease:"none"},v+p+.7),_e=l?0:Math.max(206,Math.min(326,o*.34)),se=[{l:h,x:l||c?"Touchez ici":"Cliquez ici",p:()=>{let he=F.offsetParent===j?j:T.querySelector(".he");return[j.offsetLeft+(he===j?F.offsetLeft:0)+(a-D)/2+F.offsetWidth/2,j.offsetTop+(he===j?F.offsetTop:0)+Z+F.offsetHeight/2,F.offsetWidth,F.offsetHeight]}},{l:m,x:l||c?"Touchez ici":"Cliquez ici",p:()=>[te.x+I.offsetLeft+I.offsetWidth/2,te.y+I.offsetTop+I.offsetHeight/2,I.offsetWidth,I.offsetHeight]},{l:v,x:l||c?"Touchez votre place":"Cliquez sur votre place",p:()=>l?[a*.885,o*.43]:[a*.822,(o-_e)*.685]}];return g=()=>y.t,{id:"c-arena",nome:"GRIDX Arena",dur:v+p+2.8,pontos:se,tl:ce,pinta:(he,we)=>{let ue=y.e>=1,Ie=y.z>=1;if(wn("#mac").style.visibility=Ie?"hidden":"inherit",T.style.visibility=ue||y.a<.3||!e&&!Ie?"hidden":"inherit",Ie&&e&&_.tiraMac(),!Ie&&e){let Le=e.pinta(y);Ka(T,D,O,Le),Je?T.style.opacity=$s((y.a-.32)/.5):T.style.filter=y.a<1?`brightness(${$s((y.a-.32)/.5)})`:"none",T.style.clipPath=nm(D,O,$s((y.z-.72)/.28))}else Ie&&(T.style.opacity="",T.style.filter=T.style.clipPath="none",T.style.transform=`translate(${(a-D)/2}px,${Z}px)`);x.style.transform=`translate3d(0,${-y.y*q}px,0)`;{let Le=A.style,De=1-$s((y.z-.72)/.28),qe=tm*D*De+Math.max(0,-Z)*y.z;Math.abs(qe-(A.d??-1))>.2&&(A.d=qe,Le.paddingTop=qe+"px",Le.height=`calc(4.2em + ${qe}px)`)}if(F.style.transform=`scale(${1+lm(he,h,we)*.085})`,I.style.transform=`scale(${1+lm(he,m,we)*.085})`,S.style.visibility=y.q>0?"inherit":"hidden",y.q>0){S.style.opacity=$s((y.q-.35)/.65);let Le=y.e;S.style.clipPath=ue?"none":`inset(${ao(te.y,0,Le)}px ${ao(a-te.x-te.w,0,Le)}px ${ao(o-te.y-te.h,0,Le)}px ${ao(te.x,0,Le)}px round ${3*(1-Le)}px)`,s.pinta(i??y.t)}wn("#top").classList.toggle("some",y.z>.35),s.viva(he>7.2&&he<v+p+2),wn("#fb").classList.toggle("on",y.f>.9||a>1e3&&i===null&&y.t>29.3);let He=$s(y.f),ne=wn("#tel1"),de=Math.min(o*.74,a*1.45,l?o-176:o),re=l?(o-88)/2:o/2,xe=de*.487,pe=y.t>27.4?2:y.t>20.8?1:0;wn("#pas").style.opacity=oo((y.t-f)/1.2)*(1-oo(y.f*3)),[...wn("#pas").children].forEach((Le,De)=>Le.classList.toggle("ok",De<=pe)),y.f>0&&(S.style.opacity=1-$s(y.f*1.5)*.94),ne.style.visibility=y.f>0?"inherit":"hidden",ne.style.width=xe+"px",ne.style.height=de+"px",ne.style.transform=`translate(${a/2-xe/2}px,${re-de/2+(1-He)*o*.95}px)`,ne.firstElementChild.style.transform=`translateY(${-(1-He)*o*.95}px) scale(${ao(1.18,1,He)})`,ne.firstElementChild.style.opacity=oo(y.f*5),wn("#tfi").style.opacity=oo((y.f-.8)*5)},vivo(he,we,ue,Ie){if(window.MOTOR&&he<5.8+0&&Ie%2&&M.f.pinta(we+2,Ie%4>>1),window.MOTOR&&he>5.6&&he<9.4&&Ie%2){let He=w.getContext("2d");He.setTransform(900/1080,0,0,900/1080,0,0),NOSI.pinta(He,"nq",(we+5)%NOSI.T)}}}}let _={cap:null,get pronto(){return!!e&&e.pronto!==false||t},get semMac(){return t},set semMac(y){t=y},get pontos(){return _.cap.pontos},tempo:(y,T)=>Math.max(.1,T-y),mede(y,T,A){a=y,o=T,l=A,_.cap?.tl.kill(),_.cap=M(),e&&_.medeMac()},medeMac(){let y=Math.max(a,o*ro);e.mede(a,o,y,y/ro)},poeMac(){if(e||t)return;let y=document.createElement(Je?"div":"canvas");y.id="mac",y.setAttribute("aria-hidden","true"),wn("#mac").replaceWith(y),y.addEventListener("webglcontextlost",()=>{y.width&&(t=true,e=null)});try{e=im(y),_.medeMac()}catch{e=null,t=true}},tiraMac(){if(!e)return;let y=e,T=document.createElement("canvas");e=null,T.id="mac",T.width=T.height=0,wn("#mac").before(T),y.larga()},pede(){s.sequencia(),!(_.f||Je)&&(_.f=1,setTimeout(()=>_.f&&s.cena(),1500))},salta(){return i=_.cap.tl.time()>v?g():null,v+p+.7},solta(){i=null},get tresD(){return!!s?.pronta},vai:(...y)=>s.vai(...y),get retoma(){return v+p*Math.acos(1-2*(24.7-f)/(d-f))/Math.PI},pinta(y,T,A,x){_.d=false;let S=_.cap;S.tl.time(y),S.pinta(y,T),S.vivo(y,T,A,x)},dorme(y){s?.viva(false),wn("#top").classList.remove("some"),y&&!_.d&&(_.d=true,_.f=0,_.tiraMac(),s?.dorme()),y||(_.d=false)},larga(){s?.viva(false),s?.larga()}};return _}var lm=(n,e,t)=>{if(Math.abs(n-e)>.01)return 0;let i=t%1.7/1.7;return i<.62?Math.sin(i/.62*Math.PI)**2:0};var Hh=[1e3,3e3],hm=n=>new Promise(e=>setTimeout(e,n)),um=new WeakMap,dm=()=>document.addEventListener("error",async n=>{let e=n.target,t=um.get(e)||0;!(e instanceof HTMLImageElement)||t>=Hh.length||(um.set(e,t+1),await hm(Hh[t]),e.src=e.src)},true),fm=async n=>{for(let e of Hh)try{return await n.decode(),n}catch{await hm(e),n.src=n.src}return await n.decode(),n};var pm='<section id="c-arena" class="arena-filme" aria-label="Film : réserver une loge dans la GRIDX Arena"><div class="arena-filme__quadro"><video class="arena-filme__video" data-src="film/arena.mp4" poster="film/arena.webp" muted playsinline preload="none"></video><button type="button" class="arena-filme__pausa" aria-label="Lecture"><svg viewBox="0 0 48 48" aria-hidden="true"><circle class="arena-filme__trilho" cx="24" cy="24" r="21"/><circle class="arena-filme__anel" cx="24" cy="24" r="21" pathLength="1"/><path class="arena-filme__icone-pausa" d="M19.5 17.5v13M28.5 17.5v13"/><path class="arena-filme__icone-rever" d="M31.5 20.5a8.5 8.5 0 1 0 1 4M32 15v6h-6"/><path class="arena-filme__icone-play" d="M20 16l13 8-13 8z"/></svg></button></div><p class="arena-filme__legenda">Cette visite peut devenir entièrement interactive, en 3D temps réel.</p></section>';function mm(n,e){let t=h=>n.querySelector(".arena-filme__"+h),i=t("quadro"),s=t("video"),r=t("pausa"),a=t("anel"),o=false,l=!e,c=()=>{n.classList.toggle("is-parado",!l),n.classList.toggle("is-bloqueado",!l&&s.currentTime<.1),n.classList.toggle("is-fim",s.ended),r.setAttribute("aria-label",s.ended?"Revoir la visite":l?"Pause":"Lecture")},d=()=>{s.src&&o&&l&&!s.ended?s.play().catch(h=>{h.name==="NotAllowedError"&&(l=false,c())}):s.pause(),c()};r.onclick=()=>{s.ended?(s.currentTime=0,l=true):l=!l,d()};for(let h of["ended","playing","seeked"])s.addEventListener(h,c);s.addEventListener("timeupdate",()=>{a.style.strokeDashoffset=1-s.currentTime/s.duration});let f=new IntersectionObserver(h=>{h.at(-1).isIntersecting&&(f.disconnect(),s.muted=true,s.preload="auto",s.src=s.dataset.src,d())},{rootMargin:"120% 0px"});f.observe(i),new IntersectionObserver(h=>{o=h.at(-1).intersectionRatio>=.5,d()},{threshold:[0,.5,1]}).observe(i),c()}var Vh={tel:[[[.16073770491803277,.19833333333333333],[.46775956284153003,.20437158469945355],[.46775956284153003,.8508743169398908],[.16150273224043715,.8602049180327869]],[[.5391803278688525,.20154371584699454],[.8370218579234974,.1937431693989071],[.8370218579234974,.857431693989071],[.5359562841530054,.8462704918032787]]],mac:[[.06597990919356783,.30297681993975634],[.7593615285835786,.2962827345371288],[.7839894470527351,.7394386597575273],[.07743521515568269,.7633955267942955]],macH:1.278688524590164};var u_=n=>Math.max(0,Math.min(1,n)),gm=n=>(n=u_(n),n*n*n*(n*(n*6-15)+10));var xm=n=>{let e=new Image;return e.decoding="async",e.alt="",e.src=`img/leve/${n}.webp`,e.style.cssText="position:absolute;left:0;top:0;max-width:none",e},vm=(n,e)=>{n.style.cssText="position:absolute;inset:0";let t=1,i=0,s=0;return{mede(r,a){t=Math.min(r,a/e),i=(r-t)/2,s=(a-t*e)/2;for(let o of n.querySelectorAll("img"))o.style.width=t+"px"},get w(){return t},get x(){return i},get y(){return s}}},zc=n=>()=>{n.querySelectorAll("canvas").forEach(e=>{e.width=e.height=0}),n.remove()},ym=(n,e,t)=>{let i=xm(e),s=vm(n,t);return n.append(i),{mede:s.mede,larga:zc(n),pinta(r,a){let o=a?1:gm(r/1.6),l=a?0:o;i.style.opacity=o,i.style.transform=`translate3d(${s.x}px,${s.y+(1-o)*34+Math.sin(r*.8)*3*l}px,0) rotate(${(1-o)*-3+Math.sin(r*.55)*.7*l}deg)`}}},h_='<svg viewBox="0 0 40 56" style="position:absolute;left:50%;bottom:-13%;width:25%;transform:translateX(-50%)" aria-hidden="true"><defs><linearGradient id="mt" x2="1"><stop stop-color="#8f9094"/><stop offset=".35" stop-color="#f1f1f3"/><stop offset="1" stop-color="#9b9ca1"/></linearGradient></defs><rect x="13" y="16" width="14" height="38" rx="4" fill="url(#mt)"/><rect y="2" width="40" height="19" rx="4" fill="url(#mt)"/></svg>',Mm=(n,[e,t],i,s,r)=>{let a=document.createElement("button"),o=new Image(i,s);return a.type="button",a.setAttribute("aria-label",`Agrandir : ${t}`),a.style.cssText="position:absolute;padding:0;border:0;background:none;pointer-events:auto;cursor:zoom-in;transition:opacity .8s ease-in-out;opacity:0",o.alt=t,o.decoding="async",o.src=`img/leve/${e}.webp`,o.style.cssText="display:block;width:100%;height:auto;box-shadow:10px 16px 26px #0003",a.append(o),n.append(a),o.decode().catch(()=>0).then(()=>{a.style.opacity=1}),a.onclick=l=>{l.stopPropagation(),r(o.src,t,o.getBoundingClientRect())},a},_m=1.98,Sm=1.18,Gh=(n,e,t,i,s)=>{n.style.cssText="position:absolute;inset:0;overflow:hidden";let r=e.map(a=>{let o=document.createElement("i");return o.style.cssText=`position:absolute;top:0;background:url(img/leve/${t}.webp) 0 100%/100% auto`,o.innerHTML=h_,n.append(o),[o]});return r.map((a,o)=>[a,o]).reverse().forEach(([a,o])=>{a[1]=Mm(n,e[o],864,Math.round(864*i),s),a[1].firstElementChild.style.borderRadius="7px"}),r.forEach(a=>a[0].style.zIndex=0),{larga:zc(n),passo(){},mede(a){let o=a*.44,l=[.17,.27];r.forEach(([c,d],f)=>{let h=f%2,u=a*(h?.52:.04),m=a*l[h]+(f>1?o*i+a*.19:0);d.style.left=u+"px",d.style.top=m+"px",d.style.width=o+"px",c.style.left=u+o*.42+"px",c.style.width=o*.16+"px",c.style.height=m-o*.02+"px",c.style.zIndex=f>1?0:2,d.style.zIndex=(f>1,1),c.lastElementChild.style.width=o*.2+"px",c.lastElementChild.style.bottom=-o*.13+"px"})}}},bm=(n,e,t)=>{n.style.cssText="position:absolute;inset:0";let i=e.map(s=>Mm(n,s,1500,750,t));return{larga:zc(n),pinta(){},mede(s){i.forEach((r,a)=>{r.style.left=s*.06+"px",r.style.width=s*.88+"px",r.style.top=s*(.06+a*.49)+"px"})}}},Am=n=>{let e=Vh.tel.map(()=>{let s=document.createElement("canvas");s.width=360,s.height=780,s.style.borderRadius="56px",n.append(s);let r=s.getContext("2d");return r.scale(.6666666666666666,.6666666666666666),{c:r,t:{}}}),t=xm("tel"),i=vm(n,1.06);return n.append(t),{fones:e,larga:zc(n),mede(s,r){i.mede(s,r),t.style.transform=`translate(${i.x}px,${i.y}px)`,e.forEach((a,o)=>Ka(a.c.canvas,360,780,Vh.tel[o].map(([l,c])=>[i.x+l*i.w,i.y+c*i.w])))},pinta(s,r){let a=r?1:gm(s/1.4);n.style.opacity=a,n.style.transform=`translate3d(0,${(1-a)*30}px,0)`}}};var Wh={911:{cap:"c-gal",nome:"The Shape of Speed",heroi:0,lado:0,P:[{k:"g-fa",onde:"En façade",n:"Écran d’angle",m:"1920 × 1320 px",s:"Boucle animée, 23 s",f:"g-fa",tipo:"sitio",de:"FACH9",seg:10,abre:1,alt:"L’animation 911 sur l’écran d’angle de la façade GRIDX"},{k:"g-ex",onde:"En façade",n:"Écran extérieur",m:"1080 × 1920 px",s:"Boucle animée, 23 s",f:"g-ex",tipo:"sitio",de:"EXT9",seg:9,alt:"L’animation 911 sur l’écran vertical extérieur"},{k:"g-mu",onde:"Dans GRIDX",n:"Écrans verticaux",m:"1080 × 1920 px",s:"Quatre boucles animées",f:"g-mu",tipo:"sitio",de:"MURO",seg:10,pan:[.13,.62],alt:"Quatre écrans animés de l’exposition 911 dans la galerie GRIDX"},{k:"g-le",onde:"Dans GRIDX",n:"Écran intérieur",m:"2160 × 1080 px",s:"Boucle animée, 22 s",f:"g-le",tipo:"sitio",de:"LED9",seg:9,abre:1,pan:[.4,.52],alt:"La chronologie des 911, de 1963 à 2018, sur le grand écran intérieur"},{k:"g-an",onde:"Dans GRIDX",n:"Bannières et mobile",m:"1000 × 3000 mm",s:"Toile polyester, 210 g/m²",f:"g-an",tipo:"foto",im:"clara911",y:[.17,.1],alt:"Suspensions de l’exposition 911 sous la verrière de GRIDX"},{k:"g-ga",onde:"Dans GRIDX",n:"Mur imprimé",m:"12,40 × 2,55 m",s:"Vinyle adhésif mat",f:"g-ga",tipo:"foto",im:"mur911",y:[.4,.46],pan:[.2,.82],alt:"Mur imprimé et panneau sur pied de l’exposition 911"},{k:"g-ph",onde:"Sur les réseaux",n:"Publications et reels",m:"1080 × 1920 px",s:"Boucles animées",f:"g-mu",tipo:"palco",q:"tel",seg:9,alt:"Deux téléphones avec les publications animées de l’exposition 911"},{k:"g-co",onde:"Dans les mains",n:"Invitation-billet",m:"210 × 105 mm",s:"Non couché, 350 g/m²",f:"g-co",tipo:"palco",q:"bi9",seg:12,alt:"L’invitation 911 : le recto, le verso, puis la souche qui se détache"},{k:"g-af",onde:"Dans les mains",n:"Affiches",m:"500 × 700 mm",s:"Couché mat, 200 g/m²",f:"g-af",tipo:"plano",im:["pecas/g_ah","aff911"],alt:"Les deux affiches de l’exposition 911"},{k:"g-ac",onde:"Dans les mains",n:"Badges",m:"90 × 135 mm",s:"Carte PVC mate, 0,76 mm",f:"g-ac",tipo:"plano",im:["pecas/g_b_corea","badge911","pecas/g_b_verso"],alt:"Badges de l’exposition, deux rectos et un verso"}]},nosi:{cap:"c-nosi",nome:"NOSI, Sunset Sessions",heroi:10,lado:1,P:[{k:"n-cr",onde:"Dans les mains",n:"Badges et tours de cou",m:"90 × 130 mm",s:"Carte PVC mate",f:"n2",tipo:"palco",q:"cr",seg:10,alt:"Trois badges NOSI suspendus à leur lanyard : VIP, artiste et équipe"},{k:"n-pu",onde:"Dans les mains",n:"Bracelets",m:"250 × 25 mm",s:"Tyvek, 75 g/m²",f:"n-pu",tipo:"palco",q:"pul",seg:8,alt:"Les bracelets VIP et public s’enroulent et tournent"},{k:"n-ti",onde:"Dans les mains",n:"Billet mobile",m:"1080 × 1920 px",s:"Code à scanner",f:"n-ti",tipo:"plano",im:["ticket"],alt:"Billet numérique NOSI"},{k:"n-af",onde:"Dans les mains",n:"Affiches",m:"700 × 500 mm",s:"Couché mat, 200 g/m²",f:"n-af",tipo:"plano",im:["affh","pecas/n_av"],alt:"Les deux affiches NOSI"},{k:"n-ph",onde:"Sur les réseaux",n:"Publications et reels",m:"1080 × 1920 px",s:"Boucles animées",f:"n-ph",tipo:"palco",q:"tel",seg:9,alt:"Deux téléphones avec les publications animées de NOSI"},{k:"n-le",onde:"Dans GRIDX",n:"Écran intérieur",m:"2160 × 1080 px",s:"Boucle animée",f:"n7",tipo:"sitio",de:"LED",seg:10,abre:1,pan:[.4,.52],alt:"L’animation NOSI sur le grand écran intérieur"},{k:"n-an",onde:"Dans GRIDX",n:"Bannières",m:"1000 × 3000 mm",s:"Toile polyester, 210 g/m²",f:"n4",tipo:"foto",im:"galeria",y:[.1,.2],pan:[.25,.62],alt:"Bannières NOSI suspendues dans la galerie GRIDX"},{k:"n-li",onde:"Dans GRIDX",n:"Ascenseurs",m:"1080 × 1920 px",s:"Boucles animées",f:"n7",tipo:"sitio",de:"LIFT",seg:9,pan:[.22,.74],alt:"L’animation NOSI sur les écrans des ascenseurs"},{k:"n-mu",onde:"Dans GRIDX",n:"Mur imprimé",m:"12,40 × 2,55 m",s:"Vinyle adhésif mat",f:"n5",tipo:"foto",im:"mur",y:[.4,.46],pan:[.22,.8],alt:"Mur imprimé NOSI et panneau sur pied"},{k:"n-mx",onde:"Dans GRIDX",n:"Mur des losanges",m:"Deux losanges",s:"Vinyle adhésif mat",f:"n5",tipo:"foto",im:"murx",y:[.3,.4],pan:[.3,.7],alt:"NOSI imprimé dans les deux losanges du mur bleu de GRIDX"},{k:"n-fa",onde:"En façade",n:"Écran d’angle",m:"1920 × 1320 px",s:"Boucle animée",f:"n7",tipo:"sitio",de:"FACH",seg:10,abre:1,alt:"L’animation NOSI sur l’écran d’angle de la façade GRIDX"}]}};var Ln=(n,e,t,i,s,r,a)=>({L:[["Format",n],["Support",e],["Impression",t],["Finition",i],["Tirage proposé",s],["Calcul",r],["Pourquoi",a]],n:"Papier, impression et tirage sont proposés. Rien n’a été produit."}),ti=(n,e,t,i="Format du fichier animé.")=>({L:[["Format",n],["Durée",e+", en boucle, sans son"],["Couleur","RVB"],["Fichier","Une version par format, recomposée"],["Pourquoi",t]],n:i}),qh="Film PVC polymère mat, 70 µm",kc="Toile polyester 210 g/m², ignifugée M1",f_={mag:Ln("210 × 280 mm, 20 pages","Couché mat, 150 g/m². Couverture 250 g/m²","Offset, quadri recto verso","Piqué à cheval, deux agrafes. Couverture pelliculée mate","3 000 exemplaires","22 enseignes × 100, plus 800 pour l’accueil et l’hôtel (hypothèse)","L’offset garde la finesse des photos et la même couleur du premier au dernier exemplaire."),"g-fa":ti("1920 × 1320 px, deux faces","23 s","Se lit depuis la route : peu de mots, gestes lents."),"g-ex":ti("1080 × 1920 px","23 s","Le format vertical suit le visiteur qui marche vers l’entrée."),"g-le":ti("2160 × 1080 px","22 s","Une 911 par année passe derrière les trois losanges, de 1963 à 2018, puis viennent le titre et les dates."),"g-pk":ti("1080 × 1920 px","24,4 s","On arrive en voiture : la coupe d’une 911 accueille celle du visiteur."),"n-pk":ti("1080 × 1920 px","18 s","Le soleil s’ouvre sur la scène : la soirée commence dès le parking."),"n-cl":Ln("Mobile 2800 × 2000 mm et 2 × 1000 × 3000 mm",kc+". Mobile en carton alvéolaire, 16 mm","Sublimation. Mobile en UV à plat, recto verso","Jonc alu haut et bas, câbles acier au plafond","1 mobile et 2 bannières","Une pièce par point d’accroche sous la verrière","Le soleil flotte entre les deux losanges : c’est l’affiche, en volume."),"g-mu":ti("4 × 1080 × 1920 px","23 s","Quatre écrans lus en marchant : une année par écran, puis les dates."),"g-ph":ti("1080 × 1920 px","24,4 et 23 s","À gauche, l’animation du grand écran du parking. À droite, le mouvement de la façade, recadré pour le téléphone.","Publications proposées pour le compte de GRIDX."),"g-co":Ln("210 × 105 mm","Non couché blanc, 350 g/m²","Numérique, quadri recto verso, numéro du billet","Souche perforée. En option, logo marqué à l’argent à chaud","350 exemplaires","300 invités au vernissage (hypothèse), plus 50 de réserve","Sous 500 exemplaires, le numérique évite les plaques. Le non couché se sent en main."),"g-af":Ln("500 × 700 et 700 × 500 mm","Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir","80 exemplaires, 40 par format","20 emplacements × 2 formats × 2 poses en 13 semaines (hypothèse)","Le mat évite les reflets, et l’affiche est changée à mi-parcours."),"g-ac":Ln("90 × 135 mm","Carte PVC mate, 0,76 mm. Ruban polyester","Numérique, données variables, recto verso","Coins arrondis, fente oblongue, mousqueton métal","40 exemplaires","25 personnes d’équipe et 10 partenaires (hypothèse), plus 5 de réserve","Chaque nom change : le numérique le permet sans frais de plaque."),"g-an":Ln("2 × 1000 × 3000 mm et mobile 3000 × 2400 mm",kc+". Mobile en carton alvéolaire, 16 mm","Sublimation. Mobile en UV à plat, recto verso","Jonc alu haut et bas, câbles acier au plafond","2 bannières et 1 mobile","Une pièce par point d’accroche sous la verrière","Le textile tombe droit et ne brille pas. Le carton reste léger au-dessus du public."),"g-su":Ln("4 × 1000 × 1700 mm",kc,"Sublimation, quadri","Jonc alu haut et bas, câbles acier au plafond","4 pièces","Une par année, 1963, 1993 et 2018, plus une pour les dates","La galerie devient une chronologie que l’on traverse en marchant."),"g-ga":Ln("12,40 × 2,55 m et 2,67 × 2,55 m",qh,"Latex, quadri, en lés de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose pour les 13 semaines","Le film reste stable et la lamination protège du passage. Cotes estimées d’après photo."),"n-fa":ti("1920 × 1320 px, deux faces","18 s","Le soleil tourne l’angle du bâtiment : on le suit depuis la route."),"n-le":ti("2160 × 1080 px","18 s","Le format large donne de la place au coucher du soleil."),"n-mi":ti("4 × 1080 × 1920 px","15,6 s","Le soleil saute d’un écran à l’autre : quatre écrans, un seul mouvement."),"n-li":ti("1080 × 1920 px","18 s","Une boucle courte, le temps d’attendre l’ascenseur."),"n-ph":ti("1080 × 1920 et 1080 × 1350 px","18 s","Le même soleil que sur la façade, recadré pour le téléphone.","Publications proposées pour le compte de GRIDX."),"n-cr":Ln("90 × 130 mm, ruban 900 × 20 mm","Carte PVC mate, 0,76 mm. Ruban polyester satin","Numérique, données variables. Ruban en sublimation","Mousqueton métal et fermoir de sécurité","190 exemplaires, quatre accès","58 VIP, 12 artistes, 60 équipe, 40 invités et 20 de réserve (hypothèse)","La couleur du bandeau dit l’accès de loin, avant le nom."),"n-pu":Ln("250 × 25 mm","Tyvek, 75 g/m²","Numérique, quadri, numérotation continue","Fermeture adhésive inviolable, prédécoupée","3 800 exemplaires, dont 80 VIP","3 600 entrées, dont 58 VIP (hypothèse), plus 5 % de réserve environ","Résiste à l’eau et se détruit si on l’enlève : un bracelet, une personne."),"n-ti":{L:[["Format","1080 × 1920 px"],["Support","Écran de téléphone"],["Couleur","RVB, fond sombre"],["Tirage proposé","Aucun : 3 600 billets numériques"],["Calcul","Un billet par entrée (hypothèse)"],["Pourquoi","Rien à imprimer : le papier reste pour ce que l’on garde."]],n:"Code factice, non valable pour l’accès."},"n-af":Ln("700 × 500 et 500 × 700 mm","Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir","120 exemplaires, 60 par format","30 emplacements × 2 formats, plus une série de réserve (hypothèse)","Court tirage : le numérique évite la gravure des plaques."),"n-an":Ln("950 × 1700 et 1000 × 3000 mm",kc,"Sublimation, quadri","Jonc alu haut et bas, câbles acier au plafond","3 pièces","Une par visuel, une par point d’accroche","Le textile est léger, tombe droit et ne brille pas sous les projecteurs."),"n-mu":Ln("12,40 × 2,55 m et 2,67 × 2,55 m",qh,"Latex, quadri, en lés de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose, retirée après la soirée","Le film se pose et se retire sans abîmer le mur. Cotes estimées d’après photo."),"n-mx":Ln("Deux losanges, à la mesure du mur",qh+", découpé à la forme","Latex, quadri","Lamination mate, pose à sec","1 pose","Un seul mur équipé de cette forme","La forme du X existe déjà sur le mur : l’affiche l’habite.")},Hc=(n,e)=>{let t=f_[e]||{L:[["Format",n.m],["Support",n.s]],n:""};return`<button type="button" class="ma" aria-expanded="false" aria-label="Infos techniques, ${n.n}"><span>Infos techniques</span><i></i></button><div class="fi" inert role="group" aria-label="Infos techniques, ${n.n}"><p class="ft">${n.n}<button type="button" class="fx" aria-label="Fermer"></button></p><dl>${[...n.onde?[["Emplacement",n.onde]]:[],...t.L].map(([i,s])=>`<div><dt>${i}</dt><dd>${s}</dd></div>`).join("")}</dl>${t.n?`<p class="fn">${t.n}</p>`:""}</div>`};var Tm=()=>"data:image/webp;base64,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";var mt=(n,e="",t="")=>`<path class="${e}" d="${n}" ${t}/>`,Wn=(n,e,t,i="",s="")=>`<circle class="${i}" cx="${n}" cy="${e}" r="${t}" ${s}/>`,p_="M4 21 15.5 12.4V30.4L4 39Z",m_="M18.2 18 29.8 9.3V31.3L18.2 40Z",g_="M32.5 12.4 44 21V39L32.5 30.4Z",Gc=[["Exposition",mt(p_,"sobe")+mt(m_,"desce")+mt(g_,"sobe d2")],["Visite guidée",mt("M6 41H20V27H34V13","traco")+Wn(6,41,2.4,"cheio")+mt("M34 5 42 11V17L34 23 26 17V11Z","pulsa")+Wn(6,41,2.6,"cheio anda")],["Dates",mt("M6 10H42V42H6ZM6 19H42M15 5V13M33 5V13")+mt("M10 26.5 16 22V30.5L10 35Z","cheio dia")+Wn(24,28,.8,"cheio")+Wn(35,28,.8,"cheio")+Wn(24,36,.8,"cheio")+Wn(35,36,.8,"cheio")],["Horaires",Wn(24,24,19)+mt("M24 24V11","gira")+mt("M24 24V16","gira lento")+Wn(24,24,1.4,"cheio")+mt("M24 5V8M43 24H40M24 43V40M5 24H8")],["Lieu",`<g class="poisa">${mt("M24 37 11 21.5V13L24 4 37 13V21.5Z")}${mt("M20 17 28 11V18L20 24Z","cheio")}</g>`+mt("M13 39.5 5 43.5H43L35 39.5")],["Invitation",mt("M4 13H31V36H4Z")+mt("M9 29V24L15 19.5V24.5ZM17 29H26","")+`<g class="solta">${mt("M34 13H44V36H34Z")}${mt("M37 20H41M37 24H41")}</g>`],["Photographie",`<g class="aperta">${mt("M4 15V7H12M36 7H44V15M44 33V41H36M12 41H4V33")}</g>`+Wn(24,24,9)+mt("M20 25.5V20.5L28 15.8V27.5L20 32Z","cheio obt",'transform="translate(0 0)"')],["La 911",mt("M10 32.5H5C3.4 32.5 3.2 30 3.5 27.6 4 24.4 7 23.6 10.5 22.4 15 18.4 19.6 15.6 25 15.6 30.4 15.6 33.4 18.6 36.6 22 41 22.7 44.6 24.4 44.8 28.6 44.9 31 44.4 32.5 42.6 32.5H40.4M18.6 32.5H31.6","desenha",'pathLength="1"')+`<g class="roda">${Wn(14.3,32.5,4.2)}${mt("M14.3 28.3V36.7M10.1 32.5H18.5")}</g><g class="roda">${Wn(36,32.5,4.2)}${mt("M36 28.3V36.7M31.8 32.5H40.2")}</g>`],["Catalogue",mt("M24 12V41M24 12 5 7V36L24 41 43 36V7Z")+mt("M24 12 43 7V36L24 41","vira")+mt("M10 15 19 17.4M10 21 19 23.4")],["Accessibilité",`<g class="rola">${Wn(20,7,3.4,"cheio")}${mt("M20 14V27H31L36.5 38.5H41M20 19.5H29")}${mt("M15.4 22.6A10.6 10.6 0 1 0 30 36.4","")}</g>`+mt("M5 45H43")]],Vc="url(#so)",lo="url(#es)",xi=(n,e="",t=Vc)=>mt(n,e,`fill="${t}"`),is=(n,e,t,i="",s=Vc)=>Wn(n,e,t,i,`fill="${s}"`),Rs="#17181C",Wc=[["Billet",`<g class="balanca">${xi("M8 11H40A4 4 0 0 1 44 15V20A4 4 0 0 0 44 28V33A4 4 0 0 1 40 37H8A4 4 0 0 1 4 33V28A4 4 0 0 0 4 20V15A4 4 0 0 1 8 11Z")}${mt("M30 14V34","trac",`stroke="${Rs}" stroke-width="2" stroke-dasharray="2.5 3" fill="none"`)}${is(17,24,6,"pulsa",Rs)}</g>`],["Bracelet",`<g class="balanca">${mt("M24 11C34 11 43 15 43 21V29C43 35 34 39 24 39S5 35 5 29V21C5 15 14 11 24 11Z","",`fill="${Vc}"`)}<ellipse cx="24" cy="20" rx="14.5" ry="5.2" fill="${Rs}"/>${is(24,32,3.6,"pulsa",Rs)}</g>`],["Scène",xi("M4 9 13 15V25L4 31Z","abreE")+xi("M44 9 35 15V25L44 31Z","abreD")+is(24,20,8.5,"pulsa",lo)+xi("M5 36H43A2 2 0 0 1 45 38V40A2 2 0 0 1 43 42H5A2 2 0 0 1 3 40V38A2 2 0 0 1 5 36Z")],["DJ",`<g class="gira">${is(21,25,18)}${mt("M21 12A13 13 0 0 1 34 25","",`fill="none" stroke="${Rs}" stroke-width="2.2" stroke-linecap="round"`)}${is(21,25,5,"",Rs)}</g>`+mt("M42 6V22L33 30","braco",'fill="none" stroke="#FFD9A8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"')],["Coucher du soleil",`<g clip-path="url(#hz)">${is(24,24,14,"poe",lo)}</g>`+xi("M5 32H43A2 2 0 0 1 43 36H5A2 2 0 0 1 5 32Z")+xi("M13 39.5H35A1.7 1.7 0 0 1 35 43H13A1.7 1.7 0 0 1 13 39.5Z","onda")],["Loge VIP",is(24,16,9,"pulsa",lo)+xi("M6 22H14A3 3 0 0 1 17 25V29H31V25A3 3 0 0 1 34 22H42A3 3 0 0 1 45 25V36A3 3 0 0 1 42 39H6A3 3 0 0 1 3 36V25A3 3 0 0 1 6 22Z")+xi("M9 40H14V44H9ZM34 40H39V44H34Z")],["Bar",mt("M10 8H38L34.5 40A3.5 3.5 0 0 1 31 43H17A3.5 3.5 0 0 1 13.5 40Z","",'fill="#FFD9A8" fill-opacity=".28"')+`<g clip-path="url(#cp)">${xi("M0 18Q12 14 24 18T48 18 72 18V48H0Z","liq")}</g>`+is(37,9,7,"balanca",lo)],["Horaires",is(24,24,20)+mt("M24 24V10","gira",`stroke="${Rs}" stroke-width="3.2" stroke-linecap="round"`)+mt("M24 24V16","gira lento",`stroke="${Rs}" stroke-width="3.2" stroke-linecap="round"`)],["Accès",xi("M7 5H27A3 3 0 0 1 30 8V15H25V10H12V38H25V33H30V40A3 3 0 0 1 27 43H7A3 3 0 0 1 4 40V8A3 3 0 0 1 7 5Z")+xi("M17 21H34V14L45 24 34 34V27H17Z","entra",lo)],["Line-up",[[5,1],[13.5,2],[22,3],[30.5,4],[39,5]].map(([n,e])=>`<rect class="eq e${e}" x="${n}" y="6" width="5.6" height="36" rx="2.8" fill="${Vc}"/>`).join("")]],co=(n,e=true)=>n.map(([t,i],s)=>`<li style="--i:${s}"><svg viewBox="0 0 48 48" ${e?'aria-hidden="true"':`role="img" aria-label="${t}"`}>${i}</svg>${e?`<span>${t}</span>`:""}</li>`).join(""),Xh='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="so" gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="40" y2="46"><stop stop-color="#FFC079"/><stop offset=".5" stop-color="#F58A46"/><stop offset="1" stop-color="#E8433C"/></linearGradient><linearGradient id="es" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="24" y2="38"><stop stop-color="#FFD9A8"/><stop offset="1" stop-color="#F1703F"/></linearGradient><clipPath id="hz"><path d="M0 0H48V30H0Z"/></clipPath><clipPath id="cp"><path d="M12 12H36L33 39A2 2 0 0 1 31 41H17A2 2 0 0 1 15 39Z"/></clipPath></defs></svg>';var Wt=(n,e)=>`${n} × ${e} mm`,vi=(...n)=>["Format","Tirage proposé","Support","Impression","Finition","Pourquoi"].map((e,t)=>[e,n[t]]);var wm=n=>vi("500 × 700 et 700 × 500 mm",n,"Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir vissé au mur","Court tirage : le numérique évite la gravure des plaques. Le mat évite les reflets."),Em=(n,e)=>vi(n,e,"Toile polyester 210 g/m², ignifugée M1","Sublimation, quadri","Fourreaux et jonc alu haut et bas, câbles acier au plafond","Le textile est léger, tombe droit et ne brille pas sous les projecteurs."),Rm=vi("12,40 × 2,55 m et 2,67 × 2,55 m, cotes estimées d’après photo","1 pose par mur","Film PVC polymère mat, 70 µm","Latex, quadri, en lés de 1,30 m","Lamination mate après séchage, raccords de 10 mm","Le polymère reste stable dans le temps et la lamination protège du passage."),Cm=n=>vi("A4 paysage, "+Wt(297,210),n,"PVC expansé blanc, 3 mm","UV à plat, quadri","Lamination mate, glissé dans le trépied noir","Rigide et léger : le panneau se change à la main, sans outil."),qc={id:"911",nome:"The Shape of Speed",sub:"Galleria 610, exposition",G:[["Invitation-billet",5,vi(Wt(210,105),"350 exemplaires","Non couché blanc, 350 g/m²","Numérique, quadri recto verso, numéro du billet","Souche perforée. En option, logo marqué à l’argent à chaud","Sous 500 exemplaires, le numérique évite les plaques. Le non couché se sent en main."),[["g_ir","Recto"],["g_iv","Verso"]]],["Affiches",6,wm("80 exemplaires, 40 par format"),[["g_ah",Wt(700,500)],["g_av",Wt(500,700)]]],["Badges",1,vi(Wt(90,135),"40 exemplaires","Carte PVC mate, 0,76 mm","Numérique, données variables, recto verso","Coins arrondis, fente oblongue pour le tour de cou","Chaque nom change : le numérique le permet sans frais de plaque."),[["g_b_van_woensel","Recto"],["g_b_corea","Recto"],["g_b_endres","Recto"],["g_b_quitin","Recto"],["g_b_rippinger","Recto"],["g_b_sanchez","Recto"],["g_b_poncin","Recto"],["g_b_verso","Verso"]]],["Bannières",0,Em("1000 × 1700 et 1000 × 3000 mm","6 pièces, une par visuel"),[["g_k0",Wt(1e3,1700)],["g_k1",Wt(1e3,1700)],["g_k2",Wt(1e3,1700)],["g_k3",Wt(1e3,1700)],["g_k4",Wt(1e3,3e3)],["g_k5",Wt(1e3,3e3)]]],["Mobile",0,vi(Wt(3e3,2400),"1 pièce","Carton alvéolaire, 16 mm","UV à plat, quadri recto verso","Découpe à la forme, câbles acier au plafond","Rigide et très léger, donc simple à suspendre sous la verrière."),[["g_mo","Trois losanges, "+Wt(3e3,2400)]]],["Murs",4,Rm,[["g_mp","Mur principal, 12,40 × 2,55 m"],["g_ml","Mur latéral, 2,67 × 2,55 m"]]],["Panneau sur pied",1,Cm("4 exemplaires"),[["g_tr",Wt(297,210)]]]],M:[["9:interior","Galerie, 2160 × 1080 px",1],["9:vertical","Entrée, 1080 × 1920 px"],["9:horizontal","Écran large, 1920 × 1080 px",1],["9:quadrado","Publication, 1080 × 1080 px"],["9:mupi1","Écran 1 sur 4",1],["9:mupi2","Écran 2 sur 4"],["9:mupi3","Écran 3 sur 4"],["9:mupi4","Écran 4 sur 4"],["9:quina","Façade d’angle, 1920 × 1320 px",1],["9:tA_quina","Losanges, façade d’angle"],["9:tB_quina","Coupe, façade d’angle"],["9:tA_interior","Losanges, galerie",1],["9:tA_vertical","Losanges, vertical"],["9:tB_interior","Coupe, galerie",1],["9:tB_vertical","Coupe, vertical"],["9:tA_horizontal","Losanges, écran large",1],["9:tB_horizontal","Coupe, écran large"]],MF:[["Pièces","17 boucles, trois scénarios"],["Durée","22 à 24,4 s, sans son"],["Couleur","RVB"],["Principe","Une composition par format, jamais un recadrage"],["Pourquoi","Un écran se lit en passant : gestes lents, peu de mots."]]},Xc={id:"nosi",nome:"NOSI, Sunset Sessions",sub:"GRIDX Arena, événement",G:[["Affiches",2,wm("120 exemplaires, 60 par format"),[["n_ah",Wt(700,500)],["n_av",Wt(500,700)]]],["Billet mobile",0,[["Format","1080 × 1920 px"],["Support","Écran de téléphone"],["Couleur","RVB, fond sombre"],["Usage","Code à scanner à l’entrée"],["Pourquoi","Rien à imprimer : le papier reste pour ce que l’on garde."]],[["n_bi","1080 × 1920 px"]]],["Badges et tours de cou",8,vi("90 × 130 mm et 900 × 20 mm","190 exemplaires, quatre accès","Carte PVC mate, 0,76 mm. Ruban polyester satin","Numérique, données variables. Ruban en sublimation","Mousqueton métal et fermoir de sécurité","La couleur du bandeau dit l’accès de loin, avant le nom."),[["n_c_vip","VIP"],["n_c_artista","Artiste"],["n_c_equipa","Équipe"],["n_c_convidado","Invité"],["n_c_verso","Verso"],["n_la","Tour de cou, "+Wt(900,20)]]],["Bracelets",1,vi(Wt(250,25),"3 800 exemplaires, dont 80 VIP","Tyvek, 75 g/m²","Numérique, quadri, numérotation continue","Fermeture adhésive inviolable, prédécoupée","Résiste à l’eau et se détruit si on l’enlève : un bracelet, une personne."),[["n_pv","VIP"],["n_pp","Public"]]],["Bannières",4,Em("950 × 1700 et 1000 × 3000 mm","3 pièces, une par visuel"),[["n_k0",Wt(950,1700)],["n_k1",Wt(1e3,3e3)],["n_k2",Wt(1e3,3e3)]]],["Murs",5,Rm,[["n_pa","Mur principal, 12,40 × 2,55 m"],["n_pl","Mur latéral, 2,67 × 2,55 m"],["n_px","Mur du X, dans la galerie"]]],["Panneau sur pied",7,Cm("4 exemplaires"),[["n_tr",Wt(297,210)]]],["Mobile",5,vi("Trois formes, "+Wt(2800,2e3),"1 pièce","Carton alvéolaire, 16 mm","UV à plat, quadri recto verso","Découpe à la forme, câbles acier au plafond","Le soleil flotte entre les deux losanges : c’est l’affiche, en volume."),[["n_mo","Losanges et soleil"]]],["Écrans de scène",9,[["Format","Trois écrans, une seule image"],["Couleur","RVB"],["Fichier","Au pixel des écrans de l’Arena"],["Emplacement","Derrière la scène"],["Pourquoi","Le X de GRIDX encadre le DJ, vu du fond de la salle."]],[["n_ef","Visuel d’ouverture"],["n_ex","Losanges, pendant le concert"]]],["GRIDX Arena",2,[["Format","Scène 3D en temps réel"],["Support","Navigateur, ordinateur et téléphone"],["Parcours","Visite guidée, puis libre"],["Interaction","Choix des loges"]],[["n_ar","Vue générale"]],1]],M:[["n:interior","Galerie, 2160 × 1080 px",1],["n:feed","Publication, 1080 × 1350 px"],["v:horizontal","Sur scène, écran large",1],["v:vertical","Sur scène, vertical"],["n:vertical","Entrée, 1080 × 1920 px",1],["m:0","Écran 1 sur 4"],["m:1","Écran 2 sur 4"],["m:2","Écran 3 sur 4"],["m:3","Écran 4 sur 4"],["n:quina","Façade d’angle, 1920 × 1320 px",1],["n:horizontal","Écran large, 1920 × 1080 px"]],MF:[["Pièces","11 boucles, trois scénarios"],["Durée","15,6 à 18 s, sans son"],["Couleur","RVB"],["Principe","Le même soleil, recomposé pour chaque format"],["Pourquoi","Un soleil qui se couche se comprend sans lire."]]},j2=["GRIDX Magazine, numéro 06",8,[...vi("210 × 280 mm, 20 pages","3 000 exemplaires","Couché mat, 150 g/m². Couverture 250 g/m²","Offset, quadri recto verso","Piqué à cheval, deux agrafes. Couverture pelliculée mate","L’offset tient la finesse des photos et la même couleur du premier au dernier exemplaire."),["Typographie","Utile Display et Matter"]]];var uo={g_ah:[992,709],g_av:[750,1050],g_b_corea:[432,648],g_b_endres:[432,648],g_b_poncin:[432,648],g_b_quitin:[432,648],g_b_rippinger:[432,648],g_b_sanchez:[432,648],g_b_van_woensel:[432,648],g_b_verso:[432,648],g_ea:[1e3,688],g_eh:[1e3,563],g_ei:[1e3,500],g_ev:[560,996],g_k0:[560,952],g_k1:[560,952],g_k2:[560,952],g_k3:[560,952],g_k4:[420,1260],g_k5:[420,1260],g_m0:[560,996],g_m1:[560,996],g_m2:[560,996],g_m3:[560,996],g_m4:[560,996],g_m5:[560,996],g_ml:[732,699],g_mo:[1e3,800],g_mp:[1984,408],g_tr:[882,624],n_ah:[1e3,714],n_av:[760,1064],n_bi:[560,996],n_c_artista:[460,664],n_c_convidado:[460,664],n_c_equipa:[460,664],n_c_verso:[460,664],n_c_vip:[460,664],n_eq:[1e3,688],n_k0:[560,996],n_k1:[420,1260],n_k2:[420,1260],n_la:[2e3,44],n_mu:[560,996],n_pa:[2e3,411],n_pl:[760,726],n_pp:[1400,140],n_pv:[1400,140],n_px:[760,1013],n_tr:[882,624],g_ir:[1100,550],g_iv:[1100,550],n_ar:[1100,536],n_mo:[2800,2e3],n_ex:[2200,684],n_ef:[2200,752]};var v_=n=>`img/pecas/${n}.webp`,y_=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),qr=n=>{let[e,t]=n.split(":");return e==="9"?[M911[t].w,M911[t].h]:e==="m"?[1080,1920]:e==="v"?t==="vertical"?[1080,1920]:[1920,1080]:{quina:[1920,1320],interior:[2160,1080],horizontal:[1920,1080],feed:[1080,1350],vertical:[1080,1920]}[t]},Pm=n=>n[1]===":"?qr(n):uo[n],M_=[[qc,Gc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[Xc,Wc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]];function Xr(n,e){let t=n.w,i=n.h,s=Math.min(1.06,n.sobe+n.hov),r=n.fo.length;n.fo.forEach((a,o)=>{let l=Math.max(0,Math.min(1,s*1.35-(r-1-o)*.117)),c=l*l*(3-2*l),d=o-(r-1)/2,f=n.fw[o];a.style.transform=`translate3d(${t*.5-f/2+d*t*(.05+c*.15)}px,${i*(.2+.04*o)-c*i*(.5-Math.abs(d+.5)*.06)}px,0) rotate(${c*(d*6+(e?1:-1)*2)}deg)`}),n.fr.style.transform=`perspective(${t*2.4}px) rotateX(${-s*24}deg)`}var Im=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("");var Lm=(n,e,t,i)=>{let s=[],r=[],a=0;for(let o of n){let l=Pm(o[0])[0]/Pm(o[0])[1];r.length&&(o[0][1]===":"&&e>700?o[2]:a+l>e/t*1.12)&&(s.push([r,a]),r=[],a=0),r.push([o,l]),a+=l}return s.push([r,a]),s.map(([o,l])=>{let c=Math.min(t*1.18,(e-i*(o.length-1))/l);return`<div class="li">${o.map(([[d,f],h])=>`<figure style="width:${(h*c).toFixed(1)}px">${d[1]===":"?`<canvas data-m="${d}" role="img" aria-label="${f}" style="height:${c.toFixed(1)}px"></canvas>`:`<img src="${v_(d)}" loading="lazy" decoding="async" alt="${f}" style="height:${c.toFixed(1)}px" class="${/^g_mo$|^n_mo$|^n_ex$/.test(d)?"nu":""}">`}<figcaption>${f}</figcaption></figure>`).join("")}</div>`}).join("")};function Dm(n,e,t,i){let[s,r]=M_[n];return`<header><p class="g">${s.nome}</p><p>${y_(s)} pièces</p><button type="button" id="dfecha">Fermer</button></header>`+s.G.map(([a,o,l,c])=>`<section><div class="fx ca"><ul class="ics ${s.id}">${co([r[o]],false)}</ul><h2 class="g">${a}</h2><dl>${Im(l)}</dl></div><div class="gx">${Lm(c,e,t,i)}</div></section>`).join("")+`<section><div class="fx ca"><h2 class="g">Pictogrammes</h2><dl><div><dt>Série</dt><dd>${r.length} signes animés</dd></div><div><dt>Fichier</dt><dd>SVG vectoriel, écran et impression</dd></div></dl></div><ul class="ics gde ${s.id}">${co(r)}</ul></section><section class="mo"><div class="fx ca"><h2 class="g">Motion</h2><dl>${Im(s.MF)}</dl></div><div class="gx">${Lm(s.M,e,t,i)}</div></section><p class="nt">Tirages, supports et procédés : propositions de l’auteur. Projet conceptuel.</p>`}var Nm=n=>`${Br}pecas/${n}.webp`,Um=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),__=[[qc,Gc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[Xc,Wc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]],S_="M0 8.5C0 4 3 1 7.5 1H34C38 1 40 2.2 42.5 5L46.5 9.5C48.5 11.7 50.5 13 54 13H92.5C97 13 100 16 100 20.5V72C100 76.5 97 79 92.5 79H7.5C3 79 0 76.5 0 72Z",b_="M0 6.5C0 2.5 2.5 0 6.5 0H40C44 0 46 1.2 48.5 3.7L51 6.2C53.5 8.7 55.5 9.5 59 9.5H93.5C97.5 9.5 100 12 100 16V49.5C100 53.5 97.5 56 93.5 56H6.5C2.5 56 0 53.5 0 49.5Z",Fm=n=>{let[e,t,i,s]=__[n];return(n?"":Xh+`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="pfu" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0126582)" d="${S_}"/></clipPath><clipPath id="pfr" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0178571)" d="${b_}"/></clipPath></svg>`)+`<section class="dz p${e.id}" id="d${n}"><div class="dl"><p class="n">Dossier<b>${e.nome}</b></p><div><h2>Toute la campagne, pièce par pièce.</h2><p>${Um(e)} pièces, de l’invitation aux animations, avec leurs formats, supports et tirages. Ouvrez le dossier, puis touchez une pièce pour la voir en grand.</p></div></div>
  <button type="button" class="pasta" aria-label="Ouvrir le dossier ${e.nome}, ${Um(e)} pièces"><span class="tr"><img src="${Nm(s)}" alt=""></span>${i.map(r=>`<img class="fo" src="${Nm(r)}" alt="" style="aspect-ratio:${uo[r][0]}/${uo[r][1]}">`).join("")}<span class="fr"><span class="vd"></span><b class="g">${e.nome}</b><small>Ouvrir le dossier</small><i class="mais"><svg viewBox="0 0 16 16"><path d="M8 2V14M2 8H14"/></svg></i></span></button><ul class="ics gde ${e.id==="911"?"i911":"nosi"}">${co(t)}</ul></section>`},Om=n=>({e:n.querySelector(".pasta"),fo:[...n.querySelectorAll(".fo")],fr:n.querySelector(".fr"),sobe:0,hov:0,w:1,h:1,fw:[1,1,1,1]});function Bm(n,e){n.sec.style.setProperty("--pw",e+"px"),n.w=e,n.h=e*.79,n.fw=n.fo.map(t=>{let[i,s]=t.style.aspectRatio.split("/").map(Number),r=e*.5*i/s,a=Math.min(1,e*.62/r);return t.style.height=e*.5*a+"px",r*a}),Xr(n,n.i)}var zm=(...n)=>Dm(...n).replaceAll('class="ics 911"','class="ics i911"').replace('class="ics gde 911"','class="ics gde i911"');var mo=Array.from({length:20},(n,e)=>"p"+String(e+1).padStart(2,"0")),Yh={},$m=async(n,e)=>{if(Je){let r=new Image;return r.src=`img/leve/${n}.webp`,fm(r)}let t=new Image,i=Yh[n]&&URL.createObjectURL(Yh[n]);t.src=i||PAGINAS[n],await t.decode();let s=document.createElement("canvas");return s.width=Math.min(e,t.naturalWidth),s.height=Math.round(s.width*t.naturalHeight/t.naturalWidth),s.getContext("2d").drawImage(t,0,0,s.width,s.height),i?URL.revokeObjectURL(i):await new Promise(r=>s.toBlob(a=>{a&&(Yh[n]=a),r()},"image/jpeg",.92)),s},$e=n=>document.querySelector(n),qi=n=>[...document.querySelectorAll(n)],Tt=document.documentElement,ss=$e("#corpo");dm();var rn=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Mn=(n,e,t)=>n+(e-n)*t,En=n=>(n=rn(n),n*n*n*(n*(n*6-15)+10)),We=matchMedia("(prefers-reduced-motion: reduce)").matches,as="power3.inOut",e0=()=>new Promise(n=>(window.requestIdleCallback||(e=>setTimeout(e,30)))(n,{timeout:300})),Cs=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=`js-2f688a33/${Je&&/^(nosi|expo911|mupis|vivo)$/.test(n)?"m-":""}${n}.js`,i.onload=e,i.onerror=t,document.head.append(i)}),t0=[{t:"rev",id:"r1",f:[0,5],zi:9,sitio:"FACH9",leg:["GRIDX Magazine, numéro 06","210 × 280 mm, 20 pages"],nota:["Vingt pages au format 210 × 280 mm, mises en page spécialement pour cette candidature. La grille, les marges, les colonnes, la hiérarchie des titres et le rythme des doubles pages ont été pensés pour ce projet. L’identité est celle de GRIDX&nbsp;; la mise en page est la mienne.","Numéro fictif, projet conceptuel."]},{t:"txt",n:"(01)",s:"Exposition 911",h:"The Shape of Speed",p:"Trois générations de 911, trois losanges, une seule coupe. Elle ouvre une page du magazine, puis elle sort&nbsp;: sur la façade, sous la verrière, dans la main.",o:[["Identité de l’exposition","Logo, grille, couleur"],["Animations","Façade, galerie, parking"],["Signalétique","Mur, bannières, mobile"],["Imprimés","Affiches, invitation, badges"]]},{t:"pcs",q:911,L:[["g-ex","me"],["g-le","me"],["g-pk","gr"],["g-mu","gr"],["g-co","me","claro"],["g-ph","me","claro"],["g-an","gr"],["g-ac","gr","claro"],["g-su","gr"],["g-af","gr","claro"],["g-ga","gr"]]},{t:"dos",i:0},{t:"rev",id:"r2",grelha:1,zi:17,sitio:"FACH",k:"n-fa",leg:["GRIDX Magazine, numéro 06","Pages 18 et 19"]},{t:"txt",n:"(02)",s:"Événement",h:"NOSI, Sunset Sessions",p:"Un DJ luxembourgeois passé des scènes locales à Tomorrowland. Sunset Sessions imagine son retour à la maison : un soleil entre deux losanges, de la page 18 jusqu’au bracelet.",o:[["Identité de l’événement","Affiche, soleil, losanges"],["Animations","Façade, galerie, ascenseurs"],["Signalétique","Bannières, murs imprimés"],["Accès","Billet, badges, bracelets"]]},{t:"pcs",q:"nosi",L:[["n-mi","gr"],["n-cr","me","claro"],["n-ph","me","claro"],["n-an","gr"],["n-ti","me al","claro"],["n-af","me al","claro"],["n-cl","gr"],["n-pu","me pe","claro"],["n-mx","me pe"],["n-mu","gr"],["n-li","me"],["n-le","me"],["n-pk","gr"]]},{t:"dos",i:1},{t:"txt",n:"(03)",s:"GRIDX Arena",h:"Et maintenant, réservez votre&nbsp;place.",p:"La réservation commence sur le site de GRIDX et se termine devant la scène. Suivez le point : il vous emmène jusqu’à votre place, puis au billet.",o:[["Format","Scène 3D en temps réel"],["Réservation","Simulée, prix fictifs"]]},{t:"arena"},{t:"dit",id:"lieu",f:"Une visite. Quelques&nbsp;photos. | Et tout un monde d’idées a&nbsp;pris&nbsp;vie."},{t:"txt",n:"(04)",s:"Profil",perfil:1,h:"David Cruz",p:"Né au Luxembourg, j’ai grandi au Portugal. Après mes études à Lisbonne, je suis revenu en 2021 pour travailler en agence.",o:[["Expérience","PC3 Creative, 2021–2025"],["&nbsp;","Projets indépendants, 2025–2026"],["Formation","Master en design de communication, Lisbonne"],["Repérage","Écrans et espaces intérieurs photographiés sur place"],["Langues","Portugais, français C1, anglais B2"],["Outils","Adobe CC, Figma, Framer, Wix, WordPress"],["IA","ChatGPT, Claude, Higgsfield"]]},{t:"proj",L:[{n:"AITAX13",l:1,s:"Identité visuelle et web design pour l’intelligence fiscale.",p:[["Contexte &amp; défi","AITAX13 utilise l’intelligence artificielle pour aider les multinationales à interpréter leurs données fiscales pays par pays. Ce passage de la donnée brute à une information qui prend sens a guidé l’identité et le site."],["Approche &amp; résultat","Du cyan au bleu profond, le dégradé évoque les couches successives de l’analyse. Dans le logo, la diagonale du X se prolonge jusqu’au 13, placé en indice, comme dans une notation scientifique. Détaché du mot, le X devient un symbole à part entière. Sur le site, le cyan guide la lecture vers les mots clés."]],o:[["Client","AITAX13"],["Rôle","Identité visuelle et web design"],["Discipline","Branding, web design, communication visuelle, motion design"],["Cadre","Projet réel, en agence"]],im:[["aitax_ondes_anim","Logo AITAX13 sur des ondes bleues, animation","2283/1457","aitax_ondes"],["aitax_publications_anim","Publications AITAX13 en mouvement, animation","9/16","aitax_publications.mp4"],["aitax_station_anim","Affichage animé AITAX13 dans une station","1350/1920","aitax_station"],["aitax_site-telephone","Site AITAX13 sur téléphone et ordinateur portable","3/2"],["aitax_affichage-couloir","Affichage AITAX13 dans un couloir","3/2"],["aitax_panneau-facade","Panneau AITAX13 sur une façade","3/2"],["aitax_application","Application AITAX13 sur un appareil","3/2"],["aitax_coffret","Coffret AITAX13","3/2"],["aitax_classeur","Classeur AITAX13 ouvert","3/2"],["aitax_charte-logo","Charte graphique AITAX13, logo","16/9"],["aitax_charte-couleurs","Charte graphique AITAX13, symbole, couleurs et typographie","16/9"],["aitax_casquette","Casquette et sweat AITAX13","3/2"]]},{n:"Car Protect Center",l:1,s:"Une identité visuelle inspirée des circuits automobiles.",p:[["Contexte &amp; défi","Pour l’ouverture de son espace au GRIDX, à Wickrange, Car Protect Center dévoile une nouvelle identité. Dans cet atelier, le soin d’une carrosserie se joue dans la précision d’un geste, du polissage à la pose d’un film de protection."],["Approche &amp; résultat","Le monogramme CPC se lit comme un circuit vu du ciel. Deux lignes rouges parallèles dessinent les lettres, négocient les virages et repartent en ligne droite. Leur inclinaison donne au signe un élan que l’on perçoit même à l’arrêt."]],o:[["Client","Car Protect Center (CPC)"],["Espace physique","À GRIDX"],["Rôle","Refonte de l’identité visuelle"],["Discipline","Branding, motion design, communication visuelle"],["Cadre","Projet réel, en agence"]],im:[["cpc_circuit_anim","Monogramme CPC tracé comme un circuit, animation","16/9","cpc_circuit"],["cpc_monogramme-facade","Monogramme CPC rouge sur une façade"],["cpc_enseigne-atelier","Atelier Car Protect Center avec l’enseigne lumineuse","16/9"],["cpc_site-ordinateur","Site CPC sur un ordinateur portable","16/9"],["cpc_mupi","Affiche CPC dans un parking","16/9"],["cpc_campagne","Campagne CPC avec une voiture","3/2"],["cpc_cartes","Cartes de visite CPC","3/2"],["cpc_vetements","Vêtements et casquette CPC","2100/1300"],["cpc_application","Icône CPC sur un téléphone","3/2"]]},{n:"ServiPay",l:1,s:"Rendre le paiement aussi accessible et humain que la relation avec les commerçants.",p:[["Contexte &amp; défi","Au Luxembourg, ServiPay accompagne les commerçants avec des solutions de paiement électronique et un service de proximité. Le site devait exprimer cette même simplicité."],["Approche &amp; résultat","Une composition modulaire aux contours arrondis laisse dialoguer les produits, les informations et les visages. La typographie manuscrite apporte un ton personnel. Le dégradé du violet au rose guide le regard, de l’ordinateur au smartphone, et relie le site aux supports imprimés."]],o:[["Client","ServiPay"],["Rôle","Design graphique, web design et motion design"],["Année","2026"],["Discipline","Fintech, paiement, web"],["Cadre","Projet réel, en agence"]],im:[["servipay_histoire_anim","Site ServiPay, du téléphone à l’ordinateur, animation","27/32","servipay_histoire"],["servipay_site_anim","Site ServiPay sur ordinateur, animation","16/9","servipay_site"],["servipay_boutique_anim","Boutique en ligne ServiPay, animation","16/9","servipay_boutique"],["servipay_paiement_anim","Page de paiement en ligne ServiPay, animation","16/9","servipay_paiement"],["servipay_campagne_anim","Campagne ServiPay pour les réseaux sociaux, animation","4/5","servipay_campagne.mp4"],["servipay_pochette-flyer","Pochette et flyer ServiPay","3/2"],["servipay_flyer-main","Flyer ServiPay tenu à deux mains"],["servipay_carte_anim","Carte de visite ServiPay, de la carte bancaire à la main, animation","4/5","servipay_carte"],["servipay_carte-recto-verso","Carte de visite ServiPay, recto et verso","3/2"],["servipay_cartes-ensemble","Cartes de visite ServiPay","16/9"]]},{n:"HER Services",l:1,s:"Identité visuelle et web design pour la conciergerie de l’habitat.",p:[["Contexte &amp; défi","À Esch-sur-Alzette, HER Services met en relation les personnes qui souhaitent construire ou rénover leur logement avec les bons professionnels. L’identité raconte cette rencontre dans les trois lettres du nom."],["Approche &amp; résultat","Dans le creux du H se dessine une maison, et dans le R, une clé plate. Ces deux signes restent visibles en noir et blanc. L’orange emprunte aux codes du chantier et se repère de loin, sur un casque comme sur un polo. Sur le site, la navigation part des travaux envisagés, du gros œuvre à l’aménagement intérieur."]],o:[["Client","HER Services"],["Rôle","Identité visuelle et web design"],["Discipline","Branding, identité visuelle, web design, communication visuelle, motion design"],["Cadre","Projet réel, en agence"]],im:[["her_site_anim","Site HER Services, animation","914/1300","her_site.mp4"],["her_signature_anim","Logo HER Services et grue de chantier, animation","16/9","her_signature"],["her_casques","Casques de chantier HER Services","16/9"],["her_affiche-beton","Affiche HER Services sur un mur en béton","16/9"],["her_brochure","Brochure HER Services","16/9"],["her_polos","Polos HER Services","16/9"],["her_logo-systeme","Logo HER Services et ses signes","16/9"]]},{n:"NÏCE",s:"Un site qui se parcourt comme une carte de glacier.",p:[["Contexte &amp; défi","À Belair, à deux pas du parc de Merl, quatre amis ont ouvert le glacier où ils rêvaient de se retrouver. Comment retrouver en ligne ce moment devant la vitrine où l’on hésite encore entre deux parfums&nbsp;?"],["Approche &amp; résultat","Sur fond rose pâle, les pots de pistache et de mangue penchent l’un vers l’autre, entourés de leurs ingrédients. Plus loin, les sillons du sorbet occupent toute l’image, puis un espresso coule sur une boule de glace. Les cadrages se resserrent, les couleurs changent et l’on avance au gré de ses envies."]],o:[["Client","NÏCE"],["Rôle","Web design"],["Cadre","Projet réel, en agence"]],im:[["nice_direction_anim","Site NÏCE sur un ordinateur portable, animation","4/5","nice_direction.mp4"],["nice_parcours_anim","Page des parfums du site NÏCE, animation","4/5","nice_parcours.mp4"],["nice_composition_anim","Histoire et équipe sur le site NÏCE, animation","4/5","nice_composition.mp4"]]},{n:"UNIARQ",s:"Une identité visuelle inspirée du terrain archéologique.",p:[["Contexte &amp; défi","Sur un chantier de fouilles, des fils tendus entre des piquets dessinent un quadrillage qui situe chaque découverte. Ma proposition pour le Centre d’archéologie de l’Université de Lisbonne est née de ce geste de terrain."],["Approche &amp; résultat","Les piquets deviennent des points, les fils deviennent des lignes. Ensemble, ils forment une trame modulable qui encadre chaque fragment. Dans l’animation, les fragments se rejoignent et la signature prend forme. Les teintes de sable et de terre cuite rappellent le sol et les objets découverts."]],o:[["Client","Centre d’archéologie de l’Université de Lisbonne"],["Rôle","Identité visuelle et motion design"],["Discipline","Branding, identité visuelle, design graphique, motion design"],["Cadre","Projet académique"]],im:[["uniarq_papeterie","Papeterie UNIARQ"],["uniarq_modules_anim","Trame modulaire UNIARQ, animation","4/5","uniarq_modules"],["uniarq_decouvertes_anim","Découvertes archéologiques et signature UNIARQ, animation","4/5","uniarq_decouvertes"],["uniarq_trame-modulaire","Trame modulaire UNIARQ"],["uniarq_cartes","Cartes de visite UNIARQ"],["uniarq_pictogrammes","Pictogrammes UNIARQ"],["uniarq_pictogrammes-signature","Pictogrammes et signature UNIARQ"],["uniarq_affiche-fragment","Affiche UNIARQ avec un fragment"],["uniarq_fouille","Équipe UNIARQ sur un chantier de fouilles"]]},{n:"Aisteoirí Productions",l:1,s:"Une identité visuelle entre racines irlandaises et regard de cinéaste.",p:[["Contexte &amp; défi","Aisteoirí Productions porte à l’écran des histoires irlandaises et soutient les artistes qui les racontent. L’enjeu était de faire sentir, dès l’apparition du nom, ses racines et son regard de cinéaste."],["Approche &amp; résultat","L’identité réunit le drapeau et l’objectif d’une caméra. Le vert se fond dans l’orange au fil des lettres, et le blanc devient l’espace où le nom prend place. Le même dégradé parcourt un cercle au trait fin, évocation de l’objectif. Du détail au plein cadre, la couleur donne son rythme à l’identité."]],o:[["Client","Aisteoirí Productions"],["Rôle","Identité visuelle"],["Discipline","Identité visuelle, motion design, communication visuelle"],["Cadre","Projet réel, en agence"]],im:[["aisteoiri_signature_anim","Signature Aisteoirí Productions, animation","4/3","aisteoiri_signature.mp4"],["aisteoiri_papeterie","Papeterie Aisteoirí Productions","3/2"],["aisteoiri_cartes-de-visite","Cartes de visite Aisteoirí Productions","3/2"],["aisteoiri_sac-signature","Sac Aisteoirí Productions","3/2"],["aisteoiri_signature-et-objectif","Signature Aisteoirí Productions et cercle de l’objectif"],["aisteoiri_identite-en-facade","Identité Aisteoirí Productions en façade"],["aisteoiri_stories_anim","Stories Aisteoirí Productions, animation","1037/1300","aisteoiri_stories.mp4"]]}]},{t:"fim"}],fn={};for(let n in Wh)for(let e of Wh[n].P)fn[e.k]={...e,c:n};Je&&(Object.assign(t0.find(n=>n.n==="(03)"),{p:"La réservation commence sur le site de GRIDX, passe par votre loge et se termine sur votre téléphone.",o:[["Format","Film"],["Réservation","Simulée, prix fictifs"]]}),$e("#livre").remove());fn.arena={n:"GRIDX Arena"};Object.assign(fn["g-ac"],{tipo:"palco",q:"cr9"});Object.assign(fn["g-an"],{im:"clara911",cx:[0,1]});Object.assign(fn["n-an"],{cx:[0,1]});Object.assign(fn["g-ga"],{cx:[.33,.84]});Object.assign(fn["n-mu"],{cx:[.33,.85]});Object.assign(fn["n-mx"],{cx:[.1,.66]});fn["g-su"]={k:"g-su",c:"911",onde:"Dans la galerie de GRIDX",n:"Affiches suspendues, proposition",m:"1000 × 1700 mm",tipo:"foto",im:"galeria911",cx:[0,1],alt:"Quatre affiches de l’exposition 911 suspendues dans la galerie GRIDX"};fn["n-mi"]={k:"n-mi",c:"nosi",onde:"Dans GRIDX",n:"Quatre écrans, un seul mouvement",m:"4 × 1080 × 1920 px",tipo:"sitio",de:"MURON",alt:"Le soleil de NOSI passe d’un écran à l’autre sur les quatre écrans de la galerie"};delete fn["g-mu"].pan;fn["g-pk"]={k:"g-pk",c:"911",onde:"Parking de GRIDX",n:"Grand écran du parking",m:"1080 × 1920 px, 24,4 s",tipo:"sitio",de:"EST9",alt:"La coupe d’une 911 sur le grand écran vertical du parking de GRIDX"};fn["n-pk"]={k:"n-pk",c:"nosi",onde:"Parking de GRIDX",n:"Grand écran du parking",m:"1080 × 1920 px, 18 s",tipo:"sitio",de:"EST",alt:"Le soleil de NOSI s’ouvre sur la scène, sur le grand écran vertical du parking de GRIDX"};fn["n-cl"]={k:"n-cl",c:"nosi",onde:"Sous la verrière de GRIDX",n:"Mobile et bannières",m:"2800 × 2000 et 1000 × 3000 mm",tipo:"foto",im:"clara",cx:[0,1],alt:"Mobile de NOSI, deux losanges et un soleil, suspendu avec deux bannières sous la verrière de GRIDX"};var A_={clara911:1.0526,clara:1.0526,galeria:1.947,galeria911:1.947,mur:1.3333,mur911:1.3333,murx:1.4943};fn["n-fa"].de="FACH";var jh=(n,e)=>{n.setAttribute("aria-expanded",e),e&&n.classList.add("visto");let t=n.nextElementSibling;t.inert=!e,(n.closest(".pc")||n.closest(".st")).classList.toggle("ab",e),e&&(t.scrollTop=0)};document.addEventListener("click",n=>{let e=n.target.closest(".ma"),t=n.target.closest(".fx");qi(".ma[aria-expanded=true]").forEach(i=>i!==e&&(t||!n.target.closest(".fi"))&&jh(i,false)),e&&jh(e,e.getAttribute("aria-expanded")!=="true")});addEventListener("keydown",n=>{n.key==="Escape"&&qi(".ma[aria-expanded=true]").forEach(e=>{jh(e,false),e.focus({preventScroll:true})})});var T_=4.5,w_=.3;window.leitura=n=>n.split(/\s+/).filter(e=>/[\p{L}\d]/u.test(e)).length/T_+w_;var E_=["Ce magazine n’existe pas. | Je l’ai imaginé pour vous.","Vingt pages pour découvrir GRIDX au printemps&nbsp;: l’automobile, la table, l’art, le sport, la mode et la musique.","Puis deux de ses histoires sortent du papier."],R_=`<section id="contact"><p class="n">(06)<b>Contact</b></p>
<div class="ca"><h2>Une identité.<br>De multiples expressions.</h2><div class="lt"><p>«&nbsp;Ce qui me séduit chez GRIDX, c’est son univers contemporain, technologique et résolument tourné vers l’avenir.</p><p>Au-delà du lieu lui-même, je suis particulièrement sensible à la richesse et à la modularité de son identité visuelle. Une identité forte, mais suffisamment ouverte pour permettre de multiples expressions créatives, à travers différents univers, supports et expériences.</p><p>En tant que designer, j’y vois un environnement stimulant, propice à l’expérimentation, à l’innovation et à l’expression créative.</p><p>C’est cette conviction qui m’a donné envie d’imaginer une candidature différente, en explorant le potentiel de votre identité à travers ma propre sensibilité graphique.</p><p>Non seulement pour vous montrer ce que je sais faire, mais aussi ce que nous pourrions créer ensemble.&nbsp;»</p><p class="as">David Cruz</p></div></div>
<div class="cb"><div><h2>Fin de la lettre.<br>Et si on en parlait&nbsp;?</h2><p>Merci d’avoir pris le temps de la lire.</p></div><div><ul><li><a href="mailto:davidcruzstudio@gmail.com">davidcruzstudio@gmail.com</a></li><li><a href="tel:+352661669912">+352 661 669 912</a></li><li>Portfolio <a href="https://davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li><li>Instagram <a href="https://www.instagram.com/davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li></ul><p class="mi">Création et direction artistique&nbsp;: David Cruz. Projet conceptuel indépendant, non commandé par GRIDX. GRIDX et ses éléments de marque restent la propriété de leurs titulaires respectifs. Les événements présentés sont fictifs. Les créations originales de David Cruz restent protégées par le droit d’auteur.</p></div></div></section>`,km=n=>`<p>${n.split(" ").map(e=>e==="|"?"<br>":`<span>${e}</span>`).join(" ")}</p>`,ut,Ue,xt,go={c0:0,c1:0},Wi=[],Bt=[];for(let n of t0){if(n.t==="txt"&&ss.insertAdjacentHTML("beforeend",`<section class="tt" id="s${n.n.slice(2,3)}"><p class="n">${n.n}<b>${n.s}</b></p><div class="c"><h2>${n.h}</h2><p>${n.p}</p><ul class="o">${n.o.map(([e,t])=>`<li>${e}<span>${t}</span></li>`).join("")}</ul></div></section>`),n.t==="rev"){ss.insertAdjacentHTML("beforeend",`<section class="rv" id="${n.id}"><div class="st"><img class="pz" alt=""><div class="fa" id="p-${n.id}"></div><p class="le">${n.leg[0]}<span>${n.leg[1]}</span></p><p class="di"></p>${n.nota?`<div class="no"><p>${n.nota[0]}</p><p class="mi">${n.nota[1]}</p></div><div class="mg">${Hc({n:"GRIDX Magazine, numéro 06"},"mag")}</div><div class="mot">${E_.map(km).join("")}</div>`:""}</div></section>`);let e=$e("#"+n.id),t={...n,e,st:e.firstElementChild,fa:e.querySelector(".fa"),S:Qa($a[n.sitio]),s:0,ent:0,P:0,pz:e.querySelector(".pz"),no:e.querySelector(".no"),le:e.querySelector(".le"),di:e.querySelector(".di"),mg:e.querySelector(".mg")};t.fa.append(t.S.el),t.fa.insertAdjacentHTML("beforeend",Hc(fn[n.k||"g-fa"],n.k||"g-fa")),Bt.push(t)}if(n.t==="arena"&&ss.insertAdjacentHTML("beforeend",Je?pm:'<section class="rv" id="c-arena"><div class="st">  <canvas id="mac" aria-hidden="true"></canvas>  <div id="gx"><div class="pag">    <div class="he"><div class="fo"></div><i class="so"></i><div class="hx"><b>NOSI, Sunset Sessions</b><span>12 juin 2027, GRIDX Arena [CONCEPT]</span><em>Réserver mon billet</em></div></div>    <div class="ic"><img src="img/gxi.webp" alt=""><p><span>Mobilité</span><span>Shopping</span><span>Événements</span><span>Gastronomie</span><span>Musées</span><span>Hôtel</span></p></div>    <div class="di"><img src="img/gxa.webp" alt=""><p>GRIDX est la première destination multi-expériences d’Europe, au Luxembourg. Art digital, gastronomie, artisanat, shopping, mobilité et événements, réunis en un seul lieu.</p><img src="img/gxb.webp" alt=""></div>    <h3>Événements</h3>    <div class="ev"><article class="n1"><canvas width="900" height="900"></canvas><header><span>12 juin 2027</span><b>NOSI, Sunset Sessions</b><span>GRIDX Arena [CONCEPT]</span></header><em>Réserver mon billet</em></article>      <article><img src="img/gx1.webp" alt=""><header><span>4 – 17 janvier 2027</span><b>Reset Yourself</b></header></article><article><img src="img/gx2.webp" alt=""><header><span>28 novembre 2026 – 3 janvier 2027</span><b>The Lost Package</b></header></article>      <article><img src="img/gx3.webp" alt=""><header><b>Carte cadeau</b></header></article><article><img src="img/gx4.webp" alt=""><header><span>12 décembre 2026 – 31 mars 2027</span><b>Automotive Legends</b></header></article></div>  </div><nav><span class="me">Menu</span><svg viewBox="448.481 106.564 183.038 45.853" aria-hidden="true"></svg><span>[CONCEPT] FR</span></nav></div>  <div id="ar3"></div>  <div id="tel1" aria-hidden="true"><img src="img/ticket.webp" alt=""></div><p id="tfi">Votre billet est prêt.<span>Billet fictif, réservation simulée</span></p>  <ol id="pas"><li>1&ensp;Choisir sa place</li><li>2&ensp;Confirmer</li><li>3&ensp;Votre billet</li></ol>  <button type="button" id="hs"><i></i><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M8.300 14.500V4.200a2 2 0 0 1 4 0v7.600l6.400 1.300c1.500.3 2.500 1.700 2.300 3.200l-.9 6.200c-.3 2-2 3.500-4 3.500h-3.300c-1.400 0-2.700-.6-3.600-1.700L3.700 17.900c-.7-.9-.6-2.200.3-2.900.8-.7 2-.6 2.700.1Z" fill="#fff" stroke="#111" stroke-width="1.300" stroke-linejoin="round"/></svg><span class="luz"><b></b><svg aria-hidden="true"><rect pathLength="100"/><rect pathLength="100"/><rect pathLength="100"/><rect pathLength="100"/></svg></span></button>  <div id="viz" role="group" aria-label="Points de vue"><button type="button">La loge</button><button type="button">La scène</button></div>  <div id="fb"><h3>Et maintenant, l’Arena est à&nbsp;vous.</h3><p>Tournez autour, changez de vue, passez du jour à la&nbsp;nuit.</p><button class="luz" id="entra" type="button">Explorer l’Arena en 3D<svg aria-hidden="true"><rect pathLength="100"/><rect pathLength="100"/><rect pathLength="100"/><rect pathLength="100"/></svg></button></div>  <button type="button" id="segue">Quitter la visite</button></div></section>'),n.t==="dit"&&ss.insertAdjacentHTML("beforeend",`<section class="dit" id="${n.id}">${km(n.f)}</section>`),n.t==="proj"&&n.L.length&&ss.insertAdjacentHTML("beforeend",`<section id="projets"><p class="n">(05)<b>Portfolio</b></p>${n.L.map(e=>`<article class="pjt${e.l?" lg":""}"><div class="pt"><h2>${e.n}</h2><p class="sb">${e.s}</p>${e.p.map(([t,i])=>`<h3>${t}</h3><p>${i}</p>`).join("")}<ul class="o">${e.o.map(([t,i])=>`<li>${t}<span>${i}</span></li>`).join("")}</ul></div><div class="des" role="group" aria-label="Images du projet ${e.n}"><div class="fio">${[0,1].map(t=>e.im.map(([i,s,r,a])=>`<button type="button"${r?` style="aspect-ratio:${r}"`:""}${a?` data-h="${a}" data-k="${t}"`:""}${t?' tabindex="-1" aria-hidden="true"':""} aria-label="Agrandir : ${s}"><img data-s="${i}" alt="${s}" draggable="false"></button>`).join("")).join("")}</div><button type="button" class="pa" aria-pressed="false">Pause</button></div></article>`).join("")}<p class="pl"><a href="https://davidcruz.studio" target="_blank" rel="noopener">Voir tout le portfolio sur davidcruz.studio</a></p></section>`),n.t==="dos"&&ss.insertAdjacentHTML("beforeend",Fm(n.i)),n.t==="fim"&&ss.insertAdjacentHTML("beforeend",R_),n.t==="pcs"){let e=document.createElement("section");e.className="pcs",ss.append(e);for(let[t,i,s]of n.L){let r=fn[t];e.insertAdjacentHTML("beforeend",`<figure class="pc ${i}${r.tipo==="foto"?" foto":""}" id="p-${t}" data-f="${s||""}"><div class="q" role="img" aria-label="${r.alt}"></div><div class="mz">${Hc(r,t)}</div><figcaption>${r.n}<span>${r.m}</span></figcaption></figure>`);let a=$e("#p-"+t),o={p:r,el:a,q:a.querySelector(".q"),t:0,on:false,zi:0};if(Wi.push(o),r.tipo==="sitio")o.S=Qa($a[r.de]),o.q.append(o.S.el);else if(r.tipo==="foto"){o.q.style.setProperty("--ar",A_[r.im]),o.q.innerHTML=`<picture><source media="(min-width:801px)" srcset="img/${r.im}.webp"><img loading="lazy" src="img/${r.im}_m.webp" alt=""></picture>`;let l=o.im=o.q.querySelector("img")}else if(r.tipo==="plano"){o.q.innerHTML=r.im.map(l=>`<img src="${Br}${l}.webp" alt="" decoding="async">`).join("");for(let l of o.q.children)l.onload=()=>Ls()}}}}qi(".tt").at(-1).insertAdjacentHTML("beforeend",'<div class="re"><img src="'+Br+'portrait.webp" alt="David Cruz"></div>');qi(".tt").at(-1).id="profil";var os=[],Hm=()=>We,C_=n=>{let e=document.createElement("video"),t=s=>e.parentNode?.classList.toggle("tocar",s),i={f:e,on:false,pz:s=>{i.on=s,s?e.play().catch(r=>{r.name==="NotAllowedError"&&t(true)}):e.pause()}};return e.muted=e.loop=e.playsInline=true,e.setAttribute("muted",""),e.setAttribute("aria-hidden","true"),e.onplaying=()=>{e.classList.add("ok"),t(false)},e.src=`projets/${n}`,i},n0=(n,e)=>{if(/mp4$/.test(n)){let s=C_(n);return os.push(s),s}let t=document.createElement("iframe"),i={f:t,ok:false,on:false,pz:s=>{i.on=s,i.ok&&t.contentWindow?.postMessage(s?"ax:va":"ax:para","*")}};return t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="",t.name="projet-"+os.length,t.src=`projets/${n}.html${e?"#c":""}`,os.push(i),i};addEventListener("message",n=>{if(n.data!=="ax:pronto")return;let e=os.find(t=>t.f.contentWindow===n.source);e&&(e.ok=true,e.f.classList.add("ok"),e.pz(e.on))});var P_=n=>{let e=gt.el,t=e.firstElementChild;setTimeout(()=>{if(!gt.on||e.firstElementChild!==t)return;let i=n0(n,true);i.f.className="gi",i.f.style.width=t.offsetWidth+"px",i.f.style.height=t.offsetHeight+"px",gt.ax=i,e.append(i.f),i.pz(true)},900)},i0=qi(".des").map(n=>{let e=n.querySelector(".fio"),t=n.querySelector(".pa"),i={e:n,fio:e,x:0,v:0,on:false,sobre:false,foco:false,pausa:We,ag:null},s=()=>{let u=e.scrollWidth/2||1;i.x=(i.x%u+u)%u,e.style.transform=`translate3d(${-i.x}px,0,0)`};i.larga=[],new IntersectionObserver(u=>{let m=u.at(-1).isIntersecting;e.style.visibility=m?"":"hidden",m||i.larga.forEach(v=>v())},{rootMargin:"60% 0px"}).observe(n);let r=Je&&!We?[...e.querySelectorAll("[data-h]")]:[],a=null,o=0,l=null;i.espera=u=>{let m=r.find(v=>{let p=v.offsetLeft-i.x,g=v.offsetWidth;return p>-g*.3&&p+g*.5<n.clientWidth});return m!==a&&(a=m,o=0,m&&(l=m)),!!m&&(o+=u)<8};let c=[...e.querySelectorAll("[data-h]")];i.rege=()=>{let u=!gt.on&&!cn.on;for(let m of c){let v=m.ax,p=u&&!!m.vis&&(!r.length||m===l);v&&v.on!==p&&v.pz(p)}},i.passo=u=>{if(!i.on||gt.on)return;let m=i.espera(u);if(!i.ag){let v=i.pausa||i.sobre||i.foco||m?0:xt?34:46;if(i.v+=(v-i.v)*(1-Math.exp(-u*1.9)),Math.abs(i.v)<.05)return;i.x+=i.v*u}s()},new IntersectionObserver(([u],m)=>{u.isIntersecting&&(m.disconnect(),e.querySelectorAll("img").forEach(v=>{v.decoding="async",v.src=`img/${v.dataset.s}${xt?"_m":""}.webp`}))},{rootMargin:"150% 0px"}).observe(n),new IntersectionObserver(([u])=>{i.on=u.isIntersecting}).observe(n),c.forEach(u=>{let m=u.dataset.h;if(Hm(m))return;let v=u!==e.firstElementChild,p=()=>{u.ax=n0(m,v),u.append(u.ax.f)};!v&&!/mp4$/.test(m)&&u.classList.add("es");let g=i.larga.length;i.larga.push(()=>{let M=u.ax;if(!M)return;let _=os.indexOf(M);_>=0&&os.splice(_,1),M.f.pause&&(M.f.pause(),M.f.removeAttribute("src"),M.f.load()),M.f.remove(),u.ax=null}),new IntersectionObserver(([M])=>{Je&&!M.isIntersecting&&i.larga.at(g)(),M.isIntersecting&&!u.ax&&(p(),v||setTimeout(()=>u.ax?.ok||u.classList.remove("es"),5e3))},{rootMargin:Je?"40% 5%":"60% 30%"}).observe(u),new IntersectionObserver(([M])=>{u.vis=M.isIntersecting,u.vis&&!u.ax&&p()},{threshold:.12}).observe(u)});let d=()=>{t.textContent=i.pausa?"Lecture":"Pause",t.setAttribute("aria-pressed",i.pausa)};d(),t.onclick=()=>{i.pausa=!i.pausa,d()},n.addEventListener("pointerenter",u=>{u.pointerType==="mouse"&&(i.sobre=true)}),n.addEventListener("pointerleave",()=>{i.sobre=false}),e.addEventListener("focusin",u=>{if(!u.target.matches(":focus-visible"))return;i.foco=true;let m=u.target;i.x=m.offsetLeft,i.v=0,n.scrollLeft=0,s()}),e.addEventListener("focusout",()=>{i.foco=false});let f=0;e.addEventListener("pointerdown",u=>{u.button||(i.ag={x:u.clientX,t:performance.now(),v:0},f=0)}),addEventListener("pointermove",u=>{if(!i.ag)return;let m=u.clientX-i.ag.x,v=performance.now();m&&(f+=Math.abs(m),i.x-=m,i.ag.v=Mn(i.ag.v,-m/Math.max(8,v-i.ag.t)*1e3,.5),i.ag.x=u.clientX,i.ag.t=v,s())});let h=()=>{i.ag&&(i.v=performance.now()-i.ag.t<90?rn(i.ag.v,-1600,1600):0,i.ag=null)};return addEventListener("pointerup",h),addEventListener("pointercancel",h),n.addEventListener("wheel",u=>{Math.abs(u.deltaX)<=Math.abs(u.deltaY)||(u.preventDefault(),i.x+=u.deltaX,s())},{passive:false}),e.onclick=u=>{let m=u.target.closest("button");if(!m||f>6)return;if(m.classList.contains("tocar")){os.forEach(p=>p.on&&p.pz(true));return}let v=m.firstElementChild;gt.abre(v.currentSrc||v.src,v.alt,v.getBoundingClientRect()),m.dataset.h&&!Hm(m.dataset.h)&&P_(m.dataset.h)},i.pinta=s,i}),I_=qi(".dz").map((n,e)=>{let t=Om(n);t.i=e,t.sec=n,new IntersectionObserver(([s],r)=>{s.isIntersecting&&(r.disconnect(),We?(t.sobe=1,Xr(t,e)):(gsap.to(t,{sobe:1,duration:1.7,ease:as,onUpdate:()=>Xr(t,e)}),gsap.fromTo(n.querySelectorAll(".ics li"),{opacity:0,y:14},{opacity:1,y:0,duration:.9,ease:as,stagger:.05,delay:.35})))},{threshold:.35}).observe(n.querySelector(".pasta"));let i=s=>{!We&&t.sobe>.9&&gsap.to(t,{hov:s,duration:.8,ease:as,onUpdate:()=>Xr(t,e)})};return t.e.onpointerenter=s=>s.pointerType==="mouse"&&i(.1),t.e.onpointerleave=()=>i(0),t.e.onclick=()=>cn.abre(e,t.e),t}),cn={on:false,abre(n,e){let t=$e("#dos"),i=xt?0:Math.min(300,ut*.24),s=t.clientWidth-(xt?40:96+i);if(cn.on=true,cn.de=e,Je&&!cn.video&&(cn.video=true,VIVO.carrega()),t.className="d"+n,t.style.setProperty("--ld",i+"px"),t.innerHTML=zm(n,s,xt?210:Math.min(Ue*.42,460),xt?10:14),t.scrollTop=0,t.inert=false,Tt.classList.add("preso"),t.style.visibility="visible",We)gsap.set(t,{clipPath:"none"});else{let r=e.getBoundingClientRect();gsap.fromTo(t,{clipPath:`inset(${Math.max(0,r.top)}px ${Math.max(0,ut-r.right)}px ${Math.max(0,Ue-r.bottom)}px ${Math.max(0,r.left)}px)`},{clipPath:"inset(0px 0px 0px 0px)",duration:1,ease:as}),gsap.fromTo([...t.querySelectorAll("figure")].slice(0,14),{opacity:0,y:30},{opacity:1,y:0,duration:.9,ease:as,stagger:.04,delay:.45})}Jt.arma(t),t.querySelector("#dfecha").onclick=()=>cn.fecha(),t.querySelector("#dfecha").focus({preventScroll:true})},fecha(){if(!cn.on)return;cn.on=false;let n=$e("#dos");n.inert=true,Tt.classList.remove("preso"),gsap.to(n,{opacity:0,duration:We?0:.45,onComplete:()=>{n.style.visibility="hidden",n.style.opacity="",n.innerHTML="",Jt.L=[]}}),cn.de?.focus({preventScroll:true})}},Vm=(n,e,t)=>{let[i,s]=e.split(":"),[r]=qr(e),a=n.getContext("2d"),o=n.width/r;if(a.setTransform(o,0,0,o,0,0),i==="9"){let l=window.M9(s);l.pinta(a,t%l.T)}else i==="n"?NOSI.pinta(a,s,t%NOSI.T):i==="m"?MUPIS.pinta(a,+s,t%MUPIS.T):VIVO.pinta(a,s,t%VIVO.T,We)},Jt={L:[],g:null,arma(n){Jt.io?.disconnect(),Jt.L=[...n.querySelectorAll("canvas[data-m]")].map(e=>{let[t,i]=qr(e.dataset.m),s=Math.min(devicePixelRatio,2),r=Math.min(t,e.parentNode.clientWidth*s);return e.width=Math.round(r),e.height=Math.round(r*i/t),{cv:e,k:e.dataset.m,t:0,on:false}}),Jt.io=new IntersectionObserver(e=>e.forEach(t=>{let i=Jt.L.find(s=>s.cv===t.target);i&&(i.on=t.isIntersecting)}),{root:n,rootMargin:"60px"}),Jt.L.forEach(e=>Jt.io.observe(e.cv))},passo(n,e){if(!xo)return;if(Jt.g){Jt.g.t+=n,Vm(Jt.g.cv,Jt.g.k,We?7:Jt.g.t);return}if(!cn.on)return;let t=Jt.L.filter(i=>i.on);t.forEach((i,s)=>{We&&i.f||(i.t+=n,!(i.f&&t.length>1&&(s+e)%Math.min(3,t.length))&&(i.f=1,Vm(i.cv,i.k,We?7:i.t+1)))})}};$e("#dos").addEventListener("click",n=>{let e=n.target.closest(".gx figure")?.querySelector("canvas");if(e){let i=Jt.L.find(s=>s.cv===e);gt.abre("",e.getAttribute("aria-label"),e.getBoundingClientRect(),i);return}let t=n.target.closest(".gx figure")?.querySelector("img");t&&gt.abre(t.currentSrc||t.src,t.alt,t.getBoundingClientRect())});addEventListener("keydown",n=>n.key==="Escape"&&!gt.on&&cn.fecha());var xo=false,it=null,Dn=document.createElement("canvas"),Kh={e:0,s:0},s0={r:0},Qh={e:0,s:0,ch:2.7,nomes:["g1","g2","g3"],verso:"gv",fita:"gl",co:[1.5,2.35,.6],ca:[-1.1,2.4,.7],rt:.72},dt=Je?null:cm(),$h={e:0},L_={};window.M9=n=>L_[n]||=A911(M911[n]);var Ds=$e("#c-arena"),ed=()=>{let n=Math.min(ut*(xt?.94:.6),Ue*.58*1.5),e=n/1.5;return{x:(ut-n)/2,y:(Ue-e)/2,w:n,h:e}},qn={v0:.028,vl:.46,g0:.5,gl:.116,pl:.64,q0:.672,q1:.93},D_={q0:.1,q1:.86},vo=(n,e)=>n.e.offsetTop+e*(n.e.offsetHeight-Ue),N_=n=>rn((scrollY-n.e.offsetTop)/(n.e.offsetHeight-Ue));function r0(){it?.mede(ut,Ue,ed());let n=Bt[0].no;if(it&&!xt){let e={...it.v};Object.assign(it.v,{zi:0,f:0,s:0,dy:0}),it.pinta();let t=ut/2-it.rect().w/2,i=Math.min(290,t-72);n.style.width=i+"px",n.style.left=(t-i)/2+"px",Object.assign(it.v,e),n.style.top="";let s=it.larg()*.54,r=Math.min(ut/2-24,s+72);Mo.forEach((a,o)=>{a.style.left=ut/2+(o?r-44:-r)+"px",a.style.top=Ue/2-22+"px",a.style.setProperty("--so","0px")}),go={c0:0,c1:0}}else if(xt){n.style.left=n.style.width="";let e=52,t=62,i=44,s=n.offsetHeight,r=Math.min(Ue,Bt[0].st.clientHeight||Ue),a=r-e-t-s-i,o=Math.min(a-72,ut*.7*4/3),l=(a-o)/4;n.style.top=e+l+"px";let c=e+s+2*l,d=r-t-Math.max(16,l)-i;it&&(it.v.hc=o),go={c0:c+o/2-Ue/2,c1:(e+d)/2-Ue/2},Mo.forEach((f,h)=>{f.style.left=ut/2+(h?10:-54)+"px",f.style.top=d+"px",f.style.setProperty("--so",(h?-32:32)+"px")})}Ct.i<3&&h0()}function Ls(){ut=Tt.clientWidth,Ue=innerHeight,xt=ut<=800;for(let n of Bt)n.e.style.height=Ue*(n.grelha?3.8:xt?9.4:11)+"px";r0(),I_.forEach(n=>Bm(n,xt?Math.min(ut-60,420):Math.min(ut*.355,Ue*.74))),dt&&(Ds.style.height=Ue*1.7+"px",dt.mede(ut,Ue,xt),lt.i>=0&&Jr());for(let n of Wi){let e=n.q.clientWidth,t=n.p.q,i=0;if(n.n=1,xt&&n.p.tipo==="plano"){let r=34;n.P=[...n.q.children].map(a=>{let o=(a.naturalWidth||5)/(a.naturalHeight||7),l=e*(o>1?.88:.74),c={l,h:l/o,y:r};return r+=l/o+34,c}),i=r}else xt&&(t==="cr"||t==="cr9")?i=e*(Je?_m:1.36):xt&&t==="tel"?i=e*1.06:xt&&t==="bi9"?i=e*(Je?Sm:.86):xt&&t==="pul"&&(i=e*.92);n.q.style.height=i?i+"px":"",n.q.style.background=n.n>1?"none":"",n.E||=[0,0,0]}for(let n of Wi)n.w=n.q.clientWidth,n.h=n.q.clientHeight,n.g&&a0(n)}var a0=n=>{n.g.mede(n.w,n.h,1.25,n.n),n.g.janela?.(n.w,n.h)},yo={revista:false,pecas:false},o0=Je?{bi9:n=>bm(n,[["ir","Invitation-billet, recto"],["iv","Invitation-billet, verso"]],gt.abre),cr9:n=>Gh(n,[["c91","Badge de Florian Corea"],["c92","Badge de Philip Van Woensel"],["c9v","Verso du badge"],["c93","Badge de Thorsten Endres"]],"fita9",1.5,gt.abre),pul:n=>ym(n,"pul",.92),cr:n=>Gh(n,[["c1","Badge VIP"],["c2","Badge Artiste"],["cv","Verso du badge"],["c3","Badge Équipe"]],"fita",1.4436,gt.abre),tel:n=>Am(n)}:{bi9:n=>Np(n,CARTOES),cr9:n=>Dh(n,CARTOES,Qh),pul:n=>Up(n,CARTOES,s0),cr:n=>Dh(n,CARTOES,Kh),tel:n=>Bp(n,TELEFONE,$h)},Ps=n=>{let e=n.getBoundingClientRect();return Math.max(0,e.top-Ue,-e.bottom)/Ue},U_=n=>{let e=n.g;n.g=null,e.larga()};function F_(n){if(n.falhas>2)return;let e=document.createElement(Je?"div":"canvas");n.q.append(e),e.addEventListener("webglcontextlost",()=>{!n.g||!e.width||(n.falhas=(n.falhas||0)+1,n.g=null,e.remove())});try{n.g=o0[n.p.q](e),a0(n)}catch{n.falhas=9,e.remove()}}var O_=()=>{let n=it;it=null,n.larga()};async function l0(){if(it||!Bt.some(t=>Ps(t.e)<(Je?1:2))){ho();return}Dn=document.createElement("canvas");let n=Dn;n.addEventListener("webglcontextlost",()=>{it===e&&n.width&&(it=null,n.remove())});let e;try{e=it=vp(Dn,mo,$m,Je?560:1300)}catch{yo.revista=false,ho();return}r0();for(let t of[0,1,2,3,4,8,9,10,11,5,6,7,18,19,12,13,14,15,16,17]){if(it!==e)break;await e.enche(t),await e0(),t===11&&(await h0(),ho())}ho()}var Gm=0;function Wm(){let n=Math.abs(scrollY-Gm)>Ue*.9;Gm=scrollY;let e=Je?1.1:2,t=Je?.6:1.2;Je&&it&&!Dt.on&&!Bt.some(a=>Ps(a.e)<1.6)&&O_();for(let a of Wi)a.g&&Ps(a.el)>e&&U_(a);let i=Ps(Ds),s=dt&&lt.i<1&&Xn<5.3;if(dt&&(i>2||!s)&&dt.tiraMac(),n)return;if(yo.revista&&!it&&Bt.some(a=>Ps(a.e)<(Je?1:2))){l0();return}if(!yo.pecas)return;if(s&&i<1.5&&!dt.pronto){dt.poeMac();return}let r=Wi.filter(a=>o0[a.p.q]&&!a.g&&Ps(a.el)<t).sort((a,o)=>Ps(a.el)-Ps(o.el))[0];r&&F_(r)}var B_=new IntersectionObserver(n=>n.forEach(e=>{let t=Wi.find(i=>i.el===e.target);t.on=e.isIntersecting,t.on?t.vi||(t.vi=1,t.el.classList.add("vi")):(t.t=0,t.E=[0,0,0])}),{rootMargin:"0px",threshold:0});Wi.forEach(n=>B_.observe(n.el));function z_(n,e,t){let{p:i,w:s,h:r}=n,a=n.q.getBoundingClientRect();(rn((Ue-a.top)/Math.min(Ue,a.height))>.18||n.t)&&(n.t+=e);let l=We?6:n.t,c=En(l/2.2),d=rn((Ue-a.top)/(Ue+a.height))-.5;if(n.n>1||n.P&&xt){let f=n.P&&xt?n.P.length:n.n;for(let h=0;h<f;h++){let u=n.P&&xt?n.P[h]:{y:h*r/f,h:r/f};a.top+u.y+Math.min(u.h,Ue)*.2<Ue&&(n.E[h]=We?1:rn((n.E[h]||0)+e/1.5))}}if(n.S){let f=s/r<1&&i.pan?Mn(i.pan[0],i.pan[1],.5-.5*Math.cos(l*Math.PI/9)):null;n.S.enq(s,r,1,Mn(1.09,1.02,c),f),xo&&(n.S.n>1||t%2===0)&&n.S.pinta(We?8:l+1.2,n.S.n>1&&!We?t%2:-1)}else if(i.tipo==="foto"){let f=n.im;if(!f.naturalWidth||n.fw===s&&n.fh===r&&n.fs===f.currentSrc)return;n.fw=s,n.fh=r,n.fs=f.currentSrc;let h=f.naturalWidth/f.naturalHeight,u=Math.max(s/h,r),m=u*h,v=i.cx||[.2,.8],p=rn(r/2-(v[0]+v[1])/2*u,r-u,0);f.style.width=m+"px",f.style.transform=`translate3d(${(s-m)/2}px,${p}px,0)`}else if(i.tipo==="plano"&&xt)[...n.q.children].forEach((f,h)=>{let u=n.P?.[h];if(!u)return;let m=En(n.E[h]||0);f.style.height=u.h+"px",f.style.boxShadow="0 18px 40px -18px #0007",f.style.transform=`translate3d(${(s-u.l)/2}px,${u.y+(1-m)*26}px,0) rotate(${(1-m)*(h%2?2:-2)}deg)`});else if(i.tipo==="plano"&&n.el.classList.contains("al")){let f=[...n.q.children],h=f.map(M=>(M.naturalWidth||5)/(M.naturalHeight||7)),u=f.length>1,m=r*.035,v=u?Math.min((r*.88-m)/h.reduce((M,_)=>M+(_>1?5:7),0),s*.8/7):0,p=Math.min(r*.88,s*.8/h[0]),g=u?(r-m-h.reduce((M,_)=>M+(_>1?5:7),0)*v)/2:(r-p)/2;f.forEach((M,_)=>{let y=u?(h[_]>1?5:7)*v:p,T=We?1:En((l+.15)/(1.7-_*.2)-_*.08),A=We?0:Math.sin(l*.6+_*1.7)*r*.004*T;M.style.height=y+"px",M.style.boxShadow="0 18px 40px -18px #0007",M.style.transform=`translate3d(${(s-y*h[_])/2}px,${g+(1-T)*r*.12+A}px,0) rotate(${(1-T)*(_%2?3:-3)}deg)`,g+=y+m})}else if(i.tipo==="plano"){let f=[...n.q.children],h=f.map(M=>(M.naturalWidth||5)/(M.naturalHeight||7)),u=s*.05,m=h.map(M=>M>1?.7:1),v=h.reduce((M,_,y)=>M+_*m[y],0),p=Math.min(r*.68,(s*.8-u*(f.length-1))/v),g=(s-p*v-u*(f.length-1))/2;f.forEach((M,_)=>{let y=p*m[_],T=We?1:En((l+.15)/(1.7-_*.25)-_*.08),A=We?0:Math.sin(l*.6+_*1.7)*r*.006*T;M.style.height=y+"px",M.style.boxShadow="0 18px 40px -18px #0007",M.style.transform=`translate3d(${g}px,${r/2-y/2+(1-T)*r*.2+A}px,0) rotate(${(1-T)*(_%2?4:-4)}deg)`,g+=y*h[_]+u})}else if(i.q==="bi9"&&n.g)n.g.pinta(l+.8,We);else if(i.q==="cr"&&n.g)Kh.e=We?1:rn(l/1.5),Kh.E=n.E,n.g.passo(e,l,We);else if(i.q==="cr9"&&n.g)Qh.e=We?1:rn(l/1.8),Qh.E=n.E,n.g.passo(e,l,We);else if(i.q==="pul"&&n.g)s0.r=We?1:rn((l-.3)/3.8),n.g.pinta(l,We);else if(i.q==="tel"&&n.g&&xo){$h.e=We?1:rn(l/1.2),$h.E=n.E;let f=t%2,h=n.g.fones[f];(!We&&!(Je&&t%6>1)||h.uma!==i.c)&&((f?Ip:Pp)(h.c,We?6:l,i.c==="nosi"),h.t.needsUpdate=true,h.uma=i.c),n.g.pinta(l,We)}}var Ct={i:-1,P:qi(".mot p"),tl:null},c0=(n,e,t,i,s=0)=>{let r=[...n.querySelectorAll("span")],a=i||Math.min(1.1,r.length*.09)/(r.length-1),o=0,l=r.map((c,d)=>{let f=d*a+o;return c.textContent.endsWith(".")&&(o+=s),f*t});gsap.set(n,{autoAlpha:1,delay:e*t}),gsap.fromTo(r,{opacity:0},{opacity:1,duration:.9*t,ease:"sine.inOut",stagger:c=>l[c],delay:(e||.15)*t})};qi(".dit p").forEach(n=>new IntersectionObserver(([e],t)=>{e.isIntersecting&&(t.disconnect(),c0(n,0,We?0:1,.15,.75))},{rootMargin:"0px 0px -15% 0px",threshold:.9}).observe(n));var Jc=(n,e)=>{let t=Bt[0],i=Ct.P[Ct.i],s=Ct.P[n];Ct.i=n;let r=We||e?0:1;gsap.killTweensOf([...Ct.P,...Ct.P.flatMap(a=>[...a.children]),t]),Ct.P.forEach(a=>{a!==i&&a!==s&&gsap.set(a,{autoAlpha:0})}),i&&gsap.to(i,{autoAlpha:0,duration:.5*r,ease:"sine.inOut"}),s&&c0(s,i?.25:0,r),gsap.to(t,{ent:n===3?1:0,duration:(n===3?1.6:.9)*r,ease:as})};function k_(){if(Ct.i>=0)return;Tt.classList.add("preso");let n=0,e=-1e4,t=-1e4,i=0,s=()=>{let o=performance.now(),l=o-t>200||o-e>1500;t=o,l&&(e=o,++n===3&&Ct.i<3&&Ct.tl.play("revista"))},r={wheel:o=>{o.deltaY>8&&s()},touchstart:o=>{i=o.touches[0].clientY},touchend:o=>{i-o.changedTouches[0].clientY>30&&s()},keydown:o=>{!o.repeat&&["ArrowDown","PageDown"," "].includes(o.key)&&o.target===document.body&&s()}};for(let o in r)addEventListener(o,r[o],{passive:true});Ct.larga=()=>{Ct.tl.kill(),Ct.tl=null;for(let o in r)removeEventListener(o,r[o]);Tt.classList.remove("preso")},Ct.tl=gsap.timeline();let a=.01;Ct.P.forEach((o,l)=>{Ct.tl.add(()=>Jc(l),a),a+=leitura(o.textContent)+.2}),Ct.tl.addLabel("revista",a-.01).add(()=>Jc(3),a).add(()=>Ct.larga(),a+1.4)}var u0=n=>new Promise(e=>new IntersectionObserver(([t],i)=>{i.disconnect();let{top:s,height:r}=t.intersectionRect;Je&&parent!==window&&r>screen.height*.86&&(r=screen.height*.81),e(r<Ue*.5?{top:0,height:Ue}:{top:s-t.boundingClientRect.top,height:r})}).observe(n)),Yc=$e(".mot"),Is={k:1,x:0,y:0,dx:0,dy:0,c:0},Vi=document.createElement("canvas");Vi.className="du";Vi.setAttribute("aria-hidden","true");Yc.before(Vi);var h0=()=>u0(Yc.parentNode).then(({top:n,height:e})=>{let t=Math.max(...Ct.P.map(p=>p.offsetHeight)),i=Ue/2,s=Ue*.74,r=Ue/2,a=s;if(it){let p={...it.v},g=y=>(Object.assign(it.v,{s:0,zo:0,op:1,oc:-1},y),it.pinta(),it.rect()),M=g({zi:4,f:2,dy:0});r=M.y,a=M.w*4/3,Vi.width=Dn.width,Vi.height=Dn.height,Vi.getContext("2d").drawImage(Dn,0,0);let _=g({zi:0,f:0,dy:go.c0});i=_.y,s=_.w*4/3,Object.assign(it.v,p)}let[o,l]=xt?[2.45,.34]:[3.3,0],c=Math.min(e*.46/(1+l),(e-150-t)/(1+l),ut*(xt?.88:.86)/o*4/3),d=c*.75,f=(e-t-c*(1+l))/5,h=n+2*f,u=h+t+f,m=(ut-o*d)/2;Yc.style.top=h+"px",Yc.style.height=t+"px";let v=c/s;Vi.style.transformOrigin=`50% ${r}px`,Object.assign(Is,{k:v,kd:c/a,x:m+d/2-ut/2,y:u+c*(l+.5)-i,dx:m+(o-1)*d-ut/2,dy:u+c/2-r,c:i})});function d0(n,e){let t=n.e.getBoundingClientRect(),i=rn(-t.top/(t.height-Ue));if(!n.grelha&&(i<.6&&!Dt.on&&(Dt.feito=We),!Dt.feito&&Rn&&!Ct.tl&&it&&t.bottom>-Ue*1.5&&i>=qn.pl&&(n.s>.616||t.bottom<Ue))){n.s=qn.pl,scrollTo(0,vo(n,qn.pl)),Object.assign(it.v,{f:10,s:1,j:0,op:1,zo:0,zi:n.zi,zy:.42,oc:-1,dy:0}),Dn.parentNode!==n.st&&(n.st.prepend(Dn),it.suja()),Dn.style.visibility="inherit",it.pinta(),n.fa.style.visibility=n.pz.style.visibility="hidden",Dt.corre(n);return}if(t.top>Ue||t.bottom<0)return;n.s+=(i-n.s)*(We?1:1-Math.exp(-e*13)),Math.abs(i-n.s)<2e-4&&(n.s=i);let s=n.s;if(it&&Dn.parentNode!==n.st){if(t.top>Ue*.6&&t.top>0)return;n.st.prepend(Dn),it.suja()}if(!it)return;let r=it.v,a=n.grelha?D_:qn,o=rn((s-qn.v0)/qn.vl)*10,l=Math.min(9,Math.floor(o)),c=o-l,d=l+Mn(c,c*c*(3-2*c),.25),f=n.grelha?1:rn((s-qn.g0)/qn.gl),h=rn((s-a.q0)/(a.q1-a.q0)),u=En(h/.42),m=En((h-.42)/.2),v=En((h-.64)/.36);n.gr=f>=1&&h<=0,n.q=v,Object.assign(r,{f:n.grelha?10:d,s:f,j:0,op:1-En(h/.34),zo:0,zi:n.zi,zy:.42,oc:h>0?n.zi:-1,dy:n.grelha?0:Mn(go.c0,go.c1,En(d)*(1-En(d-9)))}),Dn.style.visibility=r.op>.003?"inherit":"hidden",r.op>.003&&it.pinta();{let S=n.grelha?0:1-n.ent;if(Dn.style.transformOrigin=`50% ${Is.c}px`,Dn.style.transform=S?`translate(${Is.x*S}px,${Is.y*S}px) scale(${Mn(1,Is.k,S)})`:"",!n.grelha){let P=1-En(n.ent/.4);Vi.style.opacity=P,Vi.style.visibility=P>.01?"inherit":"hidden",Vi.style.transform=`translate(${Is.dx+60*(1-P)}px,${Is.dy}px) scale(${Is.kd})`}}{let S=Math.round(r.f),P=O=>String(O).padStart(2,"0"),w=S===0?"01":S>=10?"20":`${P(S*2)}–${P(S*2+1)}`;n.di.textContent!==w&&(n.di.textContent=w);let D=(1-rn(f*6))*(n.grelha?0:En((n.ent-.5)/.5));n.le.style.opacity=n.di.style.opacity=D,n.mg&&(n.mg.style.opacity=D,n.mg.style.visibility=D>.02?"inherit":"hidden")}if(n.no){let S=En((n.ent-.55)/.45)*(1-En((s-.004)/.03));n.no.style.opacity=S,n.no.style.visibility=S>.01?"inherit":"hidden"}n.grelha||H_(n);let p=it.px(n.zi),g=Math.min(Ue*.76,ut*.8*4/3),M=g*.75,_=Mn(p.w,M,u),y=Mn(p.x,ut/2,u),T=Mn(p.y,Ue/2,u),A=n.pz.style;n.pz.style.visibility=h>0&&m<1?"inherit":"hidden",h>0&&(n.pz.src||(n.pz.src=PAGINAS[mo[n.zi]]),A.width=M+"px",A.height=g+"px",A.transform=`translate(${y-_/2}px,${T-_*2/3}px) scale(${_/M})`,A.boxShadow=`0 ${24*u}px ${60*u}px -${20*u}px #0006`),n.fa.style.visibility=m>0?"inherit":"hidden";let x=v>=1;if(n.fa.classList.toggle("cheia",x),m>0){n.t=(n.t||0)+e,n.S.enq(ut,Ue,1,1,xt?.66:null);let S=new DOMMatrix(n.S.el.style.transform),P=(715*S.a+S.e)/ut,w=Mn(Math.max(M/ut,g/Ue),1,v),D=Mn(M,ut,v),O=Mn(g,Ue,v),L=(ut-D)/2,U=(Ue-O)/2,B=Math.max(L+D-w*ut,Math.min(L,ut/2-w*ut*Mn(P,.5,v))),G=(Ue-w*Ue)/2;n.fa.style.opacity=m,n.fa.style.transform=x?"none":`translate(${B}px,${G}px) scale(${w})`,n.fa.style.clipPath=x?"none":`inset(${(U-G)/w}px ${(B+w*ut-L-D)/w}px ${(G+w*Ue-U-O)/w}px ${(L-B)/w}px)`,xo&&n.S.pinta(We?8:n.t+1.2,We||n.t<.1?-1:rs%2)}else n.t=0}var dn=n=>{let e=Bt[0],t=r=>vo(e,qn.v0+.046*r),i=rn((dn.on?dn.n:Math.round(e.f0||0))+n,0,10);if(!Rn||Dt.on||dn.on&&i===dn.n)return;dn.n=i,dn.tw?.kill(),dn.on=true;let s={y:scrollY};dn.tw=gsap.to(s,{y:i?t(i):vo(e,0),duration:We?0:1.4,ease:"sine.inOut",onUpdate:()=>scrollTo(0,s.y),onComplete:()=>{dn.on=false},onInterrupt:()=>{dn.on=false}})};$e("#r1 .st").insertAdjacentHTML("beforeend",["Page précédente","Page suivante"].map((n,e)=>`<button type="button" class="se" aria-label="${n}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${e?"M3 10h13M11 5l5 5-5 5":"M17 10H4M9 5l-5 5 5 5"}"/></svg></button>`).join(""));var Mo=qi(".se");Mo.forEach((n,e)=>{n.onclick=()=>dn(e?1:-1)});for(let n of["wheel","touchmove"])addEventListener(n,()=>dn.on&&dn.tw.kill(),{passive:true});addEventListener("keydown",n=>{n.metaKey||n.ctrlKey||n.altKey||!/^Arrow(Left|Right)$/.test(n.key)||Bt[0].ent<.9||Bt[0].s>qn.g0||scrollY>Bt[0].e.offsetHeight||(n.preventDefault(),dn(n.key==="ArrowRight"?1:-1))});var H_=n=>{let e=n.ent>.9&&n.s<qn.g0-.002;n.f0=rn((n.s-qn.v0)/qn.vl)*10;let t=[n.f0>.5,n.f0<9.5];t.forEach((i,s)=>{Mo[s].classList.toggle("on",e&&i),Mo[s].classList.toggle("so",i&&!t[1-s])})},gt={on:false,el:null,abre(n,e,t,i){let s=gt.el,r=gt.im;if(Jt.g=null,i){let[o,l]=qr(i.k),c=Math.min(1,1600/Math.max(o,l));r=document.createElement("canvas"),r.width=o*c,r.height=l*c,r.naturalWidth=o*2,r.naturalHeight=l*2,r.complete=true,r.setAttribute("role","img"),r.setAttribute("aria-label",e),Jt.g={cv:r,k:i.k,t:i.t+1}}s.firstElementChild.replaceWith(r),gt.on=true,gt.de=document.activeElement,gt.y=scrollY,r.src=n,r.alt=e,s.inert=false,Tt.classList.add("preso"),gsap.killTweensOf([s,r]),gsap.to(s,{autoAlpha:1,duration:We?0:.5}),s.querySelector("button").focus({preventScroll:true});let a=()=>{let o=r.naturalWidth/r.naturalHeight||.75,l=Math.min(Ue*(xt?.8:.92),(ut-(xt?24:160))/o,r.naturalHeight*(xt?.7:.8)),c=l*o;r.style.width=c+"px",!We&&t&&gsap.fromTo(r,{x:t.left+t.width/2-ut/2,y:t.top+t.height/2-Ue/2,scale:t.width/c},{x:0,y:0,scale:1,duration:.85,ease:as})};r.complete&&r.naturalWidth?a():r.onload=a,gt.c=t},fecha(){if(!gt.on)return;if(gt.on=false,gt.ax){let i=gt.ax;gt.ax=null,i.f.remove(),os.splice(os.indexOf(i),1)}let n=gt.el,e=n.firstElementChild,t=gt.c;n.inert=true,setTimeout(()=>{gt.on||(Jt.g=null)},700),!We&&t&&gsap.to(e,{x:t.left+t.width/2-ut/2,y:t.top+t.height/2-Ue/2,scale:t.width/e.offsetWidth,duration:.6,ease:as}),gsap.to(n,{autoAlpha:0,duration:We?0:.5,delay:We?0:.15}),!cn.on&&!Dt.on&&Tt.classList.remove("preso"),scrollTo(0,gt.y),gt.de?.focus?.({preventScroll:true})}};{let n=gt.el=document.createElement("div");n.id="pg",n.inert=true,n.setAttribute("role","dialog"),n.setAttribute("aria-label","Page en grand"),n.innerHTML='<img alt=""><button type="button" class="xx" aria-label="Fermer"></button>',gt.im=n.firstElementChild,document.body.append(n),n.onclick=t=>{t.target!==n.firstElementChild&&gt.fecha()},addEventListener("keydown",t=>{t.key==="Escape"&&gt.on&&(t.stopImmediatePropagation(),gt.fecha())},true);let e=(t,i)=>{if(!t.gr||Dt.on)return-1;let s=t.st.getBoundingClientRect();return mo.findIndex((r,a)=>{let o=it.px(a);return Math.abs(i.clientX-s.left-o.x)<o.w/2&&Math.abs(i.clientY-s.top-o.y)<o.w*2/3})};for(let t of Bt)t.st.addEventListener("pointermove",i=>{t.st.style.cursor=e(t,i)>=0?"zoom-in":""}),t.st.addEventListener("click",i=>{let s=e(t,i);if(s<0)return;$e("#ng").classList.add("visto");let r=it.px(s),a=t.st.getBoundingClientRect().top;gt.abre(PAGINAS[mo[s]],`Page ${s+1} du magazine`,{left:r.x-r.w/2,top:a+r.y-r.w*2/3,width:r.w,height:r.w*4/3})})}var Rn=false,jc=(()=>{let n=performance.getEntriesByType?.("navigation")[0]?.type==="reload",e=null;try{n||=!!sessionStorage.getItem("intro");let t=Je&&JSON.parse(localStorage.getItem("sitio"));t&&Date.now()-t.q<3e5&&(e=t),Je||localStorage.removeItem("sitio")}catch{}return{viu:n||!!e,p:e}})(),f0=()=>qi("#corpo>section:not(.pcs),#corpo .pc").filter(n=>n.offsetHeight),qm=0,Zh=()=>{if(!Rn||Dt.on)return;let n=f0(),e=0;n.forEach((i,s)=>{i.getBoundingClientRect().top<=Ue*.4&&(e=s)});let t=n[e].getBoundingClientRect();try{localStorage.setItem("sitio",JSON.stringify({k:e,o:-t.top/t.height,q:Date.now()}))}catch{}};if(Je){let n=0;addEventListener("scroll",()=>{clearTimeout(qm),qm=setTimeout(Zh,180),performance.now()-n>500&&(n=performance.now(),Zh())},{passive:true}),addEventListener("pagehide",()=>{try{localStorage.removeItem("sitio")}catch{}}),addEventListener("pageshow",e=>e.persisted&&Zh())}function td(n){Rn&&(Ct.tl&&Ct.larga(),dn.tw?.kill(),Dt.feito=true,scrollTo(0,n),Bt.forEach(e=>{e.s=N_(e)}),Jc(3,1),Bt[0].ent=1)}var p0=()=>{let n=jc.p,e=n&&f0()[n.k];if(e){let t=e.getBoundingClientRect();td(Math.max(0,scrollY+t.top+n.o*t.height))}};function Yr(){Rn=true,Yr.fim?.(),Yr.fim=null,Tt.classList.remove("preso"),k_();try{sessionStorage.setItem("intro",1)}catch{}}var ho,V_=new Promise(n=>{ho=n});async function G_(){await Promise.race([V_,new Promise(n=>setTimeout(n,8e3))]),gsap.timeline().fromTo("#intro",{clipPath:"inset(0% 0 0% 0)"},{clipPath:"inset(0% 0 100% 0)",duration:1.2,ease:as},0).add(Yr,1).add(()=>{let n=$e("#intro");n.style.display="none",n.style.clipPath="",$e("#ab").src="about:blank"},1.3)}var fo=$e("#pula");fo.onclick=()=>{fo.classList.remove("on"),Jc(3,1),Bt[0].ent=1,jc.p=null,ls.salta()};var ls=(n=()=>{},e=0)=>new Promise(t=>{let i=0;ls.larga=()=>{i=2,removeEventListener("message",r),n(),Yr();let a=$e("#intro");a.style.display="none",$e("#ab").src="about:blank",t()};let s=async()=>{if(!i){if(i=1,fo.classList.remove("on"),removeEventListener("message",r),n(),e){if(await Promise.race([e,new Promise(a=>setTimeout(a,3500))]),i>1)return;Tt.classList.remove("preso"),Rn=true,p0(),Rn=false,Tt.classList.add("preso")}i<2&&G_().then(t)}},r=a=>{a.source===$e("#ab").contentWindow&&(a.data==="abertura:frase"&&n(),a.data==="abertura:fim"&&s())};addEventListener("message",r),ls.salta=s,u0($e("#intro")).then(a=>{fo.style.top=a.top+a.height-(xt?92:74)+"px",fo.classList.add("on"),$e("#ab").src="abertura-2f688a33.html"+(e?"?curta":"")+(Je?"#"+(a.height/Ue).toFixed(4):"")}),setTimeout(s,4e4)}),Dt={feito:We,on:false,corre(n){Dt.feito=Dt.on=true,Tt.classList.add("preso");let e=$e("#c-planta"),t=Wp(ed(),Ue,ut),i=it.px(7),s=it.px(8),r=ed(),a=$e("#plan"),o=i.x-i.w/2,l=i.y-i.w*2/3,c=(s.x+s.w/2-o)/r.w;e.style.visibility="visible";let d={p:0},f=()=>{let v=En(d.p);e.style.setProperty("--v",rn(v*1.6)),a.style.transform=`translate(${Mn(o,r.x,v)}px,${Mn(l,r.y,v)}px) scale(${Mn(c,1,v)/1.5})`};t.tl.pause(0),f();let h=()=>{t.tl.kill(),gsap.killTweensOf(d),e.style.visibility="hidden",Dt.on=false,Tt.classList.remove("preso"),removeEventListener("keydown",u),$e("#passa").onclick=null,m.kill(),gsap.set("#lado,#fios",{opacity:""}),Dt.feito=true},u=v=>v.key==="Escape"&&h();addEventListener("keydown",u),$e("#passa").onclick=Dt.f=h,Dt.P=t,Dt.linha=null;let m=gsap.timeline().to(d,{p:1,duration:1,ease:"none",onUpdate:f}).add(()=>t.tl.play()).to({},{duration:t.fim+.3}).add(()=>{gsap.to("#lado",{opacity:0,duration:.4}),gsap.to("#fios",{opacity:0,duration:.5}),t.volta(r)}).to(d,{p:0,duration:.95,ease:"none",onUpdate:f},"+=.9").add(h)}};ss.querySelector("#r1 .st").insertAdjacentHTML("beforeend",`<div id="c-planta"><div id="plan"><div id="pagina" role="img" aria-label="Double page Porsche 911, pages 08 et 09 du magazine"><img src="${Br}dupla_g.webp" alt="" decoding="async"></div><svg id="fios" aria-hidden="true"></svg></div><div id="lado"><p class="leg"><span>Anatomie d’une double page</span><span>08–09</span></p><div id="ns"></div></div><button type="button" id="passa">Passer</button></div>`);var Jh=false;function m0(){if(!Rn||Jh||Dt.on||lt.on)return;if(Ct.tl&&Ct.larga(),We){scrollTo(0,0);return}Jh=true,Rn=false,Dt.feito=false,dn.tw?.kill(),Tt.classList.add("preso");let n=$e("#intro");n.style.display="",n.style.background="#000",gsap.fromTo(n,{autoAlpha:0},{autoAlpha:1,duration:.6,onComplete:()=>{scrollTo(0,0),Bt[0].s=Bt[0].ent=0,Ct.i=-1,gsap.set(Ct.P,{autoAlpha:0}),_o(),ls();let e=t=>{t.type==="wheel"&&t.deltaY<12||t.type==="keydown"&&!["ArrowDown","PageDown"," ","Escape","Enter"].includes(t.key)||ls.salta()};for(let t of["wheel","touchmove","keydown"])addEventListener(t,e,{passive:true});Yr.fim=()=>{for(let t of["wheel","touchmove","keydown"])removeEventListener(t,e);Jh=false}}})}$e("#top a").onclick=n=>{n.preventDefault(),Zr(),m0()};var Xm=0,rs=0,Xn=0,Ym=0,lt={i:-1,on:false,tw:null},sn=$e("#hs"),Jr=()=>{let n=ot.on?ot.ponto():dt.pontos[lt.i];if(sn.classList.toggle("on",!!n&&!lt.on),!n)return;sn.querySelector("b").textContent=n.x,sn.setAttribute("aria-label",n.x);let[e,t,i,s]=n.p(ut,Ue,xt);sn.classList.toggle("bo",!!i),sn.classList.toggle("gd",!i),sn.style.setProperty("--w",(i||0)+"px"),sn.style.setProperty("--h",(s||0)+"px"),sn.style.transform=`translate(${e}px,${t}px)`,sn.classList.toggle("esq",e>ut*.62)},ot={on:false,i:0,v:"",L:[["A","Essential"],["B","Stage View"],["C","Sunset Lounge"]],el:$e("#viz"),ponto:()=>({x:ot.i<2?`Loge suivante : ${ot.L[ot.i+1][1]}`:"Réserver cette loge",p:()=>xt?[ut*.86,Ue*.42]:[ut*.86,(Ue-Math.max(206,Math.min(326,Ue*.34)))*.8]}),vai(n,e){lt.on=true,sn.classList.remove("on"),ot.v=n,[...ot.el.children].forEach((i,s)=>i.setAttribute("aria-pressed",n==="vue"==!!s)),clearTimeout(ot.t);let t=()=>{if(clearTimeout(ot.t),!!ot.on){if(lt.on=false,e)return e();ot.el.classList.add("on"),Jr()}};ot.t=setTimeout(t,15e3),dt.vai(n,ot.L[ot.i][0],t)},abre(){ot.on=true,ot.i=0,ot.vai("loge")},segue(){if(ot.i<2){ot.i++,ot.el.classList.remove("on"),ot.vai("loge");return}ot.el.classList.remove("on");let n=()=>{ot.larga(),Xn=dt.retoma,Qc(3)};ot.v==="vue"?n():ot.vai("vue",n)},larga(){ot.on=false,clearTimeout(ot.t),ot.el?.classList.remove("on")}};dt&&[...ot.el.children].forEach((n,e)=>{n.onclick=()=>{let t=e?"vue":"loge";!lt.on&&ot.on&&t!==ot.v&&ot.vai(t)}});var _o=()=>{dt&&(lt.tw?.kill(),ot.larga(),lt.i=-1,lt.on=false,Xn=0,sn.classList.remove("on"),$e("#segue").classList.remove("on"))},nr=false,Zm=0,Zc=0,jr=()=>{if(!nr){nr=true,Tt.classList.remove("fechada");try{sessionStorage.setItem("arena",1)}catch{}}};try{nr=Je||!!sessionStorage.getItem("arena")}catch{nr=Je}Tt.classList.toggle("fechada",!nr);var po=n=>{if(dt){if(n>0&&lt.on&&lt.i===3&&Ds.getBoundingClientRect().top<Ue*.3){++Zc>1&&W_();return}n>0&&!lt.on&&lt.i>=0&&(!nr||ot.on)&&sn.classList.contains("on")&&Ds.getBoundingClientRect().top<Ue*.3&&(sn.classList.remove("ola"),sn.offsetWidth,sn.classList.add("ola"),++Zc>3&&(Zc=0,sn.onclick()))}},g0=0;addEventListener("keydown",n=>{["ArrowDown","PageDown"," "].includes(n.key)&&!n.repeat&&n.target===document.body&&po(1)});addEventListener("wheel",n=>{performance.now()-(po.t||0)>900&&(po.t=performance.now(),po(n.deltaY))},{passive:true});addEventListener("touchstart",n=>{g0=n.touches[0].clientY},{passive:true});addEventListener("touchend",n=>po(g0-n.changedTouches[0].clientY-30),{passive:true});function W_(){if(lt.saltou)return;lt.saltou=true,lt.tw?.kill();let n={l:dt.salta()},e=dt.cap.dur;Xn=n.l,jr(),lt.tw=gsap.to(n,{l:e,duration:We?0:1.3,ease:"power1.out",onUpdate:()=>{Xn=n.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),lt.on=false,Xn=e,Jr()}})}function Qc(n){Zc=0,lt.saltou=false,dt.solta();let e=dt.pontos[n],t=e?e.l:dt.cap.dur;lt.i=n,lt.on=true,sn.classList.remove("on"),lt.tw?.kill(),gsap.ticker.lagSmoothing(0);let i={l:Xn};lt.tw=gsap.to(i,{l:t,duration:We?0:dt.tempo(Xn,t),ease:"none",onUpdate:()=>{Xn=i.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),lt.on=false,Xn=t,n||Tt.classList.remove("preso"),e||jr(),Jr()}})}dt&&(sn.onclick=()=>{lt.on||(ot.on?ot.segue():lt.i===2&&dt.tresD?ot.abre():Qc(lt.i+1))});var q_=()=>{let n=lt.on||lt.i<dt.pontos.length;Tt.classList.remove("preso"),jr(),lt.tw?.kill(),gsap.ticker.lagSmoothing(500,33),ot.larga(),lt.on=false,lt.i=Math.max(lt.i,0),sn.classList.remove("on");let e={y:scrollY};gsap.to(e,{y:$e("#lieu").getBoundingClientRect().top+scrollY,duration:We?0:1.3,ease:"power2.inOut",onUpdate:()=>scrollTo(0,e.y),onComplete:()=>{n&&_o()}})};dt&&($e("#segue").onclick=q_);function X_(n){if(Ym+=n,!dt){rs%6===0&&Wm();return}let e=Ds.getBoundingClientRect(),t=e.top>Ue*4||e.bottom<-Ue*1.5;rs%6===0&&Wm(),!t&&e.bottom>0&&dt.pede(),e.top>Ue*.6&&lt.i>=0&&_o(),e.top<Ue&&e.bottom>0?(lt.i<0&&e.top<=2&&e.bottom>Ue*.7&&dt.pronto&&!Dt.on&&(dt.semMac&&(Xn=dt.pontos[0].l-.05),scrollTo(0,Ds.offsetTop),We||Tt.classList.add("preso"),Qc(0)),!nr&&lt.i<0&&!dt.pronto&&Rn&&(Zm+=n,Zm>14&&jr()),ot.on&&!dt.tresD&&(ot.larga(),lt.on=false,Jr()),$e("#segue").classList.toggle("on",e.top<=2),_t.on||dt.pinta(Math.max(Xn,dt.semMac?dt.pontos[0].l-.05:.35),Ym,n,rs),e.bottom<48&&$e("#top").classList.remove("some")):dt.dorme(t)}var _t={on:false,el:$e("#livre"),abre(){if(_t.on)return;_t.on=true,_t.ant=document.activeElement,_t.el.querySelector("img").src="img/arena.webp",dt.larga(),Tt.classList.add("preso"),_t.el.className="on",_t.el.inert=false;let n=document.createElement("iframe");n.name="arena-libre",n.title="GRIDX Arena en 3D",n.src="arena/index.html?libre"+(xt?"&leve":""),_t.el.prepend(_t.f=n),clearTimeout(_t.t),_t.t=setTimeout(()=>_t.el.classList.contains("ok")||_t.el.classList.add("falha"),45e3),$e("#fecha3").focus()},fecha(){_t.on&&(_t.on=false,clearTimeout(_t.t),_t.el.className="",_t.el.inert=true,Tt.classList.remove("preso"),_t.f?.remove(),_t.f=null,_t.ant?.focus?.({preventScroll:true}))}};addEventListener("message",n=>{!_t.f||n.source!==_t.f.contentWindow||(n.data==="arena:livre"&&(_t.el.classList.remove("falha"),_t.el.classList.add("ok"),_t.f.focus()),n.data==="arena:semgl"&&(_t.el.classList.remove("ok"),_t.el.classList.add("falha")),n.data==="arena:fecha"&&_t.fecha())});dt&&($e("#entra").onclick=_t.abre);dt&&($e("#fecha3").onclick=_t.fecha);addEventListener("keydown",n=>n.key==="Escape"&&_t.fecha());var Gi=$e("#menu"),tr=$e("#bmenu"),Zr=()=>{Tt.classList.remove("pre"),Gi.classList.remove("on"),Gi.inert=true,tr.setAttribute("aria-expanded",false),tr.textContent="Menu",Kc.classList.remove("men")};tr.onclick=()=>{if(Gi.classList.contains("on")){Zr();return}!Rn&&!Tt.classList.contains("pre")||(Gi.classList.add("on"),Gi.inert=false,tr.setAttribute("aria-expanded",true),tr.textContent="Fermer",Kc.classList.add("men"))};$e("#imenu").onclick=()=>{Tt.classList.add("pre"),tr.click()};Gi.onclick=n=>{let e=n.target.closest("[data-v]");if(e){Rn||ls.larga?.(),Dt.on&&Dt.f(),_o(),Tt.classList.remove("preso");let t=e.dataset.v;(t==="profil"||t==="projets"||t==="contact")&&jr();let i=t==="r1"?vo(Bt[0],0):$e("#"+t).getBoundingClientRect().top+scrollY;Zr(),td(i),t!=="c-arena"&&_o()}else n.target===Gi&&Zr()};addEventListener("keydown",n=>{n.key==="Escape"&&Gi.classList.contains("on")&&(Zr(),tr.focus())});addEventListener("wheel",()=>Gi.classList.contains("on")&&Zr(),{passive:true});var Kc=$e("#top"),Jm=null,jm=false;function Y_(){let n=s=>{let r=s.getBoundingClientRect();return r.top<=27&&r.bottom>=27},e=n(Ds),t=e||Bt.some(s=>s.q>.93&&n(s.st))||Wi.some(s=>s.on&&!s.el.dataset.f&&s.w>ut*.85&&n(s.q));t!==Jm&&(Jm=t,Kc.classList.toggle("esc",t));let i=(!t||Je&&e)&&!Bt.some(s=>n(s.st));i!==jm&&(jm=i,Kc.classList.toggle("liso",i))}function x0(n){requestAnimationFrame(x0);let e=Math.min(.05,(n-Xm)/1e3||0);if(Xm=n,rs++,!xt&&rs%20===0&&innerHeight!==Ue&&(Dt.on&&Dt.f(),Ls()),rs%4===0&&Y_(),Bt.forEach(t=>d0(t,e)),Rn){X_(e);for(let t of Wi)t.on&&!cn.on&&z_(t,e,rs)}(cn.on||Jt.g)&&Jt.passo(e,rs),Rn&&i0.forEach(t=>{cn.on||t.passo(e),t.rege()}),er()}var Z_=$e("#desce"),J_=$e("#ng");function er(){let n=Gi.classList.contains("on")||gt.on||Dt.on||cn.on||!Rn,e=!n&&it?Bt.find(i=>{let s=i.e.getBoundingClientRect();return i.gr&&s.top<=4&&s.bottom>=Ue-4}):null,t=!!e;if(e){let i=0;for(let r=0;r<20;r++){let a=it.px(r);i=Math.max(i,a.y+a.w*2/3)}let s=Math.round((i+Ue)/2)+"px";er.cabe=!xt||Ue-i>90,s!==er.y&&(er.y=s,Tt.style.setProperty("--dy",s))}t!==er.k&&(er.k=t,Z_.classList.toggle("on",t&&er.cabe),J_.classList.toggle("on",t))}history.scrollRestoration="manual";(async()=>{Tt.classList.add("preso"),Ls(),await zp(),We&&($e("#intro").style.display="none",Yr()),requestAnimationFrame(x0);let n=null,e,t=new Promise(i=>{e=i});if(!We&&jc.viu?n=ls(void 0,t):We||await new Promise(i=>{n=ls(i)}),Je?window.PAGINAS=Object.fromEntries(mo.map(i=>[i,`img/pagina/${i}.webp`])):await Cs("paginas"),yo.revista=true,Ls(),We&&p0(),await l0(),jc.viu||await n,await Promise.all([Cs("nosi"),Cs("expo911"),Cs("mupis"),Cs("vivo")]),await Promise.all([A911.carrega(FOTOS911),NOSI.carrega(),MUPIS.carrega(),Je?0:VIVO.carrega()]),xo=window.MOTOR=true,await e0(),!Je){await Promise.all([Cs("cartoes"),Cs("telefone")]),await Cs("cartoes911");{let i=document.createElement("canvas");i.width=2400,i.height=53;let s=i.getContext("2d");s.fillStyle="#0c0c0c",s.fillRect(0,0,2400,53),s.fillStyle="#fff",s.textBaseline="middle";for(let r=0;r<4;r++)s.font="30px Titulo,TituloA,serif",s.fillText("GALLERIA 610",r*600+30,28),s.font="17px Texto",s.fillText("THE SHAPE OF SPEED",r*600+290,28);CARTOES.gl=i.toDataURL(),CARTOES.gv=Tm($e)}}yo.pecas=true,Ls(),window.site3.tudo=1,e()})();var Km,Qm=0;addEventListener("resize",()=>{clearTimeout(Km),Km=setTimeout(()=>{(Tt.clientWidth!==Qm||!xt)&&(Qm=Tt.clientWidth,Ls())},120)});addEventListener("load",Ls);window.site3={DES:i0,MO:Jt,abreFim:jr,arS:n=>{Xn=n},marca:Jr,PG:gt,DO:cn,filme:ls,vira:dn,recomeca:m0,revs:Bt,vivos:Wi,anda:d0,mede:Ls,desenha:$m,PL:Dt,AF:lt,L3:_t,yde:vo,salto:td,arVai:Qc,rev:()=>it};if(/[?&]v\b/.test(location.search)){let n=document.createElement("p");n.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99;margin:0;padding:6px 10px;background:#000;color:#fff;font:12px/1.4 monospace;pointer-events:none";let e=()=>{n.textContent=`v9 ${Je?"mobile, sans 3D":"ordinateur, 3D"}${parent!==window?", iframe":""}, ${innerWidth} × ${innerHeight}`};e(),setInterval(e,1e3),document.body.append(n)}Je&&mm(Ds,We);/[?&]vue\b/.test(location.search)&&addEventListener("wheel",n=>{for(let t=n.target;t&&t!==document.body&&t!==Tt;t=t.parentElement)if(t.scrollHeight>t.clientHeight+1&&/auto|scroll/.test(getComputedStyle(t).overflowY)&&(n.deltaY<0?t.scrollTop>0:t.scrollTop<t.scrollHeight-t.clientHeight-1))return;let e=Tt.scrollHeight-innerHeight-1;(Tt.classList.contains("preso")||(n.deltaY<0?scrollY<=0:scrollY>=e))&&n.preventDefault()},{passive:false})})();
