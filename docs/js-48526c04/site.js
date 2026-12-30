(()=>{var Gd=0,Du=1,Wd=2;var oi=1,Pl=2,Li=3,zn=0,Nt=1,Qt=2,Ws=0,Cr=1,Nu=2,Uu=3,Fu=4,qd=5;var qs=100,Xd=101,Yd=102,Zd=103,Jd=104,Kd=200,jd=201,Qd=202,$d=203,Ou=204,Bu=205,ef=206,tf=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,Jo=0,Ko=1,jo=2,vr=3,Qo=4,$o=5,el=6,tl=7,Il=0,uf=1,hf=2,Di=0,zu=1,ku=2,Hu=3,La=4,Vu=5,Gu=6,Wu=7;var qu=300,Ji=301,gs=302,Xs=303,Da=304,cs=1e3,Mi=1001,nl=1002,kt=1003,Ll=1004;var Xu=1005;var _n=1006,df=1007;var Ys=1008;var En=1009,Yu=1010,Zu=1011,Pr=1012,Dl=1013,li=1014,kn=1015,ci=1016,Nl=1017,Ul=1018,Zs=1020,Ju=35902,Ku=35899,ju=1021,Qu=1022,ui=1023,Si=1026,Ni=1027,Fl=1028,Ol=1029,xs=1030,Bl=1031;var zl=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,kl=35840,Hl=35841,Vl=35842,Gl=35843,Wl=36196,ql=37492,Xl=37496,Yl=37488,Zl=37489,Ba=37490,Jl=37491,Kl=37808,jl=37809,Ql=37810,$l=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,uc=36492,hc=36494,dc=36495,fc=36283,pc=36284,za=36285,mc=36286;var sa=2300,il=2301,Xo=2302,_u=2303,Su=2400,bu=2401,Tu=2402;var ff=3200;var ka=0,pf=1,Ki="",Ft="srgb",ra="srgb-linear",aa="linear",bt="srgb";var Yo=7680;var mf=519,gf=512,xf=513,vf=514,$u=515,yf=516,Mf=517,eh=518,th=519,_f=35044;var nh="300 es",Xn=2e3,yr=2001;function l0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return true;return false}var c0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(c0.Float16Array=Float16Array);function u0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sf(){let n=Mr("canvas");return n.style.display="block",n}var ld={},_r=null;function ih(...n){let e="THREE."+n.shift();_r?_r("log",e,...n):console.log(e,...n)}function bf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=bf(n);let e="THREE."+n.shift();if(_r)_r("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=bf(n);let e="THREE."+n.shift();if(_r)_r("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yn(...n){let e=n.join(" ");e in ld||(ld[e]=true,Je(...n))}function Tf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Af={[Jo]:Jo,[jo]:el,[Qo]:Qo,[vr]:$o,[Ko]:Ko,[el]:jo,[tl]:tl,[$o]:vr},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?false:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zc=Math.PI/180,sl=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function h0(n,e){return(n%e+e)%e}function Jc(n,e,t){return(1-t)*n+t*e}function gc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function sh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function f0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=sh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Me=class{static{this.prototype.isVector2=true}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=true,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==g){let p=l*h+c*d+u*g+f*v;p<0&&(h=-h,d=-d,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),S=Math.sin(M);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S,l=l*m+h*o,c=c*m+d*o,u=u*m+g*o,f=f*m+v*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+g*o,f=f*m+v*o;let M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*f+l*d-c*h,e[t+1]=l*g+u*h+c*f-o*d,e[t+2]=c*g+u*d+o*h-l*f,e[t+3]=u*g-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=true){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f+h*d*g;break;case"YZX":this._x=h*u*f+c*d*g,this._y=c*d*f+h*u*g,this._z=c*u*g-h*d*f,this._w=c*u*f-h*d*g;break;case"XZY":this._x=h*u*f-c*d*g,this._y=c*d*f-h*u*g,this._z=c*u*g+h*d*f,this._w=c*u*f+h*d*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===true&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=true}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kc.copy(this).projectOnVector(e),this.sub(Kc)}reflect(e){return this.sub(Kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kc=new W,cd=new wn,Qe=class{static{this.prototype.isMatrix3=true}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],M=s[1],S=s[4],y=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*v+o*M+l*A,r[3]=a*p+o*S+l*T,r[6]=a*m+o*y+l*x,r[1]=c*v+u*M+f*A,r[4]=c*p+u*S+f*T,r[7]=c*m+u*y+f*x,r[2]=h*v+d*M+g*A,r[5]=h*p+d*S+g*T,r[8]=h*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,g=t*f+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return false;return true}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new Qe,ud=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let n={enabled:true,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===false||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:ud,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:ud,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var ct=p0();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=Mr("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,Sr=class{constructor(e=null){this.isTextureSource=true,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Ir(),this.data=e,this.dataReady=true,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===true&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qc(s[a].image)):r.push(Qc(s[a]))}else r=Qc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var g0=0,$c=new W,mn=class n extends bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=_n,a=Ys,o=ui,l=En,c=n.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=true,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Ir(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=true,this.matrix=new Qe,this.generateMipmaps=true,this.mipmapsAutoUpdate=true,this.premultiplyAlpha=false,this.flipY=true,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=false,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=false,this.normalized=false}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=true,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===true&&(this.version++,this.source.needsUpdate=true)}set needsPMREMUpdate(e){e===true&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=qu;mn.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=true}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,A=(m+1)/2,T=(u+h)/4,x=(f+v)/4,_=(g+p)/4;return S>y&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=T/i,r=x/i):y>A?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=T/s,r=_/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=_/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-v)/M,this.z=(h-u)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:false,internalFormat:null,minFilter:_n,depthBuffer:true,stencilBuffer:false,resolveColorBuffer:true,resolveDepthBuffer:true,resolveStencilBuffer:true,storeMultisampledColorBuffer:true,storeMultisampledDepthBuffer:true,storeMultisampledStencilBuffer:true,depthTexture:null,samples:0,count:1,depth:1,multiview:false,useArrayDepthTexture:false},i),this.isRenderTarget=true,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=false,this.viewport=new Rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=true,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:false,flipY:false,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==true&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=true,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends al{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=true}},oa=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=true,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Mi,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=true,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Mi,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class n{static{this.prototype.isMatrix4=true}constructor(e,t,i,s,r,a,o,l,c,u,f,h,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,h,d,g,v,p)}set(e,t,i,s,r,a,o,l,c,u,f,h,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,g=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,g=c*u,v=c*f;t[0]=h+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,g=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,g=o*u,v=o*f;t[0]=l*u,t[4]=g*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=g*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+g,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x0,e,v0)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),rs.crossVectors(i,Ln),rs.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),rs.crossVectors(i,Ln)),rs.normalize(),vo.crossVectors(Ln,rs),s[0]=rs.x,s[4]=vo.x,s[8]=Ln.x,s[1]=rs.y,s[5]=vo.y,s[9]=Ln.y,s[2]=rs.z,s[6]=vo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],M=i[3],S=i[7],y=i[11],A=i[15],T=s[0],x=s[4],_=s[8],P=s[12],w=s[1],D=s[5],O=s[9],I=s[13],U=s[2],B=s[6],G=s[10],R=s[14],z=s[3],H=s[7],L=s[11],q=s[15];return r[0]=a*T+o*w+l*U+c*z,r[4]=a*x+o*D+l*B+c*H,r[8]=a*_+o*O+l*G+c*L,r[12]=a*P+o*I+l*R+c*q,r[1]=u*T+f*w+h*U+d*z,r[5]=u*x+f*D+h*B+d*H,r[9]=u*_+f*O+h*G+d*L,r[13]=u*P+f*I+h*R+d*q,r[2]=g*T+v*w+p*U+m*z,r[6]=g*x+v*D+p*B+m*H,r[10]=g*_+v*O+p*G+m*L,r[14]=g*P+v*I+p*R+m*q,r[3]=M*T+S*w+y*U+A*z,r[7]=M*x+S*D+y*B+A*H,r[11]=M*_+S*O+y*G+A*L,r[15]=M*P+S*I+y*R+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],M=l*d-c*h,S=o*d-c*f,y=o*h-l*f,A=a*d-c*u,T=a*h-l*u,x=a*f-o*u;return t*(v*M-p*S+m*y)-i*(g*M-p*A+m*T)+s*(g*S-v*A+m*x)-r*(g*y-v*T+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],M=t*o-i*a,S=t*l-s*a,y=t*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,_=u*v-f*g,P=u*p-h*g,w=u*m-d*g,D=f*p-h*v,O=f*m-d*v,I=h*m-d*p,U=M*I-S*O+y*D+A*w-T*P+x*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(o*I-l*O+c*D)*B,e[1]=(s*O-i*I-r*D)*B,e[2]=(v*x-p*T+m*A)*B,e[3]=(h*T-f*x-d*A)*B,e[4]=(l*w-a*I-c*P)*B,e[5]=(t*I-s*w+r*P)*B,e[6]=(p*y-g*x-m*S)*B,e[7]=(u*x-h*y+d*S)*B,e[8]=(a*O-o*w+c*_)*B,e[9]=(i*w-t*O-r*_)*B,e[10]=(g*T-v*y+m*M)*B,e[11]=(f*y-u*T-d*M)*B,e[12]=(o*P-a*D-l*_)*B,e[13]=(t*D-i*P+s*_)*B,e[14]=(v*S-g*A-p*M)*B,e[15]=(u*A-f*S+h*M)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,g=r*f,v=a*u,p=a*f,m=o*f,M=l*c,S=l*u,y=l*f,A=i.x,T=i.y,x=i.z;return s[0]=(1-(v+m))*A,s[1]=(d+y)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(h+m))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(g+S)*x,s[9]=(p-M)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,u=1/o,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,t.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Xn,l=false){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===yr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xn,l=false){let c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Xn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===yr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return false;return true}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ir=new W,ni=new vt,x0=new W(0,0,0),v0=new W(1,1,1),rs=new W,vo=new W,Ln=new W,dd=new vt,fd=new wn,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=true,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=true){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===true&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y0=0,pd=new W,sr=new wn,Vi=new vt,yo=new W,Jr=new W,M0=new W,_0=new wn,md=new W(1,0,0),gd=new W(0,1,0),xd=new W(0,0,1),vd={type:"added"},S0={type:"removed"},rr={type:"childadded",child:null},eu={type:"childremoved",child:null},tu=true,nu=true,Sn=class n extends bi{constructor(){super(),this.isObject3D=true,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new Ti,i=new wn,s=new W(1,1,1);function r(){i.setFromEuler(t,false)}function a(){t.setFromQuaternion(i,void 0,false)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:true,enumerable:true,value:e},rotation:{configurable:true,enumerable:true,value:t},quaternion:{configurable:true,enumerable:true,value:i},scale:{configurable:true,enumerable:true,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Qe}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=tu,this.matrixWorldAutoUpdate=nu,this.matrixWorldNeedsUpdate=false,this.layers=new la,this.visible=true,this.castShadow=false,this.receiveShadow=false,this.frustumCulled=true,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=false,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,true)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yo.copy(e):yo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(true,false),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Jr,yo,this.up):Vi.lookAt(yo,Jr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Vi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),rr.child=e,this.dispatchEvent(rr),rr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(true,false),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(true,false),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(false,true),e.dispatchEvent(vd),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(true,false),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Jr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Jr,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(true,false);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return true}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===false)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=true}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===true&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=false,e=true);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=false){let s=this.parent;if(e===true&&s!==null&&s.updateWorldMatrix(true,false)===true&&(i=true),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===true&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=false,i=true),t===true){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(false,true,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==true&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=true){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===true)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nu=e}};Sn.DEFAULT_UP=new W(0,1,0);var zt=class extends Sn{constructor(){super(),this.isGroup=true,this.type="Group"}},b0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=false,this._hand.visible=false,this._hand.joints={},this._hand.inputState={pinching:false}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=false,this._targetRay.visible=false,this._targetRay.hasLinearVelocity=false,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=false,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=false,this._grip.visible=false,this._grip.hasLinearVelocity=false,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=false,this._grip.angularVelocity=new W,this._grip.eventsEnabled=false),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=false),this._grip!==null&&(this._grip.visible=false),this._hand!==null&&(this._hand.visible=false),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=true;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=true,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=false,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=true,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=true,r.linearVelocity?(l.hasLinearVelocity=true,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=false,r.angularVelocity?(l.hasAngularVelocity=true,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=false,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=true,s.linearVelocity?(o.hasLinearVelocity=true,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=false,s.angularVelocity?(o.hasAngularVelocity=true,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=false,this.dispatchEvent(b0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zt;i.matrixAutoUpdate=false,i.visible=false,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function iu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=true,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=h0(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=iu(a,r,e+1/3),this.g=iu(a,r,e),this.b=iu(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return ct.workingToColorSpace(pn.copy(this),e),Math.round(at(pn.r*255,0,255))*65536+Math.round(at(pn.g*255,0,255))*256+Math.round(at(pn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ft){ct.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(Ns),ii.s===0&&(ii.h=Ns.h),Ns.s===0&&(Ns.h=ii.h);let i=Jc(ii.h,Ns.h,t),s=Jc(ii.s,Ns.s,t),r=Jc(ii.l,Ns.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new nt;nt.NAMES=wf;var Un=class extends Sn{constructor(){super(),this.isScene=true,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new W,Gi=new W,su=new W,Wi=new W,ar=new W,or=new W,yd=new W,ru=new W,au=new W,ou=new W,lu=new Rt,cu=new Rt,uu=new Rt,ca=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){si.subVectors(s,t),Gi.subVectors(i,t),su.subVectors(e,t);let a=si.dot(si),o=si.dot(Gi),l=si.dot(su),c=Gi.dot(Gi),u=Gi.dot(su),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?false:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return lu.setScalar(0),cu.setScalar(0),uu.setScalar(0),lu.fromBufferAttribute(e,t),cu.fromBufferAttribute(e,i),uu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lu,r.x),a.addScaledVector(cu,r.y),a.addScaledVector(uu,r.z),a}static isFrontFacing(e,t,i,s){return si.subVectors(i,t),Gi.subVectors(e,t),si.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),si.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,i),or.subVectors(r,i),ru.subVectors(e,i);let l=ar.dot(ru),c=or.dot(ru);if(l<=0&&c<=0)return t.copy(i);au.subVectors(e,s);let u=ar.dot(au),f=or.dot(au);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ar,a);ou.subVectors(e,r);let d=ar.dot(ou),g=or.dot(ou);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(or,o);let p=u*g-d*f;if(p<=0&&f-u>=0&&d-g>=0)return yd.subVectors(r,s),o=(f-u)/(f-u+(d-g)),t.copy(s).addScaledVector(yd,o);let m=1/(p+v+h);return a=v*m,o=h*m,t.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=true,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=false){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=false){e.updateWorldMatrix(false,false);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===true&&r!==void 0&&e.isInstancedMesh!==true&&e.isBatchedMesh!==true)for(let a=0,o=r.count;a<o;a++)e.isMesh===true?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?false:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Kr),_o.subVectors(this.max,Kr),lr.subVectors(e.a,Kr),cr.subVectors(e.b,Kr),ur.subVectors(e.c,Kr),!hu(T0,lr,cr,ur,_o)))return false;as.subVectors(cr,lr),os.subVectors(ur,cr),Us.subVectors(lr,ur);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Us.z,Us.y,as.z,0,-as.x,os.z,0,-os.x,Us.z,0,-Us.x,-as.y,as.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return hu(t,lr,cr,ur,_o)?(So.crossVectors(as,os),t=[So.x,So.y,So.z],hu(t,lr,cr,ur,_o)):false}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new W,new W,new W,new W,new W,new W,new W,new W],ri=new W,Mo=new Ai,lr=new W,cr=new W,ur=new W,as=new W,os=new W,Us=new W,Kr=new W,_o=new W,So=new W,Fs=new W,T0=[1,0,0,0,1,0,0,0,1];function hu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return false}return true}var Jt=new W,bo=new Me,A0=0,Kt=class extends bi{constructor(e,t,i=false){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=true,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?sh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===true&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):d0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):f0(e,this.array)}};var ua=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ha=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Dt=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},w0=new Ai,jr=new W,du=new W,us=class{constructor(e=new W,t=-1){this.isSphere=true,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return false;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(jr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===true?this.radius=Math.max(this.radius,e.radius):(du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(du)),this.expandByPoint(jr.copy(e.center).sub(du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E0=0,qn=new vt,fu=new Sn,hr=new W,Dn=new Ai,Qr=new Ai,vi=new W,To=new W,Ao=new W,rn=class n extends bi{constructor(){super(),this.isBufferGeometry=true,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=false,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=false}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l0(e)?ha:ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=true);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=true}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=true),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=true,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return fu.lookAt(e),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=true}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(To.addVectors(this.boundingBox.min,Dn.min),Ao.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(To),this.boundingBox.expandByPoint(Ao)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(To.addVectors(Dn.min,Qr.min),Ao.addVectors(Dn.max,Qr.max),Dn.expandByPoint(To),Dn.expandByPoint(Ao)):(Dn.expandByPoint(Qr.min),Dn.expandByPoint(Qr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)vi.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),vi.add(hr)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new W,l[P]=new W;let u=new W,f=new W,h=new W,d=new Me,g=new Me,v=new Me,p=new W,m=new W;function M(P,w,D){c[P]=c[w]=c[D]=1,u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,D),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,w),v.fromBufferAttribute(r,D),f.sub(u),h.sub(u),g.sub(d),v.sub(d);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(O),o[P].add(p),o[w].add(p),o[D].add(p),l[P].add(m),l[w].add(m),l[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,w=S.length;P<w;++P){let D=S[P],O=D.start,I=D.count;for(let U=O,B=Math.min(e.count,O+I);U<B;U+=3)M(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new W,A=new W,T=new W,x=new W;function _(P){T.fromBufferAttribute(s,P),x.copy(T);let w=o[P];y.copy(w),y.sub(T.multiplyScalar(T.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),A.crossVectors(x,w);let O=A.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,w=i.count;P<w;++P)c[P]&&_(P);this._transformed=true}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=true}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[d++]}return new Kt(h,u,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===true?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==true){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=false;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=true)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pu=new W,R0=new W,C0=new Qe,ai=class{constructor(e=new W(1,0,0),t=0){this.isPlane=true,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pu.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=true){let s=e.delta(pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===true&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||C0.getNormalMatrix(e),s=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},P0=0,wi=class extends bi{constructor(){super(),this.isMaterial=true,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Cr,this.side=zn,this.vertexColors=false,this.opacity=1,this.transparent=false,this.alphaHash=false,this.blendSrc=Ou,this.blendDst=Bu,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=true,this.depthWrite=true,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=false,this.clippingPlanes=null,this.clipIntersection=false,this.clipShadows=false,this.shadowSide=null,this.colorWrite=true,this.precision=null,this.polygonOffset=false,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=false,this.alphaToCoverage=false,this.premultipliedAlpha=false,this.forceSinglePass=false,this.allowOverride=true,this.visible=true,this.toneMapped=true,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===false&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===true&&this.version++}};var Xi=new W,mu=new W,wo=new W,Eo=new W,ll=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){mu.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(mu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(wo),o=Eo.dot(this.direction),l=-Eo.dot(wo),c=Eo.lengthSq(),u=Math.abs(1-a*a),f,h,d,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mu).addScaledVector(wo,h),d}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?false:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,M=i.y-a.y,S=i.z-a.z,y=Math.abs(l),A=Math.abs(c),T=Math.abs(u),x,_,P,w,D,O,I,U,B,G,R,z;if(y>=A&&y>=T?(P=l,O=f,B=g,z=m,l>=0?(x=c,_=u,w=h,D=d,I=v,U=p,G=M,R=S):(x=u,_=c,w=d,D=h,I=p,U=v,G=S,R=M)):A>=T?(P=c,O=h,B=v,z=M,c>=0?(x=u,_=l,w=d,D=f,I=p,U=g,G=S,R=m):(x=l,_=u,w=f,D=d,I=g,U=p,G=m,R=S)):(P=u,O=d,B=p,z=S,u>=0?(x=l,_=c,w=f,D=h,I=g,U=v,G=m,R=M):(x=c,_=l,w=h,D=f,I=v,U=g,G=M,R=m)),P===0)return null;let H=x/P,L=_/P,q=1/P,Y=w-H*O,te=D-L*O,F=I-H*B,K=U-L*B,ue=G-H*z,_e=R-L*z,se=ue*K-_e*F,de=Y*_e-te*ue,we=F*te-K*Y;if(s){if(se<0||de<0||we<0)return null}else if((se<0||de<0||we<0)&&(se>0||de>0||we>0))return null;let he=se+de+we;if(he===0)return null;let Le=q*(se*O+de*B+we*z);return(he>0?Le<0:Le>0)?null:this.at(Le/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=true,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new vt,Os=new ll,Ro=new us,_d=new W,Co=new W,Po=new W,Io=new W,Sd=new W,bd=new W,Td=new W,Lo=new Me,Do=new Me,No=new Me,gu=new Rt,Uo=new Rt,Ad=new W,Fo=new W,De=class extends Sn{constructor(e=new rn,t=new Fn){super(),this.isMesh=true,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Uo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(gu.fromBufferAttribute(a[c],t),o?Uo.addScaledVector(gu,f):Uo.addScaledVector(gu.sub(i),f))}i.add(Uo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Ro.containsPoint(Os.origin)===false&&(Os.intersectSphere(Ro,_d)===null||Os.origin.distanceToSquared(_d)>(e.far-e.near)**2))&&(Md.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Md),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===false)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,A=S;y<A;y+=3){let T=o.getX(y),x=o.getX(y+1),_=o.getX(y+2);s=Oo(this,m,e,i,c,u,f,T,x,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let M=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=Oo(this,a,e,i,c,u,f,M,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=M,A=S;y<A;y+=3){let T=y,x=y+1,_=y+2;s=Oo(this,m,e,i,c,u,f,T,x,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let M=p,S=p+1,y=p+2;s=Oo(this,a,e,i,c,u,f,M,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function I0(n,e,t,i,s,r,a,o){let l;if(e.side===Nt?l=i.intersectTriangle(a,r,s,true,o):l=i.intersectTriangle(s,r,a,e.side===zn,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fo);return c<t.near||c>t.far?null:{distance:c,point:Fo.clone(),object:n}}function Oo(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Co),n.getVertexAttribute("position",l,Po),n.getVertexAttribute("position",c,Io);let u=I0(n,e,t,i,Co,Po,Io,Ad);if(u){let f=new W;ca.getBarycoord(Ad,Co,Po,Io,f),s&&(n.getVertexAttribute("uv",o,Lo),n.getVertexAttribute("uv",l,Do),n.getVertexAttribute("uv",c,No),u.uv=new Me().addScaledVector(Lo,f.x).addScaledVector(Do,f.y).addScaledVector(No,f.z)),r&&(n.getVertexAttribute("uv1",o,Lo),n.getVertexAttribute("uv1",l,Do),n.getVertexAttribute("uv1",c,No),u.uv1=new Me().addScaledVector(Lo,f.x).addScaledVector(Do,f.y).addScaledVector(No,f.z)),a&&(n.getVertexAttribute("normal",o,Sd),n.getVertexAttribute("normal",l,bd),n.getVertexAttribute("normal",c,Td),u.normal=new W().addScaledVector(Sd,f.x).addScaledVector(bd,f.y).addScaledVector(Td,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};ca.getNormal(Co,Po,Io,h.normal),u.face=h,u.barycoord=f}return u}var da=class extends mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=kt,u=kt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=true,this.image={data:e,width:t,height:i},this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}};var fa=class extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=true,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=true,e}},dr=new vt,wd=new vt,Bo=[],Ed=new Ai,L0=new vt,$r=new De,ea=new us,pa=class extends De{constructor(e,t,i){super(e,t),this.isInstancedMesh=true,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),Ed.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),ea.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==false))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),wd.multiplyMatrices(i,dr),$r.matrixWorld=wd,$r.raycast(e,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=r,l.object=this,t.push(l)}Bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new da(new Float32Array(s*this.count),s,this.count,Fl,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new us,D0=new Me(.5,.5),zo=new W,hs=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=false){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],M=r[12],S=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,m-g,A-M).normalize(),s[1].setComponents(c+a,d+u,m+g,A+M).normalize(),s[2].setComponents(c+o,d+f,m+v,A+S).normalize(),s[3].setComponents(c-o,d-f,m-v,A-S).normalize(),i)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,d-h,m-p,A-y).normalize();else if(s[4].setComponents(c-l,d-h,m-p,A-y).normalize(),t===Xn)s[5].setComponents(c+l,d+h,m+p,A+y).normalize();else if(t===yr)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=D0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return false;return true}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zo.x=s.normal.x>0?e.max.x:e.min.x,zo.y=s.normal.y>0?e.max.y:e.min.y,zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zo)<0)return false}return true}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return false;return true}clone(){return new this.constructor().copy(this)}},Rd=new vt,cl=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hs),i[s].setFromProjectionMatrix(Rd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return true;return false}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return true;return false}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return true;return false}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return true;return false}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return true;return false}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ma=class extends mn{constructor(e=[],t=Ji,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=true,this.flipY=false}get images(){return this.image}set images(e){this.image=e}},Zn=class extends mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=true,this.needsUpdate=true}};var Zi=class extends mn{constructor(e,t,i=li,s,r,a,o=kt,l=kt,c,u=Si,f=1){if(u!==Si&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=true,this.flipY=false,this.generateMipmaps=false,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ga=class extends Zi{constructor(e,t=li,i=Ji,s,r,a=kt,o=kt,l,c=Si){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=true,this.isCubeTexture=true}get images(){return this.image}set images(e){this.image=e}},xa=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=true}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2));function g(v,p,m,M,S,y,A,T,x,_,P){let w=y/x,D=A/_,O=y/2,I=A/2,U=T/2,B=x+1,G=_+1,R=0,z=0,H=new W;for(let L=0;L<G;L++){let q=L*D-I;for(let Y=0;Y<B;Y++){let te=Y*w-O;H[v]=te*M,H[p]=q*S,H[m]=U,c.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[m]=T>0?1:-1,u.push(H.x,H.y,H.z),f.push(Y/x),f.push(1-L/_),R+=1}}for(let L=0;L<_;L++)for(let q=0;q<x;q++){let Y=h+q+B*L,te=h+q+B*(L+1),F=h+(q+1)+B*(L+1),K=h+(q+1)+B*L;l.push(Y,te,K),l.push(te,F,K),z+=6}o.addGroup(d,z,P),d+=z,h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var va=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=false,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],g=0,v=[],p=i/2,m=0;M(),a===false&&(e>0&&S(true),t>0&&S(false)),this.setIndex(u),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2));function M(){let y=new W,A=new W,T=0,x=(t-e)/i;for(let _=0;_<=r;_++){let P=[],w=_/r,D=w*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,U=I*l+o,B=Math.sin(U),G=Math.cos(U);A.x=D*B,A.y=-w*i+p,A.z=D*G,f.push(A.x,A.y,A.z),y.set(B,x,G).normalize(),h.push(y.x,y.y,y.z),d.push(I,1-w),P.push(g++)}v.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let w=v[P][_],D=v[P+1][_],O=v[P+1][_+1],I=v[P][_+1];(e>0||P!==0)&&(u.push(w,D,I),T+=3),(t>0||P!==r-1)&&(u.push(D,O,I),T+=3)}c.addGroup(m,T,0),m+=T}function S(y){let A=g,T=new Me,x=new W,_=0,P=y===true?e:t,w=y===true?1:-1;for(let O=1;O<=s;O++)f.push(0,p*w,0),h.push(0,w,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let U=O/s*l+o,B=Math.cos(U),G=Math.sin(U);x.x=P*G,x.y=p*w,x.z=P*B,f.push(x.x,x.y,x.z),h.push(0,w,0),T.x=B*.5+.5,T.y=G*.5*w+.5,d.push(T.x,T.y),g++}for(let O=0;O<s;O++){let I=A+O,U=D+O;y===true?u.push(U,U+1,I):u.push(U+1,U,I),_+=3}c.addGroup(m,_,y===true?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=false,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=false;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=true,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=false){let i=new W,s=[],r=[],a=[],o=new W,l=new vt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===true){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends On{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=false,l=0){super(),this.isEllipseCurve=true,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===true&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Tr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=true,this.type="ArcCurve"}};function rh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Cd=new W,Pd=new W,xu=new rh,vu=new rh,yu=new rh,hl=class extends On{constructor(e=[],t=false,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=true,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Pd.subVectors(s[0],s[1]).add(s[0]),c=Pd);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Cd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Cd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),p=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),xu.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,g,v,p),vu.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,g,v,p),yu.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(xu.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),vu.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),yu.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(xu.calc(l),vu.calc(l),yu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Id(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function N0(n,e){let t=1-n;return t*t*e}function U0(n,e){return 2*(1-n)*n*e}function F0(n,e){return n*n*e}function na(n,e,t,i){return N0(n,e)+U0(n,t)+F0(n,i)}function O0(n,e){let t=1-n;return t*t*t*e}function B0(n,e){let t=1-n;return 3*t*t*n*e}function z0(n,e){return 3*(1-n)*n*n*e}function k0(n,e){return n*n*n*e}function ia(n,e,t,i,s){return O0(n,e)+B0(n,t)+z0(n,i)+k0(n,s)}var ya=class extends On{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=true,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends On{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=true,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y),ia(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends On{constructor(e=new Me,t=new Me){super(),this.isLineCurve=true,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends On{constructor(e=new W,t=new W){super(),this.isLineCurve3=true,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends On{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=true,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends On{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=true,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends On{constructor(e=[]){super(),this.isSplineCurve=true,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Id(o,l.x,c.x,u.x,f.x),Id(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Au=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:hl,CubicBezierCurve:ya,CubicBezierCurve3:dl,EllipseCurve:Tr,LineCurve:Ma,LineCurve3:fl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:pl,SplineCurve:Sa}),ml=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=false,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===true?"LineCurve":"LineCurve3";this.curves.push(new Au[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=true,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Au[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zs=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ma(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _a(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ya(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Tr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ri=class extends zs{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new zs().fromJSON(s))}return this}};function H0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Ef(n,0,s,t,true),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=X0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=n[h],g=n[h+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return ba(r,a,t,o,l,c,0),a}function Ef(n,e,t,i,s){let r;if(s===ig(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ld(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ld(a/i|0,n[a],n[a+1],r);return r&&Ar(r,r.next)&&(Aa(r),r=r.next),r}function ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=false,!t.steiner&&(Ar(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;i=true}else t=t.next;while(i||t!==e);return e}function ba(n,e,t,i,s,r,a){if(!n)return;!a&&r&&j0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?G0(n,i,s,r):V0(n)){e.push(l.i,n.i,c.i),Aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=W0(ks(n),e),ba(n,e,t,i,s,r,2)):a===2&&q0(n,e,t,i,s,r):ba(ks(n),e,t,i,s,r,1);break}}}function V0(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return false;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=d&&ta(s,o,r,l,a,c,g.x,g.y)&&Bt(g.prev,g,g.next)>=0)return false;g=g.next}return true}function G0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Bt(s,r,a)>=0)return false;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),g=Math.min(u,f,h),v=Math.max(o,l,c),p=Math.max(u,f,h),m=wu(d,g,e,t,i),M=wu(v,p,e,t,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=m&&y&&y.z<=M;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&ta(o,u,l,f,c,h,S.x,S.y)&&Bt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ta(o,u,l,f,c,h,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return false;y=y.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&ta(o,u,l,f,c,h,S.x,S.y)&&Bt(S.prev,S,S.next)>=0)return false;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&ta(o,u,l,f,c,h,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return false;y=y.nextZ}return true}function W0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ar(i,s)&&Cf(i,t,t.next,s)&&Ta(i,s)&&Ta(s,i)&&(e.push(i.i,t.i,s.i),Aa(t),Aa(t.next),t=n=s),t=t.next}while(t!==n);return ks(t)}function q0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eg(a,o)){let l=Pf(a,o);a=ks(a,a.next),l=ks(l,l.next),ba(a,e,t,i,s,r,0),ba(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function X0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Ef(n,o,l,i,false);c===c.next&&(c.steiner=true),s.push($0(c))}s.sort(Y0);for(let r=0;r<s.length;r++)t=Z0(s[r],t);return t}function Y0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Z0(n,e){let t=J0(n,e);if(!t)return e;let i=Pf(t,n);return ks(i,i.next),ks(t,t.next)}function J0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ar(n,t))return t;do{if(Ar(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Rf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Ta(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&K0(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function K0(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function j0(n,e,t,i){let s=n;do s.z===0&&(s.z=wu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function wu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Rf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ta(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Rf(n,e,t,i,s,r,a,o)}function eg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tg(n,e)&&(Ta(n,e)&&Ta(e,n)&&ng(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Ar(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ar(n,e){return n.x===e.x&&n.y===e.y}function Cf(n,e,t,i){let s=Ho(Bt(n,e,t)),r=Ho(Bt(n,e,i)),a=Ho(Bt(t,i,n)),o=Ho(Bt(t,i,e));return!!(s!==r&&a!==o||s===0&&ko(n,t,e)||r===0&&ko(n,i,e)||a===0&&ko(t,n,i)||o===0&&ko(t,e,i))}function ko(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ho(n){return n>0?1:n<0?-1:0}function tg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,n,e))return true;t=t.next}while(t!==n);return false}function Ta(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function ng(n,e){let t=n,i=false,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pf(n,e){let t=Eu(n.i,n.x,n.y),i=Eu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ld(n,e,t,i){let s=Eu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:false}}function ig(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ru=class{static triangulate(e,t,i=2){return H0(e,t,i)}},_i=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Dd(e),Nd(i,e);let a=e.length;t.forEach(Dd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Nd(i,t[l]);let o=Ru.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Dd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Nd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ds=class n extends rn{constructor(e=new Ri([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:true,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sg,S,y=false,A,T,x,_;if(m){S=m.getSpacedPoints(u),y=true,h=false;let ne=m.isCatmullRomCurve3?m.closed:false;A=m.computeFrenetFrames(u,ne),T=new W,x=new W,_=new W}h||(p=0,d=0,g=0,v=0);let P=o.extractPoints(c),w=P.shape,D=P.holes;!_i.isClockWise(w)&&(w=w.reverse());for(let ne=0,oe=D.length;ne<oe;ne++){let re=D[ne];_i.isClockWise(re)&&(D[ne]=re.reverse())}function I(ne){let re=10000000000000001e-36,ve=ne[0];for(let pe=1;pe<=ne.length;pe++){let Be=pe%ne.length,Ee=ne[Be],qe=Ee.x-ve.x,Ye=Ee.y-ve.y,et=qe*qe+Ye*Ye,k=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ve.x),Math.abs(ve.y)),At=re*k*k;if(et<=At){ne.splice(Be,1),pe--;continue}ve=Ee}}I(w),D.forEach(I);let U=D.length,B=w;for(let ne=0;ne<U;ne++){let oe=D[ne];w=w.concat(oe)}function G(ne,oe,re){return oe||Xe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,re)}let R=w.length;function z(ne,oe,re){let ve,pe,Be,Ee=ne.x-oe.x,qe=ne.y-oe.y,Ye=re.x-ne.x,et=re.y-ne.y,k=Ee*Ee+qe*qe,At=Ee*et-qe*Ye;if(Math.abs(At)>Number.EPSILON){let Ke=Math.sqrt(k),pt=Math.sqrt(Ye*Ye+et*et),ge=oe.x-qe/Ke,_t=oe.y+Ee/Ke,ze=re.x-et/pt,Ve=re.y+Ye/pt,C=((ze-ge)*et-(Ve-_t)*Ye)/(Ee*et-qe*Ye);ve=ge+Ee*C-ne.x,pe=_t+qe*C-ne.y;let b=ve*ve+pe*pe;if(b<=2)return new Me(ve,pe);Be=Math.sqrt(b/2)}else{let Ke=false;Ee>Number.EPSILON?Ye>Number.EPSILON&&(Ke=true):Ee<-Number.EPSILON?Ye<-Number.EPSILON&&(Ke=true):Math.sign(qe)===Math.sign(et)&&(Ke=true),Ke?(ve=-qe,pe=Ee,Be=Math.sqrt(k)):(ve=Ee,pe=qe,Be=Math.sqrt(k/2))}return new Me(ve/Be,pe/Be)}let H=[];for(let ne=0,oe=B.length,re=oe-1,ve=ne+1;ne<oe;ne++,re++,ve++)re===oe&&(re=0),ve===oe&&(ve=0),H[ne]=z(B[ne],B[re],B[ve]);let L=[],q,Y=H.concat();for(let ne=0,oe=U;ne<oe;ne++){let re=D[ne];q=[];for(let ve=0,pe=re.length,Be=pe-1,Ee=ve+1;ve<pe;ve++,Be++,Ee++)Be===pe&&(Be=0),Ee===pe&&(Ee=0),q[ve]=z(re[ve],re[Be],re[Ee]);L.push(q),Y=Y.concat(q)}let te;if(p===0)te=_i.triangulateShape(B,D);else{let ne=[],oe=[];for(let re=0;re<p;re++){let ve=re/p,pe=d*Math.cos(ve*Math.PI/2),Be=g*Math.sin(ve*Math.PI/2)+v;for(let Ee=0,qe=B.length;Ee<qe;Ee++){let Ye=G(B[Ee],H[Ee],Be);de(Ye.x,Ye.y,-pe),ve===0&&ne.push(Ye)}for(let Ee=0,qe=U;Ee<qe;Ee++){let Ye=D[Ee];q=L[Ee];let et=[];for(let k=0,At=Ye.length;k<At;k++){let Ke=G(Ye[k],q[k],Be);de(Ke.x,Ke.y,-pe),ve===0&&et.push(Ke)}ve===0&&oe.push(et)}}te=_i.triangulateShape(ne,oe)}let F=te.length,K=g+v;for(let ne=0;ne<R;ne++){let oe=h?G(w[ne],Y[ne],K):w[ne];y?(x.copy(A.normals[0]).multiplyScalar(oe.x),T.copy(A.binormals[0]).multiplyScalar(oe.y),_.copy(S[0]).add(x).add(T),de(_.x,_.y,_.z)):de(oe.x,oe.y,0)}for(let ne=1;ne<=u;ne++)for(let oe=0;oe<R;oe++){let re=h?G(w[oe],Y[oe],K):w[oe];y?(x.copy(A.normals[ne]).multiplyScalar(re.x),T.copy(A.binormals[ne]).multiplyScalar(re.y),_.copy(S[ne]).add(x).add(T),de(_.x,_.y,_.z)):de(re.x,re.y,f/u*ne)}for(let ne=p-1;ne>=0;ne--){let oe=ne/p,re=d*Math.cos(oe*Math.PI/2),ve=g*Math.sin(oe*Math.PI/2)+v;for(let pe=0,Be=B.length;pe<Be;pe++){let Ee=G(B[pe],H[pe],ve);de(Ee.x,Ee.y,f+re)}for(let pe=0,Be=D.length;pe<Be;pe++){let Ee=D[pe];q=L[pe];for(let qe=0,Ye=Ee.length;qe<Ye;qe++){let et=G(Ee[qe],q[qe],ve);y?de(et.x,et.y+S[u-1].y,S[u-1].x+re):de(et.x,et.y,f+re)}}}ue(),_e();function ue(){let ne=s.length/3;if(h){let oe=0,re=R*oe;for(let ve=0;ve<F;ve++){let pe=te[ve];we(pe[2]+re,pe[1]+re,pe[0]+re)}oe=u+p*2,re=R*oe;for(let ve=0;ve<F;ve++){let pe=te[ve];we(pe[0]+re,pe[1]+re,pe[2]+re)}}else{for(let oe=0;oe<F;oe++){let re=te[oe];we(re[2],re[1],re[0])}for(let oe=0;oe<F;oe++){let re=te[oe];we(re[0]+R*u,re[1]+R*u,re[2]+R*u)}}i.addGroup(ne,s.length/3-ne,0)}function _e(){let ne=s.length/3,oe=0;se(B,oe),oe+=B.length;for(let re=0,ve=D.length;re<ve;re++){let pe=D[re];se(pe,oe),oe+=pe.length}i.addGroup(ne,s.length/3-ne,1)}function se(ne,oe){let re=ne.length;for(;--re>=0;){let ve=re,pe=re-1;pe<0&&(pe=ne.length-1);for(let Be=0,Ee=u+p*2;Be<Ee;Be++){let qe=R*Be,Ye=R*(Be+1),et=oe+ve+qe,k=oe+pe+qe,At=oe+pe+Ye,Ke=oe+ve+Ye;he(et,k,At,Ke)}}}function de(ne,oe,re){l.push(ne),l.push(oe),l.push(re)}function we(ne,oe,re){Le(ne),Le(oe),Le(re);let ve=s.length/3,pe=M.generateTopUV(i,s,ve-3,ve-2,ve-1);He(pe[0]),He(pe[1]),He(pe[2])}function he(ne,oe,re,ve){Le(ne),Le(oe),Le(ve),Le(oe),Le(re),Le(ve);let pe=s.length/3,Be=M.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);He(Be[0]),He(Be[1]),He(Be[3]),He(Be[1]),He(Be[2]),He(Be[3])}function Le(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function He(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return rg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Au[s.type]().fromJSON(s)),new n(i,e.options)}},sg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-f),new Me(h,1-g),new Me(v,1-m)]:[new Me(o,1-l),new Me(u,1-f),new Me(d,1-g),new Me(p,1-m)]}};function rg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wt=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let M=m*h-a;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-M,0),v.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let S=M+c*m,y=M+c*(m+1),A=M+1+c*(m+1),T=M+1+c*m;d.push(S,y,T),d.push(y,A,T)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ci=class n extends rn{constructor(e=new Ri([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===false)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(a,2));function c(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,g=h.holes;_i.isClockWise(d)===false&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];_i.isClockWise(M)===true&&(g[p]=M.reverse())}let v=_i.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=v.length;p<m;p++){let M=v[p],S=M[0]+f,y=M[1]+f,A=M[2]+f;i.push(S,y,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ag(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function ag(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var wa=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new W,d=new W,g=new W;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(M),d.y=(e+t*Math.cos(p))*Math.sin(M),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),g.subVectors(d,h).normalize(),u.push(g.x,g.y,g.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,M=(s+1)*(v-1)+p-1,S=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(m,M,y),l.push(M,S,y)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Pi=class extends wi{constructor(e){super(),this.isShadowMaterial=true,this.type="ShadowMaterial",this.color=new nt(0),this.transparent=true,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ud(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Js(n[t]);for(let s in i)e[s]=i[s]}return e}function Ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function og(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ah(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===true?e.texture.colorSpace:ct.workingColorSpace}var If={clone:Js,merge:gn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends wi{constructor(e){super(),this.isShaderMaterial=true,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=false,this.wireframeLinewidth=1,this.fog=false,this.lights=false,this.clipping=false,this.forceSinglePass=true,this.extensions={clipCullDistance:false,multiDraw:false},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=false,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===true&&(i[s]=true);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gl=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=true,this.type="RawShaderMaterial"}},yt=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=true,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends yt{constructor(e){super(),this.isMeshPhysicalMaterial=true,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ea=class extends wi{constructor(e){super(),this.isMeshLambertMaterial=true,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xl=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=true,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=false,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=true,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bu:r=e,o=2*t-i;break;case Tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bu:a=e,l=2*i-t;break;case Tu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,M=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,S=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+M*a[c+A]+S*a[l+A]+y*a[f+A];return r}},Ml=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},_l=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sl=class extends fs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let h=o*2,d=e-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=d*h+g*2,M=f[m],S=f[m+1],y=e*h+g*2,A=u[y],T=u[y+1],x=hg(i,t,M,A,s);r[g]=Lf(x,v,S,T,p)}return r}};function Lf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ug(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function hg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Lf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ug(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Vo(e.settings)&&(i.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sa:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case _u:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Vo(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Vo(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=true,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=false);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=false);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=false;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=false;break}a=l}if(s!==void 0&&u0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=false;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=false,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=true;else{let f=o*i,h=f-i,d=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[h+g]||v!==t[d+g]){l=true;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=il;var ps=class extends Bn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=sa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};bl.prototype.ValueTypeName="color";var Tl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Al(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Bn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=sa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};wl.prototype.ValueTypeName="vector";var Zo={enabled:false,files:{},add:function(n,e){this.enabled!==false&&(Bd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==false&&!Bd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return false}}var El=class{constructor(e,t,i){let s=this,r=false,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===false&&s.onStart!==void 0&&s.onStart(u,a,o),r=true},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=false,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new El,wr=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=false,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wr.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=new WeakMap,Rl=class extends wr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zo.get(`image:${e}`);if(a!==void 0){if(a.complete===true)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=pr.get(a);f===void 0&&(f=[],pr.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Mr("img");function l(){u(),t&&t(this);let f=pr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),Zo.remove(`image:${e}`);let h=pr.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(f)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,false),o.removeEventListener("error",c,false)}return o.addEventListener("load",l,false),o.addEventListener("error",c,false),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Hs=class extends wr{constructor(e){super(e)}load(e,t,i,s){let r=new mn,a=new Rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=true,t!==void 0&&t(r)},i,s),r}},Er=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=true,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Mu=new vt,zd=new W,kd=new W,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=true,this.needsUpdate=false,this._frustum=new hs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Mu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Mu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Mu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(false).object,delete e.camera.matrix,e}},Go=new W,Wo=new wn,yi=new W,Pa=class extends Sn{constructor(){super(),this.isCamera=true,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Xn,this._reversedDepth=false}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Wo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=false){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Go,Wo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new W,Hd=new Me,Vd=new Me,Ot=class extends Pa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=true,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Hd,Vd),t.subVectors(Vd,Hd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Cu=class extends Ca{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=true}},Vs=class extends Er{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=true,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ia=class extends Pa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=true,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pu=class extends Ca{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=true}},Jn=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=true,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Gs=class extends Er{constructor(e,t){super(e,t),this.isAmbientLight=true,this.type="AmbientLight"}};var mr=-90,gr=1,Rr=class extends Sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Ot(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new Ot(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new Ot(mr,gr,e,t);o.layers=this.layers,this.add(o);let l=new Ot(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Ot(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=false;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=false;let p=false;e.isWebGLRenderer===true?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=true}},Cl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=true,this.isMultiViewCamera=false,this.cameras=e,this.perCameraFrustumCulled=false}};var oh="\\[\\]\\.:\\/",dg=new RegExp("["+oh+"]","g"),lh="[^"+oh+"]",fg="[^"+oh.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",lh),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),vg=new RegExp("^"+pg+mg+gg+xg+"$"),yg=["material","materials","bones","map"],qo=["__proto__","constructor","prototype"],Iu=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(e){let t=vg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=true}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=true}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=true}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=true}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=true}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=true}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(qo.includes(i)||qo.includes(t.objectIndex)||qo.includes(s)||qo.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===true?o=this.Versioning.NeedsUpdate:e.isObject3D===true&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Iu;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var Lu=class{static{this.prototype.isMatrix2=true}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ch(n,e,t,i){let s=Mg(i);switch(t){case ju:return n*e;case Fl:return n*e/s.components*s.byteLength;case Ol:return n*e/s.components*s.byteLength;case xs:return n*e*2/s.components*s.byteLength;case Bl:return n*e*2/s.components*s.byteLength;case Qu:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case zl:return n*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Gl:return Math.max(n,16)*Math.max(e,8)/4;case kl:case Vl:return Math.max(n,8)*Math.max(e,8)/2;case Wl:case ql:case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xl:case Ba:case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case uc:case hc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mg(n){switch(n){case En:case Yu:return{byteLength:1,components:1};case Pr:case Zu:case ci:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case li:case Dl:case kn:return{byteLength:4,components:1};case Ju:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tp(){let n=null,e=false,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==true&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=true)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=false},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sg(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let g=1;g<h.length;g++){let v=h[d],p=h[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,h[d]=p)}h.length=d+1;for(let g=0,v=h.length;g<v;g++){let p=h[g];n.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,Ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ANISOTROPY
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,Mx=`uniform sampler2D dfgLUT;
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
}`,_x=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ov=`float getShadowMask() {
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
}`,lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hv=`#ifdef USE_SKINNING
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
#endif`,dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`uniform float backgroundBlurriness;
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`#include <common>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
}`,Pv=`#define DISTANCE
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`uniform float scale;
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
}`,Uv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,zv=`#define LAMBERT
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
}`,kv=`#define MATCAP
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define NORMAL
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
}`,Gv=`#define NORMAL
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
}`,Wv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Xv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Kv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:bg,alphahash_pars_fragment:Tg,alphamap_fragment:Ag,alphamap_pars_fragment:wg,alphatest_fragment:Eg,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Ng,bsdfs:Ug,iridescence_fragment:Fg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Hg,color_fragment:Vg,color_pars_fragment:Gg,color_pars_vertex:Wg,color_vertex:qg,common:Xg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:Kg,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:$g,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ax,fog_fragment:ox,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:ux,lights_lambert_fragment:hx,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:Mx,lights_fragment_begin:_x,lights_fragment_maps:Sx,lights_fragment_end:bx,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Ux,morphcolor_vertex:Fx,morphnormal_vertex:Ox,morphtarget_pars_vertex:Bx,morphtarget_vertex:zx,normal_fragment_begin:kx,normal_fragment_maps:Hx,normal_pars_fragment:Vx,normal_pars_vertex:Gx,normal_vertex:Wx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:$x,dithering_fragment:ev,dithering_pars_fragment:tv,roughnessmap_fragment:nv,roughnessmap_pars_fragment:iv,shadowmap_pars_fragment:sv,shadowmap_pars_vertex:rv,shadowmap_vertex:av,shadowmask_pars_fragment:ov,skinbase_vertex:lv,skinning_pars_vertex:cv,skinning_vertex:uv,skinnormal_vertex:hv,specularmap_fragment:dv,specularmap_pars_fragment:fv,tonemapping_fragment:pv,tonemapping_pars_fragment:mv,transmission_fragment:gv,transmission_pars_fragment:xv,uv_pars_fragment:vv,uv_pars_vertex:yv,uv_vertex:Mv,worldpos_vertex:_v,background_vert:Sv,background_frag:bv,backgroundCube_vert:Tv,backgroundCube_frag:Av,cube_vert:wv,cube_frag:Ev,depth_vert:Rv,depth_frag:Cv,distance_vert:Pv,distance_frag:Iv,equirect_vert:Lv,equirect_frag:Dv,linedashed_vert:Nv,linedashed_frag:Uv,meshbasic_vert:Fv,meshbasic_frag:Ov,meshlambert_vert:Bv,meshlambert_frag:zv,meshmatcap_vert:kv,meshmatcap_frag:Hv,meshnormal_vert:Vv,meshnormal_frag:Gv,meshphong_vert:Wv,meshphong_frag:qv,meshphysical_vert:Xv,meshphysical_frag:Yv,meshtoon_vert:Zv,meshtoon_frag:Jv,points_vert:Kv,points_frag:jv,shadow_vert:Qv,shadow_frag:$v,sprite_vert:ey,sprite_frag:ty},Ga=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=true;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=true}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Ws});r.uniforms.tEquirect.value=t;let a=new De(s,r),o=t.minFilter;return t.minFilter===Ys&&(t.minFilter=_n),new Rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=true,i=true,s=true){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new De(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ji||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===false?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(n,e,t){return new Ga(n,{minFilter:Ys,generateMipmaps:e,type:ci,colorSpace:ra,depthBuffer:t})}function Dr(n,e,t){return new Ii({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Nt,blending:Ws,depthTest:false,depthWrite:false})}function Nf(n){return Dr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(n){return Dr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ny=256,Ff=256,iy=512,dh=class{constructor(e){this._cubeMapGenerator=new yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(gc(6/r),16),ny),o=Math.min(2*a,Ff),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Mc(a,false,false),i.texture.minFilter=_n);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sy());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gc(s),Ff),iy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(r,true,false)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sy(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Fi={basic:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:gn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:gn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new nt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:gn([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:gn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:gn([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:gn([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:gn([Pe.common,Pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:gn([Pe.lights,Pe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Fi.physical={uniforms:gn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var xc={r:0,b:0,g:0},ry=new vt,np=new Qe;np.set(-1,0,0,0,1,0,0,0,1);function ay(n,e,t,i,s,r){let a=new nt(0),o=s===true?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,g=null;function v(A){let T=A.isScene===true?A.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Ji||x===gs||x===Xs||x===Da)&&A.backgroundBlurriness>0&&T.isPMREMTexture===false?T=p(A):T=e.get(T)}return T}function p(A){let T=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let _=A.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==_){let P=T.image;if(!(P&&(T.isCubeTexture===true?P.length===6&&P.includes(void 0)===false:P.height>0)))return null;g===null&&(g=new dh(n)),x.renderTarget=g.fromTexture(T,_,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function m(A){let T=false,x=v(A);x===null?S(a,o):x&&x.isColor&&(S(x,1),T=true);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(true),t.buffers.depth.setMask(true),t.buffers.color.setMask(true),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(A,T){let x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new De(new Ei(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Js(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Nt,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ry.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===false&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=ct.getTransfer(x.colorSpace)!==bt,(u!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=true,u=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new De(new Wt(2,2),new Ii({name:"BackgroundMaterial",uniforms:Js(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:zn,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===true&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=true,u=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,T){A.getRGB(xc,ah(n)),t.buffers.color.setClear(xc.r,xc.g,xc.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:m,addToRenderList:M,dispose:y}}function oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=false;function o(D,O,I,U,B){let G=false,R=f(D,U,I,O);r!==R&&(r=R,c(r.object)),G=d(D,U,I,B),G&&g(D,U,I,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=false,y(D,O,I,U),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function f(D,O,I,U){let B=U.wireframe===true,G=i[O.id];G===void 0&&(G={},i[O.id]=G);let R=D.isInstancedMesh===true?D.id:0,z=G[R];z===void 0&&(z={},G[R]=z);let H=z[I.id];H===void 0&&(H={},z[I.id]=H);let L=H[B];return L===void 0&&(L=h(l()),H[B]=L),L}function h(D){let O=[],I=[],U=[];for(let B=0;B<t;B++)O[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:false,newAttributes:O,enabledAttributes:I,attributeDivisors:U,object:D,attributes:{},index:null}}function d(D,O,I,U){let B=r.attributes,G=O.attributes,R=0,z=I.getAttributes();for(let H in z)if(z[H].location>=0){let q=B[H],Y=G[H];if(Y===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),q===void 0||q.attribute!==Y||Y&&q.data!==Y.data)return true;R++}return r.attributesNum!==R||r.index!==U}function g(D,O,I,U){let B={},G=O.attributes,R=0,z=I.getAttributes();for(let H in z)if(z[H].location>=0){let q=G[H];q===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let Y={};Y.attribute=q,q&&q.data&&(Y.data=q.data),B[H]=Y,R++}r.attributes=B,r.attributesNum=R,r.index=U}function v(){let D=r.newAttributes;for(let O=0,I=D.length;O<I;O++)D[O]=0}function p(D){m(D,0)}function m(D,O){let I=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;I[D]=1,U[D]===0&&(n.enableVertexAttribArray(D),U[D]=1),B[D]!==O&&(n.vertexAttribDivisor(D,O),B[D]=O)}function M(){let D=r.newAttributes,O=r.enabledAttributes;for(let I=0,U=O.length;I<U;I++)O[I]!==D[I]&&(n.disableVertexAttribArray(I),O[I]=0)}function S(D,O,I,U,B,G,R){R===true?n.vertexAttribIPointer(D,O,I,B,G):n.vertexAttribPointer(D,O,I,U,B,G)}function y(D,O,I,U){v();let B=U.attributes,G=I.getAttributes(),R=O.defaultAttributeValues;for(let z in G){let H=G[z];if(H.location>=0){let L=B[z];if(L===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(L=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(L=D.instanceColor)),L!==void 0){let q=L.normalized,Y=L.itemSize,te=e.get(L);if(te===void 0)continue;let F=te.buffer,K=te.type,ue=te.bytesPerElement,_e=K===n.INT||K===n.UNSIGNED_INT||L.gpuType===Dl;if(L.isInterleavedBufferAttribute){let se=L.data,de=se.isInterleavedBuffer===true?se.stride:se.itemSize,we=L.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)m(H.location+he,se.meshPerAttribute);D.isInstancedMesh!==true&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let he=0;he<H.locationSize;he++)p(H.location+he);n.bindBuffer(n.ARRAY_BUFFER,F);for(let he=0;he<H.locationSize;he++)S(H.location+he,Y/H.locationSize,K,q,de*ue,(we+Y/H.locationSize*he)*ue,_e)}else{if(L.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)m(H.location+se,L.meshPerAttribute);D.isInstancedMesh!==true&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let se=0;se<H.locationSize;se++)p(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,F);for(let se=0;se<H.locationSize;se++)S(H.location+se,Y/H.locationSize,K,q,Y*ue,Y/H.locationSize*se*ue,_e)}}else if(R!==void 0){let q=R[z];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(H.location,q);break;case 3:n.vertexAttrib3fv(H.location,q);break;case 4:n.vertexAttrib4fv(H.location,q);break;default:n.vertexAttrib1fv(H.location,q)}}}}M()}function A(){P();for(let D in i){let O=i[D];for(let I in O){let U=O[I];for(let B in U){let G=U[B];for(let R in G)u(G[R].object),delete G[R];delete U[B]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let I in O){let U=O[I];for(let B in U){let G=U[B];for(let R in G)u(G[R].object),delete G[R];delete U[B]}}delete i[D.id]}function x(D){for(let O in i){let I=i[O];for(let U in I){let B=I[U];if(B[D.id]===void 0)continue;let G=B[D.id];for(let R in G)u(G[R].object),delete G[R];delete B[D.id]}}}function _(D){for(let O in i){let I=i[O],U=D.isInstancedMesh===true?D.id:0,B=I[U];if(B!==void 0){for(let G in B){let R=B[G];for(let z in R)u(R[z].object),delete R[z];delete B[G]}delete I[U],Object.keys(I).length===0&&delete i[O]}}}function P(){w(),a=true,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=false}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function ly(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===true){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ui&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let _=x===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==En&&x!==kn&&!_&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===true&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===true&&f===false;t.reversedDepthBuffer===true&&f===false&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===true&&f===true&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:true,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:A,samples:T}}function uy(n){let e=this,t=null,i=0,s=false,r=false,a=new ai,o=new Qe,l={value:null,needsUpdate:false};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=true,u(null)},this.endShadows=function(){r=false},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let M=r?0:i,S=M*4,y=m.clippingState||null;l.value=y,y=u(g,h,S,d);for(let A=0;A!==S;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==true||p===null){let m=d+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,y=d;S!==v;++S,y+=4)a.copy(f[S]).applyMatrix4(M,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=true}return e.numPlanes=v,e.numIntersection=0,p}}var Of=256,hy=3,dy=20,ip=256,sp=16,fy=3,py=new W,my=new nt,Kn=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=py}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(true);t>0&&(u.texture.mipmapsAutoUpdate=false);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=true,l.autoClearColor=true,l.autoClearDepth=true,l.autoClearStencil=true,v===null&&(e.background=l.getClearColor(my));let p=new Rr(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=true,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,gc(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===gs?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mc(e,false,false),i=Math.log2(e)-hy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=true,t}_getSourceTarget(e=false){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===false)&&(i!==null&&i.dispose(),this._sourceTarget=Mc(t,true,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gy(),this._integrationMaterial=xy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-fy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function gy(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function xy(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function vy(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dy}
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
	`)}function yy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=false){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Xs||d===Da)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new Ga(g.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==true){let d=h.mapping,g=d===Xs||d===Da,v=d===Ji||d===gs;if(g||v){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Kn(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return g&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Kn(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,d){return d===Xs?h.mapping=Ji:d===Da&&(h.mapping=gs),h}function l(h){let d=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function My(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yn("WebGLRenderer: "+i+" extension not supported."),s}}}function _y(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===true&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function f(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=v!==null?v.count:p.count-1,S=p.count>=65535?ha:ua,y=new S(Math.ceil(M/3)*6,1),A=y.array;if(v!==null){let x=v.array;m=v.version;for(let _=0,P=0;_<M;_+=3){let w=x[_+0],D=x[_+1],O=x[_+2];A[P++]=w,A[P++]=D,A[P++]=D,A[P++]=O,A[P++]=O,A[P++]=w}}else{m=p.version;for(let x=0,_=0;x<M;x+=3){let P=x+0,w=x+1,D=x+2;A[_++]=P,A[_++]=w,A[_++]=w,A[_++]=D,A[_++]=D,A[_++]=P}}y.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,y)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Sy(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=h[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function by(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:true,reset:s,update:i}}function Ty(n,e,t){let i=new WeakMap,s=new Rt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;d===true&&(S=1),g===true&&(S=2),v===true&&(S=3);let y=o.attributes.position.count*S,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*A*4*f),x=new oa(T,y,A,f);x.type=kn,x.needsUpdate=true;let _=S*4;for(let w=0;w<f;w++){let D=p[w],O=m[w],I=M[w],U=y*A*4*w;for(let B=0;B<D.count;B++){let G=B*_;d===true&&(s.fromBufferAttribute(D,B),T[U+G+0]=s.x,T[U+G+1]=s.y,T[U+G+2]=s.z,T[U+G+3]=0),g===true&&(s.fromBufferAttribute(O,B),T[U+G+4]=s.x,T[U+G+5]=s.y,T[U+G+6]=s.z,T[U+G+7]=0),v===true&&(s.fromBufferAttribute(I,B),T[U+G+8]=s.x,T[U+G+9]=s.y,T[U+G+10]=s.z,T[U+G+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Me(y,A)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===true&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Ay(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===false&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var wy={[zu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[La]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Wu]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function Ey(n,e,t,i,s,r){let a=new Nn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,resolveDepthBuffer:false,resolveStencilBuffer:false}),o=null,l=null,c=null,u=new rn;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let f=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:false,depthWrite:false}),h=new De(u,f),d=new Ia(-1,1,1,-1,0,1),g=null,v=null,p=false,m,M=null,S=[],y=false,A=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let _=0;_<S.length;_++){let P=S[_];P.setSize&&P.setSize(T,x)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===true;let x=a.width,_=a.height;S.length>0&&o===null&&(o=new Nn(x,_,{type:ci,depthBuffer:false,stencilBuffer:false}),l=new Nn(x,_,{type:ci,depthBuffer:false,stencilBuffer:false}));let P=s===true&&S.some(w=>w.needsDepthTexture===true);P!==(a.depthTexture!==null)&&(P===true&&c===null&&(c=new Zi(x,_),r===true&&(c.format=Ni,c.type=Zs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(x,_),P&&D.needsDepthTexture===true&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(T,x){if(p||T.toneMapping===Di&&S.length===0)return false;if(M=x,x!==null){let _=x.width,P=x.height;(a.width!==_||a.height!==P)&&this.setSize(_,P)}return y===false&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Di,true},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=m,p=true;let x=performance.now(),_=(x-A)/1e3;A=x;let P=a,w=o;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==false&&(O.render(T,w,P,_),O.needsSwap!==false&&(P=w,w=w===o?l:o))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,f.defines={},ct.getTransfer(g)===bt&&(f.defines.SRGB_TRANSFER="");let D=wy[v];D&&(f.defines[D]=""),f.needsUpdate=true}f.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(M),T.render(h,d),M=null,p=false},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var rp=new mn,ap=new Zi(1,1),op=new ga(1),lp=new oa,cp=new ol,up=new ma,Bf=[],zf=[],kf=new Float32Array(16),Hf=new Float32Array(9),Vf=new Float32Array(4);function Nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return false;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return false;return true}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _c(n,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ry(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,false,e),en(t,e)}else{if($t(t,i))return;Vf.set(i),n.uniformMatrix2fv(this.addr,false,Vf),en(t,i)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,false,e),en(t,e)}else{if($t(t,i))return;Hf.set(i),n.uniformMatrix3fv(this.addr,false,Hf),en(t,i)}}function Ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,false,e),en(t,e)}else{if($t(t,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,false,kf),en(t,i)}}function Uy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Sc(n){return n.version===0&&(n.compareFunction=th,n.needsUpdate=true),n}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Sc(ap):r=rp,t.setTexture2D(e||r,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cp,s)}function qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Sc(op):r=up,t.setTextureCube(e||r,s)}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lp,s)}function Yy(n){switch(n){case 5126:return Ry;case 35664:return Cy;case 35665:return Py;case 35666:return Iy;case 35674:return Ly;case 35675:return Dy;case 35676:return Ny;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return zy;case 36294:return ky;case 36295:return Hy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Zy(n,e){n.uniform1fv(this.addr,e)}function Jy(n,e){let t=Nr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ky(n,e){let t=Nr(e,this.size,3);n.uniform3fv(this.addr,t)}function jy(n,e){let t=Nr(e,this.size,4);n.uniform4fv(this.addr,t)}function Qy(n,e){let t=Nr(e,this.size,4);n.uniformMatrix2fv(this.addr,false,t)}function $y(n,e){let t=Nr(e,this.size,9);n.uniformMatrix3fv(this.addr,false,t)}function e1(n,e){let t=Nr(e,this.size,16);n.uniformMatrix4fv(this.addr,false,t)}function t1(n,e){n.uniform1iv(this.addr,e)}function n1(n,e){n.uniform2iv(this.addr,e)}function i1(n,e){n.uniform3iv(this.addr,e)}function s1(n,e){n.uniform4iv(this.addr,e)}function r1(n,e){n.uniform1uiv(this.addr,e)}function a1(n,e){n.uniform2uiv(this.addr,e)}function o1(n,e){n.uniform3uiv(this.addr,e)}function l1(n,e){n.uniform4uiv(this.addr,e)}function c1(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Sc(ap):a=rp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function u1(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cp,r[a])}function h1(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Sc(op):a=up;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function d1(n,e,t){let i=this.cache,s=e.length,r=_c(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lp,r[a])}function f1(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return jy;case 35674:return Qy;case 35675:return $y;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return a1;case 36295:return o1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return d1}}var fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yy(t.type)}},ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f1(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Gf(n,e){n.seq.push(e),n.map[e.id]=e}function p1(n,e,t){let i=n.name,s=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gf(t,c===void 0?new fh(o,n,e):new ph(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new mh(o),Gf(t,f)),t=f}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);p1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==false&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var m1=37297,g1=0;function x1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var qf=new Qe;function v1(n){ct._getMatrix(qf,ct.workingColorSpace,n);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case aa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x1(n.getShaderSource(e),o)}else return r}function y1(n,e){let t=v1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M1={[zu]:"Linear",[ku]:"Reinhard",[Hu]:"Cineon",[La]:"ACESFilmic",[Gu]:"AgX",[Wu]:"Neutral",[Vu]:"Custom"};function _1(n,e){let t=M1[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new W;function S1(){ct.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function T1(n){let e=[];for(let t in n){let i=n[t];i!==false&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Va(n){return n!==""}function Yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(n){return n.replace(w1,E1)}function E1(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gh(t)}var R1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(n){return n.replace(R1,C1)}function C1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var P1={[oi]:"SHADOWMAP_TYPE_PCF",[Li]:"SHADOWMAP_TYPE_VSM"};function I1(n){return P1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L1={[gs]:"ENVMAP_MODE_REFRACTION"};function D1(n){return n.envMap===false?"ENVMAP_MODE_REFLECTION":L1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N1={[Il]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function U1(n){return n.envMap===false?"ENVMAP_BLENDING_NONE":N1[n.combine]||"ENVMAP_BLENDING_NONE"}function F1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=I1(t),c=t.envMapPMREM===true?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=D1(t),f=U1(t),h=b1(t),d=T1(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(v=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===false?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?rt.tonemapping_pars_fragment:"",t.toneMapping!==Di?_1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,y1("linearToOutputTexel",t.outputColorSpace),S1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),a=gh(a),a=Yf(a,t),a=Zf(a,t),o=gh(o),o=Yf(o,t),o=Zf(o,t),a=Jf(a),o=Jf(o),t.isRawShaderMaterial!==true&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+v+a,S=m+p+o,y=Wf(s,s.VERTEX_SHADER,M),A=Wf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===true&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(w){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(A)||"",U=D.trim(),B=O.trim(),G=I.trim(),R=true,z=true;if(s.getProgramParameter(g,s.LINK_STATUS)===false)if(R=false,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,A);else{let H=Xf(s,y,"vertex"),L=Xf(s,A,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+H+`
`+L)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(B===""||G==="")&&(z=false);z&&(w.diagnostics={runnable:R,programLog:U,vertexShader:{log:B,prefix:v},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(A),x=new Lr(s,g),_=A1(s,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let P=t.rendererExtensionParallelShaderCompile===false;return this.isReady=function(){return P===false&&(P=s.getProgramParameter(g,m1)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=A,this}var O1=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===false&&(s.add(t),t.usedTimes++),s.has(i)===false&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vh(e),t.set(e,i)),i}},vh=class{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}};function B1(n){return n===xs||n===Ba||n===za}function z1(n,e,t,i,s,r){let a=new la,o=new xh,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,_,P,w,D,O){let I=w.fog,U=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,R=e.get(x.envMap||B,G),z=h[x.type],H=i.precision;x.precision!==null&&(H=i.getMaxPrecision(x.precision),H!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=L!==void 0?L.length:0,Y=0;U.morphAttributes.position!==void 0&&(Y=1),U.morphAttributes.normal!==void 0&&(Y=2),U.morphAttributes.color!==void 0&&(Y=3);let te,F,K,ue;if(z){let Ce=Fi[z];te=Ce.vertexShader,F=Ce.fragmentShader}else{te=x.vertexShader,F=x.fragmentShader;let Ce=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,Ce,st),K=Ce.id,ue=st.id}let _e=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),de=D.isInstancedMesh===true,we=D.isBatchedMesh===true,he=!!x.map,Le=!!x.matcap,He=!!R,ne=He&&R.isPMREMTexture===true,oe=!!x.aoMap,re=!!x.lightMap,ve=!!x.bumpMap&&x.wireframe===false,pe=!!x.normalMap,Be=!!x.displacementMap,Ee=!!x.emissiveMap,qe=!!x.metalnessMap,Ye=!!x.roughnessMap,et=x.anisotropy>0,k=x.clearcoat>0,At=x.diffuseRoughness>0,Ke=x.dispersion>0,pt=x.retroreflectivity>0,ge=x.iridescence>0,_t=x.sheen>0,ze=x.transmission>0,Ve=et&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,b=k&&!!x.clearcoatNormalMap,X=k&&!!x.clearcoatRoughnessMap,le=At&&!!x.diffuseRoughnessMap,ie=ge&&!!x.iridescenceMap,ye=ge&&!!x.iridescenceThicknessMap,ae=_t&&!!x.sheenColorMap,j=_t&&!!x.sheenRoughnessMap,Q=!!x.specularMap,me=!!x.specularColorMap,Te=!!x.specularIntensityMap,N=ze&&!!x.transmissionMap,ee=ze&&!!x.thicknessMap,ce=!!x.gradientMap,xe=!!x.alphaMap,Ae=x.alphaTest>0,Re=!!x.alphaHash,Ze=!!x.extensions,fe=Di;x.toneMapped&&(_e===null||_e.isXRRenderTarget===true)&&(fe=n.toneMapping);let it=ne?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ke={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:F,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===true,glslVersion:x.glslVersion,precision:H,batching:we,batchingColor:we&&D._colorsTexture!==null,instancing:de,instancingColor:de&&D.instanceColor!==null,instancingMorph:de&&D.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===true?_e.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:Le,envMap:He,envMapMode:He&&R.mapping,envMapPMREM:ne,envMapMaxLod:ne?it.length-1:null,envMapSize:ne?it[0].width:null,aoMap:oe,lightMap:re,bumpMap:ve,normalMap:pe,displacementMap:Be,emissiveMap:Ee,normalMapObjectSpace:pe&&x.normalMapType===pf,normalMapTangentSpace:pe&&x.normalMapType===ka,packedNormalMap:pe&&x.normalMapType===ka&&B1(x.normalMap.format),metalnessMap:qe,roughnessMap:Ye,anisotropy:et,anisotropyMap:Ve,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:At,diffuseRoughnessMap:le,dispersion:Ke,retroreflection:pt,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ye,sheen:_t,sheenColorMap:ae,sheenRoughnessMap:j,specularMap:Q,specularColorMap:me,specularIntensityMap:Te,transmission:ze,transmissionMap:N,thicknessMap:ee,gradientMap:ce,opaque:x.transparent===false&&x.blending===Cr&&x.alphaToCoverage===false,alphaMap:xe,alphaTest:Ae,alphaHash:Re,combine:x.combine,mapUv:he&&d(x.map.channel),aoMapUv:oe&&d(x.aoMap.channel),lightMapUv:re&&d(x.lightMap.channel),bumpMapUv:ve&&d(x.bumpMap.channel),normalMapUv:pe&&d(x.normalMap.channel),displacementMapUv:Be&&d(x.displacementMap.channel),emissiveMapUv:Ee&&d(x.emissiveMap.channel),metalnessMapUv:qe&&d(x.metalnessMap.channel),roughnessMapUv:Ye&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:me&&d(x.specularColorMap.channel),specularIntensityMapUv:Te&&d(x.specularIntensityMap.channel),transmissionMapUv:N&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:xe&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pe||et),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===true&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===true&&!!U.attributes.uv&&(he||xe),fog:!!I,useFog:x.fog===true,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===false&&(x.flatShading===true||U.attributes.normal===void 0&&pe===false&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===true,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:D.isSkinnedMesh===true,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Y,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:he&&x.map.isVideoTexture===true&&ct.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:Ee&&x.emissiveMap.isVideoTexture===true&&ct.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qt,flipSided:x.side===Nt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===true&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===true||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)_.push(P),_.push(x.defines[P]);return x.isRawShaderMaterial===false&&(p(_,x),m(_,x)),_.push(x.customProgramCacheKey),_.join()}function p(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function m(x,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let _=h[x.type],P;if(_){let w=Fi[_];P=If.clone(w.uniforms)}else P=x.uniforms;return P}function S(x,_){let P=u.get(_);return P!==void 0?++P.usedTimes:(P=new F1(n,_,x,s),c.push(P),u.set(_,P)),P}function y(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:T}}function k1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function H1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,v,p,m){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},n[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=g,M.materialVariant=a(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=p,M.group=m),e++,M}function l(h,d,g,v,p,m,M){M.reversedDepth===true&&(p=-p);let S=o(h,d,g,v,p,m);g.transmission>0?i.push(S):g.transparent===true?s.push(S):t.push(S)}function c(h,d,g,v,p,m){let M=o(h,d,g,v,p,m);g.transmission>0?i.unshift(M):g.transparent===true?s.unshift(M):t.unshift(M)}function u(h,d){t.length>1&&t.sort(h||H1),i.length>1&&i.sort(d||jf),s.length>1&&s.sort(d||jf)}function f(){for(let h=e,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function V1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Qf,n.set(i,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function G1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new nt};break;case"SpotLight":t={position:new W,direction:new W,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function W1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var q1=0;function X1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y1(n){let e=new G1,t=W1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new vt,a=new vt;function o(c){let u=0,f=0,h=0,d=0,g=0,v=0,p=0,m=0,M=0,S=0,y=0,A=0,T=0,x=0,_=0,P=0;c.sort(X1);for(let D=0,O=c.length;D<O;D++){let I=c[D],U=I.color,B=I.intensity,G=I.distance,R=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xs?R=I.shadow.map.texture:R=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*B,f+=U.g*B,h+=U.b*B;else if(I.isSunLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,L=t.get(I);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[g]=L,i.sunShadowMap[g]=R;let q=H.getViewportCount();for(let Y=0;Y<q;Y++)i.sunShadowMatrix[v+Y]=H.getMatrix(Y),i.sunShadowCascade[v+Y]=H._cascadeData[Y];v+=q,g++}i.sun[d]=z,d++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,L=t.get(I);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=R,i.directionalShadowMatrix[p]=I.shadow.matrix,A++}i.directional[p]=z,p++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(U).multiplyScalar(B),z.distance=G,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[M]=z;let H=I.shadow;if(I.map&&(i.spotLightMap[_]=I.map,_++,H.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[M]=H.matrix,I.castShadow){let L=t.get(I);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,i.spotShadow[M]=L,i.spotShadowMap[M]=R,x++}M++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(U).multiplyScalar(B),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=z,S++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let H=I.shadow,L=t.get(I);L.shadowIntensity=H.intensity,L.shadowBias=H.bias,L.shadowNormalBias=H.normalBias,L.shadowRadius=H.radius,L.shadowMapSize=H.mapSize,L.shadowCameraNear=H.camera.near,L.shadowCameraFar=H.camera.far,i.pointShadow[m]=L,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=I.shadow.matrix,T++}i.point[m]=z,m++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(B),z.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[y]=z,y++}}S>0&&(n.has("OES_texture_float_linear")===true?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let w=i.hash;(w.sunLength!==d||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==M||w.rectAreaLength!==S||w.hemiLength!==y||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==T||w.numSpotShadows!==x||w.numSpotMaps!==_)&&(i.sun.length=d,i.directional.length=p,i.spot.length=M,i.rectArea.length=S,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+_-P,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=P,w.sunLength=d,w.directionalLength=p,w.pointLength=m,w.spotLength=M,w.rectAreaLength=S,w.hemiLength=y,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=T,w.numSpotShadows=x,w.numSpotMaps=_,i.version=q1++)}function l(c,u){let f=0,h=0,d=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let y=c[M];if(y.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(y.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function $f(n){let e=new Y1(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Z1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $f(n),e.set(s,[o])):r>=a.length?(o=new $f(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`,j1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Q1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],ep=new vt,Ha=new W,hh=new W;function $1(n,e,t){let i=new hs,s=new Me,r=new Me,a=new Rt,o=new xl,l=new vl,c={},u=t.maxTextureSize,f={[zn]:Nt,[Nt]:zn,[Qt]:Qt},h=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:J1,fragmentShader:K1}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new De(g,h),p=this;this.enabled=false,this.autoUpdate=true,this.needsUpdate=false,this.type=oi;let m=this.type;this.render=function(T,x,_){if(p.enabled===false||p.autoUpdate===false&&p.needsUpdate===false||T.length===0)return;this.type===Pl&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oi);let P=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ws),O.buffers.depth.getReversed()===true?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(true),O.setScissorTest(false);let I=m!==this.type;I&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=true):U.material.needsUpdate=true)});for(let U=0,B=T.length;U<B;U++){let G=T[U],R=G.shadow;if(R===void 0){Je("WebGLShadowMap:",G,"has no shadow.");continue}if(R.autoUpdate===false&&R.needsUpdate===false)continue;s.copy(R.mapSize);let z=R.getFrameExtents();s.multiply(z),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,R.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=H,R.map===null||I===true){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Li){if(G.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Nn(s.x,s.y,{format:xs,type:ci,minFilter:_n,magFilter:_n,generateMipmaps:false}),R.map.texture.name=G.name+".shadowMap",R.map.depthTexture=new Zi(s.x,s.y,kn),R.map.depthTexture.name=G.name+".shadowMapDepth",R.map.depthTexture.format=Si,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=kt,R.map.depthTexture.magFilter=kt}else G.isPointLight?(R.map=new Ga(s.x),R.map.depthTexture=new ga(s.x,li)):(R.map=new Nn(s.x,s.y),R.map.depthTexture=new Zi(s.x,s.y,li)),R.map.depthTexture.name=G.name+".shadowMap",R.map.depthTexture.format=Si,this.type===oi?(R.map.depthTexture.compareFunction=H?eh:$u,R.map.depthTexture.minFilter=_n,R.map.depthTexture.magFilter=_n):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=kt,R.map.depthTexture.magFilter=kt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==true&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let L=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();G.isPointLight!==true&&R.updateMatrices(G,_);let q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:_.layers;for(let Y=0;Y<L;Y++){let te=R.getCamera(Y);if(G.isPointLight){let F=R.camera,K=R.matrix,ue=G.distance||F.far;ue!==F.far&&(F.far=ue,F.updateProjectionMatrix()),Ha.setFromMatrixPosition(G.matrixWorld),F.position.copy(Ha),hh.copy(F.position),hh.add(j1[Y]),F.up.copy(Q1[Y]),F.lookAt(hh),F.updateMatrixWorld(),K.makeTranslation(-Ha.x,-Ha.y,-Ha.z),ep.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),R._frustum.setFromProjectionMatrix(ep,F.coordinateSystem,F.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(R.map),n.clear());let F=R.getViewport(Y);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),O.viewport(a)}i=R.getFrustum(Y),y(x,_,te,G,q,this.type)}R.isPointLightShadow!==true&&this.type===Li&&M(R,_),R.needsUpdate=false}m=this.type,p.needsUpdate=false,n.setRenderTarget(P,w,D)};function M(T,x){let _=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=true,d.needsUpdate=true),T.mapPass===null?T.mapPass=new Nn(s.x,s.y,{format:xs,type:ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,_,h,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,_,d,v,null)}function S(T,x,_,P){let w=null,D=_.isPointLight===true?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)w=D;else if(w=_.isPointLight===true?l:o,n.localClippingEnabled&&x.clipShadows===true&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===true){let O=w.uuid,I=x.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let B=U[I];B===void 0&&(B=w.clone(),U[I]=B,x.addEventListener("dispose",A)),w=B}if(w.visible=x.visible,w.wireframe=x.wireframe,P===Li?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===true?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,_.isPointLight===true&&w.isMeshDistanceMaterial===true){let O=n.properties.get(w);O.light=_}return w}function y(T,x,_,P,w,D){if(T.visible===false)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===Li)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,T.matrixWorld);let U=e.update(T),B=T.material;if(Array.isArray(B)){let G=U.groups;for(let R=0,z=G.length;R<z;R++){let H=G[R],L=B[H.materialIndex];if(L&&L.visible){let q=S(T,L,P,D);T.onBeforeShadow(n,T,x,_,U,q,H),n.renderBufferDirect(_,null,U,q,T,H),T.onAfterShadow(n,T,x,_,U,q,H)}}}else if(B.visible){let G=S(T,B,P,D);T.onBeforeShadow(n,T,x,_,U,G,null),n.renderBufferDirect(_,null,U,G,T,null),T.onAfterShadow(n,T,x,_,U,G,null)}}let I=T.children;for(let U=0,B=I.length;U<B;U++)y(I[U],x,_,P,w,D)}function A(T){T.target.removeEventListener("dispose",A);for(let _ in c){let P=c[_],w=T.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function eM(n,e){function t(){let N=false,ee=new Rt,ce=null,xe=new Rt(0,0,0,0);return{setMask:function(Ae){ce!==Ae&&!N&&(n.colorMask(Ae,Ae,Ae,Ae),ce=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Re,Ze,fe,it){it===true&&(Ae*=fe,Re*=fe,Ze*=fe),ee.set(Ae,Re,Ze,fe),xe.equals(ee)===false&&(n.clearColor(Ae,Re,Ze,fe),xe.copy(ee))},reset:function(){N=false,ce=null,xe.set(-1,0,0,0)}}}function i(){let N=false,ee=false,ce=null,xe=null,Ae=null;return{setReversed:function(Re){if(ee!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let fe=Ae;Ae=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(Re){Re?se(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Re){ce!==Re&&!N&&(n.depthMask(Re),ce=Re)},setFunc:function(Re){if(ee&&(Re=Af[Re]),xe!==Re){switch(Re){case Jo:n.depthFunc(n.NEVER);break;case Ko:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case Qo:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Re}},setLocked:function(Re){N=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ee&&(Re=1-Re),n.clearDepth(Re))},reset:function(){N=false,ce=null,xe=null,Ae=null,ee=false}}}function s(){let N=false,ee=null,ce=null,xe=null,Ae=null,Re=null,Ze=null,fe=null,it=null;return{setTest:function(ke){N||(ke?se(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!N&&(n.stencilMask(ke),ee=ke)},setFunc:function(ke,Ce,st){(ce!==ke||xe!==Ce||Ae!==st)&&(n.stencilFunc(ke,Ce,st),ce=ke,xe=Ce,Ae=st)},setOp:function(ke,Ce,st){(Re!==ke||Ze!==Ce||fe!==st)&&(n.stencilOp(ke,Ce,st),Re=ke,Ze=Ce,fe=st)},setLocked:function(ke){N=ke},setClear:function(ke){it!==ke&&(n.clearStencil(ke),it=ke)},reset:function(){N=false,ee=null,ce=null,xe=null,Ae=null,Re=null,Ze=null,fe=null,it=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],v=null,p=false,m=null,M=null,S=null,y=null,A=null,T=null,x=null,_=new nt(0,0,0),P=0,w=false,D=null,O=null,I=null,U=null,B=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=false,z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),R=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),R=z>=2);let L=null,q={},Y=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),F=new Rt().fromArray(Y),K=new Rt().fromArray(te);function ue(N,ee,ce,xe){let Ae=new Uint8Array(4),Re=n.createTexture();n.bindTexture(N,Re),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ce;Ze++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ee+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Re}let _e={};_e[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(vr),pe(false),Be(Du),se(n.CULL_FACE),re(Ws);function se(N){u[N]!==true&&(n.enable(N),u[N]=true)}function de(N){u[N]!==false&&(n.disable(N),u[N]=false)}function we(N,ee){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?false:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,true):h[N]===ee?false:(n.bindFramebuffer(N,ee),h[N]=ee,true)}function he(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Le(N,ee){let ce=g,xe=false;if(N){ce=d.get(ee),ce===void 0&&(ce=[],d.set(ee,ce));let Ae=N.textures;if(ce.length!==Ae.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ze=Ae.length;Re<Ze;Re++)ce[Re]=n.COLOR_ATTACHMENT0+Re;ce.length=Ae.length,xe=true}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,xe=true);xe&&n.drawBuffers(ce)}function He(N){return v!==N?(n.useProgram(N),v=N,true):false}let ne={[qs]:n.FUNC_ADD,[Xd]:n.FUNC_SUBTRACT,[Yd]:n.FUNC_REVERSE_SUBTRACT};ne[Zd]=n.MIN,ne[Jd]=n.MAX;let oe={[Kd]:n.ZERO,[jd]:n.ONE,[Qd]:n.SRC_COLOR,[Ou]:n.SRC_ALPHA,[rf]:n.SRC_ALPHA_SATURATE,[nf]:n.DST_COLOR,[ef]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[Bu]:n.ONE_MINUS_SRC_ALPHA,[sf]:n.ONE_MINUS_DST_COLOR,[tf]:n.ONE_MINUS_DST_ALPHA,[af]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[cf]:n.ONE_MINUS_CONSTANT_ALPHA};function re(N,ee,ce,xe,Ae,Re,Ze,fe,it,ke){if(N===Ws){p===true&&(de(n.BLEND),p=false);return}if(p===false&&(se(n.BLEND),p=true),N!==qd){if(N!==m||ke!==w){if((M!==qs||A!==qs)&&(n.blendEquation(n.FUNC_ADD),M=qs,A=qs),ke)switch(N){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}S=null,y=null,T=null,x=null,_.set(0,0,0),P=0,m=N,w=ke}return}Ae=Ae||ee,Re=Re||ce,Ze=Ze||xe,(ee!==M||Ae!==A)&&(n.blendEquationSeparate(ne[ee],ne[Ae]),M=ee,A=Ae),(ce!==S||xe!==y||Re!==T||Ze!==x)&&(n.blendFuncSeparate(oe[ce],oe[xe],oe[Re],oe[Ze]),S=ce,y=xe,T=Re,x=Ze),(fe.equals(_)===false||it!==P)&&(n.blendColor(fe.r,fe.g,fe.b,it),_.copy(fe),P=it),m=N,w=false}function ve(N,ee){N.side===Qt?de(n.CULL_FACE):se(n.CULL_FACE);let ce=N.side===Nt;ee&&(ce=!ce),pe(ce),N.blending===Cr&&N.transparent===false?re(Ws):re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===true?se(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Be(N){N!==Gd?(se(n.CULL_FACE),N!==O&&(N===Du?n.cullFace(n.BACK):N===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),O=N}function Ee(N){N!==I&&(R&&n.lineWidth(N),I=N)}function qe(N,ee,ce){N?(se(n.POLYGON_OFFSET_FILL),(U!==ee||B!==ce)&&(U=ee,B=ce,a.getReversed()&&(ee=-ee,ce=-ce),n.polygonOffset(ee,ce))):de(n.POLYGON_OFFSET_FILL)}function Ye(N){N?se(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function et(N){N===void 0&&(N=n.TEXTURE0+G-1),L!==N&&(n.activeTexture(N),L=N)}function k(N,ee,ce){ce===void 0&&(L===null?ce=n.TEXTURE0+G-1:ce=L);let xe=q[ce];xe===void 0&&(xe={type:void 0,texture:void 0},q[ce]=xe),(xe.type!==N||xe.texture!==ee)&&(L!==ce&&(n.activeTexture(ce),L=ce),n.bindTexture(N,ee||_e[N]),xe.type=N,xe.texture=ee)}function At(){let N=q[L];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ge(){try{n.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function _t(){try{n.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function X(){try{n.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function le(){try{n.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ie(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function ye(N,ee){f[N]!==ee&&(n.pixelStorei(N,ee),f[N]=ee)}function ae(N){F.equals(N)===false&&(n.scissor(N.x,N.y,N.z,N.w),F.copy(N))}function j(N){K.equals(N)===false&&(n.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Q(N,ee){let ce=c.get(ee);ce===void 0&&(ce=new WeakMap,c.set(ee,ce));let xe=ce.get(N);xe===void 0&&(xe=n.getUniformBlockIndex(ee,N.name),n.uniformBlockBinding(ee,xe,xe),ce.set(N,xe))}function me(N,ee,ce){let Ae=c.get(ee).get(N);l[Ae]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ce),l[Ae]=ce)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(true,true,true,true),n.clearColor(0,0,0,0),n.depthMask(true),n.depthFunc(n.LESS),a.setReversed(false),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,false),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},L=null,q={},h={},l={},d=new WeakMap,g=[],v=null,p=false,m=null,M=null,S=null,y=null,A=null,T=null,x=null,_=new nt(0,0,0),P=0,w=false,D=null,O=null,I=null,U=null,B=null,F.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:de,bindFramebuffer:we,getBoundFramebuffer:he,drawBuffers:Le,useProgram:He,setBlending:re,setMaterial:ve,setFlipSided:pe,setCullFace:Be,setLineWidth:Ee,setPolygonOffset:qe,setScissorTest:Ye,activeTexture:et,bindTexture:k,unbindTexture:At,compressedTexImage2D:Ke,compressedTexImage3D:pt,texImage2D:X,texImage3D:le,pixelStorei:ye,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:C,texStorage3D:b,texSubImage2D:ge,texSubImage3D:_t,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ve,scissor:ae,viewport:j,reset:Te}}function tM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?false:/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),p=false;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return p?new OffscreenCanvas(C,b):Mr("canvas")}function M(C,b,X){let le=1,ie=Ve(C);if((ie.width>X||ie.height>X)&&(le=X/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(le*ie.width),ae=Math.floor(le*ie.height);h===void 0&&(h=m(ye,ae));let j=b?m(ye,ae):h;return j.width=ye,j.height=ae,j.getContext("2d").drawImage(C,0,0,ye,ae),Je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ye+"x"+ae+")."),j}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function S(C){return C.type===kn&&(e.has("OES_texture_float_linear")===false||e.has("EXT_color_buffer_float")===false)?false:C.generateMipmaps}function y(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,b,X,le,ie,ye=false){if(C!==null){if(n[C]!==void 0)return n[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;le&&(ae=e.get("EXT_texture_norm16"),ae||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&ae&&(j=ae.R16_EXT),X===n.SHORT&&ae&&(j=ae.R16_SNORM_EXT)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),b===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&ae&&(j=ae.RG16_EXT),X===n.SHORT&&ae&&(j=ae.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_SHORT&&ae&&(j=ae.RGB16_EXT),X===n.SHORT&&ae&&(j=ae.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ye?aa:ct.getTransfer(ie);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=Q===bt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ae&&(j=ae.RGBA16_EXT),X===n.SHORT&&ae&&(j=ae.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,b){let X;return C?b===null||b===li||b===Zs?X=n.DEPTH24_STENCIL8:b===kn?X=n.DEPTH32F_STENCIL8:b===Pr&&(X=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Zs?X=n.DEPTH_COMPONENT24:b===kn?X=n.DEPTH_COMPONENT32F:b===Pr&&(X=n.DEPTH_COMPONENT16),X}function _(C,b){return S(C)===true||C.isFramebufferTexture&&C.minFilter!==kt&&C.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=new WeakRef(C);i.get(C).__ref=b,g.add(b),v.register(C,b,b)}function w(C){let b=i.get(C).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function D(C){I(C.target)}function O(C){U(C.target)}function I(C){C.removeEventListener("dispose",D),w(C),G(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function U(C){C.removeEventListener("dispose",O),w(C),z(C)}function B(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===true?U(b):I(b))}g.clear(),f.clear()}function G(C){let b=i.get(C);if(b.__webglInit===void 0)return;let X=C.source,le=d.get(X);if(le){let ie=le[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(C),Object.keys(le).length===0&&d.delete(X)}i.remove(C)}function R(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let X=C.source,le=d.get(X);delete le[b.__cacheKey],a.memory.textures--}function z(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ye=0;ye<b.__webglFramebuffer[ie].length;ye++)n.deleteFramebuffer(b.__webglFramebuffer[ie][ye]);else n.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[ie]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let le=C.textures;for(let ie=0,ye=le.length;ie<ye;ie++){let ae=i.get(le[ie]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(C)}let H=0;function L(){H=0}function q(){return H}function Y(C){H=C}function te(){let C=H;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,C}function F(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){let X=i.get(C);if(C.isVideoTexture&&_t(C),C.isRenderTargetTexture===false&&C.isExternalTexture!==true&&C.version>0&&X.__version!==C.version){let le=C.image;if(le===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===false)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{re(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function ue(C,b){let X=i.get(C);if(C.isRenderTargetTexture===false&&C.version>0&&X.__version!==C.version){re(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function _e(C,b){let X=i.get(C);if(C.isRenderTargetTexture===false&&C.version>0&&X.__version!==C.version){re(X,C,b);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function se(C,b){let X=i.get(C);if(C.version>0&&X.__version!==C.version){ve(X,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let de={[cs]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},we={[kt]:n.NEAREST,[Ll]:n.NEAREST_MIPMAP_NEAREST,[Xu]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[df]:n.LINEAR_MIPMAP_NEAREST,[Ys]:n.LINEAR_MIPMAP_LINEAR},he={[gf]:n.NEVER,[th]:n.ALWAYS,[xf]:n.LESS,[$u]:n.LEQUAL,[vf]:n.EQUAL,[eh]:n.GEQUAL,[yf]:n.GREATER,[Mf]:n.NOTEQUAL};function Le(C,b){let X=b.magFilter,le=b.minFilter;if(b.type===kn&&b.format!==Si&&b.format!==Ni&&e.has("OES_texture_float_linear")===false&&((X!==kt||le!==kt&&le!==Ll)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=kt,le=le!==kt&&le!==_n&&b.mipmaps.length>0?Ll:kt),n.texParameteri(C,n.TEXTURE_WRAP_S,de[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,de[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,de[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,we[X]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,we[le]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===true){if(b.magFilter===kt||b.minFilter!==Xu&&b.minFilter!==Ys||b.type===kn&&e.has("OES_texture_float_linear")===false)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(C,b){let X=false;C.__webglInit===void 0&&(C.__webglInit=true,b.addEventListener("dispose",D),P(b));let le=b.source,ie=d.get(le);ie===void 0&&(ie={},d.set(le,ie));let ye=F(b);if(ye!==C.__cacheKey){ie[ye]===void 0&&(ie[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=true),ie[ye].usedTimes++;let ae=ie[C.__cacheKey];ae!==void 0&&(ie[C.__cacheKey].usedTimes--,ae.usedTimes===0&&R(b)),C.__cacheKey=ye,C.__webglTexture=ie[ye].texture}return X}function ne(C,b,X){return Math.floor(Math.floor(C/X)/b)}function oe(C,b,X,le){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,le,b.data);else{ye.sort((Te,N)=>Te.start-N.start);let ae=0;for(let Te=1;Te<ye.length;Te++){let N=ye[ae],ee=ye[Te],ce=N.start+N.count,xe=ne(ee.start,b.width,4),Ae=ne(N.start,b.width,4);ee.start<=ce+1&&xe===Ae&&ne(ee.start+ee.count-1,b.width,4)===xe?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++ae,ye[ae]=ee)}ye.length=ae+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Te=0,N=ye.length;Te<N;Te++){let ee=ye[Te],ce=Math.floor(ee.start/4),xe=Math.ceil(ee.count/4),Ae=ce%b.width,Re=Math.floor(ce/b.width),Ze=xe,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Re,Ze,fe,X,le,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function re(C,b,X){let le=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=n.TEXTURE_3D);let ie=He(C,b),ye=b.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+X);let ae=i.get(ye);if(ye.version!==ae.__version||ie===true){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===false){let fe=ct.getPrimaries(ct.workingColorSpace),it=b.colorSpace===Ki?null:ct.getPrimaries(b.colorSpace),ke=b.colorSpace===Ki||fe===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=M(b.image,false,s.maxTextureSize);Q=ze(b,Q);let me=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),N=T(b.internalFormat,me,Te,b.normalized,b.colorSpace,b.isVideoTexture);Le(le,b);let ee,ce=b.mipmaps,xe=b.isVideoTexture!==true,Ae=ae.__version===void 0||ie===true,Re=ye.dataReady,Ze=_(b,Q);if(b.isDepthTexture)N=x(b.format===Ni,b.type),Ae&&(xe?t.texStorage2D(n.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Te,null));else if(b.isDataTexture)if(ce.length>0){xe&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ze,N,ce[0].width,ce[0].height);for(let fe=0,it=ce.length;fe<it;fe++)ee=ce[fe],xe?Re&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,Te,ee.data):t.texImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,me,Te,ee.data);b.generateMipmaps=false}else xe?(Ae&&t.texStorage2D(n.TEXTURE_2D,Ze,N,Q.width,Q.height),Re&&oe(b,Q,me,Te)):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Te,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,N,ce[0].width,ce[0].height,Q.depth);for(let fe=0,it=ce.length;fe<it;fe++)if(ee=ce[fe],b.format!==ui)if(me!==null)if(xe){if(Re)if(b.layerUpdates.size>0){let ke=ch(ee.width,ee.height,b.format,b.type);for(let Ce of b.layerUpdates){let st=ee.data.subarray(Ce*ke/ee.data.BYTES_PER_ELEMENT,(Ce+1)*ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ce,ee.width,ee.height,1,me,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,Q.depth,0,ee.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,me,Te,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,Q.depth,0,me,Te,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ze,N,ce[0].width,ce[0].height);for(let fe=0,it=ce.length;fe<it;fe++)ee=ce[fe],b.format!==ui?me!==null?xe?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,ee.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Re&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,Te,ee.data):t.texImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,me,Te,ee.data)}else if(b.isDataArrayTexture)if(xe){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,N,Q.width,Q.height,Q.depth),Re)if(b.layerUpdates.size>0){let fe=ch(Q.width,Q.height,b.format,b.type);for(let it of b.layerUpdates){let ke=Q.data.subarray(it*fe/Q.data.BYTES_PER_ELEMENT,(it+1)*fe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,Q.width,Q.height,1,me,Te,ke)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Te,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,me,Te,Q.data);else if(b.isData3DTexture)xe?(Ae&&t.texStorage3D(n.TEXTURE_3D,Ze,N,Q.width,Q.height,Q.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Te,Q.data)):t.texImage3D(n.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,me,Te,Q.data);else if(b.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(n.TEXTURE_2D,Ze,N,Q.width,Q.height);else{let fe=Q.width,it=Q.height;for(let ke=0;ke<Ze;ke++)t.texImage2D(n.TEXTURE_2D,ke,N,fe,it,0,me,Te,null),fe>>=1,it>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==fe){fe.appendChild(Q),f.add(b),fe.onpaint=st=>{let Zt=st.changedElements;for(let ei of f)Zt.includes(ei.image)&&(ei.needsUpdate=true)},fe.requestPaint();return}let it;try{it=fe.getElementImageDefaultSize(Q)}catch(st){if(st.name!=="InvalidStateError")throw st;fe.requestPaint();return}let ke=Math.ceil(it.width),Ce=Math.ceil(it.height);if(ke===0||Ce===0)return;(Ae||C.__width!==ke||C.__height!==Ce)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,Ce,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=ke,C.__height=Ce),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:ke,height:Ce}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Ae){let fe=Ve(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ze,N,fe.width,fe.height)}for(let fe=0,it=ce.length;fe<it;fe++)ee=ce[fe],xe?Re&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,me,Te,ee):t.texImage2D(n.TEXTURE_2D,fe,N,me,Te,ee);b.generateMipmaps=false}else if(xe){if(Ae){let fe=Ve(Q);t.texStorage2D(n.TEXTURE_2D,Ze,N,fe.width,fe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Te,Q)}else t.texImage2D(n.TEXTURE_2D,0,N,me,Te,Q);S(b)&&b.mipmapsAutoUpdate===true&&y(le),ae.__version=ye.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ve(C,b,X){if(b.image.length!==6)return;let le=He(C,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let ye=i.get(ie);if(ie.version!==ye.__version||le===true){t.activeTexture(n.TEXTURE0+X);let ae=ct.getPrimaries(ct.workingColorSpace),j=b.colorSpace===Ki?null:ct.getPrimaries(b.colorSpace),Q=b.colorSpace===Ki||ae===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Ce=0;Ce<6;Ce++)!me&&!Te?N[Ce]=M(b.image[Ce],true,s.maxCubemapSize):N[Ce]=Te?b.image[Ce].image:b.image[Ce],N[Ce]=ze(b,N[Ce]);let ee=N[0],ce=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),Ae=T(b.internalFormat,ce,xe,b.normalized,b.colorSpace),Re=b.isVideoTexture!==true,Ze=ye.__version===void 0||le===true,fe=ie.dataReady,it=_(b,ee);Le(n.TEXTURE_CUBE_MAP,b);let ke;if(b.isDepthTexture){if(Ae=x(b.format===Ni,b.type),Ze)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ee.width,ee.height,0,ce,xe,null)}else if(me){Re&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,it,Ae,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){ke=N[Ce].mipmaps;for(let st=0;st<ke.length;st++){let Zt=ke[st];b.format!==ui?ce!==null?Re?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,0,0,Zt.width,Zt.height,ce,Zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,Ae,Zt.width,Zt.height,0,Zt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,0,0,Zt.width,Zt.height,ce,xe,Zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,Ae,Zt.width,Zt.height,0,ce,xe,Zt.data)}}}else{if(ke=b.mipmaps,Re&&Ze){ke.length>0&&it++;let Ce=Ve(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,it,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Te){Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,N[Ce].width,N[Ce].height,ce,xe,N[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,N[Ce].width,N[Ce].height,0,ce,xe,N[Ce].data);for(let st=0;st<ke.length;st++){let ei=ke[st].image[Ce].image;Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,0,0,ei.width,ei.height,ce,xe,ei.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,Ae,ei.width,ei.height,0,ce,xe,ei.data)}}else{Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ce,xe,N[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,ce,xe,N[Ce]);for(let st=0;st<ke.length;st++){let Zt=ke[st];Re?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,0,0,ce,xe,Zt.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st+1,Ae,ce,xe,Zt.image[Ce])}}}S(b)&&b.mipmapsAutoUpdate===true&&y(n.TEXTURE_CUBE_MAP),ye.__version=ie.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function pe(C,b,X,le,ie,ye){let ae=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=T(X.internalFormat,ae,j,X.normalized,X.colorSpace),me=i.get(b),Te=i.get(X);if(Te.__renderTarget=b,!me.__hasExternalTextures){let N=Math.max(1,b.width>>ye),ee=Math.max(1,b.height>>ye);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ye,Q,N,ee,b.depth,0,ae,j,null):t.texImage2D(ie,ye,Q,N,ee,0,ae,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,Te.__webglTexture,0,pt(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,Te.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(C,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let le=b.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ye=x(b.stencilBuffer,ie),ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(b),ye,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(b),ye,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ye,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,C)}else{let le=b.textures;for(let ie=0;ie<le.length;ie++){let ye=le[ie],ae=r.convert(ye.format,ye.colorSpace),j=r.convert(ye.type),Q=T(ye.internalFormat,ae,j,ye.normalized,ye.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(b),Q,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(C,b,X){let le=b.isWebGLCubeRenderTarget===true;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(b.depthTexture);ie.__renderTarget=b;let ye=le?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=true),le?se(b.depthTexture,0):K(b.depthTexture,0);let ae=ie.__webglTexture,j=pt(b),Q=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,me=b.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Si)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,ae,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,ae,0);else if(b.depthTexture.format===Ni)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,ae,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(C){let b=i.get(C),X=C.isWebGLCubeRenderTarget===true;if(b.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=le}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)Ee(b.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Ee(b.__webglFramebuffer[0],C,0):Ee(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=n.createRenderbuffer(),Be(b.__webglDepthbuffer[le],C,false);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Be(b.__webglDepthbuffer,C,false);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(C,b,X){let le=i.get(C);b!==void 0&&pe(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&qe(C)}function et(C){let b=C.texture,X=i.get(C),le=i.get(b);C.addEventListener("dispose",O),P(C);let ie=C.textures,ye=C.isWebGLCubeRenderTarget===true,ae=ie.length>1;if(ae||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=b.version,a.memory.textures++),ye){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ae)for(let j=0,Q=ie.length;j<Q;j++){let me=i.get(ie[j]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===false){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let Q=ie[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let me=r.convert(Q.format,Q.colorSpace),Te=r.convert(Q.type),N=T(Q.internalFormat,me,Te,Q.normalized,Q.colorSpace,C.isXRRenderTarget===true),ee=pt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(X.__webglDepthRenderbuffer,C,true)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Le(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)pe(X.__webglFramebuffer[j][Q],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else pe(X.__webglFramebuffer[j],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let j=0,Q=ie.length;j<Q;j++){let me=ie[j],Te=i.get(me),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Te.__webglTexture),Le(N,me),pe(X.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+j,N,0),S(me)&&y(N)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,le.__webglTexture),Le(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)pe(X.__webglFramebuffer[Q],C,b,n.COLOR_ATTACHMENT0,j,Q);else pe(X.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,j,0);S(b)?y(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&qe(C)}function k(C){let b=C.textures;for(let X=0,le=b.length;X<le;X++){let ie=b[X];if(S(ie)&&ie.mipmapsAutoUpdate===true){let ye=A(C),ae=i.get(ie).__webglTexture;t.bindTexture(ye,ae),y(ye),t.unbindTexture()}}}let At=[];function Ke(C){if(C.samples>0){if(ge(C)===false){let b=C.textures,X=C.width,le=C.height,ie=n.COLOR_BUFFER_BIT,ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(C),j=b.length>1;if(j)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let me=0;me<b.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Te=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,X,le,0,0,X,le,ie,n.NEAREST),l===true&&(At.length=0,At.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===false&&At.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Te=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===false&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function pt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===true&&b.__useRenderToTexture!==false}function _t(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function ze(C,b){let X=C.colorSpace,le=C.format,ie=C.type;return C.isCompressedTexture===true||C.isVideoTexture===true||X!==ra&&X!==Ki&&(ct.getTransfer(X)===bt?(le!==ui||ie!==En)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",X)),b}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=L,this.getTextureUnits=q,this.setTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=ue,this.setTexture3D=_e,this.setTextureCube=se,this.rebindTextures=Ye,this.setupRenderTarget=et,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge,this.dispose=B}function nM(n,e){function t(i,s=Ki){let r,a=ct.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===Nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ul)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yu)return n.BYTE;if(i===Zu)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Dl)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===Qu)return n.RGB;if(i===ui)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Fl)return n.RED;if(i===Ol)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===Bl)return n.RG_INTEGER;if(i===zl)return n.RGBA_INTEGER;if(i===Na||i===Ua||i===Fa||i===Oa)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Hl||i===Vl||i===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wl||i===ql||i===Xl||i===Yl||i===Zl||i===Ba||i===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wl||i===ql)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yl)return r.COMPRESSED_R11_EAC;if(i===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===jl||i===Ql||i===$l||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===hc||i===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fc||i===pc||i===za||i===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ii({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mh=class extends bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new yh,m={},M=t.getContextAttributes(),S=null,y=null,A=[],T=[],x=new Me,_=null,P=null,w=new Ot;w.viewport=new Rt;let D=new Ot;D.viewport=new Rt;let O=[w,D],I=new Cl,U=null,B=null;this.cameraAutoUpdate=true,this.enabled=false,this.isPresenting=false,this.getController=function(F){let K=A[F];return K===void 0&&(K=new br,A[F]=K),K.getTargetRaySpace()},this.getControllerGrip=function(F){let K=A[F];return K===void 0&&(K=new br,A[F]=K),K.getGripSpace()},this.getHand=function(F){let K=A[F];return K===void 0&&(K=new br,A[F]=K),K.getHandSpace()};function G(F){let K=T.indexOf(F.inputSource);if(K===-1)return;let ue=A[K];ue!==void 0&&(ue.update(F.inputSource,F.frame,c||a),ue.dispatchEvent({type:F.type,data:F.inputSource}))}function R(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",z);for(let F=0;F<A.length;F++){let K=T[F];K!==null&&(T[F]=null,A[F].disconnect(K))}U=null,B=null,p.reset();for(let F in m)delete m[F];if(e.setRenderTarget(S),d=null,h=null,f=null,s=null,y=null,te.stop(),i.isPresenting=false,e.setPixelRatio(_),e.setSize(x.width,x.height,false),P!==null){let F=P.camera;F.fov=P.fov,F.zoom=P.zoom,F.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,i.isPresenting===true&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===true&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",R),s.addEventListener("inputsourceschange",z),M.xrCompatible!==true&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,_e=null,se=null;M.depth&&(se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?Ni:Si,_e=M.stencil?Zs:li);let de={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(de),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,false),y=new Nn(h.textureWidth,h.textureHeight,{format:ui,type:En,depthTexture:new Zi(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===false,resolveStencilBuffer:h.ignoreDepthValues===false,storeMultisampledDepthBuffer:h.ignoreDepthValues===false,storeMultisampledStencilBuffer:h.ignoreDepthValues===false})}else{let ue={antialias:M.antialias,alpha:true,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,false),y=new Nn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:En,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===false,resolveStencilBuffer:d.ignoreDepthValues===false,storeMultisampledDepthBuffer:d.ignoreDepthValues===false,storeMultisampledStencilBuffer:d.ignoreDepthValues===false})}y.isXRRenderTarget=true,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=true,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(F){for(let K=0;K<F.removed.length;K++){let ue=F.removed[K],_e=T.indexOf(ue);_e>=0&&(T[_e]=null,A[_e].disconnect(ue))}for(let K=0;K<F.added.length;K++){let ue=F.added[K],_e=T.indexOf(ue);if(_e===-1){for(let de=0;de<A.length;de++)if(de>=T.length){T.push(ue),_e=de;break}else if(T[de]===null){T[de]=ue,_e=de;break}if(_e===-1)break}let se=A[_e];se&&se.connect(ue)}}function H(F,K){K===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(K.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let K=F.near,ue=F.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ue=p.depthFar)),I.near=D.near=w.near=K,I.far=D.far=w.far=ue,(U!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=F.layers.mask|6,w.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let _e=F.parent,se=I.cameras;H(I,_e);for(let de=0;de<se.length;de++)H(se[de],_e);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&F.isPerspectiveCamera&&(P={camera:F,fov:F.fov,zoom:F.zoom}),L(F,I,_e)};function L(F,K,ue){ue===null?F.matrix.copy(K.matrixWorld):(F.matrix.copy(ue.matrixWorld),F.matrix.invert(),F.matrix.multiply(K.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(true),F.projectionMatrix.copy(K.projectionMatrix),F.projectionMatrixInverse.copy(K.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=sl*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(F){l=F,h!==null&&(h.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(F){return m[F]};let q=null;function Y(F,K){if(u=K.getViewerPose(c||a),g=K,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=false;ue.length!==I.cameras.length&&(I.cameras.length=0,_e=true);for(let he=0;he<ue.length;he++){let Le=ue[he],He=null;if(d!==null)He=d.getViewport(Le);else{let oe=f.getViewSubImage(h,Le);He=oe.viewport,he===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let ne=O[he];ne===void 0&&(ne=new Ot,ne.layers.enable(he),ne.viewport=new Rt,O[he]=ne),ne.matrix.fromArray(Le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(He.x,He.y,He.width,He.height),he===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),_e===true&&I.cameras.push(ne)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let he=f.getDepthInformation(ue[0]);he&&he.isValid&&he.texture&&p.init(he,s.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let he=0;he<ue.length;he++){let Le=ue[he].camera;if(Le){let He=m[Le];He||(He=new xa,m[Le]=He);let ne=f.getCameraImage(Le);He.sourceTexture=ne}}}}for(let ue=0;ue<A.length;ue++){let _e=T[ue],se=A[ue];_e!==null&&se!==void 0&&se.update(_e,K,c||a)}q&&q(F,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let te=new tp;te.setAnimationLoop(Y),this.setAnimationLoop=function(F){q=F},this.dispose=function(){}}},rM=new vt,hp=new Qe;hp.set(-1,0,0,0,1,0,0,0,1);function aM(n,e){function t(p,m){p.matrixAutoUpdate===true&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ah(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,S,y){m.isNodeMaterial?m.uniformsNeedUpdate=false:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=false)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Nt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Nt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),S=M.envMap,y=M.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===false&&p.envMapRotation.value.premultiply(hp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function oM(n,e,t,i){let s={},r={};function a(M,S){let y=S.program;i.uniformBlockBinding(M,y,s[M.id])}function o(M,S){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p));let A=S.program;i.updateUBOMapping(M,A);let T=e.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let S=n.createBuffer(),y=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],y=M.uniforms,A=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let T=0,x=y.length;T<x;T++){let _=y[T];if(Array.isArray(_))for(let P=0,w=_.length;P<w;P++)u(_[P],T,P,A);else u(_,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,S,y,A){if(h(M,S,y,A)===true){let T=M.__offset,x=M.value;if(Array.isArray(x)){let _=0;for(let P=0;P<x.length;P++){let w=x[P],D=v(w,true);f(w,M.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function f(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function h(M,S,y,A){let T=M.value,x=S+"_"+y;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let _=A[x],P=false;for(let w=0;w<T.length;w++)d(T[w],_,w)===true&&(P=true);return P}return d(T,A,x)}function d(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),true;{let A=S[y];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return S[y]=M,true}else{if(ArrayBuffer.isView(M))return true;if(A.equals(M)===false)return A.copy(M),true}}return false}function g(M){let S=M.uniforms,y=0,A=16;for(let x=0,_=S.length;x<_;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let w=0,D=P.length;w<D;w++){let O=P[w],I=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(S[x])||Array.isArray(O.value),B=y;for(let R=0,z=I.length;R<z;R++){let H=I[R],L=v(H,U),q=y%A,Y=q%L.boundary,te=q+Y;y+=Y,te!==0&&A-te<L.storage&&(y+=A-te),R===0&&(B=y),y+=L.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((y-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let T=y%A;return T>0&&(y+=A-T),M.__size=y,M.__cache={},this}function v(M,S){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),S===true&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let S=M.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function cM(){return Ui===null&&(Ui=new da(lM,16,16,xs,ci),Ui.name="DFG_LUT",Ui.minFilter=_n,Ui.magFilter=_n,Ui.wrapS=Mi,Ui.wrapT=Mi,Ui.generateMipmaps=false,Ui.needsUpdate=true),Ui}var Oi=class{constructor(e={}){let{canvas:t=Sf(),context:i=null,depth:s=true,stencil:r=false,alpha:a=false,antialias:o=false,premultipliedAlpha:l=true,preserveDrawingBuffer:c=false,powerPreference:u="default",failIfMajorPerformanceCaveat:f=false,reversedDepthBuffer:h=false,outputBufferType:d=En}=e;this.isWebGLRenderer=true;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=d,p=new Set([zl,Bl,Ol]),m=new Set([En,li,Pr,Zs,Nl,Ul]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,x=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:true,diagnostics:{keywords:false},onShaderError:null},this.autoClear=true,this.autoClearColor=true,this.autoClearDepth=true,this.autoClearStencil=true,this.sortObjects=true,this.clippingPlanes=[],this.localClippingEnabled=false,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=false,O=null,I=null,U=null,B=null;this._outputColorSpace=Ft;let G=0,R=0,z=null,H=-1,L=null,q=new Rt,Y=new Rt,te=null,F=new nt(0),K=0,ue=t.width,_e=t.height,se=1,de=null,we=null,he=new Rt(0,0,ue,_e),Le=new Rt(0,0,ue,_e),He=false,ne=new hs,oe=new cl,re=false,ve=false,pe=new vt,Be=new W,Ee=new Rt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:true},Ye=false;function et(){return z===null?se:1}let k=i;function At(E,V){return t.getContext(E,V)}let Ke,pt,ge,_t,ze,Ve,C,b,X,le,ie,ye,ae,j,Q,me,Te,N,ee,ce,xe,Ae,Re;try{let E={alpha:true,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,false),t.addEventListener("webglcontextrestored",ke,false),t.addEventListener("webglcontextcreationerror",Ce,false),k===null){let V="webgl2";if(k=At(V,E),k===null)throw At(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",it,false),t.removeEventListener("webglcontextrestored",ke,false),t.removeEventListener("webglcontextcreationerror",Ce,false),Xe("WebGLRenderer: "+E.message),E}function Ze(){Ke=new My(k),Ke.init(),xe=new nM(k,Ke),pt=new cy(k,Ke,e,xe),ge=new eM(k,Ke),pt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(true),I=k.createFramebuffer(),U=k.createFramebuffer(),B=k.createFramebuffer(),_t=new by(k),ze=new k1,Ve=new tM(k,Ke,ge,ze,pt,xe,_t),C=new yy(w),b=new Sg(k),Ae=new oy(k,b),X=new _y(k,b,_t,Ae),le=new Ay(k,X,b,Ae,_t),N=new Ty(k,pt,Ve),Q=new uy(ze),ie=new z1(w,C,Ke,pt,Ae,Q),ye=new aM(w,ze),ae=new V1,j=new Z1(Ke),Te=new ay(w,C,ge,le,g,l),me=new $1(w,le,pt),Re=new oM(k,_t,pt,ge),ee=new ly(k,Ke,_t),ce=new Sy(k,Ke,_t),_t.programs=ie.programs,w.capabilities=pt,w.extensions=Ke,w.properties=ze,w.renderLists=ae,w.shadowMap=me,w.state=ge,w.info=_t}v!==En&&(P=new Ey(v,t.width,t.height,o,s,r));let fe=new Mh(w,k);this.xr=fe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=Ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(E){E===void 0||E===se||(se=E,this.setSize(ue,_e,false))},this.getSize=function(E){return E.set(ue,_e)},this.setSize=function(E,V,$=true){if(fe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,_e=V,t.width=Math.floor(E*se),t.height=Math.floor(V*se),$===true&&(t.style.width=E+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ue*se,_e*se).floor()},this.setDrawingBufferSize=function(E,V,$){ue=E,_e=V,se=$,t.width=Math.floor(E*$),t.height=Math.floor(V*$),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(v===En){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===true){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(q)},this.getViewport=function(E){return E.copy(he)},this.setViewport=function(E,V,$,Z){E.isVector4?he.set(E.x,E.y,E.z,E.w):he.set(E,V,$,Z),ge.viewport(q.copy(he).multiplyScalar(et()).round())},this.getScissor=function(E){return E.copy(Le)},this.setScissor=function(E,V,$,Z){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,V,$,Z),ge.scissor(Y.copy(Le).multiplyScalar(et()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(E){ge.setScissorTest(He=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){we=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(E=true,V=true,$=true){let Z=0;if(E){let J=false;if(z!==null){let Se=z.texture.format;J=p.has(Se)}if(J){let Se=z.texture.type,Ue=m.has(Se),be=Te.getClearColor(),Ie=Te.getClearAlpha(),Ge=be.r,je=be.g,lt=be.b;Ue?(M[0]=Ge,M[1]=je,M[2]=lt,M[3]=Ie,k.clearBufferuiv(k.COLOR,0,M)):(S[0]=Ge,S[1]=je,S[2]=lt,S[3]=Ie,k.clearBufferiv(k.COLOR,0,S))}else Z|=k.COLOR_BUFFER_BIT}V&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(true)),$&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(true,false,false)},this.clearDepth=function(){this.clear(false,true,false)},this.clearStencil=function(){this.clear(false,false,true)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",it,false),t.removeEventListener("webglcontextrestored",ke,false),t.removeEventListener("webglcontextcreationerror",Ce,false),P!==null&&P.dispose(),Te.dispose(),ae.dispose(),j.dispose(),Ve.dispose(),ze.dispose(),C.dispose(),le.dispose(),X.dispose(),Ae.dispose(),Re.dispose(),ie.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Qh),fe.removeEventListener("sessionend",$h),Is.stop()};function it(E){E.preventDefault(),ih("WebGLRenderer: Context Lost."),D=true}function ke(){ih("WebGLRenderer: Context Restored."),D=false;let E=_t.autoReset,V=me.enabled,$=me.autoUpdate,Z=me.needsUpdate,J=me.type;Ze(),_t.autoReset=E,me.enabled=V,me.autoUpdate=$,me.needsUpdate=Z,me.type=J}function Ce(E){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function st(E){let V=E.target;V.removeEventListener("dispose",st),Zt(V)}function Zt(E){ei(E),ze.remove(E)}function ei(E){let V=ze.get(E).programs;V!==void 0&&(V.forEach(function($){ie.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,$,Z,J,Se){V===null&&(V=qe);let Ue=J.isMesh&&J.matrixWorld.determinantAffine()<0,be=r0(E,V,$,Z,J);ge.setMaterial(Z,Ue);let Ie=$.index,Ge=1;if(Z.wireframe===true){if(Ie=X.getWireframeAttribute($),Ie===void 0)return;Ge=2}let je=$.drawRange,lt=$.attributes.position,Oe=je.start*Ge,ot=(je.start+je.count)*Ge;Se!==null&&(Oe=Math.max(Oe,Se.start*Ge),ot=Math.min(ot,(Se.start+Se.count)*Ge)),Ie!==null?(Oe=Math.max(Oe,0),ot=Math.min(ot,Ie.count)):lt!=null&&(Oe=Math.max(Oe,0),ot=Math.min(ot,lt.count));let Gt=ot-Oe;if(Gt<0||Gt===1/0)return;Ae.setup(J,Z,be,$,Ie);let Et,wt=ee;if(Ie!==null&&(Et=b.get(Ie),wt=ce,wt.setIndex(Et)),J.isMesh)Z.wireframe===true?(ge.setLineWidth(Z.wireframeLinewidth*et()),wt.setMode(k.LINES)):wt.setMode(k.TRIANGLES);else if(J.isLine){let hn=Z.linewidth;hn===void 0&&(hn=1),ge.setLineWidth(hn*et()),J.isLineSegments?wt.setMode(k.LINES):J.isLineLoop?wt.setMode(k.LINE_LOOP):wt.setMode(k.LINE_STRIP)}else J.isPoints?wt.setMode(k.POINTS):J.isSprite&&wt.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))wt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let hn=J._multiDrawStarts,Fe=J._multiDrawCounts,Mn=J._multiDrawCount,St=Ie?b.get(Ie).bytesPerElement:1,Ls=ze.get(Z).currentProgram.getUniforms();for(let dn=0;dn<Mn;dn++)Ls.setValue(k,"_gl_DrawID",dn),wt.render(hn[dn]/St,Fe[dn])}else if(J.isInstancedMesh)wt.renderInstances(Oe,Gt,J.count);else if($.isInstancedBufferGeometry){let hn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,hn);wt.renderInstances(Oe,Gt,Fe)}else wt.render(Oe,Gt)};function jh(E,V,$,Z){O!==null&&E.isNodeMaterial&&O.setObject(Z,E),re===true&&Q.setState(E,$,false),E.transparent===true&&E.side===Qt&&E.forceSinglePass===false?(E.side=Nt,E.needsUpdate=true,Zr(E,V,Z),E.side=zn,E.needsUpdate=true,Zr(E,V,Z),E.side=Qt):Zr(E,V,Z)}this.compile=function(E,V,$=null){$===null&&($=E),O!==null&&O.renderStart(E,V,$),T=j.get($),T.init(V),_.push(T),$.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),E!==$&&E.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),O!==null&&O.updateLights(T.state.lightsArray),ve=this.localClippingEnabled,re=Q.init(this.clippingPlanes,ve),re===true&&Q.setGlobalState(this.clippingPlanes,V),O!==null&&me.render(T.state.shadowsArray,$,V);let Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Se=J.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let be=Se[Ue];jh(be,$,V,J),Z.add(be)}else jh(Se,$,V,J),Z.add(Se)}),T=_.pop(),O!==null&&O.renderEnd(),Z},this.compileAsync=function(E,V,$=null){let Z=this.compile(E,V,$);return new Promise(J=>{function Se(){if(Z.forEach(function(Ue){let Ie=ze.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(Ue)}),Z.size===0){J(E);return}setTimeout(Se,10)}Ke.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Xc=null;function i0(E){Xc&&Xc(E)}function Qh(){Is.stop()}function $h(){Is.start()}let Is=new tp;Is.setAnimationLoop(i0),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(E){Xc=E,fe.setAnimationLoop(E),E===null?Is.stop():Is.start()},fe.addEventListener("sessionstart",Qh),fe.addEventListener("sessionend",$h),this.render=function(E,V){if(V!==void 0&&V.isCamera!==true){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===true)return;O!==null&&O.renderStart(E,V);let $=fe.enabled===true&&fe.isPresenting===true,Z=P!==null&&(z===null||$)&&P.begin(w,z);if(E.matrixWorldAutoUpdate===true&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===true&&V.updateMatrixWorld(),fe.enabled===true&&fe.isPresenting===true&&(P===null||P.isCompositing()===false)&&(fe.cameraAutoUpdate===true&&fe.updateCamera(V),V=fe.getCamera()),E.isScene===true&&E.onBeforeRender(w,E,V,z),T=j.get(E,_.length),T.init(V),T.state.textureUnits=Ve.getTextureUnits(),_.push(T),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?oe.setFromArrayCamera(V):ne.setFromProjectionMatrix(pe,Xn,V.reversedDepth),ve=this.localClippingEnabled,re=Q.init(this.clippingPlanes,ve),A=ae.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,fe.enabled===true&&fe.isPresenting===true){let Ue=w.xr.getDepthSensingMesh();Ue!==null&&Yc(Ue,V,-1/0,w.sortObjects)}Yc(E,V,0,w.sortObjects),A.finish(),O!==null&&O.updateLights(T.state.lightsArray),w.sortObjects===true&&A.sort(de,we),Ye=fe.enabled===false||fe.isPresenting===false||fe.hasDepthSensing()===false,Ye&&Te.addToRenderList(A,E),this.info.autoReset===true&&this.info.reset(),re===true&&Q.beginShadows();let J=T.state.shadowsArray;if(me.render(J,E,V),re===true&&Q.endShadows(),(Z&&P.hasRenderPass())===false){let Ue=A.opaque,be=A.transmissive;if(T.setupLights(),V.isArrayCamera){let Ie=V.cameras;if(be.length>0)for(let Ge=0,je=Ie.length;Ge<je;Ge++){let lt=Ie[Ge];td(Ue,be,E,lt)}Ye&&Te.render(E);for(let Ge=0,je=Ie.length;Ge<je;Ge++){let lt=Ie[Ge];ed(A,E,lt,lt.viewport)}}else be.length>0&&td(Ue,be,E,V),Ye&&Te.render(E),ed(A,E,V)}z!==null&&R===0&&(Ve.updateMultisampleRenderTarget(z),Ve.updateRenderTargetMipmap(z)),Z&&P.end(w),E.isScene===true&&E.onAfterRender(w,E,V),Ae.resetDefaultState(),H=-1,L=null,_.pop(),_.length>0?(T=_[_.length-1],Ve.setTextureUnits(T.state.textureUnits),re===true&&Q.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Yc(E,V,$,Z){if(E.visible===false)return;if(E.layers.test(V.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===true&&E.update(V);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Ue=V.isArrayCamera?oe:ne;if(!E.frustumCulled||E.intersectsFrustum(Ue)){Z&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let be=le.update(E),Ie=E.material;Ie.visible&&A.push(E,be,Ie,$,Ee.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Ue=V.isArrayCamera?oe:ne;if(!E.frustumCulled||E.intersectsFrustum(Ue)){let be=le.update(E),Ie=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ee.copy(be.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Ie)){let Ge=be.groups;for(let je=0,lt=Ge.length;je<lt;je++){let Oe=Ge[je],ot=Ie[Oe.materialIndex];ot&&ot.visible&&A.push(E,be,ot,$,Ee.z,Oe,V)}}else Ie.visible&&A.push(E,be,Ie,$,Ee.z,null,V)}}}let Se=E.children;for(let Ue=0,be=Se.length;Ue<be;Ue++)Yc(Se[Ue],V,$,Z)}function ed(E,V,$,Z){let{opaque:J,transmissive:Se,transparent:Ue}=E;T.setupLightsView($),re===true&&Q.setGlobalState(w.clippingPlanes,$),Z&&ge.viewport(q.copy(Z)),J.length>0&&go(J,V,$),Se.length>0&&go(Se,V,$),Ue.length>0&&go(Ue,V,$),ge.buffers.depth.setTest(true),ge.buffers.depth.setMask(true),ge.buffers.color.setMask(true),ge.setPolygonOffset(false)}function td(E,V,$,Z){if(($.isScene===true?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let Oe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:true,type:Oe?ci:En,minFilter:Ys,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:false,resolveStencilBuffer:false,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,colorSpace:ct.workingColorSpace})}let Se=T.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||q;Se.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);let be=w.getRenderTarget(),Ie=w.getActiveCubeFace(),Ge=w.getActiveMipmapLevel();w.setRenderTarget(Se),w.getClearColor(F),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),Ye&&Te.render($);let je=w.toneMapping;w.toneMapping=Di;let lt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),re===true&&Q.setGlobalState(w.clippingPlanes,Z),go(E,$,Z),Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se),Ke.has("WEBGL_multisampled_render_to_texture")===false){let Oe=false;for(let ot=0,Gt=V.length;ot<Gt;ot++){let Et=V[ot],{object:wt,geometry:hn,material:Fe,group:Mn}=Et;if(Fe.side===Qt&&wt.layers.test(Z.layers)){let St=Fe.side;Fe.side=Nt,Fe.needsUpdate=true,nd(wt,$,Z,hn,Fe,Mn),Fe.side=St,Fe.needsUpdate=true,Oe=true}}Oe===true&&(Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se))}w.setRenderTarget(be,Ie,Ge),w.setClearColor(F,K),lt!==void 0&&(Z.viewport=lt),w.toneMapping=je}function go(E,V,$){let Z=V.isScene===true?V.overrideMaterial:null;for(let J=0,Se=E.length;J<Se;J++){let Ue=E[J],{object:be,geometry:Ie,group:Ge}=Ue,je=Ue.material;je.allowOverride===true&&Z!==null&&(je=Z),be.layers.test($.layers)&&nd(be,V,$,Ie,je,Ge)}}function nd(E,V,$,Z,J,Se){O!==null&&J.isNodeMaterial&&O.setObject(E,J),E.onBeforeRender(w,V,$,Z,J,Se),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(w,V,$,Z,E,Se),J.transparent===true&&J.side===Qt&&J.forceSinglePass===false?(J.side=Nt,J.needsUpdate=true,w.renderBufferDirect($,V,Z,J,E,Se),J.side=zn,J.needsUpdate=true,w.renderBufferDirect($,V,Z,J,E,Se),J.side=Qt):w.renderBufferDirect($,V,Z,J,E,Se),E.onAfterRender(w,V,$,Z,J,Se)}function id(E){let V=0;for(let $ of E)$.texture!==null&&V++;return V}function Zr(E,V,$){V.isScene!==true&&(V=qe);let Z=ze.get(E),J=T.state.lights,Se=T.state.shadowsArray,Ue=J.state.version,be=ie.getParameters(E,J.state,Se,V,$,T.state.lightProbeGridArray),Ie=ie.getProgramCacheKey(be),Ge=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=C.get(E.envMap||Z.environment,je),Z.envMapRotation=Z.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",st),Ge=new Map,Z.programs=Ge,Z.programVariants=new Map);let lt=Ge.get(Ie);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===Ue)return rd(E,be),lt}else be.uniforms=ie.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,$,be),E.onBeforeCompile(be,w),lt=ie.acquireProgram(be,Ie),Ge.set(Ie,lt),Z.uniforms=be.uniforms;let Oe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===true)&&(Oe.clippingPlanes=Q.uniform),rd(E,be),Z.needsLights=o0(E),Z.lightsStateVersion=Ue,Z.needsLights&&(Oe.ambientLightColor.value=J.state.ambient,Oe.sunLights.value=J.state.sun,Oe.sunLightShadows.value=J.state.sunShadow,Oe.directionalLights.value=J.state.directional,Oe.directionalLightShadows.value=J.state.directionalShadow,Oe.spotLights.value=J.state.spot,Oe.spotLightShadows.value=J.state.spotShadow,Oe.rectAreaLights.value=J.state.rectArea,Oe.ltc_1.value=J.state.rectAreaLTC1,Oe.ltc_2.value=J.state.rectAreaLTC2,Oe.pointLights.value=J.state.point,Oe.pointLightShadows.value=J.state.pointShadow,Oe.hemisphereLights.value=J.state.hemi,Oe.sunShadowMatrix.value=J.state.sunShadowMatrix,Oe.sunShadowCascade.value=J.state.sunShadowCascade,Oe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Oe.spotLightMatrix.value=J.state.spotLightMatrix,Oe.spotLightMap.value=J.state.spotLightMap,Oe.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=id(T.state.lightProbeGridArray),Z.currentProgram=lt,Z.uniformsList=null,lt}function s0(E,V,$,Z,J){let Se=ze.get(E),Ue=Se.currentProgram.id+","+Z+","+J,be=Se.programVariants.get(Ue);return be===void 0?(be=Zr(E,V,$),Se.programVariants.set(Ue,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=Z,Se.toneMapping=J),be}function sd(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Lr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function rd(E,V){let $=ze.get(E);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function r0(E,V,$,Z,J){V.isScene!==true&&(V=qe),Ve.resetTextureUnits();let Se=V.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,be=z===null?w.outputColorSpace:z.isXRRenderTarget===true?z.texture.colorSpace:ct.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ge=C.get(Z.envMap||Ue,Ie),je=Z.vertexColors===true&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,Gt=!!$.morphAttributes.color,Et=Di;Z.toneMapped&&(z===null||z.isXRRenderTarget===true)&&(Et=w.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,hn=wt!==void 0?wt.length:0,Fe=ze.get(Z),Mn=T.state.lights;if(re===true&&(ve===true||E!==L)){let It=E===L&&Z.id===H;Q.setState(Z,E,It)}let St=false,Ls=false;Z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Mn.state.version||J.isBatchedMesh&&Fe.batching===false||!J.isBatchedMesh&&Fe.batching===true||J.isBatchedMesh&&Fe.batchingColor===true&&J._colorsTexture===null||J.isBatchedMesh&&Fe.batchingColor===false&&J._colorsTexture!==null||J.isInstancedMesh&&Fe.instancing===false||!J.isInstancedMesh&&Fe.instancing===true||J.isSkinnedMesh&&Fe.skinning===false||!J.isSkinnedMesh&&Fe.skinning===true||J.isInstancedMesh&&Fe.instancingColor===true&&J.instanceColor===null||J.isInstancedMesh&&Fe.instancingColor===false&&J.instanceColor!==null||J.isInstancedMesh&&Fe.instancingMorph===true&&J.morphTexture===null||J.isInstancedMesh&&Fe.instancingMorph===false&&J.morphTexture!==null||Fe.envMap!==Ge||Z.fog===true&&Fe.fog!==Se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Q.numPlanes||Fe.numIntersection!==Q.numIntersection)||Fe.vertexAlphas!==je||Fe.vertexTangents!==lt||Fe.morphTargets!==Oe||Fe.morphNormals!==ot||Fe.morphColors!==Gt||Fe.morphTargetsCount!==hn||Fe.numLightProbeGrids!==id(T.state.lightProbeGridArray)?St=true:(Fe.outputColorSpace!==be||Fe.toneMapping!==Et)&&(Ls=true):(St=true,Fe.__version=Z.version);let dn=Fe.currentProgram;(St===true||Ls===true)&&(dn=Ls===true?s0(Z,V,J,be,Et):Zr(Z,V,J),O&&Z.isNodeMaterial&&O.onUpdateProgram(Z,dn,Fe));let xo=false,ss=false,Ds=false,xt=dn.getUniforms(),sn=Fe.uniforms;if(ge.useProgram(dn.program)&&(xo=true,ss=true,Ds=true),Z.id!==H&&(H=Z.id,ss=true),xo||L!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==true&&(E._reversedDepth=true,E.updateProjectionMatrix()),xt.setValue(k,"projectionMatrix",E.projectionMatrix),xt.setValue(k,"viewMatrix",E.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(k,Be.setFromMatrixPosition(E.matrixWorld)),pt.logarithmicDepthBuffer&&xt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(k,"isOrthographic",E.isOrthographicCamera===true),L!==E&&(L=E,ss=true,Ds=true)}if(Fe.needsLights&&(Mn.state.sunShadowMap.length>0&&xt.setValue(k,"sunShadowMap",Mn.state.sunShadowMap,Ve),Mn.state.directionalShadowMap.length>0&&xt.setValue(k,"directionalShadowMap",Mn.state.directionalShadowMap,Ve),Mn.state.spotShadowMap.length>0&&xt.setValue(k,"spotShadowMap",Mn.state.spotShadowMap,Ve),Mn.state.pointShadowMap.length>0&&xt.setValue(k,"pointShadowMap",Mn.state.pointShadowMap,Ve)),J.isSkinnedMesh){xt.setOptional(k,J,"bindMatrix"),xt.setOptional(k,J,"bindMatrixInverse");let It=J.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),xt.setValue(k,"boneTexture",It.boneTexture,Ve))}J.isBatchedMesh&&(xt.setOptional(k,J,"batchingTexture"),xt.setValue(k,"batchingTexture",J._matricesTexture,Ve),xt.setOptional(k,J,"batchingIdTexture"),xt.setValue(k,"batchingIdTexture",J._indirectTexture,Ve),xt.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(k,"batchingColorTexture",J._colorsTexture,Ve));let ti=$.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&N.update(J,$,dn),(ss||Fe.receiveShadow!==J.receiveShadow)&&(Fe.receiveShadow=J.receiveShadow,xt.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=cM()),ss){if(xt.setValue(k,"toneMappingExposure",w.toneMappingExposure),Fe.needsLights&&a0(sn,Ds),Se&&Z.fog===true&&ye.refreshFogUniforms(sn,Se),ye.refreshMaterialUniforms(sn,Z,se,_e,T.state.transmissionRenderTarget[E.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let It=y,jt=0;for(let xi of T.state.lightProbeGridArray)xi.texture!==null&&(It.textures[jt]=xi.texture,It.min[jt]=xi.boundingBox.min,It.max[jt]=xi.boundingBox.max,It.resolution[jt]=xi.resolution,It.intensity[jt]=xi.intensity,jt++);for(let xi in It)It[xi].length=jt;sn.probesSH.value=It.textures,sn.probesMin.value=It.min,sn.probesMax.value=It.max,sn.probesResolution.value=It.resolution,sn.probesIntensity.value=It.intensity}Lr.upload(k,sd(Fe),sn,Ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===true&&(Lr.upload(k,sd(Fe),sn,Ve),Z.uniformsNeedUpdate=false),Z.isSpriteMaterial&&xt.setValue(k,"center",J.center),xt.setValue(k,"modelViewMatrix",J.modelViewMatrix),xt.setValue(k,"normalMatrix",J.normalMatrix),xt.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let It=Z.uniformsGroups;for(let jt=0,xi=It.length;jt<xi;jt++){let od=It[jt];Re.update(od,dn),Re.bind(od,dn)}}return dn}function a0(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function o0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===true}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,V,$){let Z=ze.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===false,Z.__autoAllocateDepthBuffer===false&&(Z.__useRenderToTexture=false),ze.get(E.texture).__webglTexture=V,ze.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=true},this.setRenderTargetFramebuffer=function(E,V){let $=ze.get(E);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,$=0){z=E,G=V,R=$;let Z=null,J=false,Se=false;if(E){let be=ze.get(E);if(be.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),q.copy(E.viewport),Y.copy(E.scissor),te=E.scissorTest,ge.viewport(q),ge.scissor(Y),ge.setScissorTest(te),H=-1;return}else if(be.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(be.__hasExternalTextures)Ve.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let je=E.depthTexture;if(be.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(E.width!==je.image.width||E.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let Ie=E.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=true);let Ge=ze.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?Z=Ge[V][$]:Z=Ge[V],J=true):E.samples>0&&Ve.useMultisampledRTT(E)===false?Z=ze.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?Z=Ge[$]:Z=Ge,q.copy(E.viewport),Y.copy(E.scissor),te=E.scissorTest}else q.copy(he).multiplyScalar(se).round(),Y.copy(Le).multiplyScalar(se).round(),te=He;if($!==0&&(Z=I),ge.bindFramebuffer(k.FRAMEBUFFER,Z)&&ge.drawBuffers(E,Z),ge.viewport(q),ge.scissor(Y),ge.setScissorTest(te),J){let be=ze.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,$)}else if(Se){let be=V;for(let Ie=0;Ie<E.textures.length;Ie++){let Ge=ze.get(E.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,$,be)}}else if(E!==null&&$!==0){let be=ze.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,$)}H=-1};function ad(E){let V=ze.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=pt.textureFormatReadable(E.format),V.__typeReadable=pt.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,$,Z,J,Se,Ue,be=0){if(!(E&&E.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ge=ge.getBoundFramebuffer(k.READ_FRAMEBUFFER);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);try{let je=E.textures[be],lt=je.format,Oe=je.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ot=ad(je);if(ot.__formatReadable===false){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===false){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Z&&$>=0&&$<=E.height-J&&k.readPixels(V,$,Z,J,xe.convert(lt),xe.convert(Oe),Se)}finally{ge.bindFramebuffer(k.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,V,$,Z,J,Se,Ue,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(V>=0&&V<=E.width-Z&&$>=0&&$<=E.height-J){let Ge=ge.getBoundFramebuffer(k.READ_FRAMEBUFFER);ge.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);let je=E.textures[be],lt=je.format,Oe=je.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let ot=ad(je);if(ot.__formatReadable===false)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===false)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.bufferData(k.PIXEL_PACK_BUFFER,Se.byteLength,k.STREAM_READ),k.readPixels(V,$,Z,J,xe.convert(lt),xe.convert(Oe),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(k.READ_FRAMEBUFFER,Ge);let Et=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tf(k,Et,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Se),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Gt),k.deleteSync(Et),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,$=0){let Z=Math.pow(2,-$),J=Math.floor(E.image.width*Z),Se=Math.floor(E.image.height*Z),Ue=V!==null?V.x:0,be=V!==null?V.y:0;Ve.setTexture2D(E,0),ge.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Ue,be,J,Se),ge.unbindTexture()},this.copyTextureToTexture=function(E,V,$=null,Z=null,J=0,Se=0){let Ue,be,Ie,Ge,je,lt,Oe,ot,Gt,Et=E.isCompressedTexture?E.mipmaps[Se]:E.image;if($!==null)Ue=$.max.x-$.min.x,be=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,je=$.min.y,lt=$.isBox3?$.min.z:0;else{let xt=Math.pow(2,-J);Ue=Math.floor(E.width*xt),be=Math.floor(E.height*xt),E.isDataArrayTexture?Ie=Et.depth:E.isData3DTexture?Ie=Math.floor(Et.depth*xt):Ie=1,Ge=0,je=0,lt=0}Z!==null?(Oe=Z.x,ot=Z.y,Gt=Z.z):(Oe=0,ot=0,Gt=0);let wt=xe.convert(V.format),hn=xe.convert(V.type),Fe;V.isData3DTexture?(Ve.setTexture3D(V,0),Fe=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),Fe=k.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),Fe=k.TEXTURE_2D),ge.activeTexture(k.TEXTURE0),ge.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),ge.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ge.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let Mn=ge.getParameter(k.UNPACK_ROW_LENGTH),St=ge.getParameter(k.UNPACK_IMAGE_HEIGHT),Ls=ge.getParameter(k.UNPACK_SKIP_PIXELS),dn=ge.getParameter(k.UNPACK_SKIP_ROWS),xo=ge.getParameter(k.UNPACK_SKIP_IMAGES);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Et.width),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Et.height),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),ge.pixelStorei(k.UNPACK_SKIP_ROWS,je),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,lt);let ss=E.isDataArrayTexture||E.isData3DTexture,Ds=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let xt=ze.get(E),sn=ze.get(V),ti=ze.get(xt.__renderTarget),It=ze.get(sn.__renderTarget);ge.bindFramebuffer(k.READ_FRAMEBUFFER,ti.__webglFramebuffer),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let jt=0;jt<Ie;jt++)ss&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,J,lt+jt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,Se,Gt+jt)),k.blitFramebuffer(Ge,je,Ge+Ue,je+be,Oe,ot,Oe+Ue,ot+be,k.DEPTH_BUFFER_BIT,k.NEAREST);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||ze.has(E)){let xt=ze.get(E),sn=ze.get(V);ge.bindFramebuffer(k.READ_FRAMEBUFFER,U),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let ti=0;ti<Ie;ti++)ss?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,xt.__webglTexture,J,lt+ti):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,xt.__webglTexture,J),Ds?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Gt+ti):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,Se),J!==0?k.blitFramebuffer(Ge,je,Ge+Ue,je+be,Oe,ot,Oe+Ue,ot+be,k.COLOR_BUFFER_BIT,k.NEAREST):Ds?k.copyTexSubImage3D(Fe,Se,Oe,ot,Gt+ti,Ge,je,Ue,be):k.copyTexSubImage2D(Fe,Se,Oe,ot,Ge,je,Ue,be);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ds?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Fe,Se,Oe,ot,Gt,Ue,be,Ie,wt,hn,Et.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Fe,Se,Oe,ot,Gt,Et.width,Et.height,Ie,wt,Et.data):k.texSubImage3D(Fe,Se,Oe,ot,Gt,Ue,be,Ie,wt,hn,Et):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Se,Oe,ot,Ue,be,wt,hn,Et.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Se,Oe,ot,Et.width,Et.height,wt,Et.data):k.texSubImage2D(k.TEXTURE_2D,Se,Oe,ot,Ue,be,wt,hn,Et);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Mn),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,St),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Ls),ge.pixelStorei(k.UNPACK_SKIP_ROWS,dn),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,xo),Se===0&&V.generateMipmaps===true&&V.mipmapsAutoUpdate===true&&k.generateMipmap(Fe),ge.unbindTexture()},this.initRenderTarget=function(E){ze.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){G=0,R=0,z=null,ge.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var vs=class extends Un{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ei;e.deleteAttribute("uv");let t=new yt({side:Nt}),i=new yt,s=new Vs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new De(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pa(e,i,6),o=new Sn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new De(e,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new De(e,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new De(e,Fr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new De(e,Fr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new De(e,Fr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new De(e,Fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fr(n){return new Ea({color:0,emissive:16777215,emissiveIntensity:n})}var tt=matchMedia("(pointer:coarse)").matches||innerWidth<=800||/iP(hone|ad|od)/.test(navigator.userAgent),ys={parado:false},hi=n=>Math.min(devicePixelRatio||1,tt?1.6:n),Hn=n=>tt?Math.min(n,512):n,ji=(n,e)=>{n.dispose(),n.forceContextLoss(),e.width=e.height=0,e.remove()},Ks=tt?"img/m/":"img/";var _h=n=>Math.max(0,Math.min(1,n)),uM="#f4f4f3";function dp(n,e){let t=n.getContext("2d"),i=Array(e),s=new W,r=new vt,a=new vt,o=1,l=1,c=1,u=document.createElement("canvas");u.width=u.height=128;{let h=u.getContext("2d"),d=h.createImageData(128,128),g=v=>{let p=_h(Math.min(v,127-v)/46);return p*p*p*(p*(p*6-15)+10)};for(let v=0;v<16384;v++)d.data[v*4+3]=62*g(v%128)*g(v>>7);h.putImageData(d,0,0)}let f=(h,d,g,v,p,m,M)=>{let S=h?h.width:100,y=h?h.height:100,A=d*S,T=Math.max(.01,(g-d)*S),x=.7*c/Math.max(.5,Math.hypot(p.x-v.x,p.y-v.y))*T;if(t.globalAlpha=M,t.setTransform((p.x-v.x)/T,(p.y-v.y)/T,(v.X-v.x)/y,(v.Y-v.y)/y,v.x,v.y),h){let _=Math.min(T+x,S-A);t.drawImage(h,A,0,_,y,0,0,_,y)}else t.fillStyle=uM,t.fillRect(0,0,T+x,y);m>.004&&(t.globalAlpha=M*m,t.fillStyle="#000",t.fillRect(0,0,T+(g<.999?0:x),y))};return{pagina:(h,d)=>{i[h]=d},mede(h,d){o=h,l=d,c=Math.min(devicePixelRatio||1,2),n.width=Math.round(h*c),n.height=Math.round(d*c)},pinta(h,d,g,v){t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(0,0,n.width,n.height),t.imageSmoothingQuality="high",d.updateMatrixWorld(),h.updateMatrixWorld(true),a.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);let p=[],m=Math.min(9,Math.floor(v.f)),M=v.s>0,S=1e9,y=-1e9,A=1e9,T=-1e9;g.forEach((_,P)=>{if(!_.visible||!M&&Math.abs((P>>1)-m)>1)return;let w=_.geometry.attributes.position,D=w.count/2-1,O=P%2===1,I=[];r.multiplyMatrices(a,_.matrixWorld);let U=G=>(s.fromBufferAttribute(w,G).applyMatrix4(r),[(s.x+1)/2*n.width,(1-s.y)/2*n.height,s.z]),B=M&&v.s>=1?D:1;for(let G=0;G<=D;G+=B){let[R,z,H]=U(G),[L,q,Y]=U(G+D+1);I.push({x:R,y:z,X:L,Y:q,z:(H+Y)/2,u:G/D,px:w.getX(G),pz:w.getZ(G)}),(!M||v.s<.6)&&(S=Math.min(S,R,L),y=Math.max(y,R,L),A=Math.min(A,z),T=Math.max(T,q))}for(let G=1;G<I.length;G++){let R=I[G-1],z=I[G];if(z.x>R.x===O)continue;let L=z.px-R.px,q=z.pz-R.pz,Y=1-Math.abs(L)/(Math.hypot(L,q)||1),te=M?0:.13*_h(1-R.u/.09)**2;p.push({i:P,a:O?z:R,b:O?R:z,u0:O?1-z.u:R.u,u1:O?1-R.u:z.u,z:M?-P:(R.z+z.z)/2,sob:Y*.34+te,op:_.material.opacity})}});let x=1-_h(v.s*1.8);if(x>0&&y>S){let _=(y-S)*.02+6*c,P=y-S,w=T-A;t.globalAlpha=x,t.drawImage(u,0,0,128,128,S-P*.25+_,A-w*.25+_*1.6,P*1.5,w*1.5)}p.sort((_,P)=>P.z-_.z||_.i-P.i);for(let _ of p)f(i[_.i],_.u0,_.u1,_.a,_.b,_.sob,_.op);t.setTransform(1,0,0,1,0,0),t.globalAlpha=1},larga(){i.length=0,n.width=n.height=0,n.remove()}}}var bn=2.1,Qi=2.8,Wa=10,qa=26,Ms=26,Xa=.011,di=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),tn=(n,e,t)=>n+(e-n)*t,xn=n=>(n=di(n),n*n*n*(n*(n*6-15)+10));function fp(n,e,t,i){let s=tt?null:new Oi({canvas:n,antialias:true,alpha:true});s&&(s.shadowMap.enabled=true,s.shadowMap.type=oi);let r=new Un,a=new Ot(qa,1,.1,200);if(s){let L=new Kn(s);r.environment=L.fromScene(new vs,.04).texture,r.environmentIntensity=.12,L.dispose()}let o=new Jn(16777215,1.15);o.position.set(-3.4,5,8),o.castShadow=true,o.shadow.mapSize.set(2048,2048),o.shadow.radius=5,o.shadow.bias=-6e-4,o.shadow.normalBias=.02,Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:24}),r.add(o,new Gs(16777215,.62));let l=new zt;r.add(l);let c=new De(new Wt(60,60),new Pi({opacity:.2}));c.receiveShadow=true,c.position.z=-.02,l.add(c);let u=s?s.capabilities.getMaxAnisotropy():1,f=tt&&dp(n,e.length),h=e.map((L,q)=>{let Y=document.createElement("canvas");Y.width=3,Y.height=4;let te=Y.getContext("2d");te.fillStyle="#f4f4f3",te.fillRect(0,0,3,4);let F=new Zn(Y);F.colorSpace=Ft,F.anisotropy=u;let K=new Wt(1,Qi,Ms,1),ue=q%2===1;if(ue){let we=K.attributes.uv;for(let he=0;he<we.count;he++)we.setX(he,1-we.getX(he))}let _e=q===0||q===e.length-1,se=new an({map:F,emissive:16777215,emissiveMap:F,emissiveIntensity:.52,roughness:_e?.42:.62,clearcoat:_e?.25:0,clearcoatRoughness:.35,side:ue?Nt:zn,transparent:true,shadowSide:Qt}),de=new De(K,se);return de.castShadow=de.receiveShadow=true,de.frustumCulled=false,l.add(de),de}),d=async L=>{let q=await t(e[L],i);if(H)return;if(f){f.pagina(L,q),M=true;return}let Y=h[L],te=Y.material.map,F=new Zn(q);F.colorSpace=Ft,F.anisotropy=u,s.initTexture(F),Y.material.map=Y.material.emissiveMap=F,te.dispose(),q.width=q.height=1,F.image=q,M=true},g=(L,q,Y,te,F,K)=>{let ue=L.geometry.attributes.position,_e=0,se=0,de=bn/Ms;for(let we=0;we<=Ms;we++){let he=we/Ms,Le=Math.PI*xn(di(q*1.34-he*.34*(1-K*.4)));we&&(_e+=Math.cos(Le)*de,se+=Math.sin(Le)*de);let He=se+tn(te,F,(1-Math.cos(Le))/2)*(1-K),ne=Y?-.0016:.0016;ue.setXYZ(we,_e-Math.sin(Le)*ne,Qi/2,He+Math.cos(Le)*ne),ue.setXYZ(we+Ms+1,_e-Math.sin(Le)*ne,-Qi/2,He+Math.cos(Le)*ne)}return ue.needsUpdate=true,L.geometry.computeVertexNormals(),[_e/2,se/2]},v=1,p=1,m=10,M=true,S=null,y=(L,q,Y)=>{v=L,p=q,s?(s.setPixelRatio(hi(2)),s.setSize(L,q,false)):f.mede(L,q),a.aspect=L/q,S=Y,M=true,m=Math.max(bn*2/(L*(L<q?.86:.74)),Qi/(q*.74))*q/(2*Math.tan(qa*Math.PI/360)),a.updateProjectionMatrix()},A=()=>2*m*Math.tan(qa*Math.PI/360)/p;function T(){let L=A(),q=v*L,Y=p*L,te=q/Y,[F,K]=te>1.25?[7,0]:te>.72?[5,0]:[4,1],ue=Math.ceil((20+K)/F),_e=p*.075*L,se=.13,de=.11,we=Math.min(q*.91/(F*(1+se)-se)/bn,(Y-_e*1.6)/(ue*(1+de)-de)/Qi),he=bn*we,Le=Qi*we;return h.map((He,ne)=>{let oe=ne+K,re=oe%F,ve=Math.floor(oe/F);return{x:(re-(F-1)/2)*he*(1+se),y:((ue-1)/2-ve)*Le*(1+de)-_e*.2,k:we}})}let x=()=>Math.min(bn,Qi*v/p)*1.002*p/v/(2*Math.tan(qa*Math.PI/360)),_=L=>[L+(w.zi%2?-1:1)*bn/2,-.1+(v/p>.75?(.5-w.zy)*Qi:0)],P=()=>{let L=2*a.position.z*Math.tan(qa*Math.PI/360)/p,q=U(),Y=q+(w.zi%2?-1:1)*bn/2;return{x:v/2+(Y-a.position.x)/L,y:p/2+w.dy-(-.1-a.position.y)/L,w:bn/L}},w={e:0,f:0,s:0,j:0,op:1,zo:0,zi:9,zy:.5,oc:-1,dy:0,hc:0},D=L=>{let q=0;for(let Y=1;Y<=Ms;Y++)q+=Math.cos(Math.PI*xn(di(L*1.34-Y/Ms*.34)))/Ms;return q},O=L=>.5*(L-Math.sqrt(L*L+.16)),I=L=>(O(L)-O(1))/(O(-1)-O(1)),U=()=>{let L=di(w.f,0,1),q=di(w.f-(Wa-1),0,1);return q>0?bn/2*(1-I(-D(q))):-bn/2*(1-I(D(L)))},B=(L,q,Y)=>{let te=v<p,F=te?Math.max(.62,Qi/((w.hc||p*.4)*A())):1,K=te?1:1.24,ue=xn(di(L*1.35))*(1-xn(di((q-.25)/.75)));return tn(tn(F,K,ue),1,xn(Y*2))};function G(){let L=di(w.f,0,1),q=di(w.f-(Wa-1),0,1),Y=w.s,te=tn(tn(-.12,-.36,xn(L*.9+.1)),0,xn(Y*1.15))*(1-xn(w.zo*1.7)),F=xn(w.zo),K=F>0?Math.exp(tn(Math.log(m),Math.log(x()),F)):m*B(L,q,Y),ue=U();{let[we,he]=_(ue),Le=F<=0?0:m===x()?F:(m-K)/(m-x());a.position.set(we*Le,he*Le,K),a.rotation.set(0,0,0)}l.rotation.set(te,0,tn(.12,0,xn(w.e))*(1-Y));let _e=Math.cos(te);l.position.set(tn(v*A()*1.1,0,w.e),(-.1*_e-w.dy*A()*K/m)*(1-xn(Y*1.6)),0);let se=T(),de=A();c.material.opacity=.2*(1-di(Y*1.6)),h.forEach((we,he)=>{let Le=he>>1,He=he%2===1,ne=di(w.f-Le),oe=Wa*Xa-(Le-w.f)*Xa,re=Wa*Xa-(w.f-Le-1)*Xa,ve=.3+(19-he)/19*.3,pe=xn((Y-ve)/(1-ve)),Be=xn(Y/.5),Ee=Y>0?He?1:0:ne,[qe,Ye]=g(we,Ee,He,oe,re,Y>0?1:0),et=1,k=ue,At=0,Ke=0;if(Y>0){let ge=se[he],_t=ge.x,ze=ge.y,Ve=ge.k,C=1;if(w.j>0&&S){let b=w.j;if(he===7||he===8){let X=S.w*de/(bn*2),le=(S.x+S.w/2-v/2)*de,ie=-(S.y+S.h/2-p/2)*de;_t=tn(_t,le+(he===7?-1:1)*bn*X/2,b),ze=tn(ze,ie,b),Ve=tn(Ve,X,b),Ke=Math.sin(Math.PI*b)*.9+.02}else{let X=xn(b*1.25);_t*=1+.16*X,ze*=1+.16*X,Ve*=1-.12*X,C=1-X}}et=tn(1,Ve,Be),k=tn(tn(ue+bn/2*-1,0,Be),_t,pe)-qe*et,At=tn(0,ze,pe),Ke+=he*Wa*Xa/19*(1-xn((Y-.94)/.06)),we.material.opacity=C,we.visible=C>.004&&w.oc!==he,we.renderOrder=he}else we.material.opacity=1,we.visible=true,we.renderOrder=0;let pt=Y>0?Be:0;we.material.emissiveIntensity=tn(.52,1,pt),we.material.color.setScalar(1-pt),we.position.set(k,At,Ke),we.scale.setScalar(et),we.castShadow=w.j<.5}),n.style.opacity=w.op,s?s.render(r,a):f.pinta(r,a,h,w)}let R=L=>{let q=A(),Y=T(),te=Y[L],F=bn*te.k/q,K=v/2+te.x/q,ue=p/2-te.y/q,_e=1,se=F;if(L===7||L===8){se=S.w/2;let de=S.x+S.w*(L===7?.25:.75),we=S.y+S.h/2;K=tn(K,de,w.j),ue=tn(ue,we,w.j),F=tn(F,se,w.j)}else if(w.j>0){let de=xn(w.j*1.25);K=v/2+(K-v/2)*(1+.16*de),ue=p/2+(ue-p/2)*(1+.16*de),F*=1-.12*de,_e=1-de}return{x:K,y:ue,w:F,W0:se,op:_e}},z="",H=false;return{v:w,larga:()=>{H=true,s?ji(s,n):f.larga()},larg:()=>bn*2/A()/(v<p?1:1.17),mede:y,pinta:()=>{let L=[w.e,w.f,w.s,w.j,w.zo,w.zi,w.oc,w.op,w.dy,w.hc].join();L===z&&!M||(z=L,M=false,G())},r:s,enche:d,px:R,rect:P,suja:()=>{M=true}}}function Za(n,e,t,i){let[[s,r],[a,o],[l,c],[u,f]]=i,h=a-l,d=u-l,g=s-a+l-u,v=o-c,p=f-c,m=r-o+c-f,M=h*p-d*v,S=(g*p-d*m)/M,y=(h*m-g*v)/M,A=a-s+S*a,T=u-s+y*u,x=o-r+S*o,_=f-r+y*f;n.style.transformOrigin="0 0",n.style.transform=`matrix3d(${[A/e,x/e,0,S/e,T/t,_/t,0,y/t,0,0,1,0,s,r,0,1].join(",")})`}var pp={f:"led",w:1600,h:1200,foco:[725,640,1e3,820],e:[{w:2160,h:1080,m:.85,fm:"interior",x:0,q:[[369.6,402.2],[1080.6,401.6],[1079.4,752.6],[375.6,759.4]]}],svg:'<path d="M388.6 734C440 752 520 757 585.5 751M585.5 751C660 790 800 785 864 749M864 749C930 765 1000 745 1048 723" fill="none" stroke="#5a1418" stroke-width="1.6"/><path d="M389 731V765M585.6 751V768M864.2 749V768M1048.5 721V757" stroke="#2b2a2c" stroke-width="4.4"/>'},mp={f:"ext",w:1200,h:1600,foco:[612,700,700,1300],e:[{w:1080,h:1920,m:.8,fm:"vertical",x:0,q:[[490.4,380],[732.6,377.4],[733.6,803.8],[485.4,804.4]]}]},gp={f:"fach",w:1080,h:1080,foco:[715,330,620,620],e:[{w:720,h:1320,m:.8,fm:"quina",x:0,b:.9,q:[[576.6,158.9],[646.6,91.7],[647.2,375.2],[577,417.2]]},{w:1200,h:1320,m:.8,fm:"quina",x:720,q:[[646.6,91.7],[853.8,144.9],[853.8,408.8],[647.2,375.2]]}]},bh=(n,e={})=>({w:1080,h:1920,m:.5,fm:"vertical",x:0,q:n,...e}),hM={f:"lift",w:1600,h:1200,foco:[775,660,1120,800],e:[bh([[268.6,530.6],[384.6,530.6],[381.6,729.4],[267.8,729.4]],{d:3}),bh([[1113,491.4],[1278.6,494.4],[1283.6,790.6],[1117.6,791.4]])]},Th={f:"muro",w:1600,h:1200,foco:[607,590,1100,480],e:[[[125,529],[271,529],[269,769],[124,770]],[[423,469],[560,471],[560,705],[422,704]],[[704,537],[832,537],[832,766],[703,765]],[[966,476],[1090,478],[1089,702],[966,700]]].map((n,e)=>{let t=(n[0][0]+n[1][0])/2,i=(n[0][1]+n[3][1])/2;return bh(n.map(([s,r])=>[s+Math.sign(s-t)*2.2,r+Math.sign(r-i)*2.2]),{fm:"mupi"+(e+1),x9:1})})},xp={f:"est",w:1850,h:1040.5,foco:[540,600,1010,640],focoM:[430,616,430,640],e:[{w:1080,h:1920,m:.8,fm:"vertical",vivo:1,x:0,q:[[312.8,401.2],[450.6,422.8],[455.6,807.8],[319.4,831.2]]}]},dM=innerWidth<=800,Ya=.4,fM=n=>tt?{...n,w:n.w*Ya,h:n.h*Ya,foco:n.foco.map(e=>e*Ya),focoM:n.focoM?.map(e=>e*Ya),vb:`0 0 ${n.w} ${n.h}`,e:n.e.map(e=>({...e,vivo:0,m:e.m*.5,q:e.q.map(t=>t.map(i=>i*Ya))}))}:n,Tc=new Set,Sh=null,pM=0,mM=n=>{if(pM++%12===0||!Tc.has(Sh)){let e=t=>{let i=t.getBoundingClientRect();return Math.abs(i.top+i.bottom-innerHeight)};Sh=[...Tc].sort((t,i)=>e(t)-e(i))[0]}return n===Sh};function Ja(n){let e=fM(n),t=document.createElement("div");t.className="loc",t.style.width=e.w+"px",t.style.height=e.h+"px";let i=new Image;i.decoding="async";let s=`img/${e.f}${dM?"_m":""}.webp`,r=false,a=0;new IntersectionObserver(d=>{let g=d.at(-1).isIntersecting;if(g!==r){r=g,a=0,g?Tc.add(t):Tc.delete(t),g?i.src=s:i.removeAttribute("src");for(let{c:v,m:p,w:m,h:M}of o)v.canvas.width=g?Math.round(m*p):0,v.canvas.height=g?Math.round(M*p):0}},{rootMargin:tt?"40% 0px":"250% 0px"}).observe(t),i.alt="",i.style.width=e.w+"px",i.style.height=e.h+"px",t.append(i);let o=e.e.map(d=>{let g=document.createElement("canvas"),v=Math.round(d.w*d.m),p=Math.round(d.h*d.m);return g.width=g.height=0,d.b&&(g.style.filter=`brightness(${d.b})`),Za(g,v,p,d.q),t.append(g),{...d,c:g.getContext("2d")}});if(e.svg){let d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.setAttribute("viewBox",e.vb||`0 0 ${e.w} ${e.h}`),d.style.width=e.w+"px",d.style.height=e.h+"px",d.innerHTML=e.svg,t.append(d)}let l=e.e[0].q,c=(l[0][0]+l[1][0]+l[2][0]+l[3][0])/4,u=(l[0][1]+l[1][1]+l[2][1]+l[3][1])/4,f=Math.min(l[1][0]-l[0][0],l[2][0]-l[3][0])*.97,h=Math.min(l[3][1]-l[0][1],l[2][1]-l[1][1])*.97;return{el:t,n:o.length,pinta(d,g=-1){if(r){if(tt){let v=performance.now();if(a&&(ys.parado||v-a<48||!mM(t)))return;a=v,g=-1,ys.parado&&(d=9)}for(let v=0;v<o.length;v++){if(g>=0&&v%2!==g)continue;let p=o[v],m=p.c;if(m.setTransform(p.m,0,0,p.m,0,0),p.mu>=0){m.save(),window.MUPIS.pinta(m,p.mu,(d%MUPIS.T+MUPIS.T)%MUPIS.T),m.restore();continue}if(m.save(),m.beginPath(),m.rect(0,0,p.w,p.h),m.clip(),m.translate(-p.x,0),p.vivo){window.VIVO.pinta(m,p.fm,d),m.restore();continue}let M=p.x9?A911.T:NOSI.T,S=((d+(p.d||0))%M+M)%M;p.x9?window.M9(p.fm).pinta(m,S):NOSI.pinta(m,p.fm,S),m.restore()}}},enq(d,g,v=1,p=1,m=null){let[M,S,y,A]=innerWidth<=800&&e.focoM||e.foco;m!==null&&(M=m*e.w);let T=Math.max(d/e.w,g/e.h,Math.min(d/y,g/A))*p,x=Math.max(d/f,g/h),_=Math.exp(Math.log(x)+(Math.log(T)-Math.log(x))*v),P=x===T?v:(x-_)/(x-T),w=(H,L,q)=>Math.min(0,Math.max(q-L*T,H)),D=w(d/2-M*T,e.w,d),O=w(g/2-S*T,e.h,g),I=d/2-c*x,U=g/2-u*x,B=c*T+D,G=u*T+O,R=d/2+(B-d/2)*P,z=g/2+(G-g/2)*P;t.style.transform=`translate(${R-c*_}px,${z-u*_}px) scale(${_})`}}}var bc=(n,e)=>({...n,e:n.e.map(t=>({...t,fm:e,x9:1,vivo:0}))}),gM={...Th,e:Th.e.map((n,e)=>({...n,x9:0,mu:e}))},Ka={EST:xp,EST9:bc(xp,"tB_vertical"),MURON:gM,LED:pp,EXT:mp,FACH:gp,LIFT:hM,MURO:Th,LED9:bc(pp,"interior"),EXT9:bc(mp,"vertical"),FACH9:bc(gp,"quina")},xM=n=>Math.max(0,Math.min(1,n)),yp=n=>(n=xM(n),n*n*n*(n*(n*6-15)+10)),vM={cor:"M12 20C5 15 3 12 3 8.6 3 6 5 4 7.4 4 9.300 4 11 5 12 6.700 13 5 14.700 4 16.600 4 19 4 21 6 21 8.600 21 12 19 15 12 20Z",bal:"M20.500 12A8.500 8.500 0 1 0 17 18.900L20.500 20Z",env:"M21 3 10 14M21 3 14.500 21 10 14 3 9.500Z",gua:"M6 3H18V21L12 16 6 21Z"},vp={},Ah=(n,e,t,i,s,r)=>{vp[e]||=new Path2D(vM[e]),n.save(),n.translate(t,i),n.scale(s,s),n.strokeStyle=r,n.lineWidth=1.7,n.lineJoin="round",n.stroke(vp[e]),n.restore()},Mp=(n,e,t,i,s,r,a)=>{n.save(),n.translate(i,s),n.scale(r,r),e?NOSI.pinta(n,t,(a%NOSI.T+NOSI.T)%NOSI.T):window.M9(t).pinta(n,(a%A911.T+A911.T)%A911.T),n.restore()},Ac=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.fillText(e,t,i)},wc="Texto,sans-serif",_p=(n,e)=>{Ac(n,"9:41",62,50,`600 25px ${wc}`,e),n.strokeStyle=e,n.lineWidth=2,n.strokeRect(446,32,38,19),n.fillStyle=e,n.fillRect(450,36,26,11),n.fillRect(486,38,3,7)},yM=["M609.5263,122.0394c.3872.2911.6088.737.6075,1.2216-.0013.4846-.227.9279-.6155,1.2149l-8.0467,5.9546v11.7115c0,.6168-.2951,1.2029-.7904,1.5701l-11.1228,8.2429c-.2363.1749-.5154.2643-.7957.2643-.2056,0-.4112-.0481-.6035-.1442-.4553-.2296-.737-.6876-.737-1.1963l.0027-10.801c0-.6168.2964-1.2029.7917-1.5701l11.7383-8.6822-11.7529-8.8224c-.4887-.3672-.781-.9506-.781-1.5621v-11.3203c0-.51.2844-.9693.741-1.1976.4566-.2283.9933-.1803,1.4019.1269l19.9625,14.9892Z","M630.7358,137.9779l-11.7516-8.8224,11.7383-8.6822c.4953-.3672.7917-.9533.7917-1.5701l.0027-10.801c0-.5087-.2817-.9666-.737-1.1962-.4539-.2297-.9907-.1829-1.3992.1201l-11.1228,8.2429c-.4953.3672-.7904.9533-.7904,1.5701v11.7116l-8.0467,5.9546c-.3898.2884-.6141.7316-.6155,1.2163s.2203.9306.6075,1.2216l19.9625,14.9906c.2376.1789.5194.2697.8024.2697.2043,0,.4085-.0467.5995-.1429.4566-.2283.741-.6876.741-1.1976v-11.3204c-.0013-.6128-.2937-1.1976-.7824-1.5647Z"].map(n=>new Path2D(n)),Sp=(n,e,t,i,s)=>{n.save(),n.beginPath(),n.arc(t+23,i,23,0,7),n.fillStyle="#000",n.fill(),s==="#fff"&&(n.strokeStyle="#ffffff80",n.lineWidth=1.5,n.stroke()),n.translate(t+23,i),n.scale(.56,.56),n.translate(-608.95,-129.5),n.fillStyle="#fff",yM.forEach(r=>n.fill(r)),n.restore(),Ac(n,"gridx.luxembourg",t+58,i-2,`600 23px ${wc}`,s),Ac(n,(e?"Sunset Sessions":"The Shape of Speed")+" [CONCEPT]",t+58,i+21,`400 18px ${wc}`,s)};function bp(n,e,t){n.fillStyle="#fff",n.fillRect(0,0,540,1170);let i=6.5,s=Math.floor(e/i),r=92-(s+yp((e-s*i-4.6)/1.9))*880%1e9;n.save(),n.beginPath(),n.rect(0,92,540,980),n.clip();for(let a=s;a<s+3;a++){let o=r+a*880;if(o>1080||o<-880)continue;let l=t,c=l?675:540,u=l?0:60;Sp(n,l,22,o+40,"#111"),l||(n.fillStyle="#0b0b0c",n.fillRect(0,o+80,540,675)),Mp(n,l,l?"feed":"quadrado",0,o+80+(l?0:67),.5,e+(l?1.5:1)+a*5),["cor","bal","env"].forEach((f,h)=>Ah(n,f,20+h*56,o+770,1.55,"#111")),Ah(n,"gua",480,o+770,1.55,"#111"),Ac(n,l?"12 juin 2027, GRIDX":"Galleria, GRIDX",22,o+842,`400 22px ${wc}`,"#444")}n.restore(),n.fillStyle="#fff",n.fillRect(0,0,540,92),_p(n,"#111"),n.fillStyle="#fff",n.fillRect(0,1072,540,98),n.fillStyle="#111",n.fillRect(190,1148,160,5)}function Tp(n,e,t){let s=Math.floor(e/9),r=yp((e-s*9-7.4)/1.6);n.fillStyle="#000",n.fillRect(0,0,540,1170);for(let a=0;a<2;a++){let o=(a-r)*1170;if(o>1168||o<-1168)continue;let l=t;n.save(),n.translate(0,o),n.beginPath(),n.rect(0,0,540,1170),n.clip(),n.fillStyle="#000",n.fillRect(0,0,540,1170),Mp(n,l,"vertical",0,84,.5,e-(s+a)*9+(s+a)%2*9+1.2),Sp(n,l,22,1088,"#fff"),["cor","bal","env"].forEach((c,u)=>Ah(n,c,366+u*54,1070,1.45,"#fff")),n.restore()}_p(n,"#fff"),n.fillStyle="#fff",n.fillRect(190,1148,160,5)}var ja=n=>Math.max(0,Math.min(1,n)),Bi=n=>(n=ja(n),n*n*n*(n*(n*6-15)+10)),_s=(n,e,t)=>n+(e-n)*t;function wp(n,e,t,i){let s=new Oi({canvas:n,antialias:true,alpha:true}),r=new Un,a=new Kn(s),o=new Ot(e,1,.1,60);r.environment=a.fromScene(new vs,.03).texture,a.dispose(),r.environmentIntensity=.4;let l=new Jn(16777215,1.9);l.position.set(-2.6,3.4,5),l.castShadow=true,l.shadow.mapSize.set(Hn(1024),Hn(1024)),l.shadow.radius=8,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-4,right:4,top:3,bottom:-3,near:.5,far:16}),r.add(l),s.shadowMap.enabled=true,s.shadowMap.type=i?Li:oi,i&&(l.position.set(-1.3,2.1,7),l.shadow.radius=22,l.shadow.blurSamples=24,l.shadow.bias=-4e-4,Object.assign(l.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:.5,far:14}),l.shadow.mapSize.set(Hn(768),Hn(768)));let c=new De(new Wt(20,20),new Pi({opacity:t,color:0}));c.receiveShadow=true,r.add(c);let u=new Hs,f=p=>{let m=u.load(p);return m.colorSpace=Ft,m.anisotropy=s.capabilities.getMaxAnisotropy(),m},h=0,d=0,g=1,v=1;return{larga:()=>ji(s,n),r:s,cena:r,cam:o,fundo:c,tex:f,mede(p,m){p=Math.ceil(p),m=Math.ceil(m),!(p===h&&m===d)&&(h=p,d=m,s.setPixelRatio(hi(2)),s.setSize(p,m,false),Object.assign(n.style,{width:p+"px",height:m+"px"}))},janela(p,m){g=p,v=m},tira(p,m,M=0){let S=Math.tan(e*Math.PI/360),y=g/v;o.aspect=y;let A=Math.max(m/2,p/2/y)/S;o.position.set(0,-M/v*A*S,A),o.updateProjectionMatrix(),s.setViewport(0,d-v,g,v),s.setScissor(0,d-v,g,v),s.setScissorTest(true),s.render(r,o)}}}function MM(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<9e3;r++){let a=i()*512,o=i()*512,l=i()*6.3,c=2+i()*9;e.strokeStyle=i()>.5?"#ffffff30":"#00000030",e.lineWidth=.6+i(),e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(l)*c,o+Math.sin(l)*c,a+Math.cos(l+.7)*c*1.6,o+Math.sin(l+.7)*c*1.6),e.stroke()}let s=new Zn(n);return s.wrapS=s.wrapT=cs,s.repeat.set(4,2),s}var Ap=12;function Ep(n,e){let t=wp(n,24,.26),i=2.1,s=1.05,r=i*.25,a=MM(),o=t.tex(e.inv_r),l=t.tex(e.inv_v);t.fundo.position.z=-.42;let c=(w,D)=>new yt({map:w,side:D,roughness:.93,bumpMap:a,bumpScale:1.6,envMapIntensity:.3}),u=c(o,zn),f=c(l,Nt),h=new yt({color:16777215,side:Qt,roughness:1}),d=(w,D,O)=>{let I=new Wt(1,1,O,48),U=I.attributes.position,B=I.attributes.uv,G=U.count,R=new Float32Array(G*2),z=new Float32Array(G*2);for(let te=0;te<G;te++){let F=_s(w,D,B.getX(te)),K=(B.getY(te)-.5)*s;z[te*2]=F,z[te*2+1]=K,R[te*2]=F/i+.5,R[te*2+1]=K/s+.5}I.setAttribute("uv",new Kt(R,2));let H=I.clone();H.setAttribute("position",U);{let te=R.slice();for(let F=0;F<G;F++)te[F*2]=1-te[F*2];H.setAttribute("uv",new Kt(te,2))}let L=new zt,q=new De(I,u),Y=new De(H,f);return q.castShadow=Y.castShadow=true,q.frustumCulled=Y.frustumCulled=false,L.add(q,Y),{G:L,g:I,gv:H,o:z,n:G}},g=d(-i/2,r,36),v=d(r,i/2,14),p=new zt;{let w=new Wt(i,s),D=new De(w,u);D.castShadow=true,p.add(D)}let m=150,M=(w,D)=>{let O=new rn,I=new Float32Array((m+1)*6),U=[];for(let R=0;R<m;R++)U.push(R*2,R*2+1,R*2+2,R*2+1,R*2+3,R*2+2);O.setAttribute("position",new Kt(I,3)),O.setIndex(U);let B=new De(O,h);B.frustumCulled=false;let G=[...Array(m+1)].map((R,z)=>w*(.006+.011*Math.abs(Math.sin(z*2.1+D)*Math.sin(z*.73+D*2))+(z%5?.004:0)));return{m:B,g:O,l:G}},S=M(1,1),y=M(-1,4);g.G.add(S.m),v.G.add(y.m);let A=new zt,T=new zt;A.add(g.G),T.add(v.G),t.cena.add(A,T,p);let x=(w,D,O)=>.018*Math.cos(w*1.5+.4)+O*.05*w*w;function _(w){let D=_s(s/2+.02,-s/2-.3,w),O=Bi(w*1.1)*.34,I=(U,B,G)=>{let R=ja((B-D)/(s*.75)),z=R*R*(3-2*R)*O*G,H=Math.cos(z),L=Math.sin(z),q=U-r,Y=B-D;return[r+q*H+Y*L,D-q*L+Y*H,x(U,B,0)+z*(.35+q*.9)*.55]};for(let[U,B]of[[g,-.16],[v,1]]){let G=U.g.attributes.position;for(let R=0;R<U.n;R++){let[z,H,L]=I(U.o[R*2],U.o[R*2+1],B);G.setXYZ(R,z,H,L)}G.needsUpdate=true,U.g.computeVertexNormals(),U.gv.setAttribute("normal",U.g.attributes.normal)}for(let[U,B]of[[S,-.16],[y,1]]){let G=U.g.attributes.position;for(let R=0;R<=m;R++){let z=(.5-R/m)*s,H=w>0?ja((z-D)/.04):0,[L,q,Y]=I(r,z,B),[te,F,K]=I(r+U.l[R]*H,z,B);G.setXYZ(R*2,L,q,Y),G.setXYZ(R*2+1,te,F,K)}G.needsUpdate=true,U.g.computeVertexNormals()}}let P=-1;return{larga:t.larga,mede:t.mede,janela:t.janela,pinta(w,D,O){let I=D?0:w%Ap,U=Bi((I-2.5)/1.6)*Math.PI,B=D?0:ja((I-6.3)/1.9),G=B*B*(3-2*B),R=Bi((I-7.9)/2.5),z=Bi((I-7.7)/2.7),H=O?0:Math.sin(I/Ap*2*Math.PI);G!==P&&(P=G,_(G));let L=-.05+H*.025,q=-.16+H*.06,Y=Math.sin(U)*.25;A.position.set(R*.16,-R*2.5,Y+R*.15),A.rotation.set(L,q+U,-R*.12,"ZXY"),T.position.set(-R*.3,-R*2.9,Y+R*.3),T.rotation.set(L+R*.4,q+U,R*.35,"ZXY"),A.visible=T.visible=R<.999,p.visible=z>0,p.position.set(0,(1-z)*2.3,_s(-.36,0,Bi(z*2-1))),p.rotation.set(L-(1-z)*.5,q,(1-z)*-.1,"ZXY"),innerWidth<=800?t.tira(2.55,1.9,0):t.tira(3.15,1.9,46)}}}function Rp(n,e,t){let i=wp(n,20,.17,true),s=6.25,r=.625,a=128;i.fundo.position.z=-1.25;let o=new yt({color:16184302,side:Nt,roughness:.8}),l=["p_vip","p_pub"].map((g,v)=>{let p=new Wt(1,1,a,1),m=new De(p,new yt({map:i.tex(e[g]),side:zn,roughness:.62})),M=new De(p,o),S=new zt,y=new zt;return m.castShadow=M.castShadow=true,m.frustumCulled=M.frustumCulled=false,S.add(m,M),y.add(S),i.cena.add(y),{g:p,G:S,O:y,s:v?1:-1}}),c=-1,u=3,f=1,h=g=>{let v=2*Math.PI*1.02*g,p=v>.001?s/v:0;for(let{g:m}of l){let M=m.attributes.position;for(let S=0;S<=a;S++){let y=(S/a-.5)*s,A=p?y/p:0,T=p?Math.sin(A)*p:y,x=p?Math.cos(A)*p-p+g*s/6.28+S/a*.012:0;M.setXYZ(S,T,r/2,x),M.setXYZ(S+a+1,T,-r/2,x)}M.needsUpdate=true,m.computeVertexNormals()}},d=g=>{let v=ja((u/f-1.1)/.8),p=_s(.5,1.42,v),m=_s(.86,.16,v),M=Bi(g/.66),S=Bi((g-.3)/.52),y=_s(_s(.5,.92,Bi(g/.4)),m,Bi((g-.62)/.38));return{q:M,x:p*S,y,a:Bi((g-.18)/.6)}};return{larga:i.larga,mede:i.mede,janela(g,v){u=g,f=v,i.janela(g,v)},F:l,pose:d,enrola:h,pinta(g,v){let p=d(v?1:t.r),m=p.q;m!==c&&(c=m,h(m)),l.forEach(({G:M,O:S,s:y})=>{S.position.set(y*p.x,-y*p.y,0),S.rotation.set(.3*p.a,0,-y*.1*p.a),M.rotation.y=v?-.25:m*(y*g*.42-.25)}),i.tira(_s(6.9,2*p.x+2.75,m),2*p.y+1.75,0)}}}var Qa=new W;function jn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Qa.copy(e),Qa[i]=0,Qa.normalize();let c=.5*a/(a+o),u=1-Qa.angleTo(n)/l;return Math.sign(Qa[t])===1?u*c:o/(a+o)+c+c*(1-u)}var $a=class n extends Ei{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,u=new W(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new W,p=.5/a;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=u.x*Math.sign(l.x)+c.x*r,f[m+1]=u.y*Math.sign(l.y)+c.y*r,f[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),d[M+0]=jn(v,c,"z","y",r,i),d[M+1]=1-jn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[M+0]=1-jn(v,c,"z","y",r,i),d[M+1]=1-jn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[M+0]=1-jn(v,c,"x","z",r,e),d[M+1]=jn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[M+0]=1-jn(v,c,"x","z",r,e),d[M+1]=1-jn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[M+0]=1-jn(v,c,"x","y",r,e),d[M+1]=1-jn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[M+0]=jn(v,c,"x","y",r,e),d[M+1]=1-jn(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Pp=n=>{let e=new Oi({canvas:n,antialias:true,alpha:true}),t=new Un,i=new Kn(e);return t.environment=i.fromScene(new vs,.03).texture,i.dispose(),[e,t]},Cp=(n,e,t)=>{let i=new Ri,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i},_M=(n,e,t,i)=>{let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++){let o=s.getX(a)/e+.5;r.setXY(a,i?1-o:o,s.getY(a)/t+.5)}return n};function wh(n,e,t){let[i,s]=Pp(n);s.environmentIntensity=.35,i.shadowMap.enabled=true,i.shadowMap.type=oi;let r=new Ot(24,1,.1,100),a=1.8,o=t.ch||2.6,l=t.nomes||["b_vip","b_art","b_eq"],c=t.co||[2.75,.95,1.85],u=t.ca||[2.5,-.8,1.1],f=t.rt||1,h=new Jn(16777215,2.1);h.position.set(-3,4,7),h.castShadow=true,h.shadow.mapSize.set(Hn(2048),Hn(2048)),h.shadow.radius=9,h.shadow.normalBias=.02,Object.assign(h.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:22}),s.add(h,new Gs(16777215,1.25));let d=new De(new Wt(60,60),new Pi({opacity:.2,color:0}));d.position.z=-1.1,d.receiveShadow=true,s.add(d);let g=new Hs,v=(R,z)=>{let H=g.load(R,z);return H.colorSpace=Ft,H.anisotropy=i.capabilities.getMaxAnisotropy(),H},p=new yt({color:13224396,metalness:1,roughness:.24,envMapIntensity:2.6}),m=34,M=.3,S=v(e[t.fita||"lany"]);S.wrapS=cs;let y=[-2.5,0,2.5],A=[4.2,6.1,5.1],T=v(e[t.verso||"b_verso"]),x=l.map((R,z)=>{let H=new zt,L=new De(new ds(Cp(a,o,.09),{depth:.035,bevelEnabled:false,curveSegments:10}),new yt({color:16052716,roughness:.5}));L.position.z=-.035,L.castShadow=true;let q=(de,we)=>{let he=new De(_M(new Ci(Cp(a,o,.09),10),a,o),new an({map:de,roughness:.75,clearcoat:0,envMapIntensity:0,specularIntensity:.25}));return we?(he.rotation.y=Math.PI,he.position.z=-.037):he.position.z=.002,he},Y=new zt;Y.add(L,q(v(e[R])),q(T,true)),Y.position.y=-o/2-.2;let te=new De(new $a(.4,.2,.1,4,.035),p),F=new De(new wa(.1,.022,10,28),p),K=new De(new $a(.16,.3,.04,3,.015),p);F.position.y=-.15,K.position.set(0,-.27,.03),te.castShadow=true,H.add(Y,te,F,K);let ue=new Wt(1,1,m,1),_e=S.clone();_e.repeat.set(1,1);let se=new De(ue,new yt({map:_e,side:Qt,roughness:.8}));return se.castShadow=true,se.frustumCulled=false,s.add(H,se),{g:H,c:Y,fita:se,L:A[z],x:y[z],a:0,va:0,y:0,vy:0,at:0,w:Math.sqrt(9.8/A[z])*.72,f:z*1.9}}),_,P,w=1,D=6,O=0;function I(R,z,H,L=1){if(O=L>1?L:0,O){_=R,P=(z-12*(L-1))/L,i.setPixelRatio(hi(2)),i.setSize(R,z,false),r.aspect=_/P;let F=2.95/r.aspect/(2*Math.tan(12*Math.PI/180));D=F*Math.tan(12*Math.PI/180),r.position.set(0,0,F),r.updateProjectionMatrix(),x.forEach(K=>{K.x=0,K.L=1.2+Math.max(.5,D*2-o-.2-.62)});return}x.forEach(F=>{F.g.visible=F.fita.visible=true}),i.setClearColor(0,0),i.setScissorTest(false),_=R,P=z,i.setPixelRatio(hi(2)),i.setSize(R,z,false),r.aspect=R/z;let q=R<z,Y=q?6.9:7.8,te=Math.max(Y/r.aspect,6.2)/(2*Math.tan(12*Math.PI/180));r.position.set(0,0,te),D=te*Math.tan(12*Math.PI/180),r.updateProjectionMatrix(),x.forEach((F,K)=>{F.x=[-1,0,1][K]*(q?2.2:2.65),F.L=D+(q?[1.6,-2.1,-.1]:[2.25,.45,1.35])[K]*1,F.L=D+1.2-(q?u:c)[K]})}function U(R,z,H){if(x.forEach((L,q)=>{let Y=H?0:Math.sin(z*L.w*f+L.f)*(_<P?.03:.062)+Math.sin(z*.37+q)*.012,te=5.2;L.va+=(-te*(L.a-Y)-1.1*L.va)*R,L.a+=L.va*R,L.vy+=(-3*(L.y-Y*2.6)-1.3*L.vy)*R,L.y+=L.vy*R,L.at+=(L.a-L.at)*Math.min(1,R*3.2);let F=O?0:[0,.16,.08][q],K=Math.max(0,Math.min(1,((O?t.E[q]:t.e)-F)/(1-F))),ue=K*K*K*(K*(K*6-15)+10),_e=(1-ue)*8+t.s*9,se=L.x,de=D+1.2+_e,we=se+Math.sin(L.a)*L.L,he=de-Math.cos(L.a)*L.L,Le=se+Math.sin(L.at)*L.L*.55,He=de-Math.cos(L.at)*L.L*.55;{let oe=5.4/f,re=Math.floor(z/oe),ve=[.56,.44,.53][q],pe=Math.max(0,Math.min(1,(z/oe-re-ve)/(.97-ve))),Be=H?0:re+pe*pe*pe*(pe*(pe*6-15)+10);L.gi!==void 0&&(L.vy+=Math.max(-.2,Math.min(.2,(Be-L.gi)*1.5))),L.gi=Be,L.c.rotation.y=((q===1?1:0)+Be)*Math.PI}L.g.position.set(we,he,0),L.g.rotation.set(0,L.y,L.a*1.15);let ne=L.fita.geometry.attributes.position;for(let oe=0;oe<=m;oe++){let re=oe/m,ve=1-re,pe=ve*ve*se+2*ve*re*Le+re*re*we,Be=ve*ve*de+2*ve*re*He+re*re*he,Ee=2*ve*(Le-se)+2*re*(we-Le),qe=2*ve*(He-de)+2*re*(he-He),Ye=Math.hypot(Ee,qe)||1,et=L.y*re,k=-qe/Ye*Math.cos(et)*.15,At=Ee/Ye*Math.cos(et)*.15,Ke=-Math.sin(et)*.15;ne.setXYZ(oe,pe+k,Be+At,Ke),ne.setXYZ(oe+m+1,pe-k,Be-At,-Ke)}ne.needsUpdate=true,L.fita.geometry.computeVertexNormals(),L.fita.material.map.repeat.x=L.L/13.5}),O){let L=n.getBoundingClientRect();i.setScissorTest(true),i.setClearColor(15132130,1),x.forEach((q,Y)=>{let te=Y*(P+12);if(L.top+te>innerHeight||L.top+te+P<0)return;x.forEach(K=>{K.g.visible=K.fita.visible=K===q});let F=n.clientHeight-te-P;i.setViewport(0,F,_,P),i.setScissor(0,F,_,P),i.render(s,r)});return}i.render(s,r)}let B=null,G=R=>{let z=n.getBoundingClientRect();return((R.clientX-z.left)/z.width*2-1)*D*r.aspect};n.addEventListener("pointerdown",R=>{let z=G(R);B=O?x[Math.min(O-1,Math.floor((R.clientY-n.getBoundingClientRect().top)/(P+12)))]:x.reduce((H,L)=>Math.abs(L.x-z)<Math.abs(H.x-z)?L:H),B.px=z,n.setPointerCapture(R.pointerId)}),n.addEventListener("pointermove",R=>{let z=G(R);if(B){let H=z-B.px;B.px=z,B.va+=Math.max(-.4,Math.min(.4,H*.55)),B.vy+=H*2.4}});for(let R of["pointerup","pointercancel"])n.addEventListener(R,()=>{B=null});return{v:t,cs:x,mede:I,passo:U,larga:()=>ji(i,n)}}function Ip(n,e,t){let[i,s]=Pp(n);s.environmentIntensity=.85;let r=new Ot(20,1,.1,100),a=new Jn(16777215,1.4);a.position.set(-3,4,6),s.add(a),i.shadowMap.enabled=true,i.shadowMap.type=Li,a.castShadow=true,a.shadow.mapSize.set(Hn(1024),Hn(1024)),a.shadow.radius=12,a.shadow.blurSamples=25,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});let o=new De(new Wt(30,30),new Pi({opacity:.26,color:0}));o.position.z=-.55,o.receiveShadow=true,s.add(o);let l=M=>Uint8Array.from(atob(M),S=>S.charCodeAt(0)).buffer,c={aro:new yt({color:5592666,metalness:1,roughness:.32}),botao:new yt({color:5987424,metalness:1,roughness:.3}),moldura:new yt({color:263173,roughness:.3}),corpo:new yt({color:526346,roughness:.5}),antena:new yt({color:3947841,roughness:.5,metalness:.3}),furos:new yt({color:657930}),tras:new yt({color:3816255,roughness:.6,metalness:.4}),ilha:new Fn({color:0})},u=e.map(({n:M,p:S,m:y,i:A})=>{let T=new rn,x=new Int16Array(l(S)),_=new Int8Array(l(y)),P=new Float32Array(x.length);return x.forEach((w,D)=>{P[D]=w/20/500}),T.setAttribute("position",new Kt(P,3)),T.setAttribute("normal",new Kt(Float32Array.from(_,w=>w/127),3)),T.setIndex(new Kt(new Uint16Array(l(A)),1)),[M,T]}),f=731.5/500,h=1583.4/500,d=[0,1].map(M=>{let S=new zt,y=document.createElement("canvas");y.width=540,y.height=1170;let A=new Zn(y);A.colorSpace=Ft,A.anisotropy=8;for(let[T,x]of u)if(T==="ecra"){let _=x.clone(),P=_.attributes.position,w=new Float32Array(P.count*2);for(let O=0;O<P.count;O++)w[O*2]=P.getX(O)/f+.5,w[O*2+1]=P.getY(O)/h+.5;_.setAttribute("uv",new Kt(w,2));let D=new De(_,new Fn({map:A,side:Qt,toneMapped:false}));D.position.z=.001,S.add(D)}else{let _=new De(x,c[T]);if(_.castShadow=T==="aro"||T==="corpo"||T==="tras",T==="ilha"){_.visible=false,x.computeBoundingBox();let P=x.boundingBox,w=P.max.x-P.min.x,D=P.max.y-P.min.y,O=new Ri,I=D/2;O.absarc(w/2-I,0,I,-Math.PI/2,Math.PI/2),O.absarc(-w/2+I,0,I,Math.PI/2,Math.PI*1.5);let U=new De(new Ci(O,24),new Fn({color:0}));U.position.set((P.max.x+P.min.x)/2,(P.max.y+P.min.y)/2,P.max.z+.02),S.add(U)}S.add(_)}return s.add(S),{g:S,c:y.getContext("2d"),t:A}}),g=false,v=0,p=1,m=1;return{v:t,fones:d,cam:r,larga:()=>ji(i,n),mede(M,S,y=1,A=1){if(v=A>1?A:0,v){p=M,m=(S-12*(A-1))/A,i.setPixelRatio(hi(2)),i.setSize(M,S,false),r.aspect=p/m,r.position.set(0,0,2.5/r.aspect/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix();return}d.forEach(T=>{T.g.visible=true}),i.setClearColor(0,0),i.setScissorTest(false),g=M/S<.95,i.setPixelRatio(hi(2)),i.setSize(M,S,false),r.aspect=M/S,r.position.set(0,0,y*Math.max(3.75,3.95/r.aspect)/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix()},pinta(M,S){let y=t.e,A=S?0:M;if(d.forEach(({g:T},x)=>{let _=x?1:-1;if(n.style.opacity=Math.min(1,y*1.6),T.position.set(_*(.94-(1-y)*.12),(1-y)*(x?-.35:.35)+Math.sin(A*.5+x*2)*.02,0),T.rotation.set(.02,-_*(.24+Math.sin(A*.42+x)*.07)+(1-y)*_*.5,0),v){let P=t.E[x],w=P*P*P*(P*(P*6-15)+10);T.position.x=0,T.position.y=-(1-w)*.3+Math.sin(A*.5+x*2)*.02,T.rotation.y=-_*(.2+Math.sin(A*.42+x)*.07)-(1-w)*_*.5}}),v){n.style.opacity=1;let T=n.getBoundingClientRect();i.setScissorTest(true),i.setClearColor(15132130,1),d.forEach(({g:x},_)=>{let P=_*(m+12);if(T.top+P>innerHeight||T.top+P+m<0)return;d.forEach(D=>{D.g.visible=D.g===x});let w=n.clientHeight-P-m;i.setViewport(0,w,p,m),i.setScissor(0,w,p,m),i.render(s,r)});return}i.render(s,r)}}}var SM=n=>`url(data:font/woff2;base64,@@${n}@@) format("woff2")`,Ss=(n,e,t="")=>`@font-face{font-family:${n};${t}font-display:block;src:${SM(e)}}`,bM=Ss("Titulo","UT")+Ss("TituloA","UR")+Ss("TituloB","UM")+Ss("TituloM","UN")+Ss("TituloI","UI")+Ss("TituloR","TITULO")+Ss("Texto","MS","font-weight:400;")+Ss("Texto","MR","font-weight:600;"),r2=typeof document>"u"?bM:([...document.querySelectorAll("style")].map(n=>n.textContent).join("").match(/@font-face\{[^}]*\}/g)||[]).filter(n=>/family:(Titulo|Texto)/.test(n)).join("");var Lp=()=>Promise.all(["40px Titulo","40px TituloA","40px TituloB","40px TituloM","40px TituloI","40px TituloR","400 40px Texto","600 40px Texto"].map(n=>document.fonts.load(n,"Aaé9’").catch(()=>0)));var Rn=(n,e="k")=>`<path class="t ${e}" pathLength="1" d="${n}"/>`,Rc=(n,e,t,i,s="mk")=>`<rect class="a ${s}" x="${n}" y="${e}" width="${t}" height="${i}"/>`,fi=(n,e,t,i="")=>`<text x="${n}" y="${e}" ${i}>${t}</text>`,ln=(n,e,t,i,s,r="k",a=4)=>{let o=n===t,l=a*.45;return Rn(o?`M${n-l} ${e}h${2*l}M${n-l} ${i}h${2*l}M${n} ${e}V${i}`:`M${n} ${e-l}v${2*l}M${t} ${e-l}v${2*l}M${n} ${e}H${t}`,r)+(s?fi(o?n+a*.7:(n+t)/2,o?(e+i)/2+a*.35:e-a*.7,s,o?"":'text-anchor="middle"'):"")},Dp=["M4896.32 107.79 4657.11 287.21C4651.55 291.38 4645.98 302.5 4645.98 309.46V619.6C4645.98 626.55 4651.55 629.33 4657.11 625.16L4896.32 445.75C4901.89 441.58 4907.45 430.45 4907.45 423.5V113.36C4907.45 106.41 4901.89 103.62 4896.32 107.79Z","M5103.55 52.95 4931.1 180.15C4925.54 184.26 4919.97 195.2 4919.97 202.04V569.98C4919.97 576.82 4925.54 579.55 4931.1 575.45L5103.55 448.25C5109.11 444.15 5114.67 433.2 5114.67 426.36V58.42C5114.67 51.59 5109.11 48.85 5103.55 52.95Z","M5377.53 286.22 5138.32 106.81C5132.76 102.64 5127.19 105.43 5127.19 112.37V422.52C5127.19 429.47 5132.76 440.6 5138.32 444.77L5377.53 624.18C5383.1 628.35 5388.66 625.57 5388.66 618.62V308.48C5388.66 301.52 5383.1 290.39 5377.53 286.22Z"],Np=n=>`<g style="stroke-width:calc(var(--s)*2.835)" transform="scale(.352778) translate(-4422.05 -28.35)">${Rn(n)}</g>`,TM=[14,76.67,139.33,224,286.67,349.33],Or={rub:["Rubrique","Utile Display Italic, 13 pt",[14,16.4,31,5],[20]],tit:["Titre","Utile Display, 36 pt",[14,23.6,58,12.4],[34]],sou:["Sous-titre","Utile Display, 17 / 19,5 pt",[14,38.4,41,13.4],[43.5,50.38]],sen:["Sous-titre anglais","Matter Italic, 11 / 13,5 pt",[14,56,33,9.4],[59.5,64.26]],leg:["Légende","Matter, 8,8 / 12,4 pt",[14,101,26,13],[104,108.37,112.75]],tdr:["Titre page droite","Utile Display, 26 / 28 pt",[371,24.4,35,20],[32,41.88]],ten:["Titre anglais","Matter Italic, 11 pt",[373.5,46,32.5,4.8],[49.5]],cit:["Citation","Utile Display, 17 / 20 pt",[359,121,47,14.4],[126,133.05]],cen:["Citation anglaise","Matter Italic, 9,5 / 13 pt",[383.5,137.8,22.5,9.2],[141,145.58]],ano:["Année","Utile Display, 24 pt",[14,212.2,17,7.8],[219]],mod:["Nom du modèle","Matter Bold, 8,8 pt",[34.5,215.6,27,4.6],[219]],txt:["Texte courant","Matter, 8,8 / 12,4 pt",[14,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],ten2:["Colonne anglaise","Matter Italic, 8,8 / 12,4 pt",[76.67,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],tps:["Ligne du temps","Utile Display 12 pt, Matter 8 pt",[14,253,182,7.2],[259]],fol:["Folio","Matter, 7 pt",[8,269.4,4,3.4],[272]],mas:["Masque en X","36,9°, pente 3:4",[79,91.3,0,0],[]]},Up=(n,e,t,i)=>{let[s,r,[a,o,l,c],u]=Or[n];if(t[2])return Rc(a,o,l,c)+Rn(u.map(p=>`M${a} ${p}H${a+l}`).join(""),"r")+Rn(`M${t[0]} ${o}V${t[1]+e*1.5}`)+`<circle class="a p" cx="${t[0]}" cy="${o}" r="${e*.16}"/>`+fi(t[0],t[1]-e*.12,s)+fi(t[0],t[1]+e*.98,r,'class="v"');let f=t[0]<a+l/2,h=f?a:a+l,d=u.length?o+c/2:o,g=f?t[0]+e*.5:t[0]-e*.5,v=f?Math.min(g+e*1.6,h):Math.max(g-e*1.6,h);return(l?Rc(a,o,l,c):"")+(i?"":Rn(u.map(p=>`M${a} ${p}H${a+l}`).join(""),"r"))+Rn(`M${h} ${d}L${v} ${t[1]}H${g}`)+`<circle class="a p" cx="${h}" cy="${d}" r="${e*.16}"/>`+fi(t[0],t[1]-e*.12,s,f?'text-anchor="end"':"")+fi(t[0],t[1]+e*.98,r,`class="v"${f?' text-anchor="end"':""}`)},Fp=n=>Rn("M0 0H420V280H0Z")+Rn("M210 -4V284","r")+ln(0,-n*2.6,420,-n*2.6,"420","k",n)+ln(0,-n*.9,210,-n*.9,"","r",n)+ln(210,-n*.9,420,-n*.9,"","r",n)+fi(105,280+n*1.5,"210",'text-anchor="middle"')+fi(315,280+n*1.5,"210",'text-anchor="middle"')+ln(420+n*1.2,0,420+n*1.2,280,"280","k",n),AM=n=>TM.map(e=>Rc(e,14,56,252)).join("")+Rn("M14 0V280M196 0V280M224 0V280M406 0V280")+Rn("M0 266H420M0 14H420","r")+ln(0,-n*.9,14,-n*.9,"14","k",n)+ln(14,280+n*1.9,70,280+n*1.9,"56","k",n)+ln(76.67,280+n*1.9,132.67,280+n*1.9,"56","k",n)+ln(139.33,280+n*1.9,195.33,280+n*1.9,"56","k",n)+ln(70,-n*.9,76.67,-n*.9,"6,7","k",n)+ln(196,-n*.9,224,-n*.9,"28","k",n)+ln(406,-n*.9,420,-n*.9,"14","k",n),wM=n=>Dp.map(Np).join("")+Rn("M53.06 134.7L230 2M247 2L369 93.5M79 88V-6M340.9 88V-6M171.22 32V22M175.64 60V22","r")+Rn("M53.06 134.7H76M65.06 134.7A12 12 0 0 0 62.66 127.5")+fi(58,134.7+n*1.25,"36,9°")+ln(171.22,24,175.64,24,"","k",n)+fi(171.22-n*.5,24+n*.35,"4,4",'text-anchor="end"')+ln(79,-n*.9,340.9,-n*.9,"262","k",n),EM=[{n:"Format",b:"420 × 280 mm",p:"Une double page. Chaque page mesure 210 × 280.",c:[innerWidth<innerHeight?224:212,138],l:474,h:338,g:Fp,t:2.7},{n:"Marges, colonnes, gouttières",b:"14 / 56 / 6,7 mm",p:"Trois colonnes par page. Le français et l’anglais avancent côte à côte.",c:[210,141],l:456,h:338,g:AM,t:3.1},{n:"Masque en X",b:"36,9°",p:"Une pente de 3 pour 4, celle du X de GRIDX. 4,4 mm entre les formes, coins arrondis.",c:[212,116],l:366,h:268,g:wM,t:3.4}],Ec=(n,e,t,i,s,r,a)=>({n,b:e,p:t,c:i,l:s,h:r,it:a,t:1.7+a.length*.62,g:o=>a.map(([l,...c])=>`<g class="i">${Up(l,o,c)}</g>`).join("")}),RM=[Ec("Page de gauche","13, 36, 17 et 11 pt","Quatre niveaux, un seul départ à 14 mm du bord. Le titre se lit en premier.",[40,44],176,112,[["rub",-6,18.9],["tit",-6,30.5],["sou",-6,45.1],["sen",-6,60.7]]),Ec("Page de droite","26, 17 et 11 pt","Alignée à droite, elle répond à la page de gauche en miroir.",[380,79],180,160,[["tdr",426,34.4],["ten",426,48.4],["cit",426,128.2],["cen",426,142.4]]),Ec("Les récits","8,8 / 12,4 pt","Les deux langues partagent les mêmes lignes de base.",[56,232],196,100,[["ano",-6,216.1],["mod",40,205,"v"],["txt",-6,235.6],["ten2",104,205,"v"]]),Ec("Repères","8,8, 12 et 7 pt","Les petits textes guident sans prendre la parole.",[72,190],250,200,[["leg",-7,107.5],["tps",-7,256.6],["fol",-7,271.1]])],CM=["rub","tit","sou","sen","leg","mas","ano","txt","tps","fol"],PM=["tdr","ten","cit","cen","mod","ten2"],IM=["rub","tit","sou","sen","leg","tdr","ten","cit","cen","ano","mod","txt","ten2","tps","fol"].map(n=>{let[e,t,[i,s,r,a],o]=Or[n],l=Math.max(58,r*1.35),c=t.lastIndexOf(", ");return{n:e,b:n==="tps"?"12 et 8 pt":t.slice(c>0&&!/^\d/.test(t.slice(c+2))?0:t.search(/\d/)),p:n==="tps"?"Utile Display et Matter":t.slice(0,t.search(/, \d/)),c:[Math.min(420-l/2+8,Math.max(l/2-8,i+r/2)),s+a/2],l,h:10,t:1.55,g:u=>Rc(i,s,r,a)+Rn(o.map(f=>`M${i} ${f+.35}H${i+r}`).join(""),"r")}});function Op(n,e,t){let i=R=>document.querySelector(R),s=t/e<1,r=i("#plan"),a=i("#fios"),o=n.w/420,l=i("#pagina"),c=1.5;r.style.width=n.w*c+"px",r.style.height=n.h*c+"px";let u=s?{x:t/2,y:e*.36,w:t*.94,h:e*.5}:{x:t*.635,y:e*.5,w:t*.62,h:e*.86},f=s?13:Math.max(14,Math.min(17,t*.0104)),h=s?t*.74/420:Math.min(t*.56/420,e*.68/280),d=12.5/h,g=(R,z)=>{let H=d*3.1,q=R.map(te=>{let[,,[,F,,K]]=Or[te];return F+K/2}).slice();for(let te=1;te<q.length;te++)q[te]=Math.max(q[te],q[te-1]+H);let Y=q.at(-1)-282;if(Y>0){q[q.length-1]-=Y;for(let te=q.length-2;te>=0;te--)q[te]=Math.min(q[te],q[te+1]-H)}return R.map((te,F)=>`<g class="i">${Up(te,d,[z<0?-d*1.6:420+d*1.6,q[F]],1)}</g>`).join("")},v={mod:[310,215.6,32,4.6],ten2:[349.33,222.8,56,17]},p=()=>{let R={};for(let H in v)R[H]=Or[H][2],Or[H][2]=v[H];let z=g(PM,1);for(let H in R)Or[H][2]=R[H];return z},m={n:"Anatomie d’une double page",b:"08–09",p:"",c:[210,140],l:420,h:280,z:h,vx:t/2,vy:s?u.y:e*.52,t:s?2.6:4.4,fim:1,g:()=>s?Fp(13/h):Rn("M0 0H420V280H0Z")+Dp.map(Np).join("")+g(CM,-1)+p()+ln(0,-d*1.3,210,-d*1.3,"210","k",d)+ln(210,-d*1.3,420,-d*1.3,"210","k",d)+ln(14,280+d*1.1,70,280+d*1.1,"","k",d)+fi(42,280+d*2.4,"56",'text-anchor="middle"')+ln(196,280+d*1.1,224,280+d*1.1,"","k",d)+fi(210,280+d*2.4,"14 + 14",'text-anchor="middle"')+""},M=[...EM,...s?IM:RM,m],S=M.map(R=>({x:R.c[0],y:R.c[1],z:R.z||Math.min(u.w/(s&&R.n==="Format"?500:R.l),u.h/R.h,o*4),vx:R.vx||u.x,vy:R.vy||u.y}));a.setAttribute("viewBox","0 0 420 280"),a.innerHTML=M.map((R,z)=>{let H=(R.fim?12.5:f)/S[z].z;return`<g style="--f:${H}px;--s:${(s?.7:R.fim?.9:1.15)/S[z].z}" class="ps">${R.g(H)}</g>`}).join(""),a.querySelectorAll(".ps").forEach(R=>R.querySelectorAll("text").forEach(z=>{z.style.fontSize=R.style.getPropertyValue("--f")}));let y=i("#ns");y.innerHTML=M.map(R=>`<div class="n"><div><h2>${R.n}</h2></div><div><b>${R.b}</b></div><div>${R.p?`<p>${R.p}</p>`:"<i></i>"}</div></div>`).join("");let A={x:210,y:140,z:o,vx:n.x+n.w/2,vy:n.y+n.h/2,cinza:0,cx:0,cy:0},T=[...a.querySelectorAll(".ps")],x=[...y.children],_="power3.inOut",P=gsap.timeline({paused:true,defaults:{ease:_}});T.forEach(R=>{gsap.set(R,{opacity:0}),gsap.set(R.querySelectorAll(".t"),{attr:{"stroke-dasharray":1,"stroke-dashoffset":1}}),gsap.set(R.querySelectorAll(".a,text"),{opacity:0})}),x.forEach(R=>gsap.set([...R.children].map(z=>z.firstChild),{yPercent:112})),gsap.set(x,{visibility:"hidden"});let w=.1,D=[],O=(R,z,H=.7)=>{let L=R.querySelectorAll(".t"),q=R.querySelectorAll(".a,text");L.length&&P.to(L,{attr:{"stroke-dashoffset":0},duration:H,stagger:{amount:.2}},z),q.length&&P.to(q,{opacity:1,duration:.5,stagger:{amount:.18},ease:"sine.inOut"},z+H*.45)};M.forEach((R,z)=>{let H=T[z],L=[...x[z].children].map(F=>F.firstChild),q=.95,Y=H.querySelectorAll(".i"),te=z===M.length-1;P.to(A,{...S[z],cx:s||te?0:1,cy:te?0:1,duration:q},w).set(H,{opacity:1},w+.2),R.n==="Marges, colonnes, gouttières"&&P.to(A,{cinza:1,duration:.8,ease:"sine.inOut"},w),R.n==="Masque en X"&&P.to(A,{cinza:0,duration:.8,ease:"sine.inOut"},w),Y.length?([...H.children].filter(F=>!F.classList.contains("i")).forEach(F=>{let K=F.matches(".t")?[F]:F.querySelectorAll(".t"),ue=F.matches(".a,text")?[F]:F.querySelectorAll(".a,text");K.length&&P.to(K,{attr:{"stroke-dashoffset":0},duration:.9},w+.4),ue.length&&P.to(ue,{opacity:1,duration:.6,ease:"sine.inOut"},w+.9)}),Y.forEach((F,K)=>O(F,w+(te?.55+K*.08:.6+K*.62)))):O(H,w+.35,.85),te&&!s||(P.set(x[z],{visibility:"inherit"},w+.25),L.forEach((F,K)=>P.to(F,{yPercent:0,duration:.7},w+.28+K*.08))),D.push(w+R.t*.82),w+=R.t,te||P.to(L,{yPercent:-112,duration:.5,stagger:.03},w-.22).to(H,{opacity:0,duration:.35,ease:"sine.inOut"},w-.2).set(x[z],{visibility:"hidden"},w+.35)});let I="",U,B=-1,G=()=>{let R=A.z/o/c,z=`translate(${A.vx-A.x*A.z}px,${A.vy-A.y*A.z}px) scale(${R})`;z!==I&&(I=z,r.style.willChange="transform",clearTimeout(U),U=setTimeout(()=>{r.style.willChange="auto"},180)),r.style.transform=z;let H=A.vx-A.x*A.z,L=A.vy-A.y*A.z,q=((A.cx?t*.285*A.cx:-t)-H)/R,Y=((A.cy?(s?70:96)*A.cy:-e)-L)/R;r.style.clipPath=`inset(${Y}px -9999px ${s&&A.cy?n.h*c-(e*.635-L)/R:-9999}px ${q}px)`;let te=+A.cinza.toFixed(3);te!==B&&(B=te,l.style.filter=te?`grayscale(${te}) contrast(${1-te*.14}) brightness(${1+te*.04})`:"none")};return P.eventCallback("onUpdate",G),G(),P.set({},{},w),{tl:P,pinta:G,volta:R=>{gsap.to(A,{x:210,y:140,z:o,vx:R.x+R.w/2,vy:R.y+R.h/2,duration:.95,ease:_,onUpdate:G})},fim:w,pts:D}}var Wp={14:{name:"14-inch",w:31.26,d:22.12,h:1.55,baseH:1.09,lidH:.46,lidD:21.4,screenW:30.24,screenH:19.64,chin:1.26,topBezel:.5,notchW:3.2,notchH:.87,padW:12.9,padD:8.1,padFront:.75,padGap:.45,r:1.05,bevel:.13,px:"3024 × 1964",diag:"14.2″",ppi:254,weight:"1.55 kg"},16:{name:"16-inch",w:35.57,d:24.81,h:1.68,baseH:1.18,lidH:.5,lidD:24.05,screenW:34.56,screenH:22.34,chin:1.3,topBezel:.41,notchW:3.2,notchH:.87,padW:16,padD:9.9,padFront:.9,padGap:.55,r:1.15,bevel:.14,px:"3456 × 2234",diag:"16.2″",ppi:254,weight:"2.14 kg"}},qp={black:{label:"Space Black",body:2829105,rough:.52,pad:2829106,edge:3816003,etch:"#5c5c60"},silver:{label:"Silver",body:12369605,rough:.34,pad:11974847,edge:14474979,etch:"#8b8d92"}},eo=1.9,to=.28,zr=1.9,LM=1.9,Eh=.13,DM=.1,Ic="#e4e4e7";function kr(n,e,t){t=Math.min(t,n/2,e/2);let i=-n/2,s=-e/2,r=new Ri;return r.moveTo(i+t,s),r.lineTo(i+n-t,s),r.absarc(i+n-t,s+t,t,-Math.PI/2,0,false),r.lineTo(i+n,s+e-t),r.absarc(i+n-t,s+e-t,t,0,Math.PI/2,false),r.lineTo(i+t,s+e),r.absarc(i+t,s+e-t,t,Math.PI/2,Math.PI,false),r.lineTo(i,s+t),r.absarc(i+t,s+t,t,Math.PI,Math.PI*1.5,false),r}function Bp(n,e,t,i=0,s=0){t=Math.min(t,n/2,e/2);let r=i-n/2,a=s-e/2,o=new zs;return o.moveTo(r+t,a),o.lineTo(r+n-t,a),o.absarc(r+n-t,a+t,t,-Math.PI/2,0,false),o.lineTo(r+n,a+e-t),o.absarc(r+n-t,a+e-t,t,0,Math.PI/2,false),o.lineTo(r+t,a+e),o.absarc(r+t,a+e-t,t,Math.PI/2,Math.PI,false),o.lineTo(r,a+t),o.absarc(r+t,a+t,t,Math.PI,Math.PI*1.5,false),o.closePath(),o}function Br(n,e,t,i,s=.1,r=4,a=30){let o=Math.max(.002,t-s*2),l=new ds(kr(n,e,i),{depth:o,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a,steps:1});return l.rotateX(-Math.PI/2),l.translate(0,-o/2,0),l}function NM(n,e,t,i,s=16,r=128){let a=kr(n,e,t).getSpacedPoints(r),o=r,l=[0,i,0],c=[];for(let f=1;f<=s;f++){let h=f/s,d=i*(1-h*h);for(let g=0;g<o;g++)l.push(a[g].x*h,d,-a[g].y*h)}for(let f=0;f<o;f++)c.push(0,1+(f+1)%o,1+f);for(let f=1;f<s;f++){let h=1+(f-1)*o,d=1+f*o;for(let g=0;g<o;g++){let v=(g+1)%o;c.push(h+g,h+v,d+g,h+v,d+v,d+g)}}let u=new rn;return u.setAttribute("position",new Dt(l,3)),u.setIndex(c),u.computeVertexNormals(),u}var Rh=(n,e,t,i=26)=>{let s=new Ci(kr(n,e,t),i);return s.rotateX(-Math.PI/2),s},Cc=(n,e,t,i=26)=>{let s=new Ci(kr(n,e,t),i);return s.rotateX(Math.PI/2),s},zp=(n,e,t,i)=>{let s=new Ci(kr(n,e,t),16);return s.rotateY(i*Math.PI/2),s};var Ch=(n,e)=>{let t=new Wt(n,e);return t.rotateX(Math.PI/2),t},kp=(n,e)=>{let t=new Wt(n,e);return t.rotateX(-Math.PI/2),t},UM=(n,e)=>{let t=new Wt(n,e);return t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t},Hr=(n,e)=>{let t=document.createElement("canvas");return t.width=Math.max(2,Math.round(n)),t.height=Math.max(2,Math.round(e)),t.getContext("2d")};function Vr(n,{srgb:e=true,aniso:t=8}={}){let i=new Zn(n);return e&&(i.colorSpace=Ft),i.anisotropy=t,i.needsUpdate=true,i}function zi(n,e,t,i,s,r){if(r=Math.min(r,i/2,s/2),n.beginPath(),n.roundRect){n.roundRect(e,t,i,s,r);return}n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}var bs=(n,e=500)=>`${e} ${n}px "SF Pro Display","SF Pro Text",-apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif`,FM="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z";function OM(n,e,t,i,s){let r=i/1e3;n.save(),n.translate(e-814*r/2,t-i/2),n.scale(r,r),n.fillStyle=s,n.fill(new Path2D(FM)),n.restore()}function Xp(){let t=Hr(1024,512),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#1b1e24"),i.addColorStop(.17,"#2b2f37"),i.addColorStop(.31,"#59606d"),i.addColorStop(.46,"#3b404a"),i.addColorStop(.5,"#23262c"),i.addColorStop(.58,"#101115"),i.addColorStop(1,"#08080a"),t.fillStyle=i,t.fillRect(0,0,1024,512);let s=(a,o,l,c,u,f)=>{t.save(),t.filter=`blur(${f}px)`,t.fillStyle=`rgb(${u},${u},${u})`,zi(t,a-l/2,o-c/2,l,c,c*.35),t.fill(),t.restore()};s(1024*.2,512*.27,1024*.22,512*.17,255,22),s(1024*.66,512*.3,1024*.17,512*.13,205,20),s(1024*.92,512*.36,1024*.1,512*.09,165,16),s(1024*.45,512*.505,1024*.6,512*.035,150,10);let r=Vr(t.canvas);return r.mapping=Xs,r}function BM(n,e,t,i){let r=Hr(e*260,t*260),a=r.canvas.width,o=r.canvas.height,l=o*.075;return r.textAlign="center",r.textBaseline="middle",r.font=bs(o*.46,500),r.fillStyle=i,"letterSpacing"in r&&(r.letterSpacing=`${l}px`),r.fillText(n,a/2+l/2,o*.5),Vr(r.canvas)}function zM(n=512){let e=Hr(n,n);return OM(e,n/2,n/2,n*.94,"#ffffff"),Vr(e.canvas)}function Hp(n,e){let r=Hr(n*230,e*230),a=r.canvas.width,o=r.canvas.height;r.fillStyle="#000",r.fillRect(0,0,a,o),r.save(),zi(r,.5,.5,a-1,o-1,.26*230),r.clip(),r.fillStyle="#fff";let l=23.23*.866,c=Math.floor((a-6.44*2)/23.23),u=Math.floor((o-6.44*2)/l),f=(a-c*23.23)/2+23.23/2,h=(o-u*l)/2+l/2;for(let d=0;d<=u;d++){let g=h+d*l;if(!(g<6.44||g>o-6.44))for(let v=0;v<=c;v++){let p=f+v*23.23+d%2*23.23*.5;p<6.44||p>a-6.44||(r.beginPath(),r.arc(p,g,6.44,0,Math.PI*2),r.fill())}}return r.restore(),Vr(r.canvas,{srgb:false,aniso:16})}var Pc=null;function kM(){if(Pc)return Pc;let n=256,e=Hr(n,n),t=n/2,i=(o,l)=>{e.fillStyle=l,e.beginPath(),e.arc(t,t,o,0,7),e.fill()},s=e.createRadialGradient(t,t,n*.22,t,t,n*.5);s.addColorStop(0,"rgba(20,22,28,0.95)"),s.addColorStop(1,"rgba(20,22,28,0)"),i(n*.5,s),i(n*.34,"#0b0d12"),e.strokeStyle="rgba(125,138,160,0.28)",e.lineWidth=n*.013,e.beginPath(),e.arc(t,t,n*.332,0,7),e.stroke(),s=e.createRadialGradient(t-n*.07,t-n*.07,n*.02,t,t,n*.27),s.addColorStop(0,"#22314a"),s.addColorStop(.55,"#0a1119"),s.addColorStop(1,"#05070b"),i(n*.27,s),i(n*.125,"#020305");let r=t-n*.1,a=t-n*.115;return s=e.createRadialGradient(r,a,0,r,a,n*.1),s.addColorStop(0,"rgba(195,220,255,0.55)"),s.addColorStop(1,"rgba(195,220,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(r,a,n*.1,0,7),e.fill(),Pc=Vr(e.canvas,{aniso:16}),Pc}function Vp(n,e,t,i,s){n.save(),n.translate(t,i),n.strokeStyle=Ic,n.fillStyle=Ic,n.lineWidth=Math.max(1.1,s*.085),n.lineCap="round",n.lineJoin="round";let r=()=>{n.beginPath(),n.moveTo(-s*.42,-s*.13),n.lineTo(-s*.22,-s*.13),n.lineTo(-s*.02,-s*.34),n.lineTo(-s*.02,s*.34),n.lineTo(-s*.22,s*.13),n.lineTo(-s*.42,s*.13),n.closePath(),n.fill()};switch(e){case"bright-lo":case"bright-hi":{let a=e==="bright-hi";n.beginPath(),n.arc(0,0,s*(a?.21:.16),0,7),n.fill();let o=a?.31:.26,l=a?.2:.13;for(let c=0;c<8;c++){let u=c*Math.PI/4;n.beginPath(),n.moveTo(Math.cos(u)*s*o,Math.sin(u)*s*o),n.lineTo(Math.cos(u)*s*(o+l),Math.sin(u)*s*(o+l)),n.stroke()}break}case"mission":{n.lineWidth=s*.075,zi(n,-s*.44,-s*.32,s*.88,s*.64,s*.1),n.stroke(),zi(n,-s*.3,-s*.18,s*.24,s*.16,s*.04),n.fill(),zi(n,s*.06,-s*.18,s*.24,s*.16,s*.04),n.fill(),zi(n,-s*.12,s*.04,s*.24,s*.16,s*.04),n.fill();break}case"search":{n.lineWidth=s*.1,n.beginPath(),n.arc(-s*.06,-s*.06,s*.28,0,7),n.stroke(),n.beginPath(),n.moveTo(s*.15,s*.15),n.lineTo(s*.4,s*.4),n.stroke();break}case"mic":{zi(n,-s*.13,-s*.44,s*.26,s*.5,s*.13),n.fill(),n.lineWidth=s*.085,n.beginPath(),n.arc(0,-s*.06,s*.28,0,Math.PI),n.stroke(),n.beginPath(),n.moveTo(0,s*.22),n.lineTo(0,s*.42),n.stroke();break}case"moon":{let a=s*.42;n.beginPath(),n.arc(0,0,a,Math.PI*.32,Math.PI*1.68,false),n.quadraticCurveTo(a*.3,0,Math.cos(Math.PI*.32)*a,Math.sin(Math.PI*.32)*a),n.closePath(),n.fill();break}case"prev":case"next":{let a=e==="next"?1:-1;for(let o=0;o<2;o++){let l=(-.42+o*.42)*s*a;n.beginPath(),n.moveTo(l,-s*.32),n.lineTo(l+.4*s*a,0),n.lineTo(l,s*.32),n.closePath(),n.fill()}break}case"play":{n.beginPath(),n.moveTo(-s*.44,-s*.32),n.lineTo(-s*.06,0),n.lineTo(-s*.44,s*.32),n.closePath(),n.fill(),zi(n,s*.1,-s*.32,s*.12,s*.64,s*.05),n.fill(),zi(n,s*.32,-s*.32,s*.12,s*.64,s*.05),n.fill();break}case"mute":{r(),n.lineWidth=s*.09,n.beginPath(),n.moveTo(s*.14,-s*.18),n.lineTo(s*.44,s*.18),n.stroke(),n.beginPath(),n.moveTo(s*.44,-s*.18),n.lineTo(s*.14,s*.18),n.stroke();break}case"vol-":case"vol+":{r(),n.lineWidth=s*.085;let a=e==="vol+"?3:1;for(let o=1;o<=a;o++)n.beginPath(),n.arc(-s*.02,0,s*(.1+o*.13),-Math.PI*.36,Math.PI*.36),n.stroke();break}case"touchid":{n.lineWidth=s*.085,zi(n,-s*.4,-s*.4,s*.8,s*.8,s*.24),n.stroke(),n.lineWidth=s*.075;for(let a=1;a<=3;a++)n.beginPath(),n.arc(0,s*.1,s*a*.11,Math.PI*1.12,Math.PI*1.88),n.stroke();break}case"globe":{n.lineWidth=s*.075,n.beginPath(),n.arc(0,0,s*.38,0,7),n.stroke(),n.beginPath(),n.ellipse(0,0,s*.17,s*.38,0,0,7),n.stroke(),n.beginPath(),n.moveTo(-s*.36,-s*.13),n.lineTo(s*.36,-s*.13),n.stroke(),n.beginPath(),n.moveTo(-s*.36,s*.13),n.lineTo(s*.36,s*.13),n.stroke();break}}n.restore()}var Ct=(n,e=1)=>({t:"letter",label:n,u:e}),Xt=(n,e,t=1)=>({t:"dual",top:n,bot:e,u:t}),Gp=(n,e=1,t="c")=>({t:"word",word:n,u:e,al:t}),pi=(n,e,t,i,s=null)=>({t:"mod",sym:n,word:e,u:t,al:i,icon:s}),Lc=(n,e=1)=>({t:"glyph",glyph:n,u:e}),Qn=(n,e,t=.975)=>({t:"fn",icon:n,fn:e,u:t}),HM=[{h:LM,keys:[Gp("esc",1.45,"l"),Qn("bright-lo","F1"),Qn("bright-hi","F2"),Qn("mission","F3"),Qn("search","F4"),Qn("mic","F5"),Qn("moon","F6"),Qn("prev","F7"),Qn("play","F8"),Qn("next","F9"),Qn("mute","F10"),Qn("vol-","F11"),Qn("vol+","F12"),{t:"touchid",u:1.35}]},{h:zr,keys:[Xt("~","`"),Xt("!","1"),Xt("@","2"),Xt("#","3"),Xt("$","4"),Xt("%","5"),Xt("^","6"),Xt("&","7"),Xt("*","8"),Xt("(","9"),Xt(")","0"),Xt("_","-"),Xt("+","="),Gp("delete",1.5,"r")]},{h:zr,keys:[pi("⇥","tab",1.5,"l"),Ct("Q"),Ct("W"),Ct("E"),Ct("R"),Ct("T"),Ct("Y"),Ct("U"),Ct("I"),Ct("O"),Ct("P"),Xt("{","["),Xt("}","]"),Xt("|","\\")]},{h:zr,keys:[pi("⇪","caps lock",1.75,"l"),Ct("A"),Ct("S"),Ct("D"),Ct("F"),Ct("G"),Ct("H"),Ct("J"),Ct("K"),Ct("L"),Xt(":",";"),Xt('"',"'"),pi("↩","return",1.75,"r")]},{h:zr,keys:[pi("⇧","shift",2.25,"l"),Ct("Z"),Ct("X"),Ct("C"),Ct("V"),Ct("B"),Ct("N"),Ct("M"),Xt("<",","),Xt(">","."),Xt("?","/"),pi("⇧","shift",2.25,"r")]},{h:zr,keys:[pi(null,"fn",1,"l","globe"),pi("^","control",1,"l"),pi("⌥","option",1,"l"),pi("⌘","command",1.25,"l"),{t:"blank",u:5},pi("⌘","command",1.25,"r"),pi("⌥","option",1,"r"),Lc("◀"),{t:"arrows",u:1},Lc("▶")]}],Ph=new Map;function VM(n,e,t){let i=JSON.stringify([n.t,n.label,n.top,n.bot,n.word,n.sym,n.icon,n.fn,n.glyph,n.al,e.toFixed(2),t.toFixed(2)]);if(Ph.has(i))return Ph.get(i);let s=96,r=Hr(e*s,t*s),a=r.canvas.width,o=r.canvas.height;r.fillStyle=Ic,r.strokeStyle=Ic,r.textBaseline="middle";let l=a*.1+3,c=a-a*.1-3;switch(n.t){case"letter":r.textAlign="center",r.font=bs(o*.3,500),r.fillText(n.label,a/2,o*.53);break;case"dual":r.textAlign="center",r.font=bs(o*.235,500),r.fillText(n.top,a/2,o*.335),r.fillText(n.bot,a/2,o*.695);break;case"word":r.font=bs(o*(n.word.length>4?.185:.205),500),n.al==="l"?(r.textAlign="left",r.fillText(n.word,l,o*.72)):n.al==="r"?(r.textAlign="right",r.fillText(n.word,c,o*.72)):(r.textAlign="center",r.fillText(n.word,a/2,o*.52));break;case"mod":{let f=n.al==="l";r.textAlign=f?"left":"right";let h=f?l:c;n.icon?Vp(r,n.icon,f?l+o*.11:c-o*.11,o*.36,o*.24):n.sym&&(r.font=bs(o*.225,400),r.fillText(n.sym,h,o*.36)),r.font=bs(o*(n.word.length>6?.155:.18),500),r.fillText(n.word,h,o*.73);break}case"glyph":r.textAlign="center",r.font=bs(o*.26,400),r.fillText(n.glyph,a/2,o*.55);break;case"fn":r.textAlign="center",r.font=bs(o*.155,500),r.fillText(n.fn,a/2,o*.235),Vp(r,n.icon,a/2,o*.615,o*.3);break;case"touchid":r.strokeStyle="rgba(255,255,255,0.16)",r.lineWidth=Math.max(1,o*.018),r.beginPath(),r.arc(a/2,o*.52,o*.24,0,Math.PI*2),r.stroke();break;default:break}let u=Vr(r.canvas,{aniso:16});return Ph.set(i,u),u}var Ih={screenTex:null,logoTex:null};function Yp(n,e){let t=new zt,i={},s=ae=>new an({color:ae,metalness:.58,roughness:e.rough,envMapIntensity:1.15,clearcoat:.12,clearcoatRoughness:.45,reflectivity:.6});i.body=s(e.body),i.edge=new an({color:e.edge,metalness:.9,roughness:.2,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.05});let r=[i.body,i.edge];i.dark=new yt({color:789518,metalness:.35,roughness:.62}),i.void=new yt({color:328966,metalness:.2,roughness:.85}),i.bezel=new Fn({color:460553,toneMapped:false}),i.key=new an({color:855312,metalness:.02,roughness:.7,clearcoat:.06,clearcoatRoughness:.6,envMapIntensity:.5}),i.pad=new an({color:e.pad,metalness:.35,roughness:.15,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.35,reflectivity:.6}),i.rubber=new yt({color:1315862,metalness:0,roughness:.92}),i.trim=new an({color:1250070,metalness:.3,roughness:.62,envMapIntensity:.55,clearcoat:.35,clearcoatRoughness:.4});let a=n.baseH,o=6*zr,l=n.d/2-n.padFront-n.padD/2,c=14.5*eo+.55,u=o+.45,f=l-n.padD/2-n.padGap-u/2,h=f-o/2,d=n.padW+.09,g=n.padD+.09,v=a-DM,p=kr(n.w,n.d,n.r);p.holes.push(Bp(c,u,.34,0,-f)),p.holes.push(Bp(d,g,.58,0,-l));let m=n.baseH-n.bevel*2,M=new ds(p,{depth:m,bevelEnabled:true,bevelSize:n.bevel,bevelThickness:n.bevel,bevelSegments:4,curveSegments:30,steps:1});M.rotateX(-Math.PI/2),M.translate(0,-m/2,0);let S=new De(M,r);S.position.y=n.baseH/2,S.castShadow=true,S.receiveShadow=true,t.add(S);let y=new De(Rh(c+.25,u+.25,.4),i.dark);y.position.set(0,v,f),y.receiveShadow=true,t.add(y);let A=new De(Rh(d+.25,g+.25,.6),i.void);A.position.set(0,a-.13,l),t.add(A);for(let[ae,j,Q,me]of[[c+.25,u+.25,.4,f],[d+.25,g+.25,.6,l]]){let Te=new De(Cc(ae,j,Q),i.body);Te.position.set(0,n.bevel+.02,me),t.add(Te)}let T=.3,x=-.01,_=new De(Br(n.w-.03,n.d-.03,T,n.r-.015,.075,4,30),r);_.position.y=x+T/2,_.castShadow=true,t.add(_);let P=new De(NM(n.w-.21,n.d-.21,n.r-.1,-.055),new an({color:e.body,metalness:.58,roughness:e.rough+.04,envMapIntensity:.7,side:Qt}));P.position.y=x-.004,t.add(P);let w=Br(1.25,1.25,.16,.625,.055,4,36);for(let ae of[-1,1])for(let j of[-1,1]){let Q=new De(w.clone(),i.rubber);Q.position.set(ae*(n.w/2-2.2),x-.08,j*(n.d/2-1.7)),t.add(Q)}let D=new Map,O=(ae,j)=>{let Q=ae.toFixed(3)+"x"+j.toFixed(3);return D.has(Q)||D.set(Q,Br(ae,j,Eh,.16,.035,3,12)),D.get(Q)},I=(ae,j,Q,me,Te)=>{let N=new De(O(me,Te),i.key);if(N.position.set(j,v+.008+Eh/2,Q),t.add(N),ae.t==="blank")return;let ee=new De(kp(me,Te),new yt({map:VM(ae,me,Te),transparent:true,roughness:.85,metalness:0,depthWrite:false,opacity:.95}));ee.position.set(j,v+.008+Eh+.004,Q),t.add(ee)},U=h;for(let ae of HM){let j=ae.h-to,Q=U+ae.h/2,me=-(14.5*eo)/2;for(let Te of ae.keys){let N=Te.u*eo-to,ee=me+Te.u*eo/2;if(Te.t==="arrows"){let ce=(j-to)/2;I(Lc("▲"),ee,Q-(ce+to)/2,N,ce),I(Lc("▼"),ee,Q+(ce+to)/2,N,ce)}else I(Te,ee,Q,N,j);me+=Te.u*eo}U+=ae.h}let B=new De(Rh(n.padW,n.padD,.55),i.pad);B.position.set(0,a-.012,l),t.add(B);let G=1.18,R=u-.5,z=c/2+(n.w/2-n.bevel-c/2)/2,H=Hp(G,R),L=new yt({color:526346,alphaMap:H,transparent:true,roughness:.95,metalness:0,envMapIntensity:.25,depthWrite:false});for(let ae of[-1,1]){let j=new De(kp(G,R),L);j.position.set(ae*z,a+.004,f),t.add(j)}let q=new yt({color:0,metalness:0,roughness:1,envMapIntensity:0}),Y=new yt({color:e.body,metalness:.25,roughness:.3,envMapIntensity:1.8}),te=a*.5,F=(ae,j,Q,me,Te)=>{let N=new De(zp(Q+.09,me+.09,Te+.045,ae),Y);N.position.set(ae*(n.w/2+.004),te,j),t.add(N);let ee=new De(zp(Q,me,Te,ae),q);ee.position.set(ae*(n.w/2+.008),te,j),t.add(ee)},K=n.w/31.26;F(-1,-6.6*K,.92,.34,.16),F(-1,-4.3*K,.94,.3,.14),F(-1,-2.1*K,.94,.3,.14),F(-1,3.9*K,.44,.44,.22),F(1,-5.9*K,2.7,.3,.13),F(1,-3.1*K,1.62,.5,.16),F(1,-.6*K,.94,.3,.14);let ue=.53,_e=.623,se=new va(ue,ue,n.w*.235,48,1,true,Math.PI-_e,_e*2);se.rotateZ(Math.PI/2);let de=new De(se,new an({color:e.edge,metalness:.9,roughness:.24,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.06,side:Nt}));de.position.set(0,a-.47,n.d/2-.1+ue),t.add(de);let we=n.d/2-n.lidD,he=new zt;he.position.set(0,a,we),t.add(he);let Le=n.bevel*.55,He=new De(Br(n.w,n.lidD,n.lidH,n.r,Le,4,30),r);He.position.set(0,n.lidH/2,n.lidD/2),He.castShadow=true,He.receiveShadow=true,he.add(He);let ne=new De(Cc(n.w-.22,n.lidD-.22,n.r-.11),i.bezel);ne.position.set(0,-.008,n.lidD/2),he.add(ne);let oe=n.chin+n.screenH/2;i.screen=new Fn({color:394759,toneMapped:false}),i.screenOff=new an({color:526604,metalness:.2,roughness:.09,clearcoat:1,envMapIntensity:1.4});let re=new De(Ch(n.screenW,n.screenH),i.screen);re.position.set(0,-.022,oe),he.add(re),i._screenMesh=re;let ve=new De(Cc(n.w-.22,n.lidD-.22,n.r-.11),new an({color:16777215,metalness:0,roughness:.045,transparent:true,opacity:.055,envMapIntensity:1.9,depthWrite:false}));ve.position.set(0,-.052,n.lidD/2),he.add(ve);let pe=n.topBezel*.88,Be=n.notchH+pe,Ee=new De(Cc(n.notchW,Be,.16),i.bezel);Ee.position.set(0,-.034,n.chin+n.screenH-n.notchH/2+pe/2),he.add(Ee);let qe=new De(Ch(.52,.52),new Fn({map:kM(),transparent:true,depthWrite:false,toneMapped:false}));qe.position.set(0,-.042,n.chin+n.screenH-n.notchH*.5),he.add(qe);let Ye=n.w*.09,et=Ye*.19,k=new De(Ch(Ye,et),new Fn({map:BM("MacBook Pro",Ye,et,e.etch),transparent:true,depthWrite:false,toneMapped:false}));k.position.set(0,-.03,n.chin*.5),he.add(k),Ih.logoTex||(Ih.logoTex=zM());let At=n.w*.108,Ke=new De(UM(At*.814,At),new an({map:Ih.logoTex,transparent:true,depthWrite:false,color:789519,metalness:1,roughness:.05,envMapIntensity:.85,clearcoat:1,clearcoatRoughness:.02}));Ke.position.set(0,n.lidH+.004,n.lidD/2),he.add(Ke);let pt=new Vs(10339583,55,34,2);pt.position.set(0,-3.2,oe),he.add(pt),i._spill=pt;let ge=we+n.d/2,_t=(we-n.d/2)/2+.03,ze=n.w-2*n.r,Ve=3.2,C=a+n.lidH/2,b=new De(Br(ze-Ve*2,ge,n.lidH,.16,.05,3,16),i.trim);b.position.set(0,C,_t),b.castShadow=true,t.add(b);for(let ae of[-1,1]){let j=new De(Br(Ve,ge,n.lidH,.2,.06,3,16),r);j.position.set(ae*(ze-Ve)/2,C,_t),j.castShadow=true,t.add(j)}let X=5.4,le=.19,ie=Hp(X,le),ye=new yt({color:0,alphaMap:ie,transparent:true,roughness:1,metalness:0,envMapIntensity:0,depthWrite:false});for(let ae of[-1,1]){let j=new De(new Wt(X,le).rotateY(Math.PI),ye);j.position.set(ae*7.7,C,_t-ge/2-.004),t.add(j)}return t.userData={mats:i,lid:he,sp:n},t}var GM=n=>Math.max(0,Math.min(1,n)),Lh=(n,e,t)=>n+(e-n)*t;var qt=Wp[14],h2=qt.d/2-qt.lidD,no=qt.screenW/qt.screenH,Zp=qt.notchH/qt.screenW,Jp=(n,e,t)=>{let i=n/qt.screenW,s=.52*i*(1-t),r=qt.notchW*i/2,a=qt.notchH*i*(1-t),o=Math.min(.17*i,a/2.01),l=Math.min(.1*i,a/2.01),c=n/2;return t>=1?"none":`path("M0 ${s}Q0 0 ${s} 0H${c-r-l}Q${c-r} 0 ${c-r} ${l}V${a-o}Q${c-r} ${a} ${c-r+o} ${a}H${c+r-o}Q${c+r} ${a} ${c+r} ${a-o}V${l}Q${c+r} 0 ${c+r+l} 0H${n-s}Q${n} 0 ${n} ${s}V${e}H0Z")`};function Kp(n){let e=new Oi({canvas:n,antialias:true,alpha:true});e.toneMapping=La,e.toneMappingExposure=1.25,e.shadowMap.enabled=true,e.shadowMap.type=Pl;let t=new Un,i=new Kn(e),s=Xp();t.environment=i.fromEquirectangular(s).texture,s.dispose(),i.dispose();let r=(I,U,B,G,R)=>{let z=new Jn(I,U);return z.position.set(B,G,R),t.add(z),z},a=r(16777215,3,16,30,18);r(12571903,.95,-30,3.5,8),r(16777215,.55,30,3,-3),r(16777215,2,-6,9,-26),r(16777215,.42,6,6,30),a.castShadow=true,a.shadow.mapSize.set(Hn(1024),Hn(1024)),Object.assign(a.shadow.camera,{near:1,far:140,left:-32,right:32,top:32,bottom:-32}),a.shadow.bias=-6e-4,a.shadow.normalBias=.02;let o=Yp(qt,{...qp.black,etch:"#b4b4ba"}),{lid:l,mats:c}=o.userData;t.add(o);let u=c._spill;u.color.set(16767416);let f=new Ot(28,1,3,400),h=new W,d=new wn,g=new wn,v=new vt,p=1,m=1,M=[1,1],S=(I,U,B=new W(0,1,0))=>new wn().setFromRotationMatrix(v.lookAt(I,U,B)),y=-.022,A=qt.screenW/2,T=qt.chin,x=qt.chin+qt.screenH,_=()=>{let I=[];for(let U of[-1,1]){for(let B of[-.2,qt.baseH])for(let G of[-1,1])I.push(new W(U*qt.w/2,B,G*qt.d/2));for(let B of[0,qt.lidD])I.push(l.localToWorld(new W(U*qt.w/2,0,B)),l.localToWorld(new W(U*qt.w/2,qt.lidH,B)))}return I},P=new W,w=new W,D=new W;function O(I,U,B){P.set(Math.sin(I)*Math.cos(U),Math.sin(U),Math.cos(I)*Math.cos(U)),w.set(Math.cos(I),0,-Math.sin(I)),D.crossVectors(P,w);let G=Math.tan(f.fov*Math.PI/360),R=G*f.aspect*(1-B),z=G*(1-B),H=_().map(F=>[F.dot(w),F.dot(D),F.dot(P)]),L=40,q=0,Y=0;for(let F=0;F<14;F++){let K=-1e9,ue=1e9,_e=-1e9,se=1e9;for(let[de,we,he]of H)K=Math.max(K,(de-q)/(L-he)),ue=Math.min(ue,(de-q)/(L-he)),_e=Math.max(_e,(we-Y)/(L-he)),se=Math.min(se,(we-Y)/(L-he));q+=(K+ue)/2*L,Y+=(_e+se)/2*L,L*=Lh(1,Math.max((K-ue)/2/R,(_e-se)/2/z),.85)}let te=w.clone().multiplyScalar(q).addScaledVector(D,Y);return{alvo:te,p:te.clone().addScaledVector(P,L)}}return{r:e,s:t,cam:f,larga:()=>ji(e,n),mede(I,U,B,G){p=I,m=U,M=[B,G],e.setPixelRatio(hi(1.75)),e.setSize(I,U,false),f.aspect=I/U,f.updateProjectionMatrix()},pinta({a:I,c:U,z:B}){l.rotation.x=-I*1.885,u.intensity=GM((I-.45)*2)*40,o.updateMatrixWorld(true);let G=Math.tan(f.fov*Math.PI/360),R=O(Lh(-.62,-.14,U),Lh(.62,.2,U),p<m?.1:.26),z=l.localToWorld(new W(0,y,(T+x)/2)),H=new W(0,-1,0).transformDirection(l.matrixWorld),L=new W(0,0,1).transformDirection(l.matrixWorld),q=qt.screenH*m/M[1],Y=z.clone().addScaledVector(H,q/2/G);return d.copy(S(R.p,R.alvo)),g.copy(S(Y,z,L)),f.position.lerpVectors(R.p,Y,B),f.quaternion.slerpQuaternions(d,g,B),f.updateMatrixWorld(),e.render(t,f),[[-A,x],[A,x],[A,T],[-A,T]].map(([te,F])=>(h.set(te,y,F),l.localToWorld(h).project(f),[(h.x+1)/2*p,(1-h.y)/2*m]))}}}function jp(n,e,{antes:t=2,depois:i=7,ancora:s=0,aoAbrir:r=()=>{}}={}){let a=new Map,o=Array(e),l=-1,c=false,u=h=>{let d=a.get(h);a.delete(h),d?.close?.()},f=async h=>{if(a.has(h))return;a.set(h,null);let d=null;try{o[h]?d=await createImageBitmap(o[h]):(d=new Image,d.src=n(h),await d.decode())}catch{d=null}if(!a.has(h)){d?.close?.();return}if(!d){a.delete(h);return}a.set(h,d),r(h)};return{pega:h=>a.get(h)||null,get abertos(){return a.size},janela(h){if(h===l)return;l=h;let d=g=>g>=h-t&&g<=h+i||s&&g%s===0;for(let g of[...a.keys()])d(g)||u(g);for(let g=Math.max(0,h-t);g<e;g++)d(g)&&f(g)},async busca(){if(!(c||location.protocol==="file:")){c=true;for(let h=0;h<e;h+=6)await Promise.all([0,1,2,3,4,5].map(async d=>{let g=h+d;if(g<e)try{let v=await fetch(n(g));v.ok&&(o[g]=await v.blob())}catch{}}))}},limpa(){for(let h of[...a.keys()])u(h);l=-1}}}var Qp=n=>[n.naturalWidth||n.width,n.naturalHeight||n.height];var WM=.3,Dh=104,qM=26,$p=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function em(n,{movel:e,aoPronto:t}){let i=document.createElement("canvas"),s=i.getContext("2d"),r={pronta:false,t:0},a=null,o=1,l=1,c=false,u="",f=null,h=-1,d=false;n.prepend(i);let g=m=>a?.contentWindow?.postMessage({arena:1,...m},"*"),p=jp(m=>`img/arena/${e?"m":"d"}${String(m).padStart(3,"0")}.webp`,Dh,{depois:e?7:12,ancora:qM,aoAbrir:()=>{u=""}});return r.sequencia=p.busca,r.cena=()=>{a||e||d||(a=document.createElement("iframe"),a.title="GRIDX Arena en 3D",a.tabIndex=-1,a.src="arena/index.html?film",a.style.opacity=0,n.insertBefore(a,i.nextSibling))},addEventListener("message",m=>{!a||m.source!==a.contentWindow||(m.data==="arena:pronta"&&(r.pronta=true,h=-1,t?.()),m.data==="arena:semgl"&&(d=true,r.larga()))}),r.mede=(m,M)=>{o=m,l=M;let S=Math.min(1.5,devicePixelRatio||1);i.width=o*S,i.height=l*S,u=""},r.pinta=m=>{if(r.t=m,a&&(a.style.opacity=r.pronta?1:0),r.pronta){p.abertos&&r.limpa(),Math.abs(m-h)>.001&&(h=m,g({t:m}));return}i.width||r.mede(o,l);let M=$p(m/WM,0,Dh-1),S=Math.floor(M),y=S+1;for(p.janela(S);S>0&&!p.pega(S);)S--;for(;y<Dh-1&&!p.pega(y);)y++;let A=p.pega(S),T=p.pega(y);if(!A)return;let x=T?$p((M-S)/(y-S)):0,_=S+":"+x.toFixed(2);if(_===u)return;u=_;let P=(w,D)=>{let[O,I]=Qp(w),U=Math.max(i.width/O,i.height/I),B=O*U,G=I*U;s.globalAlpha=D,s.drawImage(w,(i.width-B)/2,(i.height-G)/2,B,G)};P(A,1),x>.02&&P(T,x),s.globalAlpha=1},r.viva=m=>{m!==f&&(f=m,g({ve:m?1:0}))},r.limpa=()=>{p.limpa(),u=""},r.larga=()=>{r.limpa(),a?.remove(),a=null,f=null,r.pronta=false},r.dorme=()=>{r.larga(),i.width=i.height=0},r}var Tn=n=>document.querySelector(n),Gr=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),io=(n,e,t)=>n+(e-n)*t,js=n=>(n=Gr(n),n*n*n*(n*(n*6-15)+10)),XM="power3.inOut";function nm(n){let e=null,t=false,i=null,s=null,r,a,o,l,c=matchMedia("(pointer:coarse)").matches,u=31,f=5.4,h=5.4,d=9.4,g=7.7,v=12.6,p=17.5;Tn("#gx nav svg").innerHTML=Tn("#let").innerHTML+[".xa",".xb"].map(y=>`<path d="${Tn(y).getAttribute("d")}"/>`).join("");let m=()=>0;function M(){let y={m:0,a:0,c:0,z:0,y:0,q:0,e:0,t:0,f:0},A=Tn("#gx"),T=A.querySelector("nav"),x=A.querySelector(".pag"),_=Tn("#ar3"),P=A.querySelector(".n1"),w=P.querySelector("canvas"),D=Math.max(a,o*no),O=D/no,I=l?a:a*.94,U=l?12:Math.max(12,I/100),B=(de,we)=>A.style.setProperty(de,we);A.classList.toggle("mb",l),B("--gf",U+"px"),B("--gc",I+"px"),B("--gh",O+"px"),B("--hb",Math.max(0,(O-o)/2)+"px"),B("--gl",l?I*.5+"px":Math.min(I*.22,o*.37)+"px"),A.style.width=D+"px",A.style.height=O+"px",M.f||(M.f=Ja(Ka.FACH),A.querySelector(".fo").append(M.f.el)),M.f.enq(D,O,1),s||=em(_,{movel:tt,aoPronto:()=>{r=true}}),s.mede(a,o),e?.mede(a,o,D,O);let G=P.offsetTop+P.offsetParent.offsetTop*(P.offsetParent===x?0:1),R=P.offsetHeight,z=P.offsetWidth,H=P.offsetLeft+(P.offsetParent===x?0:P.offsetParent.offsetLeft),L=Math.min(G+(o-O)/2-(o-R)/2-U*2.4,x.scrollHeight-O),q=(o-O)/2,Y={x:H+(a-D)/2,y:G-L+q,w:z,h:R},te=P.querySelector("em"),F=A.querySelector(".hx em"),K=A.querySelector(".hx"),ue=gsap.timeline({paused:true,defaults:{ease:XM}}).to(y,{m:1,duration:1.15},0).to(y,{a:1,duration:2.3},.5).to(y,{c:1,duration:2.9,ease:"sine.inOut"},.4).to(y,{z:1,duration:2.2},3.1).to(y,{y:1,duration:2.2,ease:"sine.inOut"},h+.1).to(y,{q:1,duration:.5,ease:"sine.inOut"},g+.02).to(y,{e:1,duration:1.35},8.1).to(y,{t:f,duration:v-9,ease:"sine.inOut"},9).to(y,{t:u,duration:p,ease:"sine.inOut"},v).to(y,{f:1,duration:1.9,ease:"none"},v+p+.7),_e=l?0:206,se=[{l:h,x:l||c?"Touchez ici":"Cliquez ici",p:()=>{let de=F.offsetParent===K?K:A.querySelector(".he");return[K.offsetLeft+(de===K?F.offsetLeft:0)+(a-D)/2+F.offsetWidth/2,K.offsetTop+(de===K?F.offsetTop:0)+q+F.offsetHeight/2,F.offsetWidth,F.offsetHeight]}},{l:g,x:l||c?"Touchez ici":"Cliquez ici",p:()=>[Y.x+te.offsetLeft+te.offsetWidth/2,Y.y+te.offsetTop+te.offsetHeight/2,te.offsetWidth,te.offsetHeight]},{l:v,x:l||c?"Touchez votre place":"Cliquez sur votre place",p:()=>l?[a*.885,o*.43]:[a*.822,(o-_e)*.685]}];return m=()=>y.t,{id:"c-arena",nome:"GRIDX Arena",dur:v+p+2.8,pontos:se,tl:ue,pinta:(de,we)=>{let he=y.e>=1,Le=y.z>=1;if(Tn("#mac").style.visibility=Le?"hidden":"inherit",A.style.visibility=he||y.a<.3||!e&&!Le?"hidden":"inherit",Le&&e&&S.tiraMac(),!Le&&e){let Ee=e.pinta(y);Za(A,D,O,Ee),tt?A.style.opacity=js((y.a-.32)/.5):A.style.filter=y.a<1?`brightness(${js((y.a-.32)/.5)})`:"none",A.style.clipPath=Jp(D,O,js((y.z-.72)/.28))}else Le&&(A.style.opacity="",A.style.filter=A.style.clipPath="none",A.style.transform=`translate(${(a-D)/2}px,${q}px)`);x.style.transform=`translate3d(0,${-y.y*L}px,0)`;{let Ee=T.style,qe=1-js((y.z-.72)/.28),Ye=Zp*D*qe+Math.max(0,-q)*y.z;Math.abs(Ye-(T.d??-1))>.2&&(T.d=Ye,Ee.paddingTop=Ye+"px",Ee.height=`calc(4.2em + ${Ye}px)`)}if(F.style.transform=`scale(${1+tm(de,h,we)*.085})`,te.style.transform=`scale(${1+tm(de,g,we)*.085})`,_.style.visibility=y.q>0?"inherit":"hidden",y.q>0){_.style.opacity=js((y.q-.35)/.65);let Ee=y.e;_.style.clipPath=he?"none":`inset(${io(Y.y,0,Ee)}px ${io(a-Y.x-Y.w,0,Ee)}px ${io(o-Y.y-Y.h,0,Ee)}px ${io(Y.x,0,Ee)}px round ${3*(1-Ee)}px)`,s.pinta(i??y.t)}Tn("#top").classList.toggle("some",y.z>.35),s.viva(de>7.2&&de<v+p+2);let He=Tn("#entra").style,ne=js(y.f),oe=Tn("#tel1"),re=Math.min(o*.74,a*1.45,l?o-176:o),ve=l?(o-88)/2:o/2,pe=re*.487;He.visibility=y.f>.9?"inherit":"hidden",He.opacity=Gr((y.f-.9)*10);let Be=y.t>27.4?2:y.t>20.8?1:0;Tn("#pas").style.opacity=Gr((y.t-f)/1.2)*(1-Gr(y.f*3)),[...Tn("#pas").children].forEach((Ee,qe)=>Ee.classList.toggle("ok",qe<=Be)),y.f>0&&(_.style.opacity=1-js(y.f*1.5)*.94),oe.style.visibility=y.f>0?"inherit":"hidden",oe.style.width=pe+"px",oe.style.height=re+"px",oe.style.transform=`translate(${a/2-pe/2}px,${ve-re/2+(1-ne)*o*.95}px)`,oe.firstElementChild.style.transform=`translateY(${-(1-ne)*o*.95}px) scale(${io(1.18,1,ne)})`,oe.firstElementChild.style.opacity=Gr(y.f*5),Tn("#tfi").style.opacity=Gr((y.f-.8)*5)},vivo(de,we,he,Le){if(window.MOTOR&&de<5.8+0&&Le%2&&M.f.pinta(we+2,Le%4>>1),window.MOTOR&&de>5.6&&de<9.4&&Le%2){let He=w.getContext("2d");He.setTransform(900/1080,0,0,900/1080,0,0),NOSI.pinta(He,"nq",(we+5)%NOSI.T)}}}}let S={cap:null,get pronto(){return!!e&&e.pronto!==false||t},get semMac(){return t},set semMac(y){t=y},get pontos(){return S.cap.pontos},tempo:(y,A)=>Math.max(.1,A-y),mede(y,A,T){a=y,o=A,l=T,S.cap?.tl.kill(),S.cap=M(),e&&S.medeMac()},medeMac(){let y=Math.max(a,o*no);e.mede(a,o,y,y/no)},poeMac(){if(e||t)return;let y=document.createElement(tt?"div":"canvas");y.id="mac",y.setAttribute("aria-hidden","true"),Tn("#mac").replaceWith(y),y.addEventListener("webglcontextlost",()=>{y.width&&(t=true,e=null)});try{e=Kp(y),S.medeMac()}catch{e=null,t=true}},tiraMac(){if(!e)return;let y=e,A=document.createElement("canvas");e=null,A.id="mac",A.width=A.height=0,Tn("#mac").before(A),y.larga()},pede(){s.sequencia(),!(S.f||tt)&&(S.f=1,setTimeout(()=>S.f&&s.cena(),1500))},salta(){return i=S.cap.tl.time()>v?m():null,v+p+.7},solta(){i=null},pinta(y,A,T,x){S.d=false;let _=S.cap;_.tl.time(y),_.pinta(y,A),_.vivo(y,A,T,x)},dorme(y){s?.viva(false),Tn("#top").classList.remove("some"),y&&!S.d&&(S.d=true,S.f=0,S.tiraMac(),s?.dorme()),y||(S.d=false)},larga(){s?.viva(false),s?.larga()}};return S}var tm=(n,e,t)=>{if(Math.abs(n-e)>.01)return 0;let i=t%1.7/1.7;return i<.62?Math.sin(i/.62*Math.PI)**2:0};var Nh={tel:[[[.1610470138137446,.20556997727239468],[.45401152624074315,.21170367411651156],[.45420510686400567,.8455748722962049],[.16250752967722998,.8544622985685432]],[[.5481444313746041,.2087789795038813],[.8375431035046408,.20107246619541838],[.8360845441170057,.8518217048928295],[.5479423335186894,.8409174346416954]]],mac:[[.06597990919356783,.30297681993975634],[.7593615285835786,.2962827345371288],[.7839894470527351,.7394386597575273],[.07743521515568269,.7633955267942955]],macH:1.278688524590164};var ZM=n=>Math.max(0,Math.min(1,n)),im=n=>(n=ZM(n),n*n*n*(n*(n*6-15)+10));var sm=n=>{let e=new Image;return e.decoding="async",e.alt="",e.src=`img/leve/${n}.webp`,e.style.cssText="position:absolute;left:0;top:0;max-width:none",e},rm=(n,e)=>{n.style.cssText="position:absolute;inset:0";let t=1,i=0,s=0;return{mede(r,a){t=Math.min(r,a/e),i=(r-t)/2,s=(a-t*e)/2;for(let o of n.querySelectorAll("img"))o.style.width=t+"px"},get w(){return t},get x(){return i},get y(){return s}}},Dc=n=>()=>{n.querySelectorAll("canvas").forEach(e=>{e.width=e.height=0}),n.remove()},am=(n,e,t)=>{let i=sm(e),s=rm(n,t);return n.append(i),{mede:s.mede,larga:Dc(n),pinta(r,a){let o=a?1:im(r/1.6),l=a?0:o;i.style.opacity=o,i.style.transform=`translate3d(${s.x}px,${s.y+(1-o)*34+Math.sin(r*.8)*3*l}px,0) rotate(${(1-o)*-3+Math.sin(r*.55)*.7*l}deg)`}}},JM='<svg viewBox="0 0 40 56" style="position:absolute;left:50%;bottom:-13%;width:25%;transform:translateX(-50%)" aria-hidden="true"><defs><linearGradient id="mt" x2="1"><stop stop-color="#8f9094"/><stop offset=".35" stop-color="#f1f1f3"/><stop offset="1" stop-color="#9b9ca1"/></linearGradient></defs><rect x="13" y="16" width="14" height="38" rx="4" fill="url(#mt)"/><rect y="2" width="40" height="19" rx="4" fill="url(#mt)"/></svg>',om=(n,[e,t],i,s,r)=>{let a=document.createElement("button"),o=new Image(i,s);return a.type="button",a.setAttribute("aria-label",`Agrandir : ${t}`),a.style.cssText="position:absolute;padding:0;border:0;background:none;pointer-events:auto;cursor:zoom-in;transition:opacity .8s ease-in-out;opacity:0",o.alt=t,o.decoding="async",o.src=`img/leve/${e}.webp`,o.style.cssText="display:block;width:100%;height:auto;box-shadow:10px 16px 26px #0003",a.append(o),n.append(a),o.decode().catch(()=>0).then(()=>{a.style.opacity=1}),a.onclick=l=>{l.stopPropagation(),r(o.src,t,o.getBoundingClientRect())},a},lm=1.98,cm=1.18,Uh=(n,e,t,i,s)=>{n.style.cssText="position:absolute;inset:0;overflow:hidden";let r=e.map(a=>{let o=document.createElement("i");return o.style.cssText=`position:absolute;top:0;background:url(img/leve/${t}.webp) 0 100%/100% auto`,o.innerHTML=JM,n.append(o),[o]});return r.map((a,o)=>[a,o]).reverse().forEach(([a,o])=>{a[1]=om(n,e[o],864,Math.round(864*i),s),a[1].firstElementChild.style.borderRadius="7px"}),r.forEach(a=>a[0].style.zIndex=0),{larga:Dc(n),passo(){},mede(a){let o=a*.44,l=[.17,.27];r.forEach(([c,u],f)=>{let h=f%2,d=a*(h?.52:.04),g=a*l[h]+(f>1?o*i+a*.19:0);u.style.left=d+"px",u.style.top=g+"px",u.style.width=o+"px",c.style.left=d+o*.42+"px",c.style.width=o*.16+"px",c.style.height=g-o*.02+"px",c.style.zIndex=f>1?0:2,u.style.zIndex=(f>1,1),c.lastElementChild.style.width=o*.2+"px",c.lastElementChild.style.bottom=-o*.13+"px"})}}},um=(n,e,t)=>{n.style.cssText="position:absolute;inset:0";let i=e.map(s=>om(n,s,1500,750,t));return{larga:Dc(n),pinta(){},mede(s){i.forEach((r,a)=>{r.style.left=s*.06+"px",r.style.width=s*.88+"px",r.style.top=s*(.06+a*.49)+"px"})}}},hm=n=>{let e=Nh.tel.map(()=>{let s=document.createElement("canvas");s.width=360,s.height=780,n.append(s);let r=s.getContext("2d");return r.scale(.6666666666666666,.6666666666666666),{c:r,t:{}}}),t=sm("tel"),i=rm(n,1.06);return n.append(t),{fones:e,larga:Dc(n),mede(s,r){i.mede(s,r),t.style.transform=`translate(${i.x}px,${i.y}px)`,e.forEach((a,o)=>Za(a.c.canvas,360,780,Nh.tel[o].map(([l,c])=>[i.x+l*i.w,i.y+c*i.w])))},pinta(s,r){let a=r?1:im(s/1.4);n.style.opacity=a,n.style.transform=`translate3d(0,${(1-a)*30}px,0)`}}};var Fh={911:{cap:"c-gal",nome:"The Shape of Speed",heroi:0,lado:0,P:[{k:"g-fa",onde:"En façade",n:"Écran d’angle",m:"1920 × 1320 px",s:"Boucle animée, 23 s",f:"g-fa",tipo:"sitio",de:"FACH9",seg:10,abre:1,alt:"L’animation 911 sur l’écran d’angle de la façade GRIDX"},{k:"g-ex",onde:"En façade",n:"Écran extérieur",m:"1080 × 1920 px",s:"Boucle animée, 23 s",f:"g-ex",tipo:"sitio",de:"EXT9",seg:9,alt:"L’animation 911 sur l’écran vertical extérieur"},{k:"g-mu",onde:"Dans GRIDX",n:"Écrans verticaux",m:"1080 × 1920 px",s:"Quatre boucles animées",f:"g-mu",tipo:"sitio",de:"MURO",seg:10,pan:[.13,.62],alt:"Quatre écrans animés de l’exposition 911 dans la galerie GRIDX"},{k:"g-le",onde:"Dans GRIDX",n:"Écran intérieur",m:"2160 × 1080 px",s:"Boucle animée, 23 s",f:"g-le",tipo:"sitio",de:"LED9",seg:9,abre:1,pan:[.4,.52],alt:"L’animation 911 sur le grand écran intérieur"},{k:"g-an",onde:"Dans GRIDX",n:"Bannières et mobile",m:"1000 × 3000 mm",s:"Toile polyester, 210 g/m²",f:"g-an",tipo:"foto",im:"clara911",y:[.17,.1],alt:"Suspensions de l’exposition 911 sous la verrière de GRIDX"},{k:"g-ga",onde:"Dans GRIDX",n:"Mur imprimé",m:"12,40 × 2,55 m",s:"Vinyle adhésif mat",f:"g-ga",tipo:"foto",im:"mur911",y:[.4,.46],pan:[.2,.82],alt:"Mur imprimé et panneau sur pied de l’exposition 911"},{k:"g-ph",onde:"Sur les réseaux",n:"Publications et reels",m:"1080 × 1920 px",s:"Boucles animées",f:"g-mu",tipo:"palco",q:"tel",seg:9,alt:"Deux téléphones avec les publications animées de l’exposition 911"},{k:"g-co",onde:"Dans les mains",n:"Invitation-billet",m:"210 × 105 mm",s:"Non couché, 350 g/m²",f:"g-co",tipo:"palco",q:"bi9",seg:12,alt:"L’invitation 911 : le recto, le verso, puis la souche qui se détache"},{k:"g-af",onde:"Dans les mains",n:"Affiches",m:"500 × 700 mm",s:"Couché mat, 200 g/m²",f:"g-af",tipo:"plano",im:["pecas/g_ah","aff911"],alt:"Les deux affiches de l’exposition 911"},{k:"g-ac",onde:"Dans les mains",n:"Badges",m:"90 × 135 mm",s:"Carte PVC mate, 0,76 mm",f:"g-ac",tipo:"plano",im:["pecas/g_b_corea","badge911","pecas/g_b_verso"],alt:"Badges de l’exposition, deux rectos et un verso"}]},nosi:{cap:"c-nosi",nome:"NOSI, Sunset Sessions",heroi:10,lado:1,P:[{k:"n-cr",onde:"Dans les mains",n:"Badges et tours de cou",m:"90 × 130 mm",s:"Carte PVC mate",f:"n2",tipo:"palco",q:"cr",seg:10,alt:"Trois badges NOSI suspendus à leur lanyard : VIP, artiste et équipe"},{k:"n-pu",onde:"Dans les mains",n:"Bracelets",m:"250 × 25 mm",s:"Tyvek, 75 g/m²",f:"n-pu",tipo:"palco",q:"pul",seg:8,alt:"Les bracelets VIP et public s’enroulent et tournent"},{k:"n-ti",onde:"Dans les mains",n:"Billet mobile",m:"1080 × 1920 px",s:"Code à scanner",f:"n-ti",tipo:"plano",im:["ticket"],alt:"Billet numérique NOSI"},{k:"n-af",onde:"Dans les mains",n:"Affiches",m:"700 × 500 mm",s:"Couché mat, 200 g/m²",f:"n-af",tipo:"plano",im:["affh","pecas/n_av"],alt:"Les deux affiches NOSI"},{k:"n-ph",onde:"Sur les réseaux",n:"Publications et reels",m:"1080 × 1920 px",s:"Boucles animées",f:"n-ph",tipo:"palco",q:"tel",seg:9,alt:"Deux téléphones avec les publications animées de NOSI"},{k:"n-le",onde:"Dans GRIDX",n:"Écran intérieur",m:"2160 × 1080 px",s:"Boucle animée",f:"n7",tipo:"sitio",de:"LED",seg:10,abre:1,pan:[.4,.52],alt:"L’animation NOSI sur le grand écran intérieur"},{k:"n-an",onde:"Dans GRIDX",n:"Bannières",m:"1000 × 3000 mm",s:"Toile polyester, 210 g/m²",f:"n4",tipo:"foto",im:"galeria",y:[.1,.2],pan:[.25,.62],alt:"Bannières NOSI suspendues dans la galerie GRIDX"},{k:"n-li",onde:"Dans GRIDX",n:"Ascenseurs",m:"1080 × 1920 px",s:"Boucles animées",f:"n7",tipo:"sitio",de:"LIFT",seg:9,pan:[.22,.74],alt:"L’animation NOSI sur les écrans des ascenseurs"},{k:"n-mu",onde:"Dans GRIDX",n:"Mur imprimé",m:"12,40 × 2,55 m",s:"Vinyle adhésif mat",f:"n5",tipo:"foto",im:"mur",y:[.4,.46],pan:[.22,.8],alt:"Mur imprimé NOSI et panneau sur pied"},{k:"n-mx",onde:"Dans GRIDX",n:"Mur des losanges",m:"Deux losanges",s:"Vinyle adhésif mat",f:"n5",tipo:"foto",im:"murx",y:[.3,.4],pan:[.3,.7],alt:"NOSI imprimé dans les deux losanges du mur bleu de GRIDX"},{k:"n-fa",onde:"En façade",n:"Écran d’angle",m:"1920 × 1320 px",s:"Boucle animée",f:"n7",tipo:"sitio",de:"FACH",seg:10,abre:1,alt:"L’animation NOSI sur l’écran d’angle de la façade GRIDX"}]}};var Cn=(n,e,t,i,s,r,a)=>({L:[["Format",n],["Support",e],["Impression",t],["Finition",i],["Tirage proposé",s],["Calcul",r],["Pourquoi",a]],n:"Papier, impression et tirage sont proposés. Rien n’a été produit."}),$n=(n,e,t,i="Format du fichier animé.")=>({L:[["Format",n],["Durée",e+", en boucle, sans son"],["Couleur","RVB"],["Fichier","Une version par format, recomposée"],["Pourquoi",t]],n:i}),Oh="Film PVC polymère mat, 70 µm",Nc="Toile polyester 210 g/m², ignifugée M1",jM={mag:Cn("210 × 280 mm, 20 pages","Couché mat, 150 g/m². Couverture 250 g/m²","Offset, quadri recto verso","Piqué à cheval, deux agrafes. Couverture pelliculée mate","3 000 exemplaires","22 enseignes × 100, plus 800 pour l’accueil et l’hôtel (hypothèse)","L’offset garde la finesse des photos et la même couleur du premier au dernier exemplaire."),"g-fa":$n("1920 × 1320 px, deux faces","23 s","Se lit depuis la route : peu de mots, gestes lents."),"g-ex":$n("1080 × 1920 px","23 s","Le format vertical suit le visiteur qui marche vers l’entrée."),"g-le":$n("2160 × 1080 px","23 s","Le format large laisse passer la voiture d’un losange à l’autre."),"g-pk":$n("1080 × 1920 px","24,4 s","On arrive en voiture : la coupe d’une 911 accueille celle du visiteur."),"n-pk":$n("1080 × 1920 px","18 s","Le soleil s’ouvre sur la scène : la soirée commence dès le parking."),"n-cl":Cn("Mobile 2800 × 2000 mm et 2 × 1000 × 3000 mm",Nc+". Mobile en carton alvéolaire, 16 mm","Sublimation. Mobile en UV à plat, recto verso","Jonc alu haut et bas, câbles acier au plafond","1 mobile et 2 bannières","Une pièce par point d’accroche sous la verrière","Le soleil flotte entre les deux losanges : c’est l’affiche, en volume."),"g-mu":$n("4 × 1080 × 1920 px","23 s","Quatre écrans lus en marchant : une année par écran, puis les dates."),"g-ph":$n("1080 × 1920 et 1080 × 1080 px","23 s","Le même mouvement que sur la façade, recadré pour le téléphone.","Publications proposées pour le compte de GRIDX."),"g-co":Cn("210 × 105 mm","Non couché blanc, 350 g/m²","Numérique, quadri recto verso, numéro du billet","Souche perforée. En option, logo marqué à l’argent à chaud","350 exemplaires","300 invités au vernissage (hypothèse), plus 50 de réserve","Sous 500 exemplaires, le numérique évite les plaques. Le non couché se sent en main."),"g-af":Cn("500 × 700 et 700 × 500 mm","Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir","80 exemplaires, 40 par format","20 emplacements × 2 formats × 2 poses en 13 semaines (hypothèse)","Le mat évite les reflets, et l’affiche est changée à mi-parcours."),"g-ac":Cn("90 × 135 mm","Carte PVC mate, 0,76 mm. Ruban polyester","Numérique, données variables, recto verso","Coins arrondis, fente oblongue, mousqueton métal","40 exemplaires","25 personnes d’équipe et 10 partenaires (hypothèse), plus 5 de réserve","Chaque nom change : le numérique le permet sans frais de plaque."),"g-an":Cn("2 × 1000 × 3000 mm et mobile 3000 × 2400 mm",Nc+". Mobile en carton alvéolaire, 16 mm","Sublimation. Mobile en UV à plat, recto verso","Jonc alu haut et bas, câbles acier au plafond","2 bannières et 1 mobile","Une pièce par point d’accroche sous la verrière","Le textile tombe droit et ne brille pas. Le carton reste léger au-dessus du public."),"g-su":Cn("4 × 1000 × 1700 mm",Nc,"Sublimation, quadri","Jonc alu haut et bas, câbles acier au plafond","4 pièces","Une par année, 1963, 1993 et 2018, plus une pour les dates","La galerie devient une chronologie que l’on traverse en marchant."),"g-ga":Cn("12,40 × 2,55 m et 2,67 × 2,55 m",Oh,"Latex, quadri, en lés de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose pour les 13 semaines","Le film reste stable et la lamination protège du passage. Cotes estimées d’après photo."),"n-fa":$n("1920 × 1320 px, deux faces","18 s","Le soleil tourne l’angle du bâtiment : on le suit depuis la route."),"n-le":$n("2160 × 1080 px","18 s","Le format large donne de la place au coucher du soleil."),"n-mi":$n("4 × 1080 × 1920 px","15,6 s","Le soleil saute d’un écran à l’autre : quatre écrans, un seul mouvement."),"n-li":$n("1080 × 1920 px","18 s","Une boucle courte, le temps d’attendre l’ascenseur."),"n-ph":$n("1080 × 1920 et 1080 × 1350 px","18 s","Le même soleil que sur la façade, recadré pour le téléphone.","Publications proposées pour le compte de GRIDX."),"n-cr":Cn("90 × 130 mm, ruban 900 × 20 mm","Carte PVC mate, 0,76 mm. Ruban polyester satin","Numérique, données variables. Ruban en sublimation","Mousqueton métal et fermoir de sécurité","190 exemplaires, quatre accès","58 VIP, 12 artistes, 60 équipe, 40 invités et 20 de réserve (hypothèse)","La couleur du bandeau dit l’accès de loin, avant le nom."),"n-pu":Cn("250 × 25 mm","Tyvek, 75 g/m²","Numérique, quadri, numérotation continue","Fermeture adhésive inviolable, prédécoupée","3 800 exemplaires, dont 80 VIP","3 600 entrées, dont 58 VIP (hypothèse), plus 5 % de réserve environ","Résiste à l’eau et se détruit si on l’enlève : un bracelet, une personne."),"n-ti":{L:[["Format","1080 × 1920 px"],["Support","Écran de téléphone"],["Couleur","RVB, fond sombre"],["Tirage proposé","Aucun : 3 600 billets numériques"],["Calcul","Un billet par entrée (hypothèse)"],["Pourquoi","Rien à imprimer : le papier reste pour ce que l’on garde."]],n:"Code factice, non valable pour l’accès."},"n-af":Cn("700 × 500 et 500 × 700 mm","Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir","120 exemplaires, 60 par format","30 emplacements × 2 formats, plus une série de réserve (hypothèse)","Court tirage : le numérique évite la gravure des plaques."),"n-an":Cn("950 × 1700 et 1000 × 3000 mm",Nc,"Sublimation, quadri","Jonc alu haut et bas, câbles acier au plafond","3 pièces","Une par visuel, une par point d’accroche","Le textile est léger, tombe droit et ne brille pas sous les projecteurs."),"n-mu":Cn("12,40 × 2,55 m et 2,67 × 2,55 m",Oh,"Latex, quadri, en lés de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose, retirée après la soirée","Le film se pose et se retire sans abîmer le mur. Cotes estimées d’après photo."),"n-mx":Cn("Deux losanges, à la mesure du mur",Oh+", découpé à la forme","Latex, quadri","Lamination mate, pose à sec","1 pose","Un seul mur équipé de cette forme","La forme du X existe déjà sur le mur : l’affiche l’habite.")},Uc=(n,e)=>{let t=jM[e]||{L:[["Format",n.m],["Support",n.s]],n:""};return`<button type="button" class="ma" aria-expanded="false" aria-label="Infos techniques, ${n.n}"><span>Infos techniques</span><i></i></button><div class="fi" inert role="group" aria-label="Infos techniques, ${n.n}"><p class="ft">${n.n}<button type="button" class="fx" aria-label="Fermer"></button></p><dl>${[...n.onde?[["Emplacement",n.onde]]:[],...t.L].map(([i,s])=>`<div><dt>${i}</dt><dd>${s}</dd></div>`).join("")}</dl>${t.n?`<p class="fn">${t.n}</p>`:""}</div>`};var dm=()=>"data:image/webp;base64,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";var ut=(n,e="",t="")=>`<path class="${e}" d="${n}" ${t}/>`,Vn=(n,e,t,i="",s="")=>`<circle class="${i}" cx="${n}" cy="${e}" r="${t}" ${s}/>`,QM="M4 21 15.5 12.4V30.4L4 39Z",$M="M18.2 18 29.8 9.3V31.3L18.2 40Z",e_="M32.5 12.4 44 21V39L32.5 30.4Z",Oc=[["Exposition",ut(QM,"sobe")+ut($M,"desce")+ut(e_,"sobe d2")],["Visite guidée",ut("M6 41H20V27H34V13","traco")+Vn(6,41,2.4,"cheio")+ut("M34 5 42 11V17L34 23 26 17V11Z","pulsa")+Vn(6,41,2.6,"cheio anda")],["Dates",ut("M6 10H42V42H6ZM6 19H42M15 5V13M33 5V13")+ut("M10 26.5 16 22V30.5L10 35Z","cheio dia")+Vn(24,28,.8,"cheio")+Vn(35,28,.8,"cheio")+Vn(24,36,.8,"cheio")+Vn(35,36,.8,"cheio")],["Horaires",Vn(24,24,19)+ut("M24 24V11","gira")+ut("M24 24V16","gira lento")+Vn(24,24,1.4,"cheio")+ut("M24 5V8M43 24H40M24 43V40M5 24H8")],["Lieu",`<g class="poisa">${ut("M24 37 11 21.5V13L24 4 37 13V21.5Z")}${ut("M20 17 28 11V18L20 24Z","cheio")}</g>`+ut("M13 39.5 5 43.5H43L35 39.5")],["Invitation",ut("M4 13H31V36H4Z")+ut("M9 29V24L15 19.5V24.5ZM17 29H26","")+`<g class="solta">${ut("M34 13H44V36H34Z")}${ut("M37 20H41M37 24H41")}</g>`],["Photographie",`<g class="aperta">${ut("M4 15V7H12M36 7H44V15M44 33V41H36M12 41H4V33")}</g>`+Vn(24,24,9)+ut("M20 25.5V20.5L28 15.8V27.5L20 32Z","cheio obt",'transform="translate(0 0)"')],["La 911",ut("M10 32.5H5C3.4 32.5 3.2 30 3.5 27.6 4 24.4 7 23.6 10.5 22.4 15 18.4 19.6 15.6 25 15.6 30.4 15.6 33.4 18.6 36.6 22 41 22.7 44.6 24.4 44.8 28.6 44.9 31 44.4 32.5 42.6 32.5H40.4M18.6 32.5H31.6","desenha",'pathLength="1"')+`<g class="roda">${Vn(14.3,32.5,4.2)}${ut("M14.3 28.3V36.7M10.1 32.5H18.5")}</g><g class="roda">${Vn(36,32.5,4.2)}${ut("M36 28.3V36.7M31.8 32.5H40.2")}</g>`],["Catalogue",ut("M24 12V41M24 12 5 7V36L24 41 43 36V7Z")+ut("M24 12 43 7V36L24 41","vira")+ut("M10 15 19 17.4M10 21 19 23.4")],["Accessibilité",`<g class="rola">${Vn(20,7,3.4,"cheio")}${ut("M20 14V27H31L36.5 38.5H41M20 19.5H29")}${ut("M15.4 22.6A10.6 10.6 0 1 0 30 36.4","")}</g>`+ut("M5 45H43")]],Fc="url(#so)",so="url(#es)",mi=(n,e="",t=Fc)=>ut(n,e,`fill="${t}"`),$i=(n,e,t,i="",s=Fc)=>Vn(n,e,t,i,`fill="${s}"`),Ts="#17181C",Bc=[["Billet",`<g class="balanca">${mi("M8 11H40A4 4 0 0 1 44 15V20A4 4 0 0 0 44 28V33A4 4 0 0 1 40 37H8A4 4 0 0 1 4 33V28A4 4 0 0 0 4 20V15A4 4 0 0 1 8 11Z")}${ut("M30 14V34","trac",`stroke="${Ts}" stroke-width="2" stroke-dasharray="2.5 3" fill="none"`)}${$i(17,24,6,"pulsa",Ts)}</g>`],["Bracelet",`<g class="balanca">${ut("M24 11C34 11 43 15 43 21V29C43 35 34 39 24 39S5 35 5 29V21C5 15 14 11 24 11Z","",`fill="${Fc}"`)}<ellipse cx="24" cy="20" rx="14.5" ry="5.2" fill="${Ts}"/>${$i(24,32,3.6,"pulsa",Ts)}</g>`],["Scène",mi("M4 9 13 15V25L4 31Z","abreE")+mi("M44 9 35 15V25L44 31Z","abreD")+$i(24,20,8.5,"pulsa",so)+mi("M5 36H43A2 2 0 0 1 45 38V40A2 2 0 0 1 43 42H5A2 2 0 0 1 3 40V38A2 2 0 0 1 5 36Z")],["DJ",`<g class="gira">${$i(21,25,18)}${ut("M21 12A13 13 0 0 1 34 25","",`fill="none" stroke="${Ts}" stroke-width="2.2" stroke-linecap="round"`)}${$i(21,25,5,"",Ts)}</g>`+ut("M42 6V22L33 30","braco",'fill="none" stroke="#FFD9A8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"')],["Coucher du soleil",`<g clip-path="url(#hz)">${$i(24,24,14,"poe",so)}</g>`+mi("M5 32H43A2 2 0 0 1 43 36H5A2 2 0 0 1 5 32Z")+mi("M13 39.5H35A1.7 1.7 0 0 1 35 43H13A1.7 1.7 0 0 1 13 39.5Z","onda")],["Loge VIP",$i(24,16,9,"pulsa",so)+mi("M6 22H14A3 3 0 0 1 17 25V29H31V25A3 3 0 0 1 34 22H42A3 3 0 0 1 45 25V36A3 3 0 0 1 42 39H6A3 3 0 0 1 3 36V25A3 3 0 0 1 6 22Z")+mi("M9 40H14V44H9ZM34 40H39V44H34Z")],["Bar",ut("M10 8H38L34.5 40A3.5 3.5 0 0 1 31 43H17A3.5 3.5 0 0 1 13.5 40Z","",'fill="#FFD9A8" fill-opacity=".28"')+`<g clip-path="url(#cp)">${mi("M0 18Q12 14 24 18T48 18 72 18V48H0Z","liq")}</g>`+$i(37,9,7,"balanca",so)],["Horaires",$i(24,24,20)+ut("M24 24V10","gira",`stroke="${Ts}" stroke-width="3.2" stroke-linecap="round"`)+ut("M24 24V16","gira lento",`stroke="${Ts}" stroke-width="3.2" stroke-linecap="round"`)],["Accès",mi("M7 5H27A3 3 0 0 1 30 8V15H25V10H12V38H25V33H30V40A3 3 0 0 1 27 43H7A3 3 0 0 1 4 40V8A3 3 0 0 1 7 5Z")+mi("M17 21H34V14L45 24 34 34V27H17Z","entra",so)],["Line-up",[[5,1],[13.5,2],[22,3],[30.5,4],[39,5]].map(([n,e])=>`<rect class="eq e${e}" x="${n}" y="6" width="5.6" height="36" rx="2.8" fill="${Fc}"/>`).join("")]],ro=(n,e=true)=>n.map(([t,i],s)=>`<li style="--i:${s}"><svg viewBox="0 0 48 48" ${e?'aria-hidden="true"':`role="img" aria-label="${t}"`}>${i}</svg>${e?`<span>${t}</span>`:""}</li>`).join(""),Bh='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="so" gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="40" y2="46"><stop stop-color="#FFC079"/><stop offset=".5" stop-color="#F58A46"/><stop offset="1" stop-color="#E8433C"/></linearGradient><linearGradient id="es" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="24" y2="38"><stop stop-color="#FFD9A8"/><stop offset="1" stop-color="#F1703F"/></linearGradient><clipPath id="hz"><path d="M0 0H48V30H0Z"/></clipPath><clipPath id="cp"><path d="M12 12H36L33 39A2 2 0 0 1 31 41H17A2 2 0 0 1 15 39Z"/></clipPath></defs></svg>';var Ht=(n,e)=>`${n} × ${e} mm`,gi=(...n)=>["Format","Tirage proposé","Support","Impression","Finition","Pourquoi"].map((e,t)=>[e,n[t]]);var fm=n=>gi("500 × 700 et 700 × 500 mm",n,"Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir vissé au mur","Court tirage : le numérique évite la gravure des plaques. Le mat évite les reflets."),pm=(n,e)=>gi(n,e,"Toile polyester 210 g/m², ignifugée M1","Sublimation, quadri","Fourreaux et jonc alu haut et bas, câbles acier au plafond","Le textile est léger, tombe droit et ne brille pas sous les projecteurs."),mm=gi("12,40 × 2,55 m et 2,67 × 2,55 m, cotes estimées d’après photo","1 pose par mur","Film PVC polymère mat, 70 µm","Latex, quadri, en lés de 1,30 m","Lamination mate après séchage, raccords de 10 mm","Le polymère reste stable dans le temps et la lamination protège du passage."),gm=n=>gi("A4 paysage, "+Ht(297,210),n,"PVC expansé blanc, 3 mm","UV à plat, quadri","Lamination mate, glissé dans le trépied noir","Rigide et léger : le panneau se change à la main, sans outil."),zc={id:"911",nome:"The Shape of Speed",sub:"Galleria 610, exposition",G:[["Invitation-billet",5,gi(Ht(210,105),"350 exemplaires","Non couché blanc, 350 g/m²","Numérique, quadri recto verso, numéro du billet","Souche perforée. En option, logo marqué à l’argent à chaud","Sous 500 exemplaires, le numérique évite les plaques. Le non couché se sent en main."),[["g_ir","Recto"],["g_iv","Verso"]]],["Affiches",6,fm("80 exemplaires, 40 par format"),[["g_ah",Ht(700,500)],["g_av",Ht(500,700)]]],["Badges",1,gi(Ht(90,135),"40 exemplaires","Carte PVC mate, 0,76 mm","Numérique, données variables, recto verso","Coins arrondis, fente oblongue pour le tour de cou","Chaque nom change : le numérique le permet sans frais de plaque."),[["g_b_van_woensel","Recto"],["g_b_corea","Recto"],["g_b_endres","Recto"],["g_b_quitin","Recto"],["g_b_rippinger","Recto"],["g_b_sanchez","Recto"],["g_b_poncin","Recto"],["g_b_verso","Verso"]]],["Bannières",0,pm("1000 × 1700 et 1000 × 3000 mm","6 pièces, une par visuel"),[["g_k0",Ht(1e3,1700)],["g_k1",Ht(1e3,1700)],["g_k2",Ht(1e3,1700)],["g_k3",Ht(1e3,1700)],["g_k4",Ht(1e3,3e3)],["g_k5",Ht(1e3,3e3)]]],["Mobile",0,gi(Ht(3e3,2400),"1 pièce","Carton alvéolaire, 16 mm","UV à plat, quadri recto verso","Découpe à la forme, câbles acier au plafond","Rigide et très léger, donc simple à suspendre sous la verrière."),[["g_mo","Trois losanges, "+Ht(3e3,2400)]]],["Murs",4,mm,[["g_mp","Mur principal, 12,40 × 2,55 m"],["g_ml","Mur latéral, 2,67 × 2,55 m"]]],["Panneau sur pied",1,gm("4 exemplaires"),[["g_tr",Ht(297,210)]]]],M:[["9:interior","Galerie, 2160 × 1080 px",1],["9:vertical","Entrée, 1080 × 1920 px"],["9:horizontal","Écran large, 1920 × 1080 px",1],["9:quadrado","Publication, 1080 × 1080 px"],["9:mupi1","Écran 1 sur 4",1],["9:mupi2","Écran 2 sur 4"],["9:mupi3","Écran 3 sur 4"],["9:mupi4","Écran 4 sur 4"],["9:quina","Façade d’angle, 1920 × 1320 px",1],["9:tA_quina","Losanges, façade d’angle"],["9:tB_quina","Coupe, façade d’angle"],["9:tA_interior","Losanges, galerie",1],["9:tA_vertical","Losanges, vertical"],["9:tB_interior","Coupe, galerie",1],["9:tB_vertical","Coupe, vertical"],["9:tA_horizontal","Losanges, écran large",1],["9:tB_horizontal","Coupe, écran large"]],MF:[["Pièces","17 boucles, trois scénarios"],["Durée","22 à 24,4 s, sans son"],["Couleur","RVB"],["Principe","Une composition par format, jamais un recadrage"],["Pourquoi","Un écran se lit en passant : gestes lents, peu de mots."]]},kc={id:"nosi",nome:"NOSI, Sunset Sessions",sub:"GRIDX Arena, événement",G:[["Affiches",2,fm("120 exemplaires, 60 par format"),[["n_ah",Ht(700,500)],["n_av",Ht(500,700)]]],["Billet mobile",0,[["Format","1080 × 1920 px"],["Support","Écran de téléphone"],["Couleur","RVB, fond sombre"],["Usage","Code à scanner à l’entrée"],["Pourquoi","Rien à imprimer : le papier reste pour ce que l’on garde."]],[["n_bi","1080 × 1920 px"]]],["Badges et tours de cou",8,gi("90 × 130 mm et 900 × 20 mm","190 exemplaires, quatre accès","Carte PVC mate, 0,76 mm. Ruban polyester satin","Numérique, données variables. Ruban en sublimation","Mousqueton métal et fermoir de sécurité","La couleur du bandeau dit l’accès de loin, avant le nom."),[["n_c_vip","VIP"],["n_c_artista","Artiste"],["n_c_equipa","Équipe"],["n_c_convidado","Invité"],["n_c_verso","Verso"],["n_la","Tour de cou, "+Ht(900,20)]]],["Bracelets",1,gi(Ht(250,25),"3 800 exemplaires, dont 80 VIP","Tyvek, 75 g/m²","Numérique, quadri, numérotation continue","Fermeture adhésive inviolable, prédécoupée","Résiste à l’eau et se détruit si on l’enlève : un bracelet, une personne."),[["n_pv","VIP"],["n_pp","Public"]]],["Bannières",4,pm("950 × 1700 et 1000 × 3000 mm","3 pièces, une par visuel"),[["n_k0",Ht(950,1700)],["n_k1",Ht(1e3,3e3)],["n_k2",Ht(1e3,3e3)]]],["Murs",5,mm,[["n_pa","Mur principal, 12,40 × 2,55 m"],["n_pl","Mur latéral, 2,67 × 2,55 m"],["n_px","Mur du X, dans la galerie"]]],["Panneau sur pied",7,gm("4 exemplaires"),[["n_tr",Ht(297,210)]]],["Mobile",5,gi("Trois formes, "+Ht(2800,2e3),"1 pièce","Carton alvéolaire, 16 mm","UV à plat, quadri recto verso","Découpe à la forme, câbles acier au plafond","Le soleil flotte entre les deux losanges : c’est l’affiche, en volume."),[["n_mo","Losanges et soleil"]]],["Écrans de scène",9,[["Format","Trois écrans, une seule image"],["Couleur","RVB"],["Fichier","Au pixel des écrans de l’Arena"],["Emplacement","Derrière la scène"],["Pourquoi","Le X de GRIDX encadre le DJ, vu du fond de la salle."]],[["n_ef","Visuel d’ouverture"],["n_ex","Losanges, pendant le concert"]]],["GRIDX Arena",2,[["Format","Scène 3D en temps réel"],["Support","Navigateur, ordinateur et téléphone"],["Parcours","Visite guidée, puis libre"],["Interaction","Choix des loges"]],[["n_ar","Vue générale"]],1]],M:[["n:interior","Galerie, 2160 × 1080 px",1],["n:feed","Publication, 1080 × 1350 px"],["v:horizontal","Sur scène, écran large",1],["v:vertical","Sur scène, vertical"],["n:vertical","Entrée, 1080 × 1920 px",1],["m:0","Écran 1 sur 4"],["m:1","Écran 2 sur 4"],["m:2","Écran 3 sur 4"],["m:3","Écran 4 sur 4"],["n:quina","Façade d’angle, 1920 × 1320 px",1],["n:horizontal","Écran large, 1920 × 1080 px"]],MF:[["Pièces","11 boucles, trois scénarios"],["Durée","15,6 à 18 s, sans son"],["Couleur","RVB"],["Principe","Le même soleil, recomposé pour chaque format"],["Pourquoi","Un soleil qui se couche se comprend sans lire."]]},R2=["GRIDX Magazine, numéro 06",8,[...gi("210 × 280 mm, 20 pages","3 000 exemplaires","Couché mat, 150 g/m². Couverture 250 g/m²","Offset, quadri recto verso","Piqué à cheval, deux agrafes. Couverture pelliculée mate","L’offset tient la finesse des photos et la même couleur du premier au dernier exemplaire."),["Typographie","Utile Display et Matter"]]];var ao={g_ah:[992,709],g_av:[750,1050],g_b_corea:[432,648],g_b_endres:[432,648],g_b_poncin:[432,648],g_b_quitin:[432,648],g_b_rippinger:[432,648],g_b_sanchez:[432,648],g_b_van_woensel:[432,648],g_b_verso:[432,648],g_ea:[1e3,688],g_eh:[1e3,563],g_ei:[1e3,500],g_ev:[560,996],g_k0:[560,952],g_k1:[560,952],g_k2:[560,952],g_k3:[560,952],g_k4:[420,1260],g_k5:[420,1260],g_m0:[560,996],g_m1:[560,996],g_m2:[560,996],g_m3:[560,996],g_m4:[560,996],g_m5:[560,996],g_ml:[732,699],g_mo:[1e3,800],g_mp:[1984,408],g_tr:[882,624],n_ah:[1e3,714],n_av:[760,1064],n_bi:[560,996],n_c_artista:[460,664],n_c_convidado:[460,664],n_c_equipa:[460,664],n_c_verso:[460,664],n_c_vip:[460,664],n_eq:[1e3,688],n_k0:[560,996],n_k1:[420,1260],n_k2:[420,1260],n_la:[2e3,44],n_mu:[560,996],n_pa:[2e3,411],n_pl:[760,726],n_pp:[1400,140],n_pv:[1400,140],n_px:[760,1013],n_tr:[882,624],g_ir:[1100,550],g_iv:[1100,550],n_ar:[1100,536],n_mo:[2800,2e3],n_ex:[2200,684],n_ef:[2200,752]};var n_=n=>`img/pecas/${n}.webp`,i_=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),Wr=n=>{let[e,t]=n.split(":");return e==="9"?[M911[t].w,M911[t].h]:e==="m"?[1080,1920]:e==="v"?t==="vertical"?[1080,1920]:[1920,1080]:{quina:[1920,1320],interior:[2160,1080],horizontal:[1920,1080],feed:[1080,1350],vertical:[1080,1920]}[t]},xm=n=>n[1]===":"?Wr(n):ao[n],s_=[[zc,Oc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[kc,Bc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]];function qr(n,e){let t=n.w,i=n.h,s=Math.min(1.06,n.sobe+n.hov),r=n.fo.length;n.fo.forEach((a,o)=>{let l=Math.max(0,Math.min(1,s*1.35-(r-1-o)*.117)),c=l*l*(3-2*l),u=o-(r-1)/2,f=n.fw[o];a.style.transform=`translate3d(${t*.5-f/2+u*t*(.05+c*.15)}px,${i*(.2+.04*o)-c*i*(.5-Math.abs(u+.5)*.06)}px,0) rotate(${c*(u*6+(e?1:-1)*2)}deg)`}),n.fr.style.transform=`perspective(${t*2.4}px) rotateX(${-s*24}deg)`}var vm=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("");var ym=(n,e,t,i)=>{let s=[],r=[],a=0;for(let o of n){let l=xm(o[0])[0]/xm(o[0])[1];r.length&&(o[0][1]===":"&&e>700?o[2]:a+l>e/t*1.12)&&(s.push([r,a]),r=[],a=0),r.push([o,l]),a+=l}return s.push([r,a]),s.map(([o,l])=>{let c=Math.min(t*1.18,(e-i*(o.length-1))/l);return`<div class="li">${o.map(([[u,f],h])=>`<figure style="width:${(h*c).toFixed(1)}px">${u[1]===":"?`<canvas data-m="${u}" role="img" aria-label="${f}" style="height:${c.toFixed(1)}px"></canvas>`:`<img src="${n_(u)}" loading="lazy" decoding="async" alt="${f}" style="height:${c.toFixed(1)}px" class="${/^g_mo$|^n_mo$|^n_ex$/.test(u)?"nu":""}">`}<figcaption>${f}</figcaption></figure>`).join("")}</div>`}).join("")};function Mm(n,e,t,i){let[s,r]=s_[n];return`<header><p class="g">${s.nome}</p><p>${i_(s)} pièces</p><button type="button" id="dfecha">Fermer</button></header>`+s.G.map(([a,o,l,c,u])=>`<section><div class="fx ca"><ul class="ics ${s.id}">${ro([r[o]],false)}</ul><h2 class="g">${a}</h2><dl>${vm(l)}</dl>${u?'<button type="button" class="bt" id="dar">Entrer dans l’Arena</button>':""}</div><div class="gx">${ym(c,e,t,i)}</div></section>`).join("")+`<section><div class="fx ca"><h2 class="g">Pictogrammes</h2><dl><div><dt>Série</dt><dd>${r.length} signes animés</dd></div><div><dt>Fichier</dt><dd>SVG vectoriel, écran et impression</dd></div></dl></div><ul class="ics gde ${s.id}">${ro(r)}</ul></section><section class="mo"><div class="fx ca"><h2 class="g">Motion</h2><dl>${vm(s.MF)}</dl></div><div class="gx">${ym(s.M,e,t,i)}</div></section><p class="nt">Tirages, supports et procédés : propositions de l’auteur. Projet conceptuel.</p>`}var _m=n=>`${Ks}pecas/${n}.webp`,Sm=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),r_=[[zc,Oc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[kc,Bc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]],a_="M0 8.5C0 4 3 1 7.5 1H34C38 1 40 2.2 42.5 5L46.5 9.5C48.5 11.7 50.5 13 54 13H92.5C97 13 100 16 100 20.5V72C100 76.5 97 79 92.5 79H7.5C3 79 0 76.5 0 72Z",o_="M0 6.5C0 2.5 2.5 0 6.5 0H40C44 0 46 1.2 48.5 3.7L51 6.2C53.5 8.7 55.5 9.5 59 9.5H93.5C97.5 9.5 100 12 100 16V49.5C100 53.5 97.5 56 93.5 56H6.5C2.5 56 0 53.5 0 49.5Z",bm=n=>{let[e,t,i,s]=r_[n];return(n?"":Bh+`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="pfu" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0126582)" d="${a_}"/></clipPath><clipPath id="pfr" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0178571)" d="${o_}"/></clipPath></svg>`)+`<section class="dz p${e.id}" id="d${n}"><div class="dl"><p class="n">Dossier<b>${e.nome}</b></p><div><h2>Toute la campagne, pièce par pièce.</h2><p>${Sm(e)} pièces, de l’invitation aux animations, avec leurs formats, supports et tirages. Ouvrez le dossier, puis touchez une pièce pour la voir en grand.</p></div></div>
  <button type="button" class="pasta" aria-label="Ouvrir le dossier ${e.nome}, ${Sm(e)} pièces"><span class="tr"><img src="${_m(s)}" alt=""></span>${i.map(r=>`<img class="fo" src="${_m(r)}" alt="" style="aspect-ratio:${ao[r][0]}/${ao[r][1]}">`).join("")}<span class="fr"><span class="vd"></span><b class="g">${e.nome}</b><small>Ouvrir le dossier</small><i class="mais"><svg viewBox="0 0 16 16"><path d="M8 2V14M2 8H14"/></svg></i></span></button><ul class="ics gde ${e.id==="911"?"i911":"nosi"}">${ro(t)}</ul></section>`},Tm=n=>({e:n.querySelector(".pasta"),fo:[...n.querySelectorAll(".fo")],fr:n.querySelector(".fr"),sobe:0,hov:0,w:1,h:1,fw:[1,1,1,1]});function Am(n,e){n.sec.style.setProperty("--pw",e+"px"),n.w=e,n.h=e*.79,n.fw=n.fo.map(t=>{let[i,s]=t.style.aspectRatio.split("/").map(Number),r=e*.5*i/s,a=Math.min(1,e*.62/r);return t.style.height=e*.5*a+"px",r*a}),qr(n,n.i)}var wm=(...n)=>Mm(...n).replaceAll('class="ics 911"','class="ics i911"').replace('class="ics gde 911"','class="ics gde i911"');var lo=Array.from({length:20},(n,e)=>"p"+String(e+1).padStart(2,"0")),zh={},km=async(n,e)=>{if(tt){let r=new Image;return r.src=`img/leve/${n}.webp`,await r.decode(),r}let t=new Image,i=zh[n]&&URL.createObjectURL(zh[n]);t.src=i||PAGINAS[n],await t.decode();let s=document.createElement("canvas");return s.width=Math.min(e,t.naturalWidth),s.height=Math.round(s.width*t.naturalHeight/t.naturalWidth),s.getContext("2d").drawImage(t,0,0,s.width,s.height),i?URL.revokeObjectURL(i):await new Promise(r=>s.toBlob(a=>{a&&(zh[n]=a),r()},"image/jpeg",.92)),s},$e=n=>document.querySelector(n),is=n=>[...document.querySelectorAll(n)],Pt=document.documentElement,ws=$e("#corpo"),nn=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),An=(n,e,t)=>n+(e-n)*t,Pn=n=>(n=nn(n),n*n*n*(n*(n*6-15)+10)),We=matchMedia("(prefers-reduced-motion: reduce)").matches,ns="power3.inOut",Hm=()=>new Promise(n=>(window.requestIdleCallback||(e=>setTimeout(e,30)))(n,{timeout:300})),As=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=`js-48526c04/${tt&&/^(nosi|expo911|mupis|vivo)$/.test(n)?"m-":""}${n}.js`,i.onload=e,i.onerror=t,document.head.append(i)}),Vm=[{t:"rev",id:"r1",f:[0,5],zi:9,sitio:"FACH9",leg:["GRIDX Magazine, numéro 06","210 × 280 mm, 20 pages"],nota:["Vingt pages au format 210 × 280 mm, mises en page spécialement pour cette candidature. La grille, les marges, les colonnes, la hiérarchie des titres et le rythme des doubles pages ont été pensés pour ce projet. L’identité est celle de GRIDX&nbsp;; la mise en page est la mienne.","Numéro fictif, projet conceptuel."]},{t:"txt",n:"(01)",s:"Exposition 911",h:"The Shape of Speed",p:"Trois générations de 911, trois losanges, une seule coupe. Elle ouvre une page du magazine, puis elle sort&nbsp;: sur la façade, sous la verrière, dans la main.",o:[["Identité de l’exposition","Logo, grille, couleur"],["Animations","Façade, galerie, parking"],["Signalétique","Mur, bannières, mobile"],["Imprimés","Affiches, invitation, badges"]]},{t:"pcs",q:911,L:[["g-ex","me"],["g-le","me"],["g-pk","gr"],["g-mu","gr"],["g-co","me","claro"],["g-ph","me","claro"],["g-an","gr"],["g-ac","gr","claro"],["g-su","gr"],["g-af","gr","claro"],["g-ga","gr"]]},{t:"dos",i:0},{t:"rev",id:"r2",grelha:1,zi:17,sitio:"FACH",k:"n-fa",leg:["GRIDX Magazine, numéro 06","Pages 18 et 19"]},{t:"txt",n:"(02)",s:"Événement",h:"NOSI, Sunset Sessions",p:"Un DJ luxembourgeois passé des scènes locales à Tomorrowland. Sunset Sessions imagine son retour à la maison : un soleil entre deux losanges, de la page 18 jusqu’au bracelet.",o:[["Identité de l’événement","Affiche, soleil, losanges"],["Animations","Façade, galerie, ascenseurs"],["Signalétique","Bannières, murs imprimés"],["Accès","Billet, badges, bracelets"]]},{t:"pcs",q:"nosi",L:[["n-mi","gr"],["n-cr","me","claro"],["n-ph","me","claro"],["n-an","gr"],["n-ti","me al","claro"],["n-af","me al","claro"],["n-cl","gr"],["n-pu","me pe","claro"],["n-mx","me pe"],["n-mu","gr"],["n-li","me"],["n-le","me"],["n-pk","gr"]]},{t:"dos",i:1},{t:"txt",n:"(03)",s:"GRIDX Arena",h:"Et maintenant, réservez votre&nbsp;place.",p:"La réservation commence sur le site de GRIDX et se termine devant la scène. Suivez le point : il vous emmène jusqu’à votre place, puis au billet.",o:[["Format","Scène 3D en temps réel"],["Réservation","Simulée, prix fictifs"]]},{t:"arena"},{t:"txt",n:"(04)",s:"Profil",perfil:1,h:"David Cruz",p:"Né au Luxembourg, j’ai grandi au Portugal. Après mes études à Lisbonne, je suis revenu en 2021 pour travailler en agence.",o:[["Expérience","PC3 Creative, 2021–2025"],["&nbsp;","Projets indépendants, 2025–2026"],["Formation","Master en design de communication, Lisbonne"],["Langues","Portugais, français C1, anglais B2"],["Outils","Adobe CC, Figma, Framer, Wix, WordPress"],["IA","ChatGPT, Claude, Higgsfield"]]},{t:"proj",L:[{n:"Car Protect Center",s:"Une identité visuelle inspirée des circuits automobiles.",p:["Pour l’ouverture de son espace au GRIDX, Car Protect Center renouvelle son identité. Le défi était de moderniser cette marque haut de gamme et de créer un signe lisible à toute échelle.","Deux lignes rouges parallèles dessinent le monogramme CPC comme un circuit vu du ciel. Le signe se décline sur la signalétique, les vêtements et les supports numériques."],o:[["Client","Car Protect Center (CPC)"],["Espace physique","À GRIDX"],["Rôle","Refonte de l’identité visuelle"],["Discipline","Branding, motion design, communication visuelle"],["Cadre","Projet réel, en agence"]],im:[["cpc01","Atelier Car Protect Center avec l’enseigne lumineuse"],["cpc02","Construction du logo CPC sur sa grille"],["cpc03","Monogramme CPC rouge sur une façade"],["cpc04","Enseigne lumineuse CPC"],["cpc05","Cartes de visite CPC"],["cpc06","Affiche CPC dans un parking"],["cpc07","Vêtements de travail CPC"],["cpc08","Icône CPC sur un téléphone"],["cpc09","Affiche CPC entre deux escaliers mécaniques"],["cpc10","Site CPC sur un ordinateur portable"],["cpc11","Casquette et veste CPC"],["cpc12","Publication CPC avec une voiture rouge"]]},{n:"AITAX13",l:1,s:"Identité visuelle et web design pour l’intelligence fiscale.",p:["AITAX13 aide les multinationales à analyser leurs données fiscales pays par pays grâce à l’IA. Le défi consistait à rendre ce sujet complexe accessible tout en inspirant confiance.","Le dégradé du cyan au bleu profond et les séries de barres évoquent les flux de données. Le X prolongé vers le 13 en indice devient un signe autonome."],o:[["Client","AITAX13"],["Rôle","Identité visuelle et web design"],["Discipline","Branding, web design, communication visuelle, motion design"],["Cadre","Projet réel, en agence"]],im:[["axondes","Logo AITAX13 sur des ondes bleues, animation","2283/1457","aitax_ondes"],["ax01","Affichage AITAX13 dans un couloir","3/2"],["ax02","Construction du logo AITAX13"],["ax03","Site AITAX13 sur téléphone et ordinateur portable","3/2"],["axstation","Affichage animé AITAX13 dans une station","1350/1920","aitax_station"],["ax04","Charte graphique AITAX13, logo","16/9"],["ax05","Coffret AITAX13","3/2"],["ax06","Casquette et sweat AITAX13","3/2"],["ax07","Publications AITAX13"],["ax08","Panneau AITAX13 sur une façade","3/2"],["ax09","Classeur AITAX13 ouvert","3/2"],["ax10","Charte graphique AITAX13, symbole, couleurs et typographie","16/9"],["ax11","Application AITAX13 sur un appareil","3/2"]]},{n:"ServiPay",l:1,s:"De la carte bancaire à la carte de visite.",p:["Comment rendre ServiPay reconnaissable dès le premier échange avec un commerçant&nbsp;? Lors d’un rendez-vous, tout tient parfois dans une carte de visite.","J’ai repris les codes d’une carte bancaire. Au recto, une puce et le symbole du sans contact. Au verso, les coordonnées du conseiller. Le dégradé rose et violet relie les supports imprimés aux interfaces de la boutique."],o:[["Client","ServiPay"],["Rôle","Design graphique, web design et motion design"],["Année","2026"],["Discipline","Fintech, paiement, web"],["Cadre","Projet réel, en agence"]],im:[["spcarte","Carte de visite ServiPay, de la carte bancaire à la main, animation","4/5","servipay_carte"],["sp01","Carte de visite ServiPay, recto et verso","3/2"],["sp02","Pochette et flyer ServiPay","3/2"],["spsite","Site ServiPay, animation","16/9","servipay_site"],["sp03","Cartes de visite ServiPay","16/9"],["sp04","Carte promotionnelle ServiPay tenue à deux mains"],["spshop","Boutique en ligne ServiPay, animation","16/9","servipay_boutique"],["spcamp","Campagne ServiPay pour les réseaux sociaux, animation","4/5","servipay_campagne.mp4"],["sp05","Série de cartes de visite ServiPay","1220/1181"],["sppay","Page de paiement en ligne ServiPay, animation","16/9","servipay_paiement"]]}]},{t:"fim"}],un={};for(let n in Fh)for(let e of Fh[n].P)un[e.k]={...e,c:n};var l_='<section class="rv reserve" id="c-arena"><img src="img/leve/rmac.webp" width="1170" height="870" alt="Le site gridx.lu avec NOSI, Sunset Sessions en page d’accueil" loading="lazy"><button type="button" class="bt" id="vaibil">Réserver mon billet</button><figure id="bil"><img src="img/leve/rbil.webp" width="800" height="1550" alt="Le billet NOSI, Sunset Sessions dans un téléphone" loading="lazy"><figcaption>Votre billet est prêt.<span>Billet fictif, réservation simulée</span></figcaption></figure></section>';if(tt){Object.assign(Vm.find(e=>e.n==="(03)"),{s:"Réservation",p:"La réservation commence sur le site de GRIDX et se termine sur votre téléphone.",o:[["Format","Site et billet numérique"],["Réservation","Simulée, prix fictifs"]]});let n=$e("#menu [data-v=s3]");n.innerHTML="Réservation<span>Le billet NOSI</span>",$e("#livre").remove()}un.arena={n:"GRIDX Arena"};Object.assign(un["g-ac"],{tipo:"palco",q:"cr9"});Object.assign(un["g-an"],{im:"clara911",cx:[0,1]});Object.assign(un["n-an"],{cx:[0,1]});Object.assign(un["g-ga"],{cx:[.33,.84]});Object.assign(un["n-mu"],{cx:[.33,.85]});Object.assign(un["n-mx"],{cx:[.1,.66]});un["g-su"]={k:"g-su",c:"911",onde:"Dans la galerie de GRIDX",n:"Affiches suspendues, proposition",m:"1000 × 1700 mm",tipo:"foto",im:"galeria911",cx:[0,1],alt:"Quatre affiches de l’exposition 911 suspendues dans la galerie GRIDX"};un["n-mi"]={k:"n-mi",c:"nosi",onde:"Dans GRIDX",n:"Quatre écrans, un seul mouvement",m:"4 × 1080 × 1920 px",tipo:"sitio",de:"MURON",alt:"Le soleil de NOSI passe d’un écran à l’autre sur les quatre écrans de la galerie"};delete un["g-mu"].pan;un["g-pk"]={k:"g-pk",c:"911",onde:"Parking de GRIDX",n:"Grand écran du parking",m:"1080 × 1920 px, 24,4 s",tipo:"sitio",de:"EST9",alt:"La coupe d’une 911 sur le grand écran vertical du parking de GRIDX"};un["n-pk"]={k:"n-pk",c:"nosi",onde:"Parking de GRIDX",n:"Grand écran du parking",m:"1080 × 1920 px, 18 s",tipo:"sitio",de:"EST",alt:"Le soleil de NOSI s’ouvre sur la scène, sur le grand écran vertical du parking de GRIDX"};un["n-cl"]={k:"n-cl",c:"nosi",onde:"Sous la verrière de GRIDX",n:"Mobile et bannières",m:"2800 × 2000 et 1000 × 3000 mm",tipo:"foto",im:"clara",cx:[0,1],alt:"Mobile de NOSI, deux losanges et un soleil, suspendu avec deux bannières sous la verrière de GRIDX"};var c_={clara911:1.0526,clara:1.0526,galeria:1.947,galeria911:1.947,mur:1.3333,mur911:1.3333,murx:1.4943};un["n-fa"].de="FACH";var Vh=(n,e)=>{n.setAttribute("aria-expanded",e),e&&n.classList.add("visto");let t=n.nextElementSibling;t.inert=!e,(n.closest(".pc")||n.closest(".st")).classList.toggle("ab",e),e&&(t.scrollTop=0)};document.addEventListener("click",n=>{let e=n.target.closest(".ma"),t=n.target.closest(".fx");is(".ma[aria-expanded=true]").forEach(i=>i!==e&&(t||!n.target.closest(".fi"))&&Vh(i,false)),e&&Vh(e,e.getAttribute("aria-expanded")!=="true")});addEventListener("keydown",n=>{n.key==="Escape"&&is(".ma[aria-expanded=true]").forEach(e=>{Vh(e,false),e.focus({preventScroll:true})})});var u_=["Ce magazine n’existe pas. | Je l’ai imaginé pour vous.","Vingt pages pour découvrir GRIDX au printemps&nbsp;: l’automobile, la table, l’art, le sport, la mode et la musique.","Puis deux de ses histoires sortent du papier."],h_=`<section id="contact"><p class="n">(06)<b>Contact</b></p>
<div class="ca"><h2>Une identité.<br>De multiples expressions.</h2><div class="lt"><p>«&nbsp;Ce qui me séduit chez GRIDX, c’est son univers contemporain, technologique et résolument tourné vers l’avenir.</p><p>Au-delà du lieu lui-même, je suis particulièrement sensible à la richesse et à la modularité de son identité visuelle. Une identité forte, mais suffisamment ouverte pour permettre de multiples expressions créatives, à travers différents univers, supports et expériences.</p><p>En tant que designer, j’y vois un environnement stimulant, propice à l’expérimentation, à l’innovation et à l’expression créative.</p><p>C’est cette conviction qui m’a donné envie d’imaginer une candidature différente, en explorant le potentiel de votre identité à travers ma propre sensibilité graphique.</p><p>Non seulement pour vous montrer ce que je sais faire, mais aussi ce que nous pourrions créer ensemble.&nbsp;»</p><p class="as">David Cruz</p></div></div>
<div class="cb"><div><h2>Fin de la lettre.<br>Et si on en parlait&nbsp;?</h2><p>Merci d’avoir pris le temps de la lire.</p></div><div><ul><li><a href="mailto:davidcruzstudio@gmail.com">davidcruzstudio@gmail.com</a></li><li><a href="tel:+352661669912">+352 661 669 912</a></li><li>Portfolio <a href="https://davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li><li>Instagram <a href="https://www.instagram.com/davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li></ul><p class="mi">Création et direction artistique&nbsp;: David Cruz. Projet conceptuel indépendant, non commandé par GRIDX. GRIDX et ses éléments de marque restent la propriété de leurs titulaires respectifs. Les événements présentés sont fictifs. Les créations originales de David Cruz restent protégées par le droit d’auteur.</p></div></div></section>`,ft,Ne,Tt,Vc={c0:0,c1:0},Hi=[],Vt=[];for(let n of Vm){if(n.t==="txt"&&ws.insertAdjacentHTML("beforeend",`<section class="tt" id="s${n.n.slice(2,3)}"><p class="n">${n.n}<b>${n.s}</b></p><div class="c"><h2>${n.h}</h2><p>${n.p}</p><ul class="o">${n.o.map(([e,t])=>`<li>${e}<span>${t}</span></li>`).join("")}</ul></div></section>`),n.t==="rev"){ws.insertAdjacentHTML("beforeend",`<section class="rv" id="${n.id}"><div class="st"><img class="pz" alt=""><div class="fa" id="p-${n.id}"></div><p class="le">${n.leg[0]}<span>${n.leg[1]}</span></p><p class="di"></p>${n.nota?`<div class="no"><p>${n.nota[0]}</p><p class="mi">${n.nota[1]}</p></div><div class="mg">${Uc({n:"GRIDX Magazine, numéro 06"},"mag")}</div><div class="mot">${u_.map(i=>`<p>${i.split(" ").map(s=>s==="|"?"<br>":`<span>${s}</span>`).join(" ")}</p>`).join("")}</div>`:""}</div></section>`);let e=$e("#"+n.id),t={...n,e,st:e.firstElementChild,fa:e.querySelector(".fa"),S:Ja(Ka[n.sitio]),s:0,ent:0,P:0,pz:e.querySelector(".pz"),no:e.querySelector(".no"),le:e.querySelector(".le"),di:e.querySelector(".di"),mg:e.querySelector(".mg")};t.fa.append(t.S.el),t.fa.insertAdjacentHTML("beforeend",Uc(un[n.k||"g-fa"],n.k||"g-fa")),Vt.push(t)}if(n.t==="arena"&&ws.insertAdjacentHTML("beforeend",tt?l_:'<section class="rv" id="c-arena"><div class="st">  <canvas id="mac" aria-hidden="true"></canvas>  <div id="gx"><div class="pag">    <div class="he"><div class="fo"></div><i class="so"></i><div class="hx"><b>NOSI, Sunset Sessions</b><span>12 juin 2027, GRIDX Arena [CONCEPT]</span><em>Réserver mon billet</em></div></div>    <div class="ic"><img src="img/gxi.webp" alt=""><p><span>Mobilité</span><span>Shopping</span><span>Événements</span><span>Gastronomie</span><span>Musées</span><span>Hôtel</span></p></div>    <div class="di"><img src="img/gxa.webp" alt=""><p>GRIDX est la première destination multi-expériences d’Europe, au Luxembourg. Art digital, gastronomie, artisanat, shopping, mobilité et événements, réunis en un seul lieu.</p><img src="img/gxb.webp" alt=""></div>    <h3>Événements</h3>    <div class="ev"><article class="n1"><canvas width="900" height="900"></canvas><header><span>12 juin 2027</span><b>NOSI, Sunset Sessions</b><span>GRIDX Arena [CONCEPT]</span></header><em>Réserver mon billet</em></article>      <article><img src="img/gx1.webp" alt=""><header><span>4 – 17 janvier 2027</span><b>Reset Yourself</b></header></article><article><img src="img/gx2.webp" alt=""><header><span>28 novembre 2026 – 3 janvier 2027</span><b>The Lost Package</b></header></article>      <article><img src="img/gx3.webp" alt=""><header><b>Carte cadeau</b></header></article><article><img src="img/gx4.webp" alt=""><header><span>12 décembre 2026 – 31 mars 2027</span><b>Automotive Legends</b></header></article></div>  </div><nav><span class="me">Menu</span><svg viewBox="448.481 106.564 183.038 45.853" aria-hidden="true"></svg><span>[CONCEPT] FR</span></nav></div>  <div id="ar3"></div>  <div id="tel1" aria-hidden="true"><img src="img/ticket.webp" alt=""></div><p id="tfi">Votre billet est prêt.<span>Billet fictif, réservation simulée</span></p>  <ol id="pas"><li>1&ensp;Choisir sa place</li><li>2&ensp;Confirmer</li><li>3&ensp;Votre billet</li></ol>  <button type="button" id="hs"><i></i><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M8.300 14.500V4.200a2 2 0 0 1 4 0v7.600l6.400 1.300c1.500.3 2.500 1.700 2.300 3.200l-.9 6.200c-.3 2-2 3.500-4 3.500h-3.300c-1.400 0-2.700-.6-3.600-1.700L3.700 17.900c-.7-.9-.6-2.200.3-2.900.8-.7 2-.6 2.700.1Z" fill="#fff" stroke="#111" stroke-width="1.300" stroke-linejoin="round"/></svg><span></span></button>  <div id="fb"><button class="bt" id="entra" type="button">Explorer librement l’Arena</button><button type="button" id="segue">Continuer</button></div></div></section>'.replaceAll('src="img/',`src="${Ks}`)),n.t==="proj"&&n.L.length&&ws.insertAdjacentHTML("beforeend",`<section id="projets"><p class="n">(05)<b>Portfolio</b></p>${n.L.map(e=>`<article class="pjt${e.l?" lg":""}"><div class="pt"><h2>${e.n}</h2><p class="sb">${e.s}</p>${e.p.map(t=>`<p>${t}</p>`).join("")}<ul class="o">${e.o.map(([t,i])=>`<li>${t}<span>${i}</span></li>`).join("")}</ul></div><div class="des" role="group" aria-label="Images du projet ${e.n}"><div class="fio">${[0,1].map(t=>e.im.map(([i,s,r,a])=>`<button type="button"${r?` style="aspect-ratio:${r}"`:""}${a?` data-h="${a}" data-k="${t}"`:""}${t?' tabindex="-1" aria-hidden="true"':""} aria-label="Agrandir : ${s}"><img data-s="${i}" alt="${s}" draggable="false"></button>`).join("")).join("")}</div><button type="button" class="pa" aria-pressed="false">Pause</button></div></article>`).join("")}<p class="pl"><a href="https://davidcruz.studio" target="_blank" rel="noopener">Voir tout le portfolio sur davidcruz.studio</a></p></section>`),n.t==="dos"&&ws.insertAdjacentHTML("beforeend",bm(n.i)),n.t==="fim"&&ws.insertAdjacentHTML("beforeend",h_),n.t==="pcs"){let e=document.createElement("section");e.className="pcs",ws.append(e);for(let[t,i,s]of n.L){let r=un[t];e.insertAdjacentHTML("beforeend",`<figure class="pc ${i}${r.tipo==="foto"?" foto":""}" id="p-${t}" data-f="${s||""}"><div class="q" role="img" aria-label="${r.alt}"></div><div class="mz">${Uc(r,t)}</div><figcaption>${r.n}<span>${r.m}</span></figcaption></figure>`);let a=$e("#p-"+t),o={p:r,el:a,q:a.querySelector(".q"),t:0,on:false,zi:0};if(Hi.push(o),r.tipo==="sitio")o.S=Ja(Ka[r.de]),o.q.append(o.S.el);else if(r.tipo==="foto"){o.q.style.setProperty("--ar",c_[r.im]),o.q.innerHTML=`<picture><source media="(min-width:801px)" srcset="img/${r.im}.webp"><img loading="lazy" src="img/${r.im}_m.webp" alt=""></picture>`;let l=o.im=o.q.querySelector("img")}else if(r.tipo==="plano"){o.q.innerHTML=r.im.map(l=>`<img src="${Ks}${l}.webp" alt="" decoding="async">`).join("");for(let l of o.q.children)l.onload=()=>Rs()}}}}is(".tt").at(-1).insertAdjacentHTML("beforeend",'<div class="re"><img src="'+Ks+'portrait.webp" alt="David Cruz"></div>');is(".tt").at(-1).id="profil";var er=[],Em=n=>We||tt&&/station|site|boutique|paiement|carte/.test(n),Gh=(n,e)=>{if(/mp4$/.test(n)){let s=document.createElement("video"),r={f:s,ok:false,on:false,pz:a=>{r.on=a,r.ok&&(a?s.play().catch(()=>0):s.pause())}};return s.muted=s.loop=s.playsInline=true,s.preload="auto",s.setAttribute("muted",""),s.setAttribute("aria-hidden","true"),s.oncanplay=()=>{r.ok||(r.ok=true,s.classList.add("ok"),r.pz(r.on))},s.src=`projets/${n}`,er.push(r),r}let t=document.createElement("iframe"),i={f:t,ok:false,on:false,pz:s=>{i.on=s,i.ok&&t.contentWindow?.postMessage(s?"ax:va":"ax:para","*")}};return t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="",t.src=`projets/${n}.html${e?"#c":""}`,er.push(i),i};addEventListener("message",n=>{if(n.data!=="ax:pronto")return;let e=er.find(t=>t.f.contentWindow===n.source);e&&(e.ok=true,e.f.classList.add("ok"),e.pz(e.on))});var d_=n=>{let e=dt.el,t=e.firstElementChild;setTimeout(()=>{if(!dt.on||e.firstElementChild!==t)return;let i=Gh(n,true);i.f.className="gi",i.f.style.width=t.offsetWidth+"px",i.f.style.height=t.offsetHeight+"px",dt.ax=i,i.on=true,e.append(i.f)},900)},Gm=is(".des").map(n=>{let e=n.querySelector(".fio"),t=n.querySelector(".pa"),i={e:n,fio:e,x:0,v:0,on:false,sobre:false,foco:false,pausa:We,ag:null},s=()=>{let l=e.scrollWidth/2||1;i.x=(i.x%l+l)%l,e.style.transform=`translate3d(${-i.x}px,0,0)`};i.larga=[],new IntersectionObserver(l=>{let c=l.at(-1).isIntersecting;e.style.visibility=c?"":"hidden",c||i.larga.forEach(u=>u())},{rootMargin:"60% 0px"}).observe(n),i.passo=l=>{if(!(!i.on||dt.on)){if(!i.ag){let c=i.pausa||i.sobre||i.foco?0:Tt?34:46;if(i.v+=(c-i.v)*(1-Math.exp(-l*1.9)),Math.abs(i.v)<.05)return;i.x+=i.v*l}s()}},new IntersectionObserver(([l],c)=>{l.isIntersecting&&(c.disconnect(),e.querySelectorAll("img").forEach(u=>{u.decoding="async",u.src=`img/${u.dataset.s}${Tt?"_m":""}.webp`}))},{rootMargin:"150% 0px"}).observe(n),new IntersectionObserver(([l])=>{i.on=l.isIntersecting}).observe(n),e.querySelectorAll("[data-h]").forEach(l=>{let c=l.dataset.h;if(Em(c))return;let u=null,f=l!==e.firstElementChild;f||l.classList.add("es"),i.larga.push(()=>{if(!u)return;let h=er.indexOf(u);h>=0&&er.splice(h,1),u.f.pause&&(u.f.pause(),u.f.removeAttribute("src"),u.f.load()),u.f.remove(),u=null}),new IntersectionObserver(([h])=>{h.isIntersecting&&!u&&(u=Gh(c,f),l.append(u.f),f||setTimeout(()=>u?.ok||l.classList.remove("es"),5e3))},{rootMargin:"60% 30%"}).observe(l),new IntersectionObserver(([h])=>{l._v=h.isIntersecting,u?u.pz(l._v):l._v&&(u=Gh(c,f),l.append(u.f),u.on=true)},{threshold:.12}).observe(l)});let r=()=>{t.textContent=i.pausa?"Lecture":"Pause",t.setAttribute("aria-pressed",i.pausa)};r(),t.onclick=()=>{i.pausa=!i.pausa,r()},n.addEventListener("pointerenter",l=>{l.pointerType==="mouse"&&(i.sobre=true)}),n.addEventListener("pointerleave",()=>{i.sobre=false}),e.addEventListener("focusin",l=>{if(!l.target.matches(":focus-visible"))return;i.foco=true;let c=l.target;i.x=c.offsetLeft,i.v=0,n.scrollLeft=0,s()}),e.addEventListener("focusout",()=>{i.foco=false});let a=0;e.addEventListener("pointerdown",l=>{l.button||(i.ag={x:l.clientX,t:performance.now(),v:0},a=0)}),addEventListener("pointermove",l=>{if(!i.ag)return;let c=l.clientX-i.ag.x,u=performance.now();c&&(a+=Math.abs(c),i.x-=c,i.ag.v=An(i.ag.v,-c/Math.max(8,u-i.ag.t)*1e3,.5),i.ag.x=l.clientX,i.ag.t=u,s())});let o=()=>{i.ag&&(i.v=performance.now()-i.ag.t<90?nn(i.ag.v,-1600,1600):0,i.ag=null)};return addEventListener("pointerup",o),addEventListener("pointercancel",o),n.addEventListener("wheel",l=>{Math.abs(l.deltaX)<=Math.abs(l.deltaY)||(l.preventDefault(),i.x+=l.deltaX,s())},{passive:false}),e.onclick=l=>{let c=l.target.closest("button");if(!c||a>6)return;let u=c.firstElementChild;dt.abre(u.currentSrc||u.src,u.alt,u.getBoundingClientRect()),c.dataset.h&&!Em(c.dataset.h)&&d_(c.dataset.h)},i.pinta=s,i}),f_=is(".dz").map((n,e)=>{let t=Tm(n);t.i=e,t.sec=n,new IntersectionObserver(([s],r)=>{s.isIntersecting&&(r.disconnect(),We?(t.sobe=1,qr(t,e)):(gsap.to(t,{sobe:1,duration:1.7,ease:ns,onUpdate:()=>qr(t,e)}),gsap.fromTo(n.querySelectorAll(".ics li"),{opacity:0,y:14},{opacity:1,y:0,duration:.9,ease:ns,stagger:.05,delay:.35})))},{threshold:.35}).observe(n.querySelector(".pasta"));let i=s=>{!We&&t.sobe>.9&&gsap.to(t,{hov:s,duration:.8,ease:ns,onUpdate:()=>qr(t,e)})};return t.e.onpointerenter=s=>s.pointerType==="mouse"&&i(.1),t.e.onpointerleave=()=>i(0),t.e.onclick=()=>on.abre(e,t.e),t}),on={on:false,abre(n,e){let t=$e("#dos"),i=Tt?0:Math.min(300,ft*.24),s=t.clientWidth-(Tt?40:96+i);if(on.on=true,on.de=e,tt&&!on.video&&(on.video=true,VIVO.carrega()),t.className="d"+n,t.style.setProperty("--ld",i+"px"),t.innerHTML=wm(n,s,Tt?210:Math.min(Ne*.42,460),Tt?10:14),t.scrollTop=0,t.inert=false,Pt.classList.add("preso"),t.style.visibility="visible",We)gsap.set(t,{clipPath:"none"});else{let a=e.getBoundingClientRect();gsap.fromTo(t,{clipPath:`inset(${Math.max(0,a.top)}px ${Math.max(0,ft-a.right)}px ${Math.max(0,Ne-a.bottom)}px ${Math.max(0,a.left)}px)`},{clipPath:"inset(0px 0px 0px 0px)",duration:1,ease:ns}),gsap.fromTo([...t.querySelectorAll("figure")].slice(0,14),{opacity:0,y:30},{opacity:1,y:0,duration:.9,ease:ns,stagger:.04,delay:.45})}Yt.arma(t),t.querySelector("#dfecha").onclick=()=>on.fecha(),t.querySelector("#dfecha").focus({preventScroll:true});let r=t.querySelector("#dar");r&&(r.onclick=()=>{on.fecha(),mt.abre()})},fecha(){if(!on.on)return;on.on=false;let n=$e("#dos");n.inert=true,Pt.classList.remove("preso"),gsap.to(n,{opacity:0,duration:We?0:.45,onComplete:()=>{n.style.visibility="hidden",n.style.opacity="",n.innerHTML="",Yt.L=[]}}),on.de?.focus({preventScroll:true})}},Rm=(n,e,t)=>{let[i,s]=e.split(":"),[r]=Wr(e),a=n.getContext("2d"),o=n.width/r;if(a.setTransform(o,0,0,o,0,0),i==="9"){let l=window.M9(s);l.pinta(a,t%l.T)}else i==="n"?NOSI.pinta(a,s,t%NOSI.T):i==="m"?MUPIS.pinta(a,+s,t%MUPIS.T):VIVO.pinta(a,s,t%VIVO.T,We)},Yt={L:[],g:null,arma(n){Yt.io?.disconnect(),Yt.L=[...n.querySelectorAll("canvas[data-m]")].map(e=>{let[t,i]=Wr(e.dataset.m),s=Math.min(devicePixelRatio,2),r=Math.min(t,e.parentNode.clientWidth*s);return e.width=Math.round(r),e.height=Math.round(r*i/t),{cv:e,k:e.dataset.m,t:0,on:false}}),Yt.io=new IntersectionObserver(e=>e.forEach(t=>{let i=Yt.L.find(s=>s.cv===t.target);i&&(i.on=t.isIntersecting)}),{root:n,rootMargin:"60px"}),Yt.L.forEach(e=>Yt.io.observe(e.cv))},passo(n,e){if(!co)return;if(Yt.g){Yt.g.t+=n,Rm(Yt.g.cv,Yt.g.k,We?7:Yt.g.t);return}if(!on.on)return;let t=Yt.L.filter(i=>i.on);t.forEach((i,s)=>{We&&i.f||(i.t+=n,!(i.f&&t.length>1&&(s+e)%Math.min(3,t.length))&&(i.f=1,Rm(i.cv,i.k,We?7:i.t+1)))})}};$e("#dos").addEventListener("click",n=>{let e=n.target.closest(".gx figure")?.querySelector("canvas");if(e){let i=Yt.L.find(s=>s.cv===e);dt.abre("",e.getAttribute("aria-label"),e.getBoundingClientRect(),i);return}let t=n.target.closest(".gx figure")?.querySelector("img");t&&dt.abre(t.currentSrc||t.src,t.alt,t.getBoundingClientRect())});addEventListener("keydown",n=>n.key==="Escape"&&!dt.on&&on.fecha());var co=false,ht=null,es=document.createElement("canvas"),Wh={e:0,s:0},Wm={r:0},qh={e:0,s:0,ch:2.7,nomes:["g1","g2","g3"],verso:"gv",fita:"gl",co:[1.5,2.35,.6],ca:[-1.1,2.4,.7],rt:.72},Mt=tt?null:nm(),Xh={e:0},p_={};window.M9=n=>p_[n]||=A911(M911[n]);var tr=$e("#c-arena"),Yh=()=>{let n=Math.min(ft*(Tt?.94:.6),Ne*.58*1.5),e=n/1.5;return{x:(ft-n)/2,y:(Ne-e)/2,w:n,h:e}},Gn={v0:.028,vl:.46,g0:.5,gl:.116,pl:.64,q0:.672,q1:.93},m_={q0:.1,q1:.86},uo=(n,e)=>n.e.offsetTop+n.P+e*(n.e.offsetHeight-Ne-n.P),g_=n=>nn((scrollY-n.e.offsetTop-n.P)/(n.e.offsetHeight-Ne-n.P));function qm(){ht?.mede(ft,Ne,Yh());let n=Vt[0].no;if(ht&&!Tt){let e={...ht.v};Object.assign(ht.v,{zi:0,f:0,s:0,dy:0,e:1}),ht.pinta();let t=ft/2-ht.rect().w/2,i=Math.min(290,t-72);n.style.width=i+"px",n.style.left=(t-i)/2+"px",Object.assign(ht.v,e),n.style.top="";let s=ht.larg()*.54,r=Math.min(ft/2-24,s+72);fo.forEach((a,o)=>{a.style.left=ft/2+(o?r-44:-r)+"px",a.style.top=Ne/2-22+"px",a.style.setProperty("--so","0px")}),Vc={c0:0,c1:0}}else if(Tt){n.style.left=n.style.width="";let e=52,t=62,i=44,s=n.offsetHeight,r=Math.min(Ne,Vt[0].st.clientHeight||Ne),a=r-e-t-s-i,o=Math.min(a-72,ft*.7*4/3),l=(a-o)/4;n.style.top=e+l+"px";let c=e+s+2*l,u=r-t-Math.max(16,l)-i;ht&&(ht.v.hc=o),Vc={c0:c+o/2-Ne/2,c1:(e+u)/2-Ne/2},fo.forEach((f,h)=>{f.style.left=ft/2+(h?10:-54)+"px",f.style.top=u+"px",f.style.setProperty("--so",(h?-32:32)+"px")})}}function Rs(){ft=Pt.clientWidth,Ne=innerHeight,Tt=ft<=800;for(let n of Vt)n.P=n.grelha?0:Ne*2.7,n.e.style.height=Ne*(n.grelha?3.8:Tt?9.4:11)+n.P+"px";qm(),f_.forEach(n=>Am(n,Tt?Math.min(ft-60,420):Math.min(ft*.355,Ne*.74))),Mt&&(tr.style.height=Ne*1.7+"px",Mt.mede(ft,Ne,Tt),gt.i>=0&&po());for(let n of Hi){let e=n.q.clientWidth,t=n.p.q,i=0;if(n.n=1,Tt&&n.p.tipo==="plano"){let r=34;n.P=[...n.q.children].map(a=>{let o=(a.naturalWidth||5)/(a.naturalHeight||7),l=e*(o>1?.88:.74),c={l,h:l/o,y:r};return r+=l/o+34,c}),i=r}else Tt&&(t==="cr"||t==="cr9")?i=e*(tt?lm:1.36):Tt&&t==="tel"?i=e*1.06:Tt&&t==="bi9"?i=e*(tt?cm:.86):Tt&&t==="pul"&&(i=e*.92);n.q.style.height=i?i+"px":"",n.q.style.background=n.n>1?"none":"",n.E||=[0,0,0]}for(let n of Hi)n.w=n.q.clientWidth,n.h=n.q.clientHeight,n.g&&Xm(n)}var Xm=n=>{n.g.mede(n.w,n.h,1.25,n.n),n.g.janela?.(n.w,n.h)},ho={revista:false,pecas:false},Ym=tt?{bi9:n=>um(n,[["ir","Invitation-billet, recto"],["iv","Invitation-billet, verso"]],dt.abre),cr9:n=>Uh(n,[["c91","Badge de Florian Corea"],["c92","Badge de Philip Van Woensel"],["c9v","Verso du badge"],["c93","Badge de Thorsten Endres"]],"fita9",1.5,dt.abre),pul:n=>am(n,"pul",.92),cr:n=>Uh(n,[["c1","Badge VIP"],["c2","Badge Artiste"],["cv","Verso du badge"],["c3","Badge Équipe"]],"fita",1.4436,dt.abre),tel:n=>hm(n)}:{bi9:n=>Ep(n,CARTOES),cr9:n=>wh(n,CARTOES,qh),pul:n=>Rp(n,CARTOES,Wm),cr:n=>wh(n,CARTOES,Wh),tel:n=>Ip(n,TELEFONE,Xh)},Es=n=>{let e=n.getBoundingClientRect();return Math.max(0,e.top-Ne,-e.bottom)/Ne},x_=n=>{let e=n.g;n.g=null,e.larga()};function v_(n){if(n.falhas>2)return;let e=document.createElement(tt?"div":"canvas");n.q.append(e),e.addEventListener("webglcontextlost",()=>{!n.g||!e.width||(n.falhas=(n.falhas||0)+1,n.g=null,e.remove())});try{n.g=Ym[n.p.q](e),Xm(n)}catch{n.falhas=9,e.remove()}}var y_=()=>{let n=ht;ht=null,n.larga()};async function Zm(){if(ht||!Vt.some(t=>Es(t.e)<(tt?1:2))){oo();return}es=document.createElement("canvas");let n=es;n.addEventListener("webglcontextlost",()=>{ht===e&&n.width&&(ht=null,n.remove())});let e;try{e=ht=fp(es,lo,km,tt?560:1300)}catch{ho.revista=false,oo();return}qm();for(let t of[0,1,2,3,8,9,10,11,4,5,6,7,18,19,12,13,14,15,16,17]){if(ht!==e)break;await e.enche(t),await Hm(),t===11&&oo()}oo()}var Cm=0;function Pm(){let n=Math.abs(scrollY-Cm)>Ne*.9;Cm=scrollY;let e=tt?1.1:2,t=tt?.6:1.2;tt&&ht&&!Ut.on&&!Vt.some(a=>Es(a.e)<1.6)&&y_();for(let a of Hi)a.g&&Es(a.el)>e&&x_(a);let i=Es(tr),s=Mt&&gt.i<1&&Wn<5.3;if(Mt&&(i>2||!s)&&Mt.tiraMac(),n)return;if(ho.revista&&!ht&&Vt.some(a=>Es(a.e)<(tt?1:2))){Zm();return}if(!ho.pecas)return;if(s&&i<1.5&&!Mt.pronto){Mt.poeMac();return}let r=Hi.filter(a=>Ym[a.p.q]&&!a.g&&Es(a.el)<t).sort((a,o)=>Es(a.el)-Es(o.el))[0];r&&v_(r)}var M_=new IntersectionObserver(n=>n.forEach(e=>{let t=Hi.find(i=>i.el===e.target);t.on=e.isIntersecting,t.on?t.vi||(t.vi=1,t.el.classList.add("vi")):(t.t=0,t.E=[0,0,0])}),{rootMargin:"0px",threshold:0});Hi.forEach(n=>M_.observe(n.el));function __(n,e,t){let{p:i,w:s,h:r}=n,a=n.q.getBoundingClientRect();(nn((Ne-a.top)/Math.min(Ne,a.height))>.18||n.t)&&(n.t+=e);let l=We?6:n.t,c=Pn(l/2.2),u=nn((Ne-a.top)/(Ne+a.height))-.5;if(n.n>1||n.P&&Tt){let f=n.P&&Tt?n.P.length:n.n;for(let h=0;h<f;h++){let d=n.P&&Tt?n.P[h]:{y:h*r/f,h:r/f};a.top+d.y+Math.min(d.h,Ne)*.2<Ne&&(n.E[h]=We?1:nn((n.E[h]||0)+e/1.5))}}if(n.S){let f=s/r<1&&i.pan?An(i.pan[0],i.pan[1],.5-.5*Math.cos(l*Math.PI/9)):null;n.S.enq(s,r,1,An(1.09,1.02,c),f),co&&(n.S.n>1||t%2===0)&&n.S.pinta(We?8:l+1.2,n.S.n>1&&!We?t%2:-1)}else if(i.tipo==="foto"){let f=n.im;if(!f.naturalWidth||n.fw===s&&n.fh===r&&n.fs===f.currentSrc)return;n.fw=s,n.fh=r,n.fs=f.currentSrc;let h=f.naturalWidth/f.naturalHeight,d=Math.max(s/h,r),g=d*h,v=i.cx||[.2,.8],p=nn(r/2-(v[0]+v[1])/2*d,r-d,0);f.style.width=g+"px",f.style.transform=`translate3d(${(s-g)/2}px,${p}px,0)`}else if(i.tipo==="plano"&&Tt)[...n.q.children].forEach((f,h)=>{let d=n.P?.[h];if(!d)return;let g=Pn(n.E[h]||0);f.style.height=d.h+"px",f.style.boxShadow="0 18px 40px -18px #0007",f.style.transform=`translate3d(${(s-d.l)/2}px,${d.y+(1-g)*26}px,0) rotate(${(1-g)*(h%2?2:-2)}deg)`});else if(i.tipo==="plano"&&n.el.classList.contains("al")){let f=[...n.q.children],h=f.map(M=>(M.naturalWidth||5)/(M.naturalHeight||7)),d=f.length>1,g=r*.035,v=d?Math.min((r*.88-g)/h.reduce((M,S)=>M+(S>1?5:7),0),s*.8/7):0,p=Math.min(r*.88,s*.8/h[0]),m=d?(r-g-h.reduce((M,S)=>M+(S>1?5:7),0)*v)/2:(r-p)/2;f.forEach((M,S)=>{let y=d?(h[S]>1?5:7)*v:p,A=We?1:Pn((l+.15)/(1.7-S*.2)-S*.08),T=We?0:Math.sin(l*.6+S*1.7)*r*.004*A;M.style.height=y+"px",M.style.boxShadow="0 18px 40px -18px #0007",M.style.transform=`translate3d(${(s-y*h[S])/2}px,${m+(1-A)*r*.12+T}px,0) rotate(${(1-A)*(S%2?3:-3)}deg)`,m+=y+g})}else if(i.tipo==="plano"){let f=[...n.q.children],h=f.map(M=>(M.naturalWidth||5)/(M.naturalHeight||7)),d=s*.05,g=h.map(M=>M>1?.7:1),v=h.reduce((M,S,y)=>M+S*g[y],0),p=Math.min(r*.68,(s*.8-d*(f.length-1))/v),m=(s-p*v-d*(f.length-1))/2;f.forEach((M,S)=>{let y=p*g[S],A=We?1:Pn((l+.15)/(1.7-S*.25)-S*.08),T=We?0:Math.sin(l*.6+S*1.7)*r*.006*A;M.style.height=y+"px",M.style.boxShadow="0 18px 40px -18px #0007",M.style.transform=`translate3d(${m}px,${r/2-y/2+(1-A)*r*.2+T}px,0) rotate(${(1-A)*(S%2?4:-4)}deg)`,m+=y*h[S]+d})}else if(i.q==="bi9"&&n.g)n.g.pinta(l+.8,We);else if(i.q==="cr"&&n.g)Wh.e=We?1:nn(l/1.5),Wh.E=n.E,n.g.passo(e,l,We);else if(i.q==="cr9"&&n.g)qh.e=We?1:nn(l/1.8),qh.E=n.E,n.g.passo(e,l,We);else if(i.q==="pul"&&n.g)Wm.r=We?1:nn((l-.3)/3.8),n.g.pinta(l,We);else if(i.q==="tel"&&n.g&&co){Xh.e=We?1:nn(l/1.2),Xh.E=n.E;let f=t%2,h=n.g.fones[f];(!We&&!(tt&&t%6>1)&&!ys.parado||h.uma!==i.c)&&((f?Tp:bp)(h.c,We||ys.parado?6:l,i.c==="nosi"),h.t.needsUpdate=true,h.uma=i.c),n.g.pinta(l,We)}}var In={i:-1,P:is(".mot p")};function Jm(n,e,t){let i=yn?e<Ne*.72?0:e<Ne*1.5?1:e<Ne*2.22?2:3:-1;if(i===In.i&&!t)return;let s=In.P[In.i],r=In.P[i];In.i=i;let a=We||t?0:1;if(gsap.killTweensOf([...In.P,...In.P.flatMap(o=>[...o.children]),n]),In.P.forEach(o=>{o!==s&&o!==r&&gsap.set(o,{autoAlpha:0})}),s&&gsap.to(s,{autoAlpha:0,duration:.5*a,ease:"sine.inOut"}),r){let o=r.querySelectorAll("span");gsap.set(r,{autoAlpha:1,delay:s?.42*a:0}),gsap.fromTo(o,{opacity:0},{opacity:1,duration:.9*a,ease:"sine.inOut",stagger:{amount:Math.min(1.1,o.length*.09)*a},delay:(s?.45:.15)*a})}gsap.to(n,{ent:i===3?1:0,duration:(i===3?1.6:.9)*a,ease:ns})}function Km(n,e){let t=n.e.getBoundingClientRect(),i=nn((-t.top-n.P)/(t.height-Ne-n.P));if(!n.grelha&&(t.bottom>-Ne&&Jm(n,-t.top),i<.6&&!Ut.on&&(Ut.feito=We),!Ut.feito&&yn&&ht&&t.bottom>-Ne*1.5&&i>=Gn.pl&&(n.s>.616||t.bottom<Ne))){n.s=Gn.pl,scrollTo(0,uo(n,Gn.pl)),Object.assign(ht.v,{e:1,f:10,s:1,j:0,op:1,zo:0,zi:n.zi,zy:.42,oc:-1,dy:0}),es.parentNode!==n.st&&(n.st.prepend(es),ht.suja()),es.style.visibility="inherit",ht.pinta(),n.fa.style.visibility=n.pz.style.visibility="hidden",Ut.corre(n);return}if(t.top>Ne||t.bottom<0)return;n.s+=(i-n.s)*(We?1:1-Math.exp(-e*13)),Math.abs(i-n.s)<2e-4&&(n.s=i);let s=n.s;if(ht&&es.parentNode!==n.st){if(t.top>Ne*.6&&t.top>0)return;n.st.prepend(es),ht.suja()}if(!ht)return;let r=ht.v,a=n.grelha?m_:Gn,o=nn((s-Gn.v0)/Gn.vl)*10,l=Math.min(9,Math.floor(o)),c=o-l,u=l+An(c,c*c*(3-2*c),.25),f=n.grelha?1:nn((s-Gn.g0)/Gn.gl),h=nn((s-a.q0)/(a.q1-a.q0)),d=Pn(h/.42),g=Pn((h-.42)/.2),v=Pn((h-.64)/.36);n.gr=f>=1&&h<=0,n.q=v,Object.assign(r,{e:n.grelha?1:n.ent,f:n.grelha?10:u,s:f,j:0,op:1-Pn(h/.34),zo:0,zi:n.zi,zy:.42,oc:h>0?n.zi:-1,dy:n.grelha?0:An(Vc.c0,Vc.c1,Pn(u)*(1-Pn(u-9)))}),es.style.visibility=r.op>.003&&r.e>.001?"inherit":"hidden",r.op>.003&&ht.pinta();{let _=Math.round(r.f),P=O=>String(O).padStart(2,"0"),w=_===0?"01":_>=10?"20":`${P(_*2)}–${P(_*2+1)}`;n.di.textContent!==w&&(n.di.textContent=w);let D=(1-nn(f*6))*(n.grelha?0:Pn((n.ent-.5)/.5));n.le.style.opacity=n.di.style.opacity=D,n.mg&&(n.mg.style.opacity=D,n.mg.style.visibility=D>.02?"inherit":"hidden")}if(n.no){let _=Pn((n.ent-.55)/.45)*(1-Pn((s-.004)/.03));n.no.style.opacity=_,n.no.style.visibility=_>.01?"inherit":"hidden"}n.grelha||S_(n);let p=ht.px(n.zi),m=Math.min(Ne*.76,ft*.8*4/3),M=m*.75,S=An(p.w,M,d),y=An(p.x,ft/2,d),A=An(p.y,Ne/2,d),T=n.pz.style;n.pz.style.visibility=h>0&&g<1?"inherit":"hidden",h>0&&(n.pz.src||(n.pz.src=PAGINAS[lo[n.zi]]),T.width=M+"px",T.height=m+"px",T.transform=`translate(${y-S/2}px,${A-S*2/3}px) scale(${S/M})`,T.boxShadow=`0 ${24*d}px ${60*d}px -${20*d}px #0006`),n.fa.style.visibility=g>0?"inherit":"hidden";let x=v>=1;if(n.fa.classList.toggle("cheia",x),g>0){n.t=(n.t||0)+e,n.S.enq(ft,Ne,1,1,Tt?.66:null);let _=new DOMMatrix(n.S.el.style.transform),P=(715*_.a+_.e)/ft,w=An(Math.max(M/ft,m/Ne),1,v),D=An(M,ft,v),O=An(m,Ne,v),I=(ft-D)/2,U=(Ne-O)/2,B=Math.max(I+D-w*ft,Math.min(I,ft/2-w*ft*An(P,.5,v))),G=(Ne-w*Ne)/2;n.fa.style.opacity=g,n.fa.style.transform=x?"none":`translate(${B}px,${G}px) scale(${w})`,n.fa.style.clipPath=x?"none":`inset(${(U-G)/w}px ${(B+w*ft-I-D)/w}px ${(G+w*Ne-U-O)/w}px ${(I-B)/w}px)`,co&&n.S.pinta(We?8:n.t+1.2,We||n.t<.1?-1:ts%2)}else n.t=0}var cn=n=>{let e=Vt[0],t=r=>uo(e,Gn.v0+.046*r),i=nn((cn.on?cn.n:Math.round(e.f0||0))+n,0,10);if(!yn||Ut.on||cn.on&&i===cn.n)return;cn.n=i,cn.tw?.kill(),cn.on=true;let s={y:scrollY};cn.tw=gsap.to(s,{y:i?t(i):uo(e,0),duration:We?0:1.4,ease:"sine.inOut",onUpdate:()=>scrollTo(0,s.y),onComplete:()=>{cn.on=false},onInterrupt:()=>{cn.on=false}})};$e("#r1 .st").insertAdjacentHTML("beforeend",["Page précédente","Page suivante"].map((n,e)=>`<button type="button" class="se" aria-label="${n}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${e?"M3 10h13M11 5l5 5-5 5":"M17 10H4M9 5l-5 5 5 5"}"/></svg></button>`).join(""));var fo=is(".se");fo.forEach((n,e)=>{n.onclick=()=>cn(e?1:-1)});for(let n of["wheel","touchmove"])addEventListener(n,()=>cn.on&&cn.tw.kill(),{passive:true});addEventListener("keydown",n=>{n.metaKey||n.ctrlKey||n.altKey||!/^Arrow(Left|Right)$/.test(n.key)||Vt[0].ent<.9||Vt[0].s>Gn.g0||scrollY>Vt[0].e.offsetHeight||(n.preventDefault(),cn(n.key==="ArrowRight"?1:-1))});var S_=n=>{let e=n.ent>.9&&n.s<Gn.g0-.002;n.f0=nn((n.s-Gn.v0)/Gn.vl)*10;let t=[n.f0>.5,n.f0<9.5];t.forEach((i,s)=>{fo[s].classList.toggle("on",e&&i),fo[s].classList.toggle("so",i&&!t[1-s])})},dt={on:false,el:null,abre(n,e,t,i){let s=dt.el,r=dt.im;if(Yt.g=null,i){let[o,l]=Wr(i.k),c=Math.min(1,1600/Math.max(o,l));r=document.createElement("canvas"),r.width=o*c,r.height=l*c,r.naturalWidth=o*2,r.naturalHeight=l*2,r.complete=true,r.setAttribute("role","img"),r.setAttribute("aria-label",e),Yt.g={cv:r,k:i.k,t:i.t+1}}s.firstElementChild.replaceWith(r),dt.on=true,dt.de=document.activeElement,dt.y=scrollY,r.src=n,r.alt=e,s.inert=false,Pt.classList.add("preso"),gsap.killTweensOf([s,r]),gsap.to(s,{autoAlpha:1,duration:We?0:.5}),s.querySelector("button").focus({preventScroll:true});let a=()=>{let o=r.naturalWidth/r.naturalHeight||.75,l=Math.min(Ne*(Tt?.8:.92),(ft-(Tt?24:160))/o,r.naturalHeight*(Tt?.7:.8)),c=l*o;r.style.width=c+"px",!We&&t&&gsap.fromTo(r,{x:t.left+t.width/2-ft/2,y:t.top+t.height/2-Ne/2,scale:t.width/c},{x:0,y:0,scale:1,duration:.85,ease:ns})};r.complete&&r.naturalWidth?a():r.onload=a,dt.c=t},fecha(){if(!dt.on)return;if(dt.on=false,dt.ax){let i=dt.ax;dt.ax=null,i.f.remove(),er.splice(er.indexOf(i),1)}let n=dt.el,e=n.firstElementChild,t=dt.c;n.inert=true,setTimeout(()=>{dt.on||(Yt.g=null)},700),!We&&t&&gsap.to(e,{x:t.left+t.width/2-ft/2,y:t.top+t.height/2-Ne/2,scale:t.width/e.offsetWidth,duration:.6,ease:ns}),gsap.to(n,{autoAlpha:0,duration:We?0:.5,delay:We?0:.15}),!on.on&&!Ut.on&&Pt.classList.remove("preso"),scrollTo(0,dt.y),dt.de?.focus?.({preventScroll:true})}};{let n=dt.el=document.createElement("div");n.id="pg",n.inert=true,n.setAttribute("role","dialog"),n.setAttribute("aria-label","Page en grand"),n.innerHTML='<img alt=""><button type="button" class="xx" aria-label="Fermer"></button>',dt.im=n.firstElementChild,document.body.append(n),n.onclick=t=>{t.target!==n.firstElementChild&&dt.fecha()},addEventListener("keydown",t=>{t.key==="Escape"&&dt.on&&(t.stopImmediatePropagation(),dt.fecha())},true);let e=(t,i)=>{if(!t.gr||Ut.on)return-1;let s=t.st.getBoundingClientRect();return lo.findIndex((r,a)=>{let o=ht.px(a);return Math.abs(i.clientX-s.left-o.x)<o.w/2&&Math.abs(i.clientY-s.top-o.y)<o.w*2/3})};for(let t of Vt)t.st.addEventListener("pointermove",i=>{t.st.style.cursor=e(t,i)>=0?"zoom-in":""}),t.st.addEventListener("click",i=>{let s=e(t,i);if(s<0)return;$e("#ng").classList.add("visto");let r=ht.px(s),a=t.st.getBoundingClientRect().top;dt.abre(PAGINAS[lo[s]],`Page ${s+1} du magazine`,{left:r.x-r.w/2,top:a+r.y-r.w*2/3,width:r.w,height:r.w*4/3})})}var yn=false,Gc=(()=>{let n=performance.getEntriesByType?.("navigation")[0]?.type,e=0,t=history.state?.sitio;try{e=sessionStorage.getItem("intro"),t||=JSON.parse(sessionStorage.getItem("sitio"))}catch{}let i=false;try{let s=JSON.parse(localStorage.getItem("sitio"));s&&Date.now()-s.q<3e5&&(tt||e||n==="reload")&&(i=true,t=s)}catch{}return{viu:!!e||i||n==="reload",p:t,caiu:i}})(),jm=()=>is("#corpo>section:not(.pcs),#corpo .pc").filter(n=>n.offsetHeight),Im=0;Gc.caiu&&tt&&(ys.parado=true);var Wc=()=>{if(!yn||Ut.on)return;let n=jm(),e=0;n.forEach((s,r)=>{s.getBoundingClientRect().top<=Ne*.4&&(e=r)});let t=n[e].getBoundingClientRect(),i={k:e,o:-t.top/t.height};try{history.replaceState({sitio:i},"")}catch{}try{sessionStorage.setItem("sitio",JSON.stringify(i)),localStorage.setItem("sitio",JSON.stringify({...i,q:Date.now()}))}catch{}},Lm=0;addEventListener("scroll",()=>{clearTimeout(Im),Im=setTimeout(Wc,180),performance.now()-Lm>500&&(Lm=performance.now(),Wc())},{passive:true});addEventListener("pagehide",()=>{Wc();try{localStorage.removeItem("sitio")}catch{}});addEventListener("pageshow",n=>n.persisted&&Wc());function Zh(n){if(!yn)return;cn.tw?.kill(),Ut.feito=true,scrollTo(0,n),Vt.forEach(t=>{t.s=g_(t)});let e=Vt[0];Jm(e,scrollY-e.e.offsetTop,1),e.ent=In.i===3?1:0}var Qm=()=>{let n=Gc.p,e=n&&jm()[n.k];if(e){let t=e.getBoundingClientRect();Zh(Math.max(0,scrollY+t.top+n.o*t.height))}};function Xr(){yn=true,Xr.fim?.(),Xr.fim=null,Pt.classList.remove("preso");try{sessionStorage.setItem("intro",1)}catch{}}var oo,b_=new Promise(n=>{oo=n});async function T_(){await Promise.race([b_,new Promise(n=>setTimeout(n,3500))]),gsap.timeline().fromTo("#intro",{clipPath:"inset(0% 0 0% 0)"},{clipPath:"inset(0% 0 100% 0)",duration:1.2,ease:ns},0).add(Xr,1).add(()=>{let n=$e("#intro");n.style.display="none",n.style.clipPath="",$e("#ab").src="about:blank"},1.3)}var Cs=(n=()=>{},e=0)=>new Promise(t=>{let i=0;Cs.larga=()=>{i=2,removeEventListener("message",r),n(),Xr();let a=$e("#intro");a.style.display="none",$e("#ab").src="about:blank",t()};let s=async()=>{if(!i){if(i=1,removeEventListener("message",r),n(),e){if(await Promise.race([e,new Promise(a=>setTimeout(a,3500))]),i>1)return;Pt.classList.remove("preso"),yn=true,Qm(),yn=false,Pt.classList.add("preso")}i<2&&T_().then(t)}},r=a=>{a.source===$e("#ab").contentWindow&&(a.data==="abertura:frase"&&n(),a.data==="abertura:fim"&&s())};addEventListener("message",r),Cs.salta=s,$e("#ab").src="abertura-48526c04.html"+(e?"?curta":""),setTimeout(s,4e4)}),Ut={feito:We,on:false,corre(n){Ut.feito=Ut.on=true,Pt.classList.add("preso");let e=$e("#c-planta"),t=Op(Yh(),Ne,ft),i=ht.px(7),s=ht.px(8),r=Yh(),a=$e("#plan"),o=i.x-i.w/2,l=i.y-i.w*2/3,c=(s.x+s.w/2-o)/r.w;e.style.visibility="visible";let u={p:0},f=()=>{let v=Pn(u.p);e.style.setProperty("--v",nn(v*1.6)),a.style.transform=`translate(${An(o,r.x,v)}px,${An(l,r.y,v)}px) scale(${An(c,1,v)/1.5})`};t.tl.pause(0),f();let h=()=>{t.tl.kill(),gsap.killTweensOf(u),e.style.visibility="hidden",Ut.on=false,Pt.classList.remove("preso"),removeEventListener("keydown",d),$e("#passa").onclick=null,g.kill(),gsap.set("#lado,#fios",{opacity:""}),Ut.feito=true},d=v=>v.key==="Escape"&&h();addEventListener("keydown",d),$e("#passa").onclick=Ut.f=h,Ut.P=t,Ut.linha=null;let g=gsap.timeline().to(u,{p:1,duration:1,ease:"none",onUpdate:f}).add(()=>t.tl.play()).to({},{duration:t.fim+.3}).add(()=>{gsap.to("#lado",{opacity:0,duration:.4}),gsap.to("#fios",{opacity:0,duration:.5}),t.volta(r)}).to(u,{p:0,duration:.95,ease:"none",onUpdate:f},"+=.9").add(h)}};ws.querySelector("#r1 .st").insertAdjacentHTML("beforeend",`<div id="c-planta"><div id="plan"><div id="pagina" role="img" aria-label="Double page Porsche 911, pages 08 et 09 du magazine"><img src="${Ks}dupla_g.webp" alt="" decoding="async"></div><svg id="fios" aria-hidden="true"></svg></div><div id="lado"><p class="leg"><span>Anatomie d’une double page</span><span>08–09</span></p><div id="ns"></div></div><button type="button" id="passa">Passer</button></div>`);var kh=false;function $m(){if(!yn||kh||Ut.on||gt.on)return;if(We){scrollTo(0,0);return}kh=true,yn=false,Ut.feito=false,cn.tw?.kill(),Pt.classList.add("preso");let n=$e("#intro");n.style.display="",n.style.background="#000",gsap.fromTo(n,{autoAlpha:0},{autoAlpha:1,duration:.6,onComplete:()=>{scrollTo(0,0),Vt[0].s=Vt[0].ent=0,In.i=-1,gsap.set(In.P,{autoAlpha:0}),Jh(),Cs();let e=t=>{t.type==="wheel"&&t.deltaY<12||t.type==="keydown"&&!["ArrowDown","PageDown"," ","Escape","Enter"].includes(t.key)||Cs.salta()};for(let t of["wheel","touchmove","keydown"])addEventListener(t,e,{passive:true});Xr.fim=()=>{for(let t of["wheel","touchmove","keydown"])removeEventListener(t,e);kh=false}}})}$e("#top a").onclick=n=>{n.preventDefault(),Yr(),$m()};var Dm=0,ts=0,Wn=0,Nm=0,gt={i:-1,on:false,tw:null},vn=$e("#hs"),po=()=>{let n=Mt.pontos[gt.i];if(vn.classList.toggle("on",!!n&&!gt.on),!n)return;vn.lastElementChild.textContent=n.x,vn.setAttribute("aria-label",n.x);let[e,t,i,s]=n.p(ft,Ne,Tt);vn.classList.toggle("bo",!!i),vn.classList.toggle("gd",!i),vn.style.setProperty("--w",(i||0)+"px"),vn.style.setProperty("--h",(s||0)+"px"),vn.style.transform=`translate(${e}px,${t}px)`,vn.classList.toggle("esq",e>ft*.62)},Jh=()=>{Mt&&(gt.tw?.kill(),gt.i=-1,gt.on=false,Wn=0,vn.classList.remove("on"),$e("#segue").classList.remove("on"))},Ps=false,Um=0,e0=0,mo=()=>{if(!Ps){Ps=true,Pt.classList.remove("fechada");try{sessionStorage.setItem("arena",1)}catch{}}};try{Ps=tt||!!sessionStorage.getItem("arena")}catch{Ps=tt}Pt.classList.toggle("fechada",!Ps);var Hc=n=>{if(Mt){if(n>0&&gt.on&&gt.i===2&&tr.getBoundingClientRect().top<Ne*.3){++e0>1&&A_();return}n>0&&!Ps&&!gt.on&&gt.i>=0&&vn.classList.contains("on")&&tr.getBoundingClientRect().top<Ne*.3&&(vn.classList.remove("ola"),vn.offsetWidth,vn.classList.add("ola"))}},t0=0;addEventListener("wheel",n=>{performance.now()-(Hc.t||0)>900&&(Hc.t=performance.now(),Hc(n.deltaY))},{passive:true});addEventListener("touchstart",n=>{t0=n.touches[0].clientY},{passive:true});addEventListener("touchend",n=>Hc(t0-n.changedTouches[0].clientY-30),{passive:true});function A_(){if(gt.saltou)return;gt.saltou=true,gt.tw?.kill();let n={l:Mt.salta()},e=Mt.cap.dur;Wn=n.l,mo(),gt.tw=gsap.to(n,{l:e,duration:We?0:1.3,ease:"power1.out",onUpdate:()=>{Wn=n.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),gt.on=false,Wn=e,po()}})}function Kh(n){e0=0,gt.saltou=false,Mt.solta();let e=Mt.pontos[n],t=e?e.l:Mt.cap.dur;gt.i=n,gt.on=true,vn.classList.remove("on"),gt.tw?.kill(),gsap.ticker.lagSmoothing(0);let i={l:Wn};gt.tw=gsap.to(i,{l:t,duration:We?0:Mt.tempo(Wn,t),ease:"none",onUpdate:()=>{Wn=i.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),gt.on=false,Wn=t,n||Pt.classList.remove("preso"),e||mo(),po()}})}Mt&&(vn.onclick=()=>{gt.on||Kh(gt.i+1)});var w_=()=>{Pt.classList.remove("preso"),gt.i===0&&gt.on&&(gt.tw.kill(),gsap.ticker.lagSmoothing(500,33),gt.on=false,Wn=Mt.pontos[0].l,po());let n={y:scrollY};gsap.to(n,{y:$e("#profil").getBoundingClientRect().top+scrollY,duration:We?0:1.3,ease:"power2.inOut",onUpdate:()=>scrollTo(0,n.y)})};Mt&&($e("#segue").onclick=w_);function E_(n){if(Nm+=n,!Mt){ts%6===0&&Pm();return}let e=tr.getBoundingClientRect(),t=e.top>Ne*4||e.bottom<-Ne*1.5;ts%6===0&&Pm(),!t&&e.bottom>0&&Mt.pede(),e.top>Ne*.6&&gt.i>=0&&Jh(),e.top<Ne&&e.bottom>0?(gt.i<0&&e.top<=2&&e.bottom>Ne*.7&&Mt.pronto&&!Ut.on&&(Mt.semMac&&(Wn=Mt.pontos[0].l-.05),scrollTo(0,tr.offsetTop),We||Pt.classList.add("preso"),Kh(0)),!Ps&&gt.i<0&&!Mt.pronto&&yn&&(Um+=n,Um>14&&mo()),$e("#segue").classList.toggle("on",Ps&&!gt.on),mt.on||Mt.pinta(Math.max(Wn,Mt.semMac?Mt.pontos[0].l-.05:.35),Nm,n,ts),e.bottom<48&&$e("#top").classList.remove("some")):Mt.dorme(t)}var mt={on:false,el:$e("#livre"),abre(){if(mt.on)return;mt.on=true,mt.ant=document.activeElement,mt.el.querySelector("img").src="img/arena.webp",Mt.larga(),Pt.classList.add("preso"),mt.el.className="on",mt.el.inert=false;let n=document.createElement("iframe");n.title="GRIDX Arena en 3D",n.src="arena/index.html?libre"+(Tt?"&leve":""),mt.el.prepend(mt.f=n),clearTimeout(mt.t),mt.t=setTimeout(()=>mt.el.classList.contains("ok")||mt.el.classList.add("falha"),45e3),$e("#fecha3").focus()},fecha(){mt.on&&(mt.on=false,clearTimeout(mt.t),mt.el.className="",mt.el.inert=true,Pt.classList.remove("preso"),mt.f?.remove(),mt.f=null,mt.ant?.focus?.({preventScroll:true}))}};addEventListener("message",n=>{!mt.f||n.source!==mt.f.contentWindow||(n.data==="arena:livre"&&(mt.el.classList.remove("falha"),mt.el.classList.add("ok"),mt.f.focus()),n.data==="arena:semgl"&&(mt.el.classList.remove("ok"),mt.el.classList.add("falha")),n.data==="arena:fecha"&&mt.fecha())});Mt&&($e("#entra").onclick=mt.abre);Mt&&($e("#fecha3").onclick=mt.fecha);addEventListener("keydown",n=>n.key==="Escape"&&mt.fecha());var ki=$e("#menu"),$s=$e("#bmenu"),Yr=()=>{Pt.classList.remove("pre"),ki.classList.remove("on"),ki.inert=true,$s.setAttribute("aria-expanded",false),$s.textContent="Menu",qc.classList.remove("men")};$s.onclick=()=>{if(ki.classList.contains("on")){Yr();return}!yn&&!Pt.classList.contains("pre")||(ki.classList.add("on"),ki.inert=false,$s.setAttribute("aria-expanded",true),$s.textContent="Fermer",qc.classList.add("men"))};$e("#imenu").onclick=()=>{Pt.classList.add("pre"),$s.click()};ki.onclick=n=>{let e=n.target.closest("[data-v]");if(e){yn||Cs.larga?.();let t=e.dataset.v;(t==="profil"||t==="projets"||t==="contact")&&mo();let i=t==="r1"?uo(Vt[0],0):$e("#"+t).getBoundingClientRect().top+scrollY;Yr(),Zh(i),t!=="c-arena"&&Jh()}else n.target===ki&&Yr()};addEventListener("keydown",n=>{n.key==="Escape"&&ki.classList.contains("on")&&(Yr(),$s.focus())});addEventListener("wheel",()=>ki.classList.contains("on")&&Yr(),{passive:true});var qc=$e("#top"),Fm=null,Om=false;function R_(){let n=i=>{let s=i.getBoundingClientRect();return s.top<=27&&s.bottom>=27},e=n(tr)||Vt.some(i=>i.q>.93&&n(i.st))||Hi.some(i=>i.on&&!i.el.dataset.f&&i.w>ft*.85&&n(i.q));e!==Fm&&(Fm=e,qc.classList.toggle("esc",e));let t=!e&&!Vt.some(i=>n(i.st));t!==Om&&(Om=t,qc.classList.toggle("liso",t))}function n0(n){requestAnimationFrame(n0);let e=Math.min(.05,(n-Dm)/1e3||0);if(Dm=n,ts++,!Tt&&ts%20===0&&innerHeight!==Ne&&(Ut.on&&Ut.f(),Rs()),ts%4===0&&R_(),Vt.forEach(t=>Km(t,e)),yn){E_(e);for(let t of Hi)t.on&&!on.on&&__(t,e,ts)}(on.on||Yt.g)&&Yt.passo(e,ts),yn&&!on.on&&Gm.forEach(t=>t.passo(e)),Qs()}var Hh=$e("#desce"),C_=$e("#ng");function Qs(){let n=ki.classList.contains("on")||dt.on||Ut.on||on.on||!yn,e=!n&&ht?Vt.find(s=>{let r=s.e.getBoundingClientRect();return s.gr&&r.top<=4&&r.bottom>=Ne-4}):null,t=!n&&In.i>=0&&In.i<3&&scrollY<Vt[0].P,i=t?1:e?2:0;if(t&&Qs.h!==Ne+ft){Qs.h=Ne+ft;let s=Math.max(...In.P.map(r=>r.offsetTop+r.offsetHeight));Pt.style.setProperty("--mt",Math.round((s+Ne)/2)+"px")}if(e){let s=0;for(let a=0;a<20;a++){let o=ht.px(a);s=Math.max(s,o.y+o.w*2/3)}let r=Math.round((s+Ne)/2)+"px";r!==Qs.y&&(Qs.y=r,Pt.style.setProperty("--dy",r))}i!==Qs.k&&(Qs.k=i,Hh.classList.toggle("on",i>0),Hh.classList.toggle("gr",i===2),i&&Hh.classList.toggle("mt",i===1),C_.classList.toggle("on",i===2))}history.scrollRestoration="manual";(async()=>{Pt.classList.add("preso"),Rs(),await Lp(),We&&($e("#intro").style.display="none",Xr()),requestAnimationFrame(n0);let n=null,e,t=new Promise(i=>{e=i});if(!We&&Gc.viu?n=Cs(void 0,t):We||await new Promise(i=>{n=Cs(i)}),tt?window.PAGINAS=Object.fromEntries(lo.map(i=>[i,`img/pagina/${i}.webp`])):await As("paginas"),ho.revista=true,Rs(),We&&Qm(),await Zm(),Gc.viu||await n,await Promise.all([As("nosi"),As("expo911"),As("mupis"),As("vivo")]),await Promise.all([A911.carrega(FOTOS911),NOSI.carrega(),MUPIS.carrega(),tt?0:VIVO.carrega()]),co=window.MOTOR=true,await Hm(),!tt){await Promise.all([As("cartoes"),As("telefone")]),await As("cartoes911");{let i=document.createElement("canvas");i.width=2400,i.height=53;let s=i.getContext("2d");s.fillStyle="#0c0c0c",s.fillRect(0,0,2400,53),s.fillStyle="#fff",s.textBaseline="middle";for(let r=0;r<4;r++)s.font="30px Titulo,TituloA,serif",s.fillText("GALLERIA 610",r*600+30,28),s.font="17px Texto",s.fillText("THE SHAPE OF SPEED",r*600+290,28);CARTOES.gl=i.toDataURL(),CARTOES.gv=dm($e)}}ho.pecas=true,Rs(),window.site3.tudo=1,e()})();var Bm,zm=0;addEventListener("resize",()=>{clearTimeout(Bm),Bm=setTimeout(()=>{(Pt.clientWidth!==zm||!Tt)&&(zm=Pt.clientWidth,Rs())},120)});addEventListener("load",Rs);window.site3={DES:Gm,MO:Yt,abreFim:mo,arS:n=>{Wn=n},marca:po,PG:dt,DO:on,filme:Cs,vira:cn,recomeca:$m,revs:Vt,vivos:Hi,anda:Km,mede:Rs,desenha:km,PL:Ut,AF:gt,L3:mt,yde:uo,salto:Zh,arVai:Kh,rev:()=>ht};if(/[?&]v\b/.test(location.search)){let n=document.createElement("p");n.style.cssText="position:fixed;left:8px;bottom:8px;z-index:99;margin:0;padding:6px 10px;background:#000;color:#fff;font:12px/1.4 monospace;pointer-events:none";let e=()=>{n.textContent=`v4 ${tt?"mobile, sans 3D":"ordinateur, 3D"}${ys.parado?", écrans fixes":""}${parent!==window?", iframe":""}, ${innerWidth} × ${innerHeight}`};e(),setInterval(e,1e3),document.body.append(n)}tt&&($e("#vaibil").onclick=()=>{let n={y:scrollY};gsap.to(n,{y:$e("#bil").getBoundingClientRect().top+scrollY+$e("#bil").offsetHeight/2-innerHeight/2,duration:We?0:1.4,ease:"power2.inOut",onUpdate:()=>scrollTo(0,n.y)})},new IntersectionObserver((n,e)=>{n[0].isIntersecting&&(n[0].target.classList.add("on"),e.disconnect())},{threshold:.15}).observe($e("#bil")))})();
