(()=>{var Od=0,Ru=1,Bd=2;var li=1,El=2,Di=3,kn=0,Lt=1,$t=2,Hs=0,Ar=1,Pu=2,Iu=3,Lu=4,zd=5;var Vs=100,kd=101,Hd=102,Vd=103,Gd=104,Wd=200,qd=201,Xd=202,Yd=203,Du=204,Nu=205,Zd=206,Jd=207,Kd=208,jd=209,Qd=210,$d=211,ef=212,tf=213,nf=214,Xo=0,Yo=1,Zo=2,pr=3,Jo=4,Ko=5,jo=6,Qo=7,Cl=0,sf=1,rf=2,Ni=0,Uu=1,Fu=2,Ou=3,Ra=4,Bu=5,zu=6,ku=7;var Hu=300,Ki=301,gs=302,Gs=303,Pa=304,cs=1e3,_i=1001,$o=1002,Ot=1003,Rl=1004;var Vu=1005;var Sn=1006,af=1007;var Ws=1008;var Cn=1009,Gu=1010,Wu=1011,wr=1012,Pl=1013,ci=1014,Hn=1015,ui=1016,Il=1017,Ll=1018,qs=1020,qu=35902,Xu=35899,Yu=1021,Zu=1022,hi=1023,bi=1026,Ui=1027,Dl=1028,Nl=1029,xs=1030,Ul=1031;var Fl=1033,Ia=33776,La=33777,Da=33778,Na=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Hl=36196,Vl=37492,Gl=37496,Wl=37488,ql=37489,Ua=37490,Xl=37491,Yl=37808,Zl=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,$l=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,lc=36494,cc=36495,uc=36283,hc=36284,Fa=36285,dc=36286;var ta=2300,el=2301,Go=2302,xu=2303,vu=2400,yu=2401,Mu=2402;var of=3200;var Oa=0,lf=1,ji="",Dt="srgb",na="srgb-linear",ia="linear",_t="srgb";var Wo=7680;var cf=519,uf=512,hf=513,df=514,Ju=515,ff=516,pf=517,Ku=518,ju=519,mf=35044;var Qu="300 es",Xn=2e3,mr=2001;function km(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return true;return false}var Hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hm.Float16Array=Float16Array);function Vm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gf(){let n=gr("canvas");return n.style.display="block",n}var nd={},xr=null;function $u(...n){let e="THREE."+n.shift();xr?xr("log",e,...n):console.log(e,...n)}function xf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=xf(n);let e="THREE."+n.shift();if(xr)xr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=xf(n);let e="THREE."+n.shift();if(xr)xr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yn(...n){let e=n.join(" ");e in nd||(nd[e]=true,Je(...n))}function vf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var yf={[Xo]:Xo,[Zo]:jo,[Jo]:Jo,[pr]:Ko,[Yo]:Yo,[jo]:Zo,[Qo]:Qo,[Ko]:pr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?false:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,tl=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Gm(n,e){return(n%e+e)%e}function qc(n,e,t){return(1-t)*n+t*e}function fc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function eh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Me=class{static{this.prototype.isVector2=true}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=true,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);m=Math.sin(m*_)/T,o=Math.sin(o*_)/T,l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+g*o,d=d*m+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=true){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===true&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=true}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new G,id=new En,Qe=class{static{this.prototype.isMatrix3=true}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],v=s[0],p=s[3],m=s[6],_=s[1],T=s[4],y=s[7],w=s[2],M=s[5],x=s[8];return r[0]=a*v+o*_+l*w,r[3]=a*p+o*T+l*M,r[6]=a*m+o*y+l*x,r[1]=c*v+u*_+d*w,r[4]=c*p+u*T+d*M,r[7]=c*m+u*y+d*x,r[2]=h*v+f*_+g*w,r[5]=h*p+f*T+g*M,r[8]=h*m+f*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return false;return true}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Qe,sd=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let n={enabled:true,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===false||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var ct=Xm();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qs,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Qs===void 0&&(Qs=gr("canvas")),Qs.width=e.width,Qs.height=e.height;let s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ym=0,vr=class{constructor(e=null){this.isTextureSource=true,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Er(),this.data=e,this.dataReady=true,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===true&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zc(s[a].image)):r.push(Zc(s[a]))}else r=Zc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Zm=0,Jc=new G,mn=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=Sn,a=Ws,o=hi,l=Cn,c=n.DEFAULT_ANISOTROPY,u=ji){super(),this.isTexture=true,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Er(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=true,this.matrix=new Qe,this.generateMipmaps=true,this.mipmapsAutoUpdate=true,this.premultiplyAlpha=false,this.flipY=true,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=false,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=false,this.normalized=false}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=true,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===true&&(this.version++,this.source.needsUpdate=true)}set needsPMREMUpdate(e){e===true&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Hu;mn.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=true}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(f+1)/2,w=(m+1)/2,M=(u+h)/4,x=(d+v)/4,S=(g+p)/4;return T>y&&T>w?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=M/i,r=x/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=S/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:false,internalFormat:null,minFilter:Sn,depthBuffer:true,stencilBuffer:false,resolveColorBuffer:true,resolveDepthBuffer:true,resolveStencilBuffer:true,storeMultisampledColorBuffer:true,storeMultisampledDepthBuffer:true,storeMultisampledStencilBuffer:true,depthTexture:null,samples:0,count:1,depth:1,multiview:false,useArrayDepthTexture:false},i),this.isRenderTarget=true,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=false,this.viewport=new Et(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=true,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:false,flipY:false,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==true&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=true,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends il{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=true}},sa=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=true,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=_i,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=true,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=_i,this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var St=class n{static{this.prototype.isMatrix4=true}constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,v,p)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,v=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jm,e,Km)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),rs.crossVectors(i,Dn),rs.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),rs.crossVectors(i,Dn)),rs.normalize(),mo.crossVectors(Dn,rs),s[0]=rs.x,s[4]=mo.x,s[8]=Dn.x,s[1]=rs.y,s[5]=mo.y,s[9]=Dn.y,s[2]=rs.z,s[6]=mo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],T=i[7],y=i[11],w=i[15],M=s[0],x=s[4],S=s[8],P=s[12],E=s[1],L=s[5],O=s[9],I=s[13],F=s[2],B=s[6],W=s[10],R=s[14],H=s[3],k=s[7],D=s[11],q=s[15];return r[0]=a*M+o*E+l*F+c*H,r[4]=a*x+o*L+l*B+c*k,r[8]=a*S+o*O+l*W+c*D,r[12]=a*P+o*I+l*R+c*q,r[1]=u*M+d*E+h*F+f*H,r[5]=u*x+d*L+h*B+f*k,r[9]=u*S+d*O+h*W+f*D,r[13]=u*P+d*I+h*R+f*q,r[2]=g*M+v*E+p*F+m*H,r[6]=g*x+v*L+p*B+m*k,r[10]=g*S+v*O+p*W+m*D,r[14]=g*P+v*I+p*R+m*q,r[3]=_*M+T*E+y*F+w*H,r[7]=_*x+T*L+y*B+w*k,r[11]=_*S+T*O+y*W+w*D,r[15]=_*P+T*I+y*R+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=l*f-c*h,T=o*f-c*d,y=o*h-l*d,w=a*f-c*u,M=a*h-l*u,x=a*d-o*u;return t*(v*_-p*T+m*y)-i*(g*_-p*w+m*M)+s*(g*T-v*w+m*x)-r*(g*y-v*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*o-i*a,T=t*l-s*a,y=t*c-r*a,w=i*l-s*o,M=i*c-r*o,x=s*c-r*l,S=u*v-d*g,P=u*p-h*g,E=u*m-f*g,L=d*p-h*v,O=d*m-f*v,I=h*m-f*p,F=_*I-T*O+y*L+w*E-M*P+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(o*I-l*O+c*L)*B,e[1]=(s*O-i*I-r*L)*B,e[2]=(v*x-p*M+m*w)*B,e[3]=(h*M-d*x-f*w)*B,e[4]=(l*E-a*I-c*P)*B,e[5]=(t*I-s*E+r*P)*B,e[6]=(p*y-g*x-m*T)*B,e[7]=(u*x-h*y+f*T)*B,e[8]=(a*O-o*E+c*S)*B,e[9]=(i*E-t*O-r*S)*B,e[10]=(g*M-v*y+m*_)*B,e[11]=(d*y-u*M-f*_)*B,e[12]=(o*P-a*L-l*S)*B,e[13]=(t*L-i*P+s*S)*B,e[14]=(v*T-g*w-p*_)*B,e[15]=(u*w-d*T+h*_)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,v=a*u,p=a*d,m=o*d,_=l*c,T=l*u,y=l*d,w=i.x,M=i.y,x=i.z;return s[0]=(1-(v+m))*w,s[1]=(f+y)*w,s[2]=(g-T)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(h+m))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(g+T)*x,s[9]=(p-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,d=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,t.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Xn,l=false){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===mr)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xn,l=false){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Xn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===mr)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return false;return true}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},$s=new G,ii=new St,Jm=new G(0,0,0),Km=new G(1,1,1),rs=new G,mo=new G,Dn=new G,ad=new St,od=new En,Ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=true,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=true){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===true&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jm=0,ld=new G,er=new En,Gi=new St,go=new G,Xr=new G,Qm=new G,$m=new En,cd=new G(1,0,0),ud=new G(0,1,0),hd=new G(0,0,1),dd={type:"added"},e0={type:"removed"},tr={type:"childadded",child:null},Kc={type:"childremoved",child:null},jc=true,Qc=true,bn=class n extends Ti{constructor(){super(),this.isObject3D=true,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Ai,i=new En,s=new G(1,1,1);function r(){i.setFromEuler(t,false)}function a(){t.setFromQuaternion(i,void 0,false)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:true,enumerable:true,value:e},rotation:{configurable:true,enumerable:true,value:t},quaternion:{configurable:true,enumerable:true,value:i},scale:{configurable:true,enumerable:true,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Qe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Qc,this.matrixWorldNeedsUpdate=false,this.layers=new ra,this.visible=true,this.castShadow=false,this.receiveShadow=false,this.frustumCulled=true,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=false,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,true)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(cd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ld.copy(e).applyQuaternion(this.quaternion),this.position.add(ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(true,false),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(true,false),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Xr,go,this.up):Gi.lookAt(go,Xr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Gi),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),tr.child=e,this.dispatchEvent(tr),tr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(e0),Kc.child=e,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(true,false),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(true,false),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(false,true),e.dispatchEvent(dd),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(true,false),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Xr,e,Qm),e}getWorldScale(e){return this.updateWorldMatrix(true,false),this.matrixWorld.decompose(Xr,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(true,false);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return true}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===false)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=true}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===true&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=false,e=true);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=false){let s=this.parent;if(e===true&&s!==null&&s.updateWorldMatrix(true,false)===true&&(i=true),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===true&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=false,i=true),t===true){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(false,true,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==true&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=true){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===true)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qc=e}};bn.DEFAULT_UP=new G(0,1,0);var Ft=class extends bn{constructor(){super(),this.isGroup=true,this.type="Group"}},t0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=false,this._hand.visible=false,this._hand.joints={},this._hand.inputState={pinching:false}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=false,this._targetRay.visible=false,this._targetRay.hasLinearVelocity=false,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=false,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=false,this._grip.visible=false,this._grip.hasLinearVelocity=false,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=false,this._grip.angularVelocity=new G,this._grip.eventsEnabled=false),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=false),this._grip!==null&&(this._grip.visible=false),this._hand!==null&&(this._hand.visible=false),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=true;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=true,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=false,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=true,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=true,r.linearVelocity?(l.hasLinearVelocity=true,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=false,r.angularVelocity?(l.hasAngularVelocity=true,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=false,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=true,s.linearVelocity?(o.hasLinearVelocity=true,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=false,s.angularVelocity?(o.hasAngularVelocity=true,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=false,this.dispatchEvent(t0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=false,i.visible=false,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Is={h:0,s:0,l:0};function $c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=true,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Gm(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=$c(a,r,e+1/3),this.g=$c(a,r,e),this.b=$c(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=Mf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ct.workingToColorSpace(pn.copy(this),e),Math.round(rt(pn.r*255,0,255))*65536+Math.round(rt(pn.g*255,0,255))*256+Math.round(rt(pn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Dt){ct.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Is),si.s===0&&(si.h=Is.h),Is.s===0&&(Is.h=si.h);let i=qc(si.h,Is.h,t),s=qc(si.s,Is.s,t),r=qc(si.l,Is.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new et;et.NAMES=Mf;var Fn=class extends bn{constructor(){super(),this.isScene=true,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new G,Wi=new G,eu=new G,qi=new G,nr=new G,ir=new G,fd=new G,tu=new G,nu=new G,iu=new G,su=new Et,ru=new Et,au=new Et,aa=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Wi.subVectors(i,t),eu.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Wi),l=ri.dot(eu),c=Wi.dot(Wi),u=Wi.dot(eu),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?false:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(e,t),ru.fromBufferAttribute(e,i),au.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(su,r.x),a.addScaledVector(ru,r.y),a.addScaledVector(au,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Wi.subVectors(e,t),ri.cross(Wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ri.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),ir.subVectors(r,i),tu.subVectors(e,i);let l=nr.dot(tu),c=ir.dot(tu);if(l<=0&&c<=0)return t.copy(i);nu.subVectors(e,s);let u=nr.dot(nu),d=ir.dot(nu);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(nr,a);iu.subVectors(e,r);let f=nr.dot(iu),g=ir.dot(iu);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ir,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return fd.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(fd,o);let m=1/(p+v+h);return a=v*m,o=h*m,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=true,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=false){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=false){e.updateWorldMatrix(false,false);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===true&&r!==void 0&&e.isInstancedMesh!==true&&e.isBatchedMesh!==true)for(let a=0,o=r.count;a<o;a++)e.isMesh===true?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?false:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yr),vo.subVectors(this.max,Yr),sr.subVectors(e.a,Yr),rr.subVectors(e.b,Yr),ar.subVectors(e.c,Yr),!ou(n0,sr,rr,ar,vo)))return false;as.subVectors(rr,sr),os.subVectors(ar,rr),Ls.subVectors(sr,ar);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Ls.z,Ls.y,as.z,0,-as.x,os.z,0,-os.x,Ls.z,0,-Ls.x,-as.y,as.x,0,-os.y,os.x,0,-Ls.y,Ls.x,0];return ou(t,sr,rr,ar,vo)?(yo.crossVectors(as,os),t=[yo.x,yo.y,yo.z],ou(t,sr,rr,ar,vo)):false}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new G,new G,new G,new G,new G,new G,new G,new G],ai=new G,xo=new wi,sr=new G,rr=new G,ar=new G,as=new G,os=new G,Ls=new G,Yr=new G,vo=new G,yo=new G,Ds=new G,n0=[1,0,0,0,1,0,0,0,1];function ou(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ds.fromArray(n,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=i.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return false}return true}var Kt=new G,Mo=new Me,i0=0,jt=class extends Ti{constructor(e,t,i=false){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=true,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===true&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.array)}};var oa=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var It=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},s0=new wi,Zr=new G,lu=new G,us=class{constructor(e=new G,t=-1){this.isSphere=true,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return false;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===true?this.radius=Math.max(this.radius,e.radius):(lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(lu)),this.expandByPoint(Zr.copy(e.center).sub(lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},r0=0,qn=new St,cu=new bn,or=new G,Nn=new wi,Jr=new wi,yi=new G,_o=new G,So=new G,rn=class n extends Ti{constructor(){super(),this.isBufferGeometry=true,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=false,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=false}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(km(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=true);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=true}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=true),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=true,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return cu.lookAt(e),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=true}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,Nn.min),So.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(_o.addVectors(Nn.min,Jr.min),So.addVectors(Nn.max,Jr.max),Nn.expandByPoint(_o),Nn.expandByPoint(So)):(Nn.expandByPoint(Jr.min),Nn.expandByPoint(Jr.max))}Nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)yi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(yi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)yi.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(e,c),yi.add(or)),s=Math.max(s,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new G,l[P]=new G;let u=new G,d=new G,h=new G,f=new Me,g=new Me,v=new Me,p=new G,m=new G;function _(P,E,L){c[P]=c[E]=c[L]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,L),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let O=1/(g.x*v.y-v.x*g.y);isFinite(O)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(O),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(O),o[P].add(p),o[E].add(p),o[L].add(p),l[P].add(m),l[E].add(m),l[L].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,E=T.length;P<E;++P){let L=T[P],O=L.start,I=L.count;for(let F=O,B=Math.min(e.count,O+I);F<B;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new G,w=new G,M=new G,x=new G;function S(P){M.fromBufferAttribute(s,P),x.copy(M);let E=o[P];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,E);let O=w.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,O)}for(let P=0,E=i.count;P<E;++P)c[P]&&S(P);this._transformed=true}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=true}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new jt(h,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===true?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==true){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=false;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=true)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uu=new G,a0=new G,o0=new Qe,oi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=true,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=uu.subVectors(i,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=true){let s=e.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===true&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||o0.getNormalMatrix(e),s=this.coplanarPoint(uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},l0=0,Ei=class extends Ti{constructor(){super(),this.isMaterial=true,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=Ar,this.side=kn,this.vertexColors=false,this.opacity=1,this.transparent=false,this.alphaHash=false,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=true,this.depthWrite=true,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=false,this.clippingPlanes=null,this.clipIntersection=false,this.clipShadows=false,this.shadowSide=null,this.colorWrite=true,this.precision=null,this.polygonOffset=false,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=false,this.alphaToCoverage=false,this.premultipliedAlpha=false,this.forceSinglePass=false,this.allowOverride=true,this.visible=true,this.toneMapped=true,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===false&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===true&&this.version++}};var Yi=new G,hu=new G,bo=new G,To=new G,rl=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hu.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(hu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=To.dot(this.direction),l=-To.dot(bo),c=To.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hu).addScaledVector(bo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?false:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,_=i.y-a.y,T=i.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(u),x,S,P,E,L,O,I,F,B,W,R,H;if(y>=w&&y>=M?(P=l,O=d,B=g,H=m,l>=0?(x=c,S=u,E=h,L=f,I=v,F=p,W=_,R=T):(x=u,S=c,E=f,L=h,I=p,F=v,W=T,R=_)):w>=M?(P=c,O=h,B=v,H=_,c>=0?(x=u,S=l,E=f,L=d,I=p,F=g,W=T,R=m):(x=l,S=u,E=d,L=f,I=g,F=p,W=m,R=T)):(P=u,O=f,B=p,H=T,u>=0?(x=l,S=c,E=d,L=h,I=g,F=v,W=m,R=_):(x=c,S=l,E=h,L=d,I=v,F=g,W=_,R=m)),P===0)return null;let k=x/P,D=S/P,q=1/P,J=E-k*O,te=L-D*O,U=I-k*B,K=F-D*B,ue=W-k*H,_e=R-D*H,se=ue*K-_e*U,de=J*_e-te*ue,we=U*te-K*J;if(s){if(se<0||de<0||we<0)return null}else if((se<0||de<0||we<0)&&(se>0||de>0||we>0))return null;let he=se+de+we;if(he===0)return null;let Le=q*(se*O+de*B+we*H);return(he>0?Le<0:Le>0)?null:this.at(Le/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=true,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new St,Ns=new rl,Ao=new us,md=new G,wo=new G,Eo=new G,Co=new G,gd=new G,xd=new G,vd=new G,Ro=new Me,Po=new Me,Io=new Me,du=new Et,Lo=new Et,yd=new G,Do=new G,De=class extends bn{constructor(e=new rn,t=new On){super(),this.isMesh=true,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(du.fromBufferAttribute(a[c],t),o?Lo.addScaledVector(du,d):Lo.addScaledVector(du.sub(i),d))}i.add(Lo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(Ao.containsPoint(Ns.origin)===false&&(Ns.intersectSphere(Ao,md)===null||Ns.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(pd),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===false)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,w=T;y<w;y+=3){let M=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);s=No(this,m,e,i,c,u,d,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=o.getX(p),T=o.getX(p+1),y=o.getX(p+2);s=No(this,a,e,i,c,u,d,_,T,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,w=T;y<w;y+=3){let M=y,x=y+1,S=y+2;s=No(this,m,e,i,c,u,d,M,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let _=p,T=p+1,y=p+2;s=No(this,a,e,i,c,u,d,_,T,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function c0(n,e,t,i,s,r,a,o){let l;if(e.side===Lt?l=i.intersectTriangle(a,r,s,true,o):l=i.intersectTriangle(s,r,a,e.side===kn,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:n}}function No(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,wo),n.getVertexAttribute("position",l,Eo),n.getVertexAttribute("position",c,Co);let u=c0(n,e,t,i,wo,Eo,Co,yd);if(u){let d=new G;aa.getBarycoord(yd,wo,Eo,Co,d),s&&(n.getVertexAttribute("uv",o,Ro),n.getVertexAttribute("uv",l,Po),n.getVertexAttribute("uv",c,Io),u.uv=new Me().addScaledVector(Ro,d.x).addScaledVector(Po,d.y).addScaledVector(Io,d.z)),r&&(n.getVertexAttribute("uv1",o,Ro),n.getVertexAttribute("uv1",l,Po),n.getVertexAttribute("uv1",c,Io),u.uv1=new Me().addScaledVector(Ro,d.x).addScaledVector(Po,d.y).addScaledVector(Io,d.z)),a&&(n.getVertexAttribute("normal",o,gd),n.getVertexAttribute("normal",l,xd),n.getVertexAttribute("normal",c,vd),u.normal=new G().addScaledVector(gd,d.x).addScaledVector(xd,d.y).addScaledVector(vd,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};aa.getNormal(wo,Eo,Co,h.normal),u.face=h,u.barycoord=d}return u}var ca=class extends mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ot,u=Ot,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=true,this.image={data:e,width:t,height:i},this.generateMipmaps=false,this.flipY=false,this.unpackAlignment=1}};var ua=class extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=true,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=true,e}},lr=new St,Md=new St,Uo=[],_d=new wi,u0=new St,Kr=new De,jr=new us,ha=class extends De{constructor(e,t,i){super(e,t),this.isInstancedMesh=true,this.instanceMatrix=new ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),_d.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),jr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),e.ray.intersectsSphere(jr)!==false))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Md.multiplyMatrices(i,lr),Kr.matrixWorld=Md,Kr.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,Dl,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new us,h0=new Me(.5,.5),Fo=new G,hs=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=false){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],T=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,f-u,m-g,w-_).normalize(),s[1].setComponents(c+a,f+u,m+g,w+_).normalize(),s[2].setComponents(c+o,f+d,m+v,w+T).normalize(),s[3].setComponents(c-o,f-d,m-v,w-T).normalize(),i)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,f-h,m-p,w-y).normalize();else if(s[4].setComponents(c-l,f-h,m-p,w-y).normalize(),t===Xn)s[5].setComponents(c+l,f+h,m+p,w+y).normalize();else if(t===mr)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=h0.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return false;return true}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return false}return true}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return false;return true}clone(){return new this.constructor().copy(this)}},Sd=new St,al=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hs),i[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return true;return false}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return true;return false}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return true;return false}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return true;return false}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return true;return false}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var da=class extends mn{constructor(e=[],t=Ki,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=true,this.flipY=false}get images(){return this.image}set images(e){this.image=e}},Zn=class extends mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=true,this.needsUpdate=true}};var Ji=class extends mn{constructor(e,t,i=ci,s,r,a,o=Ot,l=Ot,c,u=bi,d=1){if(u!==bi&&u!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=true,this.flipY=false,this.generateMipmaps=false,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends Ji{constructor(e,t=ci,i=Ki,s,r,a=Ot,o=Ot,l,c=bi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=true,this.isCubeTexture=true}get images(){return this.image}set images(e){this.image=e}},pa=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=true}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ci=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2));function g(v,p,m,_,T,y,w,M,x,S,P){let E=y/x,L=w/S,O=y/2,I=w/2,F=M/2,B=x+1,W=S+1,R=0,H=0,k=new G;for(let D=0;D<W;D++){let q=D*L-I;for(let J=0;J<B;J++){let te=J*E-O;k[v]=te*_,k[p]=q*T,k[m]=F,c.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=M>0?1:-1,u.push(k.x,k.y,k.z),d.push(J/x),d.push(1-D/S),R+=1}}for(let D=0;D<S;D++)for(let q=0;q<x;q++){let J=h+q+B*D,te=h+q+B*(D+1),U=h+(q+1)+B*(D+1),K=h+(q+1)+B*D;l.push(J,te,K),l.push(te,U,K),H+=6}o.addGroup(f,H,P),f+=H,h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ma=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=false,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],p=i/2,m=0;_(),a===false&&(e>0&&T(true),t>0&&T(false)),this.setIndex(u),this.setAttribute("position",new It(d,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(f,2));function _(){let y=new G,w=new G,M=0,x=(t-e)/i;for(let S=0;S<=r;S++){let P=[],E=S/r,L=E*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,F=I*l+o,B=Math.sin(F),W=Math.cos(F);w.x=L*B,w.y=-E*i+p,w.z=L*W,d.push(w.x,w.y,w.z),y.set(B,x,W).normalize(),h.push(y.x,y.y,y.z),f.push(I,1-E),P.push(g++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let E=v[P][S],L=v[P+1][S],O=v[P+1][S+1],I=v[P][S+1];(e>0||P!==0)&&(u.push(E,L,I),M+=3),(t>0||P!==r-1)&&(u.push(L,O,I),M+=3)}c.addGroup(m,M,0),m+=M}function T(y){let w=g,M=new Me,x=new G,S=0,P=y===true?e:t,E=y===true?1:-1;for(let O=1;O<=s;O++)d.push(0,p*E,0),h.push(0,E,0),f.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let F=O/s*l+o,B=Math.cos(F),W=Math.sin(F);x.x=P*W,x.y=p*E,x.z=P*B,d.push(x.x,x.y,x.z),h.push(0,E,0),M.x=B*.5+.5,M.y=W*.5*E+.5,f.push(M.x,M.y),g++}for(let O=0;O<s;O++){let I=w+O,F=L+O;y===true?u.push(F,F+1,I):u.push(F+1,F,I),S+=3}c.addGroup(m,S,y===true?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=false,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=false;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=true,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=false){let i=new G,s=[],r=[],a=[],o=new G,l=new St;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===true){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=false,l=0){super(),this.isEllipseCurve=true,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===true&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends Mr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=true,this.type="ArcCurve"}};function th(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var bd=new G,Td=new G,fu=new th,pu=new th,mu=new th,ll=class extends Bn{constructor(e=[],t=false,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=true,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Td.subVectors(s[0],s[1]).add(s[0]),c=Td);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(bd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=bd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),fu.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,p),pu.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,p),mu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),pu.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),mu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(fu.calc(l),pu.calc(l),mu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ad(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function d0(n,e){let t=1-n;return t*t*e}function f0(n,e){return 2*(1-n)*n*e}function p0(n,e){return n*n*e}function $r(n,e,t,i){return d0(n,e)+f0(n,t)+p0(n,i)}function m0(n,e){let t=1-n;return t*t*t*e}function g0(n,e){let t=1-n;return 3*t*t*n*e}function x0(n,e){return 3*(1-n)*n*n*e}function v0(n,e){return n*n*n*e}function ea(n,e,t,i,s){return m0(n,e)+g0(n,t)+x0(n,i)+v0(n,s)}var ga=class extends Bn{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=true,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Bn{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=true,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends Bn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=true,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Bn{constructor(e=new G,t=new G){super(),this.isLineCurve3=true,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Bn{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=true,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Bn{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=true,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set($r(e,s.x,r.x,a.x),$r(e,s.y,r.y,a.y),$r(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=true,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Ad(o,l.x,c.x,u.x,d.x),Ad(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},_u=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ll,CubicBezierCurve:ga,CubicBezierCurve3:cl,EllipseCurve:Mr,LineCurve:xa,LineCurve3:ul,QuadraticBezierCurve:va,QuadraticBezierCurve3:hl,SplineCurve:ya}),dl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=false,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===true?"LineCurve":"LineCurve3";this.curves.push(new _u[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=true,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new _u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fs=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xa(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new va(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ga(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Mr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ri=class extends Fs{constructor(e){super(e),this.uuid=Er(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Fs().fromJSON(s))}return this}};function y0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=_f(n,0,s,t,true),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=T0(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let h=t;h<s;h+=t){let f=n[h],g=n[h+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ma(r,a,t,o,l,c,0),a}function _f(n,e,t,i,s){let r;if(s===U0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=wd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=wd(a/i|0,n[a],n[a+1],r);return r&&_r(r,r.next)&&(Sa(r),r=r.next),r}function Os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=false,!t.steiner&&(_r(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;i=true}else t=t.next;while(i||t!==e);return e}function Ma(n,e,t,i,s,r,a){if(!n)return;!a&&r&&R0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?_0(n,i,s,r):M0(n)){e.push(l.i,n.i,c.i),Sa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=S0(Os(n),e),Ma(n,e,t,i,s,r,2)):a===2&&b0(n,e,t,i,s,r):Ma(Os(n),e,t,i,s,r,1);break}}}function M0(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return false;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Qr(s,o,r,l,a,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return false;g=g.next}return true}function _0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ut(s,r,a)>=0)return false;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),g=Math.min(u,d,h),v=Math.max(o,l,c),p=Math.max(u,d,h),m=Su(f,g,e,t,i),_=Su(v,p,e,t,i),T=n.prevZ,y=n.nextZ;for(;T&&T.z>=m&&y&&y.z<=_;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Qr(o,u,l,d,c,h,T.x,T.y)&&Ut(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Qr(o,u,l,d,c,h,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return false;y=y.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=v&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&Qr(o,u,l,d,c,h,T.x,T.y)&&Ut(T.prev,T,T.next)>=0)return false;T=T.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==a&&Qr(o,u,l,d,c,h,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return false;y=y.nextZ}return true}function S0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!_r(i,s)&&bf(i,t,t.next,s)&&_a(i,s)&&_a(s,i)&&(e.push(i.i,t.i,s.i),Sa(t),Sa(t.next),t=n=s),t=t.next}while(t!==n);return Os(t)}function b0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L0(a,o)){let l=Tf(a,o);a=Os(a,a.next),l=Os(l,l.next),Ma(a,e,t,i,s,r,0),Ma(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function T0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=_f(n,o,l,i,false);c===c.next&&(c.steiner=true),s.push(I0(c))}s.sort(A0);for(let r=0;r<s.length;r++)t=w0(s[r],t);return t}function A0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function w0(n,e){let t=E0(n,e);if(!t)return e;let i=Tf(t,n);return Os(i,i.next),Os(t,t.next)}function E0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(_r(n,t))return t;do{if(_r(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Sf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);_a(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&C0(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function C0(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function R0(n,e,t,i){let s=n;do s.z===0&&(s.z=Su(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Su(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function I0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Sf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Qr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Sf(n,e,t,i,s,r,a,o)}function L0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!D0(n,e)&&(_a(n,e)&&_a(e,n)&&N0(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||_r(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _r(n,e){return n.x===e.x&&n.y===e.y}function bf(n,e,t,i){let s=Bo(Ut(n,e,t)),r=Bo(Ut(n,e,i)),a=Bo(Ut(t,i,n)),o=Bo(Ut(t,i,e));return!!(s!==r&&a!==o||s===0&&Oo(n,t,e)||r===0&&Oo(n,i,e)||a===0&&Oo(t,n,i)||o===0&&Oo(t,e,i))}function Oo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bo(n){return n>0?1:n<0?-1:0}function D0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bf(t,t.next,n,e))return true;t=t.next}while(t!==n);return false}function _a(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function N0(n,e){let t=n,i=false,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Tf(n,e){let t=bu(n.i,n.x,n.y),i=bu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function wd(n,e,t,i){let s=bu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Sa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:false}}function U0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Tu=class{static triangulate(e,t,i=2){return y0(e,t,i)}},Si=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ed(e),Cd(i,e);let a=e.length;t.forEach(Ed);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cd(i,t[l]);let o=Tu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ed(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ds=class n extends rn{constructor(e=new Ri([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:true,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:F0,T,y=false,w,M,x,S;if(m){T=m.getSpacedPoints(u),y=true,h=false;let ne=m.isCatmullRomCurve3?m.closed:false;w=m.computeFrenetFrames(u,ne),M=new G,x=new G,S=new G}h||(p=0,f=0,g=0,v=0);let P=o.extractPoints(c),E=P.shape,L=P.holes;!Si.isClockWise(E)&&(E=E.reverse());for(let ne=0,oe=L.length;ne<oe;ne++){let re=L[ne];Si.isClockWise(re)&&(L[ne]=re.reverse())}function I(ne){let re=10000000000000001e-36,ve=ne[0];for(let pe=1;pe<=ne.length;pe++){let Be=pe%ne.length,Ee=ne[Be],We=Ee.x-ve.x,Ye=Ee.y-ve.y,$e=We*We+Ye*Ye,z=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(ve.x),Math.abs(ve.y)),bt=re*z*z;if($e<=bt){ne.splice(Be,1),pe--;continue}ve=Ee}}I(E),L.forEach(I);let F=L.length,B=E;for(let ne=0;ne<F;ne++){let oe=L[ne];E=E.concat(oe)}function W(ne,oe,re){return oe||qe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(oe,re)}let R=E.length;function H(ne,oe,re){let ve,pe,Be,Ee=ne.x-oe.x,We=ne.y-oe.y,Ye=re.x-ne.x,$e=re.y-ne.y,z=Ee*Ee+We*We,bt=Ee*$e-We*Ye;if(Math.abs(bt)>Number.EPSILON){let Ke=Math.sqrt(z),ft=Math.sqrt(Ye*Ye+$e*$e),ge=oe.x-We/Ke,yt=oe.y+Ee/Ke,ze=re.x-$e/ft,Ve=re.y+Ye/ft,C=((ze-ge)*$e-(Ve-yt)*Ye)/(Ee*$e-We*Ye);ve=ge+Ee*C-ne.x,pe=yt+We*C-ne.y;let b=ve*ve+pe*pe;if(b<=2)return new Me(ve,pe);Be=Math.sqrt(b/2)}else{let Ke=false;Ee>Number.EPSILON?Ye>Number.EPSILON&&(Ke=true):Ee<-Number.EPSILON?Ye<-Number.EPSILON&&(Ke=true):Math.sign(We)===Math.sign($e)&&(Ke=true),Ke?(ve=-We,pe=Ee,Be=Math.sqrt(z)):(ve=Ee,pe=We,Be=Math.sqrt(z/2))}return new Me(ve/Be,pe/Be)}let k=[];for(let ne=0,oe=B.length,re=oe-1,ve=ne+1;ne<oe;ne++,re++,ve++)re===oe&&(re=0),ve===oe&&(ve=0),k[ne]=H(B[ne],B[re],B[ve]);let D=[],q,J=k.concat();for(let ne=0,oe=F;ne<oe;ne++){let re=L[ne];q=[];for(let ve=0,pe=re.length,Be=pe-1,Ee=ve+1;ve<pe;ve++,Be++,Ee++)Be===pe&&(Be=0),Ee===pe&&(Ee=0),q[ve]=H(re[ve],re[Be],re[Ee]);D.push(q),J=J.concat(q)}let te;if(p===0)te=Si.triangulateShape(B,L);else{let ne=[],oe=[];for(let re=0;re<p;re++){let ve=re/p,pe=f*Math.cos(ve*Math.PI/2),Be=g*Math.sin(ve*Math.PI/2)+v;for(let Ee=0,We=B.length;Ee<We;Ee++){let Ye=W(B[Ee],k[Ee],Be);de(Ye.x,Ye.y,-pe),ve===0&&ne.push(Ye)}for(let Ee=0,We=F;Ee<We;Ee++){let Ye=L[Ee];q=D[Ee];let $e=[];for(let z=0,bt=Ye.length;z<bt;z++){let Ke=W(Ye[z],q[z],Be);de(Ke.x,Ke.y,-pe),ve===0&&$e.push(Ke)}ve===0&&oe.push($e)}}te=Si.triangulateShape(ne,oe)}let U=te.length,K=g+v;for(let ne=0;ne<R;ne++){let oe=h?W(E[ne],J[ne],K):E[ne];y?(x.copy(w.normals[0]).multiplyScalar(oe.x),M.copy(w.binormals[0]).multiplyScalar(oe.y),S.copy(T[0]).add(x).add(M),de(S.x,S.y,S.z)):de(oe.x,oe.y,0)}for(let ne=1;ne<=u;ne++)for(let oe=0;oe<R;oe++){let re=h?W(E[oe],J[oe],K):E[oe];y?(x.copy(w.normals[ne]).multiplyScalar(re.x),M.copy(w.binormals[ne]).multiplyScalar(re.y),S.copy(T[ne]).add(x).add(M),de(S.x,S.y,S.z)):de(re.x,re.y,d/u*ne)}for(let ne=p-1;ne>=0;ne--){let oe=ne/p,re=f*Math.cos(oe*Math.PI/2),ve=g*Math.sin(oe*Math.PI/2)+v;for(let pe=0,Be=B.length;pe<Be;pe++){let Ee=W(B[pe],k[pe],ve);de(Ee.x,Ee.y,d+re)}for(let pe=0,Be=L.length;pe<Be;pe++){let Ee=L[pe];q=D[pe];for(let We=0,Ye=Ee.length;We<Ye;We++){let $e=W(Ee[We],q[We],ve);y?de($e.x,$e.y+T[u-1].y,T[u-1].x+re):de($e.x,$e.y,d+re)}}}ue(),_e();function ue(){let ne=s.length/3;if(h){let oe=0,re=R*oe;for(let ve=0;ve<U;ve++){let pe=te[ve];we(pe[2]+re,pe[1]+re,pe[0]+re)}oe=u+p*2,re=R*oe;for(let ve=0;ve<U;ve++){let pe=te[ve];we(pe[0]+re,pe[1]+re,pe[2]+re)}}else{for(let oe=0;oe<U;oe++){let re=te[oe];we(re[2],re[1],re[0])}for(let oe=0;oe<U;oe++){let re=te[oe];we(re[0]+R*u,re[1]+R*u,re[2]+R*u)}}i.addGroup(ne,s.length/3-ne,0)}function _e(){let ne=s.length/3,oe=0;se(B,oe),oe+=B.length;for(let re=0,ve=L.length;re<ve;re++){let pe=L[re];se(pe,oe),oe+=pe.length}i.addGroup(ne,s.length/3-ne,1)}function se(ne,oe){let re=ne.length;for(;--re>=0;){let ve=re,pe=re-1;pe<0&&(pe=ne.length-1);for(let Be=0,Ee=u+p*2;Be<Ee;Be++){let We=R*Be,Ye=R*(Be+1),$e=oe+ve+We,z=oe+pe+We,bt=oe+pe+Ye,Ke=oe+ve+Ye;he($e,z,bt,Ke)}}}function de(ne,oe,re){l.push(ne),l.push(oe),l.push(re)}function we(ne,oe,re){Le(ne),Le(oe),Le(re);let ve=s.length/3,pe=_.generateTopUV(i,s,ve-3,ve-2,ve-1);He(pe[0]),He(pe[1]),He(pe[2])}function he(ne,oe,re,ve){Le(ne),Le(oe),Le(ve),Le(oe),Le(re),Le(ve);let pe=s.length/3,Be=_.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);He(Be[0]),He(Be[1]),He(Be[3]),He(Be[1]),He(Be[2]),He(Be[3])}function Le(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function He(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return O0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _u[s.type]().fromJSON(s)),new n(i,e.options)}},F0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(h,1-g),new Me(v,1-m)]:[new Me(o,1-l),new Me(u,1-d),new Me(f,1-g),new Me(p,1-m)]}};function O0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vt=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let _=m*h-a;for(let T=0;T<c;T++){let y=T*d-r;g.push(y,-_,0),v.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,y=_+c*(m+1),w=_+1+c*(m+1),M=_+1+c*m;f.push(T,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(v,3)),this.setAttribute("uv",new It(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pi=class n extends rn{constructor(e=new Ri([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===false)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new It(s,3)),this.setAttribute("normal",new It(r,3)),this.setAttribute("uv",new It(a,2));function c(u){let d=s.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Si.isClockWise(f)===false&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let _=g[p];Si.isClockWise(_)===true&&(g[p]=_.reverse())}let v=Si.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=v.length;p<m;p++){let _=v[p],T=_[0]+d,y=_[1]+d,w=_[2]+d;i.push(T,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return B0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function B0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ba=class n extends rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new G,f=new G,g=new G;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let m=0;m<=s;m++){let _=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,T=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(m,_,y),l.push(_,T,y)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ii=class extends Ei{constructor(e){super(),this.isShadowMaterial=true,this.type="ShadowMaterial",this.color=new et(0),this.transparent=true,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rd(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function gn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function Rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function z0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===true?e.texture.colorSpace:ct.workingColorSpace}var Af={clone:Xs,merge:gn},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Ei{constructor(e){super(),this.isShaderMaterial=true,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=false,this.wireframeLinewidth=1,this.fog=false,this.lights=false,this.clipping=false,this.forceSinglePass=true,this.extensions={clipCullDistance:false,multiDraw:false},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=false,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===true&&(i[s]=true);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=true,this.type="RawShaderMaterial"}},gt=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=true,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=true,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ta=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=true,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oa,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=false,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=false,this.fog=true,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=true,this.type="MeshDepthMaterial",this.depthPacking=of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=false,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=true,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=e,o=2*t-i;break;case Mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:a=e,l=2*i-t;break;case Mu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,_=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,T=(-1-f)*p+(1.5+f)*v+.5*g,y=f*p-f*v;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+_*a[c+w]+T*a[l+w]+y*a[d+w];return r}},xl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},vl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends fs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let v=a[c+g],p=a[l+g],m=f*h+g*2,_=d[m],T=d[m+1],y=e*h+g*2,w=u[y],M=u[y+1],x=G0(i,t,_,w,s);r[g]=wf(x,v,T,M,p)}return r}};function wf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function V0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function G0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=wf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=V0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),zo(e.settings)&&(i.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Go:t=this.InterpolantFactoryMethodSmooth;break;case xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;zo(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;zo(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=true,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=false);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=false);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=false;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=false;break}a=l}if(s!==void 0&&Vm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=false;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=false,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=true;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=true;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Id(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=el;var ps=class extends zn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ta;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};Ml.prototype.ValueTypeName="color";var _l=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};_l.prototype.ValueTypeName="number";var Sl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Aa=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends zn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ta;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends zn{constructor(e,t,i,s){super(e,t,i,s)}};bl.prototype.ValueTypeName="vector";var qo={enabled:false,files:{},add:function(n,e){this.enabled!==false&&(Ld(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==false&&!Ld(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ld(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return false}}var Tl=class{constructor(e,t,i){let s=this,r=false,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===false&&s.onStart!==void 0&&s.onStart(u,a,o),r=true},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=false,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new Tl,Sr=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=false,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=new WeakMap,Al=class extends Sr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qo.get(`image:${e}`);if(a!==void 0){if(a.complete===true)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ur.get(a);d===void 0&&(d=[],ur.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=gr("img");function l(){u(),t&&t(this);let d=ur.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}ur.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),qo.remove(`image:${e}`);let h=ur.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,false),o.removeEventListener("error",c,false)}return o.addEventListener("load",l,false),o.addEventListener("error",c,false),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Bs=class extends Sr{constructor(e){super(e)}load(e,t,i,s){let r=new mn,a=new Al(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=true,t!==void 0&&t(r)},i,s),r}},br=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=true,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var gu=new St,Dd=new G,Nd=new G,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=true,this.needsUpdate=false,this._frustum=new hs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(false).object,delete e.camera.matrix,e}},ko=new G,Ho=new En,Mi=new G,Ea=class extends bn{constructor(){super(),this.isCamera=true,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Xn,this._reversedDepth=false}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Ho,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=false){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ko,Ho,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new G,Ud=new Me,Fd=new Me,Nt=class extends Ea{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=true,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Au=class extends wa{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=true}},zs=class extends br{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=true,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ca=class extends Ea{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=true,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:true,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=true,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=false),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends wa{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=true}},Jn=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=true,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ks=class extends br{constructor(e,t){super(e,t),this.isAmbientLight=true,this.type="AmbientLight"}};var hr=-90,dr=1,Tr=class extends bn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(hr,dr,e,t);s.layers=this.layers,this.add(s);let r=new Nt(hr,dr,e,t);r.layers=this.layers,this.add(r);let a=new Nt(hr,dr,e,t);a.layers=this.layers,this.add(a);let o=new Nt(hr,dr,e,t);o.layers=this.layers,this.add(o);let l=new Nt(hr,dr,e,t);l.layers=this.layers,this.add(l);let c=new Nt(hr,dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=false;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=false;let p=false;e.isWebGLRenderer===true?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===false&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=true}},wl=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=true,this.isMultiViewCamera=false,this.cameras=e,this.perCameraFrustumCulled=false}};var ih="\\[\\]\\.:\\/",W0=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",q0="[^"+ih.replace("\\.","")+"]",X0=/((?:WC+[\/:])*)/.source.replace("WC",sh),Y0=/(WCOD+)?/.source.replace("WCOD",q0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),K0=new RegExp("^"+X0+Y0+Z0+J0+"$"),j0=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],Eu=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(e){let t=K0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=true}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=true}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=true}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=true}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=true}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=true}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=true}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(i)||Vo.includes(t.objectIndex)||Vo.includes(s)||Vo.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===true?o=this.Versioning.NeedsUpdate:e.isObject3D===true&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Eu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=true}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function rh(n,e,t,i){let s=Q0(i);switch(t){case Yu:return n*e;case Dl:return n*e/s.components*s.byteLength;case Nl:return n*e/s.components*s.byteLength;case xs:return n*e*2/s.components*s.byteLength;case Ul:return n*e*2/s.components*s.byteLength;case Zu:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case Fl:return n*e*4/s.components*s.byteLength;case Ia:case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Da:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:case kl:return Math.max(n,16)*Math.max(e,8)/4;case Ol:case zl:return Math.max(n,8)*Math.max(e,8)/2;case Hl:case Vl:case Wl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Ua:case Xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case oc:case lc:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Fa:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q0(n){switch(n){case Cn:case Gu:return{byteLength:1,components:1};case wr:case Wu:case ui:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case ci:case Pl:case Hn:return{byteLength:4,components:1};case qu:case Xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let n=null,e=false,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==true&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=true)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=false},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function eg(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let d=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let v=h[f],p=h[g];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,v=h.length;g<v;g++){let p=h[g];n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xg=`#ifdef USE_ANISOTROPY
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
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
#endif`,Qg=`uniform sampler2D dfgLUT;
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
}`,$g=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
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
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform float backgroundBlurriness;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,lv=`#define DISTANCE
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
}`,cv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,_v=`#define NORMAL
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
}`,Sv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,wv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 color;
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
}`,Lv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:tg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:ag,aomap_fragment:og,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:ug,begin_vertex:hg,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:yg,color_fragment:Mg,color_pars_fragment:_g,color_pars_vertex:Sg,color_vertex:bg,common:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Rg,colorspace_fragment:Pg,colorspace_pars_fragment:Ig,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:Xg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:kg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Wg,lights_pars_begin:qg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:Jg,lights_phong_pars_fragment:Kg,lights_physical_fragment:jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:$g,lights_fragment_maps:ex,lights_fragment_end:tx,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:ux,metalnessmap_fragment:hx,metalnessmap_pars_fragment:dx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:vx,normal_fragment_maps:yx,normal_pars_fragment:Mx,normal_pars_vertex:_x,normal_vertex:Sx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Ex,opaque_fragment:Cx,packing:Rx,premultiplied_alpha_fragment:Px,project_vertex:Ix,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:zx,skinbase_vertex:kx,skinning_pars_vertex:Hx,skinning_vertex:Vx,skinnormal_vertex:Gx,specularmap_fragment:Wx,specularmap_pars_fragment:qx,tonemapping_fragment:Xx,tonemapping_pars_fragment:Yx,transmission_fragment:Zx,transmission_pars_fragment:Jx,uv_pars_fragment:Kx,uv_pars_vertex:jx,uv_vertex:Qx,worldpos_vertex:$x,background_vert:ev,background_frag:tv,backgroundCube_vert:nv,backgroundCube_frag:iv,cube_vert:sv,cube_frag:rv,depth_vert:av,depth_frag:ov,distance_vert:lv,distance_frag:cv,equirect_vert:uv,equirect_frag:hv,linedashed_vert:dv,linedashed_frag:fv,meshbasic_vert:pv,meshbasic_frag:mv,meshlambert_vert:gv,meshlambert_frag:xv,meshmatcap_vert:vv,meshmatcap_frag:yv,meshnormal_vert:Mv,meshnormal_frag:_v,meshphong_vert:Sv,meshphong_frag:bv,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:wv,meshtoon_frag:Ev,points_vert:Cv,points_frag:Rv,shadow_vert:Pv,shadow_frag:Iv,sprite_vert:Lv,sprite_frag:Dv},ka=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=true;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=true}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:Hs});r.uniforms.tEquirect.value=t;let a=new De(s,r),o=t.minFilter;return t.minFilter===Ws&&(t.minFilter=Sn),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=true,i=true,s=true){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new De(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ki||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===false?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(n,e,t){return new ka(n,{minFilter:Ws,generateMipmaps:e,type:ui,colorSpace:na,depthBuffer:t})}function Rr(n,e,t){return new Li({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Lt,blending:Hs,depthTest:false,depthWrite:false})}function Cf(n){return Rr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(n){return Rr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nv=256,Pf=256,Uv=512,lh=class{constructor(e){this._cubeMapGenerator=new gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fc(6/r),16),Nv),o=Math.min(2*a,Pf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=xc(a,false,false),i.texture.minFilter=Sn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ki||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fc(s),Pf),Uv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,true,false)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fv(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Oi={basic:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:gn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:gn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:gn([Pe.points,Pe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:gn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:gn([Pe.common,Pe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:gn([Pe.sprite,Pe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:gn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:gn([Pe.lights,Pe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Oi.physical={uniforms:gn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var pc={r:0,b:0,g:0},Ov=new St,Kf=new Qe;Kf.set(-1,0,0,0,1,0,0,0,1);function Bv(n,e,t,i,s,r){let a=new et(0),o=s===true?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function v(w){let M=w.isScene===true?w.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ki||x===gs||x===Gs||x===Pa)&&w.backgroundBlurriness>0&&M.isPMREMTexture===false?M=p(w):M=e.get(M)}return M}function p(w){let M=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===true?P.length===6&&P.includes(void 0)===false:P.height>0)))return null;g===null&&(g=new lh(n)),x.renderTarget=g.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let M=false,x=v(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),M=true);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(true),t.buffers.depth.setMask(true),t.buffers.color.setMask(true),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new De(new Ci(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Xs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Lt,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===false&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=ct.getTransfer(x.colorSpace)!==_t,(u!==x||d!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=true,u=x,d=x.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new De(new Vt(2,2),new Li({name:"BackgroundMaterial",uniforms:Xs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:kn,depthTest:false,depthWrite:false,fog:false,allowOverride:false})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===true&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=true,u=x,d=x.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,M){w.getRGB(pc,nh(n)),t.buffers.color.setClear(pc.r,pc.g,pc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:m,addToRenderList:_,dispose:y}}function zv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=false;function o(L,O,I,F,B){let W=false,R=d(L,F,I,O);r!==R&&(r=R,c(r.object)),W=f(L,F,I,B),W&&g(L,F,I,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=false,y(L,O,I,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,O,I,F){let B=F.wireframe===true,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let R=L.isInstancedMesh===true?L.id:0,H=W[R];H===void 0&&(H={},W[R]=H);let k=H[I.id];k===void 0&&(k={},H[I.id]=k);let D=k[B];return D===void 0&&(D=h(l()),k[B]=D),D}function h(L){let O=[],I=[],F=[];for(let B=0;B<t;B++)O[B]=0,I[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:false,newAttributes:O,enabledAttributes:I,attributeDivisors:F,object:L,attributes:{},index:null}}function f(L,O,I,F){let B=r.attributes,W=O.attributes,R=0,H=I.getAttributes();for(let k in H)if(H[k].location>=0){let q=B[k],J=W[k];if(J===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return true;R++}return r.attributesNum!==R||r.index!==F}function g(L,O,I,F){let B={},W=O.attributes,R=0,H=I.getAttributes();for(let k in H)if(H[k].location>=0){let q=W[k];q===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),B[k]=J,R++}r.attributes=B,r.attributesNum=R,r.index=F}function v(){let L=r.newAttributes;for(let O=0,I=L.length;O<I;O++)L[O]=0}function p(L){m(L,0)}function m(L,O){let I=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;I[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),B[L]!==O&&(n.vertexAttribDivisor(L,O),B[L]=O)}function _(){let L=r.newAttributes,O=r.enabledAttributes;for(let I=0,F=O.length;I<F;I++)O[I]!==L[I]&&(n.disableVertexAttribArray(I),O[I]=0)}function T(L,O,I,F,B,W,R){R===true?n.vertexAttribIPointer(L,O,I,B,W):n.vertexAttribPointer(L,O,I,F,B,W)}function y(L,O,I,F){v();let B=F.attributes,W=I.getAttributes(),R=O.defaultAttributeValues;for(let H in W){let k=W[H];if(k.location>=0){let D=B[H];if(D===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),D!==void 0){let q=D.normalized,J=D.itemSize,te=e.get(D);if(te===void 0)continue;let U=te.buffer,K=te.type,ue=te.bytesPerElement,_e=K===n.INT||K===n.UNSIGNED_INT||D.gpuType===Pl;if(D.isInterleavedBufferAttribute){let se=D.data,de=se.isInterleavedBuffer===true?se.stride:se.itemSize,we=D.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)m(k.location+he,se.meshPerAttribute);L.isInstancedMesh!==true&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let he=0;he<k.locationSize;he++)p(k.location+he);n.bindBuffer(n.ARRAY_BUFFER,U);for(let he=0;he<k.locationSize;he++)T(k.location+he,J/k.locationSize,K,q,de*ue,(we+J/k.locationSize*he)*ue,_e)}else{if(D.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)m(k.location+se,D.meshPerAttribute);L.isInstancedMesh!==true&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let se=0;se<k.locationSize;se++)p(k.location+se);n.bindBuffer(n.ARRAY_BUFFER,U);for(let se=0;se<k.locationSize;se++)T(k.location+se,J/k.locationSize,K,q,J*ue,J/k.locationSize*se*ue,_e)}}else if(R!==void 0){let q=R[H];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(k.location,q);break;case 3:n.vertexAttrib3fv(k.location,q);break;case 4:n.vertexAttrib4fv(k.location,q);break;default:n.vertexAttrib1fv(k.location,q)}}}}_()}function w(){P();for(let L in i){let O=i[L];for(let I in O){let F=O[I];for(let B in F){let W=F[B];for(let R in W)u(W[R].object),delete W[R];delete F[B]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let I in O){let F=O[I];for(let B in F){let W=F[B];for(let R in W)u(W[R].object),delete W[R];delete F[B]}}delete i[L.id]}function x(L){for(let O in i){let I=i[O];for(let F in I){let B=I[F];if(B[L.id]===void 0)continue;let W=B[L.id];for(let R in W)u(W[R].object),delete W[R];delete B[L.id]}}}function S(L){for(let O in i){let I=i[O],F=L.isInstancedMesh===true?L.id:0,B=I[F];if(B!==void 0){for(let W in B){let R=B[W];for(let H in R)u(R[H].object),delete R[H];delete B[W]}delete I[F],Object.keys(I).length===0&&delete i[O]}}}function P(){E(),a=true,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=false}return{setup:o,reset:P,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function kv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===true){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==hi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Hn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===true&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===true&&d===false;t.reversedDepthBuffer===true&&d===false&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===true&&d===true&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:true,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:M}}function Vv(n){let e=this,t=null,i=0,s=false,r=false,a=new oi,o=new Qe,l={value:null,needsUpdate:false};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=true,u(null)},this.endShadows=function(){r=false},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,T=_*4,y=m.clippingState||null;l.value=y,y=u(g,h,T,f);for(let w=0;w!==T;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==true||p===null){let m=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,y=f;T!==v;++T,y+=4)a.copy(d[T]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=true}return e.numPlanes=v,e.numIntersection=0,p}}var If=256,Gv=3,Wv=20,jf=256,Qf=16,qv=3,Xv=new G,Yv=new et,Kn=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(true);t>0&&(u.texture.mipmapsAutoUpdate=false);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=true,l.autoClearColor=true,l.autoClearDepth=true,l.autoClearStencil=true,v===null&&(e.background=l.getClearColor(Yv));let p=new Tr(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=true,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(If,fc(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===gs?this._setSize(e.image.length===0?If:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xc(e,false,false),i=Math.log2(e)-Gv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=true,t}_getSourceTarget(e=false){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===false)&&(i!==null&&i.dispose(),this._sourceTarget=xc(t,true,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zv(),this._integrationMaterial=Jv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-qv)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Zv(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function Jv(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function Kv(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wv}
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
	`)}function jv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=false){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Gs||f===Pa)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new ka(g.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==true){let f=h.mapping,g=f===Gs||f===Pa,v=f===Ki||f===gs;if(g||v){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Kn(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return g&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Kn(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===Gs?h.mapping=Ki:f===Pa&&(h.mapping=gs),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Qv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yn("WebGLRenderer: "+i+" extension not supported."),s}}}function $v(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===true&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,T=p.count>=65535?la:oa,y=new T(Math.ceil(_/3)*6,1),w=y.array;if(v!==null){let x=v.array;m=v.version;for(let S=0,P=0;S<_;S+=3){let E=x[S+0],L=x[S+1],O=x[S+2];w[P++]=E,w[P++]=L,w[P++]=L,w[P++]=O,w[P++]=O,w[P++]=E}}else{m=p.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,E=x+1,L=x+2;w[S++]=P,w[S++]=E,w[S++]=E,w[S++]=L,w[S++]=L,w[S++]=P}}y.version=m;let M=r.get(g);M&&e.remove(M),r.set(g,y)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ey(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ty(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:true,reset:s,update:i}}function ny(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;f===true&&(T=1),g===true&&(T=2),v===true&&(T=3);let y=o.attributes.position.count*T,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*w*4*d),x=new sa(M,y,w,d);x.type=Hn,x.needsUpdate=true;let S=T*4;for(let E=0;E<d;E++){let L=p[E],O=m[E],I=_[E],F=y*w*4*E;for(let B=0;B<L.count;B++){let W=B*S;f===true&&(s.fromBufferAttribute(L,B),M[F+W+0]=s.x,M[F+W+1]=s.y,M[F+W+2]=s.z,M[F+W+3]=0),g===true&&(s.fromBufferAttribute(O,B),M[F+W+4]=s.x,M[F+W+5]=s.y,M[F+W+6]=s.z,M[F+W+7]=0),v===true&&(s.fromBufferAttribute(I,B),M[F+W+8]=s.x,M[F+W+9]=s.y,M[F+W+10]=s.z,M[F+W+11]=I.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Me(y,w)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===true&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function iy(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===false&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var sy={[Uu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Ou]:"CINEON_TONE_MAPPING",[Ra]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Bu]:"CUSTOM_TONE_MAPPING"};function ry(n,e,t,i,s,r){let a=new Un(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,resolveDepthBuffer:false,resolveStencilBuffer:false}),o=null,l=null,c=null,u=new rn;u.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new It([0,2,0,0,2,0],2));let d=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:false,depthWrite:false}),h=new De(u,d),f=new Ca(-1,1,1,-1,0,1),g=null,v=null,p=false,m,_=null,T=[],y=false,w=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){T=M,y=T.length>0&&T[0].isRenderPass===true;let x=a.width,S=a.height;T.length>0&&o===null&&(o=new Un(x,S,{type:ui,depthBuffer:false,stencilBuffer:false}),l=new Un(x,S,{type:ui,depthBuffer:false,stencilBuffer:false}));let P=s===true&&T.some(E=>E.needsDepthTexture===true);P!==(a.depthTexture!==null)&&(P===true&&c===null&&(c=new Ji(x,S),r===true&&(c.format=Ui,c.type=qs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let E=0;E<T.length;E++){let L=T[E];L.setSize&&L.setSize(x,S),P&&L.needsDepthTexture===true&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(p||M.toneMapping===Ni&&T.length===0)return false;if(_=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return y===false&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ni,true},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,p=true;let x=performance.now(),S=(x-w)/1e3;w=x;let P=a,E=o;for(let L=0;L<T.length;L++){let O=T[L];O.enabled!==false&&(O.render(M,E,P,S),O.needsSwap!==false&&(P=E,E=E===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,d.defines={},ct.getTransfer(g)===_t&&(d.defines.SRGB_TRANSFER="");let L=sy[v];L&&(d.defines[L]=""),d.needsUpdate=true}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(_),M.render(h,f),_=null,p=false},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var $f=new mn,ep=new Ji(1,1),tp=new fa(1),np=new sa,ip=new sl,sp=new da,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function en(n,e){if(n.length!==e.length)return false;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return false;return true}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vc(n,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,false,e),tn(t,e)}else{if(en(t,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,false,Ff),tn(t,i)}}function hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,false,e),tn(t,e)}else{if(en(t,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,false,Uf),tn(t,i)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,false,e),tn(t,e)}else{if(en(t,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,false,Nf),tn(t,i)}}function fy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function xy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function yc(n){return n.version===0&&(n.compareFunction=ju,n.needsUpdate=true),n}function _y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=yc(ep):r=$f,t.setTexture2D(e||r,s)}function Sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ip,s)}function by(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=yc(tp):r=sp,t.setTextureCube(e||r,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||np,s)}function Ay(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return uy;case 35675:return hy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return vy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ty}}function wy(n,e){n.uniform1fv(this.addr,e)}function Ey(n,e){let t=Pr(e,this.size,2);n.uniform2fv(this.addr,t)}function Cy(n,e){let t=Pr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ry(n,e){let t=Pr(e,this.size,4);n.uniform4fv(this.addr,t)}function Py(n,e){let t=Pr(e,this.size,4);n.uniformMatrix2fv(this.addr,false,t)}function Iy(n,e){let t=Pr(e,this.size,9);n.uniformMatrix3fv(this.addr,false,t)}function Ly(n,e){let t=Pr(e,this.size,16);n.uniformMatrix4fv(this.addr,false,t)}function Dy(n,e){n.uniform1iv(this.addr,e)}function Ny(n,e){n.uniform2iv(this.addr,e)}function Uy(n,e){n.uniform3iv(this.addr,e)}function Fy(n,e){n.uniform4iv(this.addr,e)}function Oy(n,e){n.uniform1uiv(this.addr,e)}function By(n,e){n.uniform2uiv(this.addr,e)}function zy(n,e){n.uniform3uiv(this.addr,e)}function ky(n,e){n.uniform4uiv(this.addr,e)}function Hy(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=yc(ep):a=$f;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Vy(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ip,r[a])}function Gy(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=yc(tp):a=sp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wy(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||np,r[a])}function qy(n){switch(n){case 5126:return wy;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Wy}}var ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}},uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qy(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Of(n,e){n.seq.push(e),n.map[e.id]=e}function Xy(n,e,t){let i=n.name,s=i.length;for(ah.lastIndex=0;;){let r=ah.exec(i),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(t,c===void 0?new ch(o,n,e):new uh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new hh(o),Of(t,d)),t=d}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Xy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==false&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Yy=37297,Zy=0;function Jy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zf=new Qe;function Ky(n){ct._getMatrix(zf,ct.workingColorSpace,n);let e=`mat3( ${zf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Jy(n.getShaderSource(e),o)}else return r}function jy(n,e){let t=Ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[Uu]:"Linear",[Fu]:"Reinhard",[Ou]:"Cineon",[Ra]:"ACESFilmic",[zu]:"AgX",[ku]:"Neutral",[Bu]:"Custom"};function $y(n,e){let t=Qy[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new G;function e1(){ct.getLuminanceCoefficients(mc);let n=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function n1(n){let e=[];for(let t in n){let i=n[t];i!==false&&e.push("#define "+t+" "+i)}return e.join(`
`)}function i1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function za(n){return n!==""}function Hf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var s1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(n){return n.replace(s1,r1)}function r1(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(a1,o1)}function o1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var l1={[li]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function c1(n){return l1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u1={[gs]:"ENVMAP_MODE_REFRACTION"};function h1(n){return n.envMap===false?"ENVMAP_MODE_REFLECTION":u1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d1={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[rf]:"ENVMAP_BLENDING_ADD"};function f1(n){return n.envMap===false?"ENVMAP_BLENDING_NONE":d1[n.combine]||"ENVMAP_BLENDING_NONE"}function p1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=c1(t),c=t.envMapPMREM===true?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h1(t),d=f1(t),h=t1(t),f=n1(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(za).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(za).join(`
`),p.length>0&&(p+=`
`)):(v=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===false?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),p=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===false?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?it.tonemapping_pars_fragment:"",t.toneMapping!==Ni?$y("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,jy("linearToOutputTexel",t.outputColorSpace),e1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),a=dh(a),a=Hf(a,t),a=Vf(a,t),o=dh(o),o=Hf(o,t),o=Vf(o,t),a=Gf(a),o=Gf(o),t.isRawShaderMaterial!==true&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+a,T=m+p+o,y=Bf(s,s.VERTEX_SHADER,_),w=Bf(s,s.FRAGMENT_SHADER,T);s.attachShader(g,y),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===true&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(w)||"",F=L.trim(),B=O.trim(),W=I.trim(),R=true,H=true;if(s.getProgramParameter(g,s.LINK_STATUS)===false)if(R=false,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{let k=kf(s,y,"vertex"),D=kf(s,w,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+k+`
`+D)}else F!==""?Je("WebGLProgram: Program Info Log:",F):(B===""||W==="")&&(H=false);H&&(E.diagnostics={runnable:R,programLog:F,vertexShader:{log:B,prefix:v},fragmentShader:{log:W,prefix:p}})}s.deleteShader(y),s.deleteShader(w),x=new Cr(s,g),S=i1(s,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=t.rendererExtensionParallelShaderCompile===false;return this.isReady=function(){return P===false&&(P=s.getProgramParameter(g,Yy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var m1=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===false&&(s.add(t),t.usedTimes++),s.has(i)===false&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ph(e),t.set(e,i)),i}},ph=class{constructor(e){this.id=m1++,this.code=e,this.usedTimes=0}};function g1(n){return n===xs||n===Ua||n===Fa}function x1(n,e,t,i,s,r){let a=new ra,o=new fh,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,E,L,O){let I=E.fog,F=L.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,R=e.get(x.envMap||B,W),H=h[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let D=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=D!==void 0?D.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let te,U,K,ue;if(H){let Re=Oi[H];te=Re.vertexShader,U=Re.fragmentShader}else{te=x.vertexShader,U=x.fragmentShader;let Re=o.getVertexShaderStage(x),nt=o.getFragmentShaderStage(x);o.update(x,Re,nt),K=Re.id,ue=nt.id}let _e=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),de=L.isInstancedMesh===true,we=L.isBatchedMesh===true,he=!!x.map,Le=!!x.matcap,He=!!R,ne=He&&R.isPMREMTexture===true,oe=!!x.aoMap,re=!!x.lightMap,ve=!!x.bumpMap&&x.wireframe===false,pe=!!x.normalMap,Be=!!x.displacementMap,Ee=!!x.emissiveMap,We=!!x.metalnessMap,Ye=!!x.roughnessMap,$e=x.anisotropy>0,z=x.clearcoat>0,bt=x.diffuseRoughness>0,Ke=x.dispersion>0,ft=x.retroreflectivity>0,ge=x.iridescence>0,yt=x.sheen>0,ze=x.transmission>0,Ve=$e&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,X=z&&!!x.clearcoatRoughnessMap,le=bt&&!!x.diffuseRoughnessMap,ie=ge&&!!x.iridescenceMap,ye=ge&&!!x.iridescenceThicknessMap,ae=yt&&!!x.sheenColorMap,j=yt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,me=!!x.specularColorMap,Te=!!x.specularIntensityMap,N=ze&&!!x.transmissionMap,ee=ze&&!!x.thicknessMap,ce=!!x.gradientMap,xe=!!x.alphaMap,Ae=x.alphaTest>0,Ce=!!x.alphaHash,Ze=!!x.extensions,fe=Ni;x.toneMapped&&(_e===null||_e.isXRRenderTarget===true)&&(fe=n.toneMapping);let tt=ne?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,ke={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:U,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===true,glslVersion:x.glslVersion,precision:k,batching:we,batchingColor:we&&L._colorsTexture!==null,instancing:de,instancingColor:de&&L.instanceColor!==null,instancingMorph:de&&L.morphTexture!==null,outputColorSpace:_e===null?n.outputColorSpace:_e.isXRRenderTarget===true?_e.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:Le,envMap:He,envMapMode:He&&R.mapping,envMapPMREM:ne,envMapMaxLod:ne?tt.length-1:null,envMapSize:ne?tt[0].width:null,aoMap:oe,lightMap:re,bumpMap:ve,normalMap:pe,displacementMap:Be,emissiveMap:Ee,normalMapObjectSpace:pe&&x.normalMapType===lf,normalMapTangentSpace:pe&&x.normalMapType===Oa,packedNormalMap:pe&&x.normalMapType===Oa&&g1(x.normalMap.format),metalnessMap:We,roughnessMap:Ye,anisotropy:$e,anisotropyMap:Ve,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:bt,diffuseRoughnessMap:le,dispersion:Ke,retroreflection:ft,iridescence:ge,iridescenceMap:ie,iridescenceThicknessMap:ye,sheen:yt,sheenColorMap:ae,sheenRoughnessMap:j,specularMap:Q,specularColorMap:me,specularIntensityMap:Te,transmission:ze,transmissionMap:N,thicknessMap:ee,gradientMap:ce,opaque:x.transparent===false&&x.blending===Ar&&x.alphaToCoverage===false,alphaMap:xe,alphaTest:Ae,alphaHash:Ce,combine:x.combine,mapUv:he&&f(x.map.channel),aoMapUv:oe&&f(x.aoMap.channel),lightMapUv:re&&f(x.lightMap.channel),bumpMapUv:ve&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:Be&&f(x.displacementMap.channel),emissiveMapUv:Ee&&f(x.emissiveMap.channel),metalnessMapUv:We&&f(x.metalnessMap.channel),roughnessMapUv:Ye&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:me&&f(x.specularColorMap.channel),specularIntensityMapUv:Te&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:ee&&f(x.thicknessMap.channel),alphaMapUv:xe&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pe||$e),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===true&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===true&&!!F.attributes.uv&&(he||xe),fog:!!I,useFog:x.fog===true,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===false&&(x.flatShading===true||F.attributes.normal===void 0&&pe===false&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===true,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:L.isSkinnedMesh===true,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:he&&x.map.isVideoTexture===true&&ct.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Ee&&x.emissiveMap.isVideoTexture===true&&ct.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===Lt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===true&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===true||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===false&&(p(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=h[x.type],P;if(S){let E=Oi[S];P=Af.clone(E.uniforms)}else P=x.uniforms;return P}function T(x,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new p1(n,S,x,s),c.push(P),u.set(S,P)),P}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function v1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function y1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},n[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=g,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=p,_.group=m),e++,_}function l(h,f,g,v,p,m,_){_.reversedDepth===true&&(p=-p);let T=o(h,f,g,v,p,m);g.transmission>0?i.push(T):g.transparent===true?s.push(T):t.push(T)}function c(h,f,g,v,p,m){let _=o(h,f,g,v,p,m);g.transmission>0?i.unshift(_):g.transparent===true?s.unshift(_):t.unshift(_)}function u(h,f){t.length>1&&t.sort(h||y1),i.length>1&&i.sort(f||qf),s.length>1&&s.sort(f||qf)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function M1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Xf,n.set(i,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new et};break;case"SpotLight":t={position:new G,direction:new G,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function S1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var b1=0;function T1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A1(n){let e=new _1,t=S1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new St,a=new St;function o(c){let u=0,d=0,h=0,f=0,g=0,v=0,p=0,m=0,_=0,T=0,y=0,w=0,M=0,x=0,S=0,P=0;c.sort(T1);for(let L=0,O=c.length;L<O;L++){let I=c[L],F=I.color,B=I.intensity,W=I.distance,R=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===xs?R=I.shadow.map.texture:R=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=F.r*B,d+=F.g*B,h+=F.b*B;else if(I.isSunLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,D=t.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=D,i.sunShadowMap[g]=R;let q=k.getViewportCount();for(let J=0;J<q;J++)i.sunShadowMatrix[v+J]=k.getMatrix(J),i.sunShadowCascade[v+J]=k._cascadeData[J];v+=q,g++}i.sun[f]=H,f++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let k=I.shadow,D=t.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,i.directionalShadow[p]=D,i.directionalShadowMap[p]=R,i.directionalShadowMatrix[p]=I.shadow.matrix,w++}i.directional[p]=H,p++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(F).multiplyScalar(B),H.distance=W,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,i.spot[_]=H;let k=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,k.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[_]=k.matrix,I.castShadow){let D=t.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=R,x++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(F).multiplyScalar(B),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=H,T++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let k=I.shadow,D=t.get(I);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,i.pointShadow[m]=D,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=I.shadow.matrix,M++}i.point[m]=H,m++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(B),H.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[y]=H,y++}}T>0&&(n.has("OES_texture_float_linear")===true?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let E=i.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==T||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=T,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,E.sunLength=f,E.directionalLength=p,E.pointLength=m,E.spotLength=_,E.rectAreaLength=T,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=S,i.version=b1++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let y=c[_];if(y.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Yf(n){let e=new A1(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function w1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yf(n),e.set(s,[o])):r>=a.length?(o=new Yf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var E1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,R1=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],P1=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Zf=new St,Ba=new G,oh=new G;function I1(n,e,t){let i=new hs,s=new Me,r=new Me,a=new Et,o=new pl,l=new ml,c={},u=t.maxTextureSize,d={[kn]:Lt,[Lt]:kn,[$t]:$t},h=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:E1,fragmentShader:C1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new De(g,h),p=this;this.enabled=false,this.autoUpdate=true,this.needsUpdate=false,this.type=li;let m=this.type;this.render=function(M,x,S){if(p.enabled===false||p.autoUpdate===false&&p.needsUpdate===false||M.length===0)return;this.type===El&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=li);let P=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Hs),O.buffers.depth.getReversed()===true?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(true),O.setScissorTest(false);let I=m!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=true):F.material.needsUpdate=true)});for(let F=0,B=M.length;F<B;F++){let W=M[F],R=W.shadow;if(R===void 0){Je("WebGLShadowMap:",W,"has no shadow.");continue}if(R.autoUpdate===false&&R.needsUpdate===false)continue;s.copy(R.mapSize);let H=R.getFrameExtents();s.multiply(H),r.copy(R.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,R.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,R.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=k,R.map===null||I===true){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===Di){if(W.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Un(s.x,s.y,{format:xs,type:ui,minFilter:Sn,magFilter:Sn,generateMipmaps:false}),R.map.texture.name=W.name+".shadowMap",R.map.depthTexture=new Ji(s.x,s.y,Hn),R.map.depthTexture.name=W.name+".shadowMapDepth",R.map.depthTexture.format=bi,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Ot,R.map.depthTexture.magFilter=Ot}else W.isPointLight?(R.map=new ka(s.x),R.map.depthTexture=new fa(s.x,ci)):(R.map=new Un(s.x,s.y),R.map.depthTexture=new Ji(s.x,s.y,ci)),R.map.depthTexture.name=W.name+".shadowMap",R.map.depthTexture.format=bi,this.type===li?(R.map.depthTexture.compareFunction=k?Ku:Ju,R.map.depthTexture.minFilter=Sn,R.map.depthTexture.magFilter=Sn):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Ot,R.map.depthTexture.magFilter=Ot);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==true&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let D=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();W.isPointLight!==true&&R.updateMatrices(W,S);let q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:S.layers;for(let J=0;J<D;J++){let te=R.getCamera(J);if(W.isPointLight){let U=R.camera,K=R.matrix,ue=W.distance||U.far;ue!==U.far&&(U.far=ue,U.updateProjectionMatrix()),Ba.setFromMatrixPosition(W.matrixWorld),U.position.copy(Ba),oh.copy(U.position),oh.add(R1[J]),U.up.copy(P1[J]),U.lookAt(oh),U.updateMatrixWorld(),K.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Zf.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Zf,U.coordinateSystem,U.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,J),n.clear();else{J===0&&(n.setRenderTarget(R.map),n.clear());let U=R.getViewport(J);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),O.viewport(a)}i=R.getFrustum(J),y(x,S,te,W,q,this.type)}R.isPointLightShadow!==true&&this.type===Di&&_(R,S),R.needsUpdate=false}m=this.type,p.needsUpdate=false,n.setRenderTarget(P,E,L)};function _(M,x){let S=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=true,f.needsUpdate=true),M.mapPass===null?M.mapPass=new Un(s.x,s.y,{format:xs,type:ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,h,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,f,v,null)}function T(M,x,S,P){let E=null,L=S.isPointLight===true?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)E=L;else if(E=S.isPointLight===true?l:o,n.localClippingEnabled&&x.clipShadows===true&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===true){let O=E.uuid,I=x.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let B=F[I];B===void 0&&(B=E.clone(),F[I]=B,x.addEventListener("dispose",w)),E=B}if(E.visible=x.visible,E.wireframe=x.wireframe,P===Di?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===true?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,S.isPointLight===true&&E.isMeshDistanceMaterial===true){let O=n.properties.get(E);O.light=S}return E}function y(M,x,S,P,E,L){if(M.visible===false)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Di)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let F=e.update(M),B=M.material;if(Array.isArray(B)){let W=F.groups;for(let R=0,H=W.length;R<H;R++){let k=W[R],D=B[k.materialIndex];if(D&&D.visible){let q=T(M,D,P,L);M.onBeforeShadow(n,M,x,S,F,q,k),n.renderBufferDirect(S,null,F,q,M,k),M.onAfterShadow(n,M,x,S,F,q,k)}}}else if(B.visible){let W=T(M,B,P,L);M.onBeforeShadow(n,M,x,S,F,W,null),n.renderBufferDirect(S,null,F,W,M,null),M.onAfterShadow(n,M,x,S,F,W,null)}}let I=M.children;for(let F=0,B=I.length;F<B;F++)y(I[F],x,S,P,E,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],E=M.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function L1(n,e){function t(){let N=false,ee=new Et,ce=null,xe=new Et(0,0,0,0);return{setMask:function(Ae){ce!==Ae&&!N&&(n.colorMask(Ae,Ae,Ae,Ae),ce=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Ce,Ze,fe,tt){tt===true&&(Ae*=fe,Ce*=fe,Ze*=fe),ee.set(Ae,Ce,Ze,fe),xe.equals(ee)===false&&(n.clearColor(Ae,Ce,Ze,fe),xe.copy(ee))},reset:function(){N=false,ce=null,xe.set(-1,0,0,0)}}}function i(){let N=false,ee=false,ce=null,xe=null,Ae=null;return{setReversed:function(Ce){if(ee!==Ce){let Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ee=Ce;let fe=Ae;Ae=null,this.setClear(fe)}},getReversed:function(){return ee},setTest:function(Ce){Ce?se(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Ce){ce!==Ce&&!N&&(n.depthMask(Ce),ce=Ce)},setFunc:function(Ce){if(ee&&(Ce=yf[Ce]),xe!==Ce){switch(Ce){case Xo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Ce}},setLocked:function(Ce){N=Ce},setClear:function(Ce){Ae!==Ce&&(Ae=Ce,ee&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){N=false,ce=null,xe=null,Ae=null,ee=false}}}function s(){let N=false,ee=null,ce=null,xe=null,Ae=null,Ce=null,Ze=null,fe=null,tt=null;return{setTest:function(ke){N||(ke?se(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(ke){ee!==ke&&!N&&(n.stencilMask(ke),ee=ke)},setFunc:function(ke,Re,nt){(ce!==ke||xe!==Re||Ae!==nt)&&(n.stencilFunc(ke,Re,nt),ce=ke,xe=Re,Ae=nt)},setOp:function(ke,Re,nt){(Ce!==ke||Ze!==Re||fe!==nt)&&(n.stencilOp(ke,Re,nt),Ce=ke,Ze=Re,fe=nt)},setLocked:function(ke){N=ke},setClear:function(ke){tt!==ke&&(n.clearStencil(ke),tt=ke)},reset:function(){N=false,ee=null,ce=null,xe=null,Ae=null,Ce=null,Ze=null,fe=null,tt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,p=false,m=null,_=null,T=null,y=null,w=null,M=null,x=null,S=new et(0,0,0),P=0,E=false,L=null,O=null,I=null,F=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=false,H=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(k)[1]),R=H>=1):k.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),R=H>=2);let D=null,q={},J=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),U=new Et().fromArray(J),K=new Et().fromArray(te);function ue(N,ee,ce,xe){let Ae=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(N,Ce),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ce;Ze++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(ee+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return Ce}let _e={};_e[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(pr),pe(false),Be(Ru),se(n.CULL_FACE),re(Hs);function se(N){u[N]!==true&&(n.enable(N),u[N]=true)}function de(N){u[N]!==false&&(n.disable(N),u[N]=false)}function we(N,ee){return N===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?false:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,true):h[N]===ee?false:(n.bindFramebuffer(N,ee),h[N]=ee,true)}function he(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),h[N]||null}function Le(N,ee){let ce=g,xe=false;if(N){ce=f.get(ee),ce===void 0&&(ce=[],f.set(ee,ce));let Ae=N.textures;if(ce.length!==Ae.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Ze=Ae.length;Ce<Ze;Ce++)ce[Ce]=n.COLOR_ATTACHMENT0+Ce;ce.length=Ae.length,xe=true}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,xe=true);xe&&n.drawBuffers(ce)}function He(N){return v!==N?(n.useProgram(N),v=N,true):false}let ne={[Vs]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Hd]:n.FUNC_REVERSE_SUBTRACT};ne[Vd]=n.MIN,ne[Gd]=n.MAX;let oe={[Wd]:n.ZERO,[qd]:n.ONE,[Xd]:n.SRC_COLOR,[Du]:n.SRC_ALPHA,[Qd]:n.SRC_ALPHA_SATURATE,[Kd]:n.DST_COLOR,[Zd]:n.DST_ALPHA,[Yd]:n.ONE_MINUS_SRC_COLOR,[Nu]:n.ONE_MINUS_SRC_ALPHA,[jd]:n.ONE_MINUS_DST_COLOR,[Jd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[ef]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[nf]:n.ONE_MINUS_CONSTANT_ALPHA};function re(N,ee,ce,xe,Ae,Ce,Ze,fe,tt,ke){if(N===Hs){p===true&&(de(n.BLEND),p=false);return}if(p===false&&(se(n.BLEND),p=true),N!==zd){if(N!==m||ke!==E){if((_!==Vs||w!==Vs)&&(n.blendEquation(n.FUNC_ADD),_=Vs,w=Vs),ke)switch(N){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",N);break}else switch(N){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",N);break}T=null,y=null,M=null,x=null,S.set(0,0,0),P=0,m=N,E=ke}return}Ae=Ae||ee,Ce=Ce||ce,Ze=Ze||xe,(ee!==_||Ae!==w)&&(n.blendEquationSeparate(ne[ee],ne[Ae]),_=ee,w=Ae),(ce!==T||xe!==y||Ce!==M||Ze!==x)&&(n.blendFuncSeparate(oe[ce],oe[xe],oe[Ce],oe[Ze]),T=ce,y=xe,M=Ce,x=Ze),(fe.equals(S)===false||tt!==P)&&(n.blendColor(fe.r,fe.g,fe.b,tt),S.copy(fe),P=tt),m=N,E=false}function ve(N,ee){N.side===$t?de(n.CULL_FACE):se(n.CULL_FACE);let ce=N.side===Lt;ee&&(ce=!ce),pe(ce),N.blending===Ar&&N.transparent===false?re(Hs):re(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),We(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===true?se(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function Be(N){N!==Od?(se(n.CULL_FACE),N!==O&&(N===Ru?n.cullFace(n.BACK):N===Bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),O=N}function Ee(N){N!==I&&(R&&n.lineWidth(N),I=N)}function We(N,ee,ce){N?(se(n.POLYGON_OFFSET_FILL),(F!==ee||B!==ce)&&(F=ee,B=ce,a.getReversed()&&(ee=-ee,ce=-ce),n.polygonOffset(ee,ce))):de(n.POLYGON_OFFSET_FILL)}function Ye(N){N?se(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function $e(N){N===void 0&&(N=n.TEXTURE0+W-1),D!==N&&(n.activeTexture(N),D=N)}function z(N,ee,ce){ce===void 0&&(D===null?ce=n.TEXTURE0+W-1:ce=D);let xe=q[ce];xe===void 0&&(xe={type:void 0,texture:void 0},q[ce]=xe),(xe.type!==N||xe.texture!==ee)&&(D!==ce&&(n.activeTexture(ce),D=ce),n.bindTexture(N,ee||_e[N]),xe.type=N,xe.texture=ee)}function bt(){let N=q[D];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function ge(){try{n.texSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function yt(){try{n.texSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function X(){try{n.texImage2D(...arguments)}catch(N){qe("WebGLState:",N)}}function le(){try{n.texImage3D(...arguments)}catch(N){qe("WebGLState:",N)}}function ie(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ye(N,ee){d[N]!==ee&&(n.pixelStorei(N,ee),d[N]=ee)}function ae(N){U.equals(N)===false&&(n.scissor(N.x,N.y,N.z,N.w),U.copy(N))}function j(N){K.equals(N)===false&&(n.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Q(N,ee){let ce=c.get(ee);ce===void 0&&(ce=new WeakMap,c.set(ee,ce));let xe=ce.get(N);xe===void 0&&(xe=n.getUniformBlockIndex(ee,N.name),n.uniformBlockBinding(ee,xe,xe),ce.set(N,xe))}function me(N,ee,ce){let Ae=c.get(ee).get(N);l[Ae]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ae,ce),l[Ae]=ce)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(true,true,true,true),n.clearColor(0,0,0,0),n.depthMask(true),n.depthFunc(n.LESS),a.setReversed(false),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,false),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},D=null,q={},h={},l={},f=new WeakMap,g=[],v=null,p=false,m=null,_=null,T=null,y=null,w=null,M=null,x=null,S=new et(0,0,0),P=0,E=false,L=null,O=null,I=null,F=null,B=null,U.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:de,bindFramebuffer:we,getBoundFramebuffer:he,drawBuffers:Le,useProgram:He,setBlending:re,setMaterial:ve,setFlipSided:pe,setCullFace:Be,setLineWidth:Ee,setPolygonOffset:We,setScissorTest:Ye,activeTexture:$e,bindTexture:z,unbindTexture:bt,compressedTexImage2D:Ke,compressedTexImage3D:ft,texImage2D:X,texImage3D:le,pixelStorei:ye,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:C,texStorage3D:b,texSubImage2D:ge,texSubImage3D:yt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ve,scissor:ae,viewport:j,reset:Te}}function D1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?false:/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(C=>g.delete(C)),p=false;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return p?new OffscreenCanvas(C,b):gr("canvas")}function _(C,b,X){let le=1,ie=Ve(C);if((ie.width>X||ie.height>X)&&(le=X/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ye=Math.floor(le*ie.width),ae=Math.floor(le*ie.height);h===void 0&&(h=m(ye,ae));let j=b?m(ye,ae):h;return j.width=ye,j.height=ae,j.getContext("2d").drawImage(C,0,0,ye,ae),Je("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ye+"x"+ae+")."),j}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function T(C){return C.type===Hn&&(e.has("OES_texture_float_linear")===false||e.has("EXT_color_buffer_float")===false)?false:C.generateMipmaps}function y(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,b,X,le,ie,ye=false){if(C!==null){if(n[C]!==void 0)return n[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;le&&(ae=e.get("EXT_texture_norm16"),ae||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(X===n.FLOAT&&(j=n.R32F),X===n.HALF_FLOAT&&(j=n.R16F),X===n.UNSIGNED_BYTE&&(j=n.R8),X===n.UNSIGNED_SHORT&&ae&&(j=ae.R16_EXT),X===n.SHORT&&ae&&(j=ae.R16_SNORM_EXT)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.R8UI),X===n.UNSIGNED_SHORT&&(j=n.R16UI),X===n.UNSIGNED_INT&&(j=n.R32UI),X===n.BYTE&&(j=n.R8I),X===n.SHORT&&(j=n.R16I),X===n.INT&&(j=n.R32I)),b===n.RG&&(X===n.FLOAT&&(j=n.RG32F),X===n.HALF_FLOAT&&(j=n.RG16F),X===n.UNSIGNED_BYTE&&(j=n.RG8),X===n.UNSIGNED_SHORT&&ae&&(j=ae.RG16_EXT),X===n.SHORT&&ae&&(j=ae.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RG8UI),X===n.UNSIGNED_SHORT&&(j=n.RG16UI),X===n.UNSIGNED_INT&&(j=n.RG32UI),X===n.BYTE&&(j=n.RG8I),X===n.SHORT&&(j=n.RG16I),X===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGB8UI),X===n.UNSIGNED_SHORT&&(j=n.RGB16UI),X===n.UNSIGNED_INT&&(j=n.RGB32UI),X===n.BYTE&&(j=n.RGB8I),X===n.SHORT&&(j=n.RGB16I),X===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),X===n.UNSIGNED_INT&&(j=n.RGBA32UI),X===n.BYTE&&(j=n.RGBA8I),X===n.SHORT&&(j=n.RGBA16I),X===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_SHORT&&ae&&(j=ae.RGB16_EXT),X===n.SHORT&&ae&&(j=ae.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ye?ia:ct.getTransfer(ie);X===n.FLOAT&&(j=n.RGBA32F),X===n.HALF_FLOAT&&(j=n.RGBA16F),X===n.UNSIGNED_BYTE&&(j=Q===_t?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ae&&(j=ae.RGBA16_EXT),X===n.SHORT&&ae&&(j=ae.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,b){let X;return C?b===null||b===ci||b===qs?X=n.DEPTH24_STENCIL8:b===Hn?X=n.DEPTH32F_STENCIL8:b===wr&&(X=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===qs?X=n.DEPTH_COMPONENT24:b===Hn?X=n.DEPTH_COMPONENT32F:b===wr&&(X=n.DEPTH_COMPONENT16),X}function S(C,b){return T(C)===true||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=new WeakRef(C);i.get(C).__ref=b,g.add(b),v.register(C,b,b)}function E(C){let b=i.get(C).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function L(C){I(C.target)}function O(C){F(C.target)}function I(C){C.removeEventListener("dispose",L),E(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",O),E(C),H(C)}function B(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===true?F(b):I(b))}g.clear(),d.clear()}function W(C){let b=i.get(C);if(b.__webglInit===void 0)return;let X=C.source,le=f.get(X);if(le){let ie=le[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(C),Object.keys(le).length===0&&f.delete(X)}i.remove(C)}function R(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let X=C.source,le=f.get(X);delete le[b.__cacheKey],a.memory.textures--}function H(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&I(X),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ye=0;ye<b.__webglFramebuffer[ie].length;ye++)n.deleteFramebuffer(b.__webglFramebuffer[ie][ye]);else n.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)n.deleteFramebuffer(b.__webglFramebuffer[ie]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let le=C.textures;for(let ie=0,ye=le.length;ie<ye;ie++){let ae=i.get(le[ie]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(C)}let k=0;function D(){k=0}function q(){return k}function J(C){k=C}function te(){let C=k;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function U(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){let X=i.get(C);if(C.isVideoTexture&&yt(C),C.isRenderTargetTexture===false&&C.isExternalTexture!==true&&C.version>0&&X.__version!==C.version){let le=C.image;if(le===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===false)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{re(X,C,b);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function ue(C,b){let X=i.get(C);if(C.isRenderTargetTexture===false&&C.version>0&&X.__version!==C.version){re(X,C,b);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function _e(C,b){let X=i.get(C);if(C.isRenderTargetTexture===false&&C.version>0&&X.__version!==C.version){re(X,C,b);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function se(C,b){let X=i.get(C);if(C.version>0&&X.__version!==C.version){ve(X,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let de={[cs]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[$o]:n.MIRRORED_REPEAT},we={[Ot]:n.NEAREST,[Rl]:n.NEAREST_MIPMAP_NEAREST,[Vu]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[af]:n.LINEAR_MIPMAP_NEAREST,[Ws]:n.LINEAR_MIPMAP_LINEAR},he={[uf]:n.NEVER,[ju]:n.ALWAYS,[hf]:n.LESS,[Ju]:n.LEQUAL,[df]:n.EQUAL,[Ku]:n.GEQUAL,[ff]:n.GREATER,[pf]:n.NOTEQUAL};function Le(C,b){let X=b.magFilter,le=b.minFilter;if(b.type===Hn&&b.format!==bi&&b.format!==Ui&&e.has("OES_texture_float_linear")===false&&((X!==Ot||le!==Ot&&le!==Rl)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ot,le=le!==Ot&&le!==Sn&&b.mipmaps.length>0?Rl:Ot),n.texParameteri(C,n.TEXTURE_WRAP_S,de[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,de[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,de[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,we[X]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,we[le]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===true){if(b.magFilter===Ot||b.minFilter!==Vu&&b.minFilter!==Ws||b.type===Hn&&e.has("OES_texture_float_linear")===false)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function He(C,b){let X=false;C.__webglInit===void 0&&(C.__webglInit=true,b.addEventListener("dispose",L),P(b));let le=b.source,ie=f.get(le);ie===void 0&&(ie={},f.set(le,ie));let ye=U(b);if(ye!==C.__cacheKey){ie[ye]===void 0&&(ie[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=true),ie[ye].usedTimes++;let ae=ie[C.__cacheKey];ae!==void 0&&(ie[C.__cacheKey].usedTimes--,ae.usedTimes===0&&R(b)),C.__cacheKey=ye,C.__webglTexture=ie[ye].texture}return X}function ne(C,b,X){return Math.floor(Math.floor(C/X)/b)}function oe(C,b,X,le){let ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,le,b.data);else{ye.sort((Te,N)=>Te.start-N.start);let ae=0;for(let Te=1;Te<ye.length;Te++){let N=ye[ae],ee=ye[Te],ce=N.start+N.count,xe=ne(ee.start,b.width,4),Ae=ne(N.start,b.width,4);ee.start<=ce+1&&xe===Ae&&ne(ee.start+ee.count-1,b.width,4)===xe?N.count=Math.max(N.count,ee.start+ee.count-N.start):(++ae,ye[ae]=ee)}ye.length=ae+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Te=0,N=ye.length;Te<N;Te++){let ee=ye[Te],ce=Math.floor(ee.start/4),xe=Math.ceil(ee.count/4),Ae=ce%b.width,Ce=Math.floor(ce/b.width),Ze=xe,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Ae,Ce,Ze,fe,X,le,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function re(C,b,X){let le=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=n.TEXTURE_3D);let ie=He(C,b),ye=b.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+X);let ae=i.get(ye);if(ye.version!==ae.__version||ie===true){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===false){let fe=ct.getPrimaries(ct.workingColorSpace),tt=b.colorSpace===ji?null:ct.getPrimaries(b.colorSpace),ke=b.colorSpace===ji||fe===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=_(b.image,false,s.maxTextureSize);Q=ze(b,Q);let me=r.convert(b.format,b.colorSpace),Te=r.convert(b.type),N=M(b.internalFormat,me,Te,b.normalized,b.colorSpace,b.isVideoTexture);Le(le,b);let ee,ce=b.mipmaps,xe=b.isVideoTexture!==true,Ae=ae.__version===void 0||ie===true,Ce=ye.dataReady,Ze=S(b,Q);if(b.isDepthTexture)N=x(b.format===Ui,b.type),Ae&&(xe?t.texStorage2D(n.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Te,null));else if(b.isDataTexture)if(ce.length>0){xe&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ze,N,ce[0].width,ce[0].height);for(let fe=0,tt=ce.length;fe<tt;fe++)ee=ce[fe],xe?Ce&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,Te,ee.data):t.texImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,me,Te,ee.data);b.generateMipmaps=false}else xe?(Ae&&t.texStorage2D(n.TEXTURE_2D,Ze,N,Q.width,Q.height),Ce&&oe(b,Q,me,Te)):t.texImage2D(n.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Te,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,N,ce[0].width,ce[0].height,Q.depth);for(let fe=0,tt=ce.length;fe<tt;fe++)if(ee=ce[fe],b.format!==hi)if(me!==null)if(xe){if(Ce)if(b.layerUpdates.size>0){let ke=rh(ee.width,ee.height,b.format,b.type);for(let Re of b.layerUpdates){let nt=ee.data.subarray(Re*ke/ee.data.BYTES_PER_ELEMENT,(Re+1)*ke/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Re,ee.width,ee.height,1,me,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,me,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,Q.depth,0,ee.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,ee.width,ee.height,Q.depth,me,Te,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,N,ee.width,ee.height,Q.depth,0,me,Te,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&Ae&&t.texStorage2D(n.TEXTURE_2D,Ze,N,ce[0].width,ce[0].height);for(let fe=0,tt=ce.length;fe<tt;fe++)ee=ce[fe],b.format!==hi?me!==null?xe?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,ee.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ce&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee.width,ee.height,me,Te,ee.data):t.texImage2D(n.TEXTURE_2D,fe,N,ee.width,ee.height,0,me,Te,ee.data)}else if(b.isDataArrayTexture)if(xe){if(Ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,N,Q.width,Q.height,Q.depth),Ce)if(b.layerUpdates.size>0){let fe=rh(Q.width,Q.height,b.format,b.type);for(let tt of b.layerUpdates){let ke=Q.data.subarray(tt*fe/Q.data.BYTES_PER_ELEMENT,(tt+1)*fe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,Q.width,Q.height,1,me,Te,ke)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Te,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,me,Te,Q.data);else if(b.isData3DTexture)xe?(Ae&&t.texStorage3D(n.TEXTURE_3D,Ze,N,Q.width,Q.height,Q.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Te,Q.data)):t.texImage3D(n.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,me,Te,Q.data);else if(b.isFramebufferTexture){if(Ae)if(xe)t.texStorage2D(n.TEXTURE_2D,Ze,N,Q.width,Q.height);else{let fe=Q.width,tt=Q.height;for(let ke=0;ke<Ze;ke++)t.texImage2D(n.TEXTURE_2D,ke,N,fe,tt,0,me,Te,null),fe>>=1,tt>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==fe){fe.appendChild(Q),d.add(b),fe.onpaint=nt=>{let Jt=nt.changedElements;for(let ti of d)Jt.includes(ti.image)&&(ti.needsUpdate=true)},fe.requestPaint();return}let tt;try{tt=fe.getElementImageDefaultSize(Q)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;fe.requestPaint();return}let ke=Math.ceil(tt.width),Re=Math.ceil(tt.height);if(ke===0||Re===0)return;(Ae||C.__width!==ke||C.__height!==Re)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,Re,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=ke,C.__height=Re),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:ke,height:Re}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(xe&&Ae){let fe=Ve(ce[0]);t.texStorage2D(n.TEXTURE_2D,Ze,N,fe.width,fe.height)}for(let fe=0,tt=ce.length;fe<tt;fe++)ee=ce[fe],xe?Ce&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,me,Te,ee):t.texImage2D(n.TEXTURE_2D,fe,N,me,Te,ee);b.generateMipmaps=false}else if(xe){if(Ae){let fe=Ve(Q);t.texStorage2D(n.TEXTURE_2D,Ze,N,fe.width,fe.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Te,Q)}else t.texImage2D(n.TEXTURE_2D,0,N,me,Te,Q);T(b)&&b.mipmapsAutoUpdate===true&&y(le),ae.__version=ye.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ve(C,b,X){if(b.image.length!==6)return;let le=He(C,b),ie=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let ye=i.get(ie);if(ie.version!==ye.__version||le===true){t.activeTexture(n.TEXTURE0+X);let ae=ct.getPrimaries(ct.workingColorSpace),j=b.colorSpace===ji?null:ct.getPrimaries(b.colorSpace),Q=b.colorSpace===ji||ae===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=b.isCompressedTexture||b.image[0].isCompressedTexture,Te=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Re=0;Re<6;Re++)!me&&!Te?N[Re]=_(b.image[Re],true,s.maxCubemapSize):N[Re]=Te?b.image[Re].image:b.image[Re],N[Re]=ze(b,N[Re]);let ee=N[0],ce=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),Ae=M(b.internalFormat,ce,xe,b.normalized,b.colorSpace),Ce=b.isVideoTexture!==true,Ze=ye.__version===void 0||le===true,fe=ie.dataReady,tt=S(b,ee);Le(n.TEXTURE_CUBE_MAP,b);let ke;if(b.isDepthTexture){if(Ae=x(b.format===Ui,b.type),Ze)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ae,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,ee.width,ee.height,0,ce,xe,null)}else if(me){Ce&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ae,ee.width,ee.height);for(let Re=0;Re<6;Re++){ke=N[Re].mipmaps;for(let nt=0;nt<ke.length;nt++){let Jt=ke[nt];b.format!==hi?ce!==null?Ce?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Jt.width,Jt.height,ce,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Ae,Jt.width,Jt.height,0,Jt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,0,0,Jt.width,Jt.height,ce,xe,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt,Ae,Jt.width,Jt.height,0,ce,xe,Jt.data)}}}else{if(ke=b.mipmaps,Ce&&Ze){ke.length>0&&tt++;let Re=Ve(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,Ae,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Te){Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,N[Re].width,N[Re].height,ce,xe,N[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,N[Re].width,N[Re].height,0,ce,xe,N[Re].data);for(let nt=0;nt<ke.length;nt++){let ti=ke[nt].image[Re].image;Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,ti.width,ti.height,ce,xe,ti.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Ae,ti.width,ti.height,0,ce,xe,ti.data)}}else{Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ce,xe,N[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ae,ce,xe,N[Re]);for(let nt=0;nt<ke.length;nt++){let Jt=ke[nt];Ce?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,0,0,ce,xe,Jt.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,nt+1,Ae,ce,xe,Jt.image[Re])}}}T(b)&&b.mipmapsAutoUpdate===true&&y(n.TEXTURE_CUBE_MAP),ye.__version=ie.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function pe(C,b,X,le,ie,ye){let ae=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=M(X.internalFormat,ae,j,X.normalized,X.colorSpace),me=i.get(b),Te=i.get(X);if(Te.__renderTarget=b,!me.__hasExternalTextures){let N=Math.max(1,b.width>>ye),ee=Math.max(1,b.height>>ye);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ye,Q,N,ee,b.depth,0,ae,j,null):t.texImage2D(ie,ye,Q,N,ee,0,ae,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,Te.__webglTexture,0,ft(b)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,Te.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(C,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let le=b.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ye=x(b.stencilBuffer,ie),ae=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(b),ye,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(b),ye,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ye,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,C)}else{let le=b.textures;for(let ie=0;ie<le.length;ie++){let ye=le[ie],ae=r.convert(ye.format,ye.colorSpace),j=r.convert(ye.type),Q=M(ye.internalFormat,ae,j,ye.normalized,ye.colorSpace);ge(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(b),Q,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(C,b,X){let le=b.isWebGLCubeRenderTarget===true;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(b.depthTexture);ie.__renderTarget=b;let ye=le?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||ye.width!==b.width||ye.height!==b.height)&&(ye.width=b.width,ye.height=b.height,b.depthTexture.needsUpdate=true),le?se(b.depthTexture,0):K(b.depthTexture,0);let ae=ie.__webglTexture,j=ft(b),Q=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,me=b.depthTexture.format===Ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===bi)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,ae,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,ae,0);else if(b.depthTexture.format===Ui)ge(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,ae,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(C){let b=i.get(C),X=C.isWebGLCubeRenderTarget===true;if(b.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=le}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let le=0;le<6;le++)Ee(b.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?Ee(b.__webglFramebuffer[0],C,0):Ee(b.__webglFramebuffer,C,0);else if(X){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=n.createRenderbuffer(),Be(b.__webglDepthbuffer[le],C,false);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Be(b.__webglDepthbuffer,C,false);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(C,b,X){let le=i.get(C);b!==void 0&&pe(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&We(C)}function $e(C){let b=C.texture,X=i.get(C),le=i.get(b);C.addEventListener("dispose",O),P(C);let ie=C.textures,ye=C.isWebGLCubeRenderTarget===true,ae=ie.length>1;if(ae||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=b.version,a.memory.textures++),ye){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=n.createFramebuffer()}else X.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)X.__webglFramebuffer[j]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ae)for(let j=0,Q=ie.length;j<Q;j++){let me=i.get(ie[j]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===false){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ie.length;j++){let Q=ie[j];X.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let me=r.convert(Q.format,Q.colorSpace),Te=r.convert(Q.type),N=M(Q.internalFormat,me,Te,Q.normalized,Q.colorSpace,C.isXRRenderTarget===true),ee=ft(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,X.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(X.__webglDepthRenderbuffer,C,true)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Le(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)pe(X.__webglFramebuffer[j][Q],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else pe(X.__webglFramebuffer[j],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);T(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let j=0,Q=ie.length;j<Q;j++){let me=ie[j],Te=i.get(me),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Te.__webglTexture),Le(N,me),pe(X.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+j,N,0),T(me)&&y(N)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,le.__webglTexture),Le(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)pe(X.__webglFramebuffer[Q],C,b,n.COLOR_ATTACHMENT0,j,Q);else pe(X.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,j,0);T(b)?y(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&We(C)}function z(C){let b=C.textures;for(let X=0,le=b.length;X<le;X++){let ie=b[X];if(T(ie)&&ie.mipmapsAutoUpdate===true){let ye=w(C),ae=i.get(ie).__webglTexture;t.bindTexture(ye,ae),y(ye),t.unbindTexture()}}}let bt=[];function Ke(C){if(C.samples>0){if(ge(C)===false){let b=C.textures,X=C.width,le=C.height,ie=n.COLOR_BUFFER_BIT,ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(C),j=b.length>1;if(j)for(let me=0;me<b.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let me=0;me<b.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Te=i.get(b[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,X,le,0,0,X,le,ie,n.NEAREST),l===true&&(bt.length=0,bt.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===false&&bt.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let me=0;me<b.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ae.__webglColorRenderbuffer[me]);let Te=i.get(b[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===false&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ft(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===true&&b.__useRenderToTexture!==false}function yt(C){let b=a.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function ze(C,b){let X=C.colorSpace,le=C.format,ie=C.type;return C.isCompressedTexture===true||C.isVideoTexture===true||X!==na&&X!==ji&&(ct.getTransfer(X)===_t?(le!==hi||ie!==Cn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",X)),b}function Ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=D,this.getTextureUnits=q,this.setTextureUnits=J,this.setTexture2D=K,this.setTexture2DArray=ue,this.setTexture3D=_e,this.setTextureCube=se,this.rebindTextures=Ye,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge,this.dispose=B}function N1(n,e){function t(i,s=ji){let r,a=ct.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Il)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Wu)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===hi)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Ui)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===Nl)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===Ul)return n.RG_INTEGER;if(i===Fl)return n.RGBA_INTEGER;if(i===Ia||i===La||i===Da||i===Na)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ol||i===Bl||i===zl||i===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Hl||i===Vl||i===Gl||i===Wl||i===ql||i===Ua||i===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Hl||i===Vl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wl)return r.COMPRESSED_R11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return r.COMPRESSED_RG11_EAC;if(i===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yl||i===Zl||i===Jl||i===Kl||i===jl||i===Ql||i===$l||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===oc||i===lc||i===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===oc)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===hc||i===Fa||i===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Li({vertexShader:U1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ti{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new mh,m={},_=t.getContextAttributes(),T=null,y=null,w=[],M=[],x=new Me,S=null,P=null,E=new Nt;E.viewport=new Et;let L=new Nt;L.viewport=new Et;let O=[E,L],I=new wl,F=null,B=null;this.cameraAutoUpdate=true,this.enabled=false,this.isPresenting=false,this.getController=function(U){let K=w[U];return K===void 0&&(K=new yr,w[U]=K),K.getTargetRaySpace()},this.getControllerGrip=function(U){let K=w[U];return K===void 0&&(K=new yr,w[U]=K),K.getGripSpace()},this.getHand=function(U){let K=w[U];return K===void 0&&(K=new yr,w[U]=K),K.getHandSpace()};function W(U){let K=M.indexOf(U.inputSource);if(K===-1)return;let ue=w[K];ue!==void 0&&(ue.update(U.inputSource,U.frame,c||a),ue.dispatchEvent({type:U.type,data:U.inputSource}))}function R(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",H);for(let U=0;U<w.length;U++){let K=M[U];K!==null&&(M[U]=null,w[U].disconnect(K))}F=null,B=null,p.reset();for(let U in m)delete m[U];if(e.setRenderTarget(T),f=null,h=null,d=null,s=null,y=null,te.stop(),i.isPresenting=false,e.setPixelRatio(S),e.setSize(x.width,x.height,false),P!==null){let U=P.camera;U.fov=P.fov,U.zoom=P.zoom,U.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===true&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===true&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",R),s.addEventListener("inputsourceschange",H),_.xrCompatible!==true&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,_e=null,se=null;_.depth&&(se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?Ui:bi,_e=_.stencil?qs:ci);let de={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(de),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,false),y=new Un(h.textureWidth,h.textureHeight,{format:hi,type:Cn,depthTexture:new Ji(h.textureWidth,h.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===false,resolveStencilBuffer:h.ignoreDepthValues===false,storeMultisampledDepthBuffer:h.ignoreDepthValues===false,storeMultisampledStencilBuffer:h.ignoreDepthValues===false})}else{let ue={antialias:_.antialias,alpha:true,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,false),y=new Un(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===false,resolveStencilBuffer:f.ignoreDepthValues===false,storeMultisampledDepthBuffer:f.ignoreDepthValues===false,storeMultisampledStencilBuffer:f.ignoreDepthValues===false})}y.isXRRenderTarget=true,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=true,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(U){for(let K=0;K<U.removed.length;K++){let ue=U.removed[K],_e=M.indexOf(ue);_e>=0&&(M[_e]=null,w[_e].disconnect(ue))}for(let K=0;K<U.added.length;K++){let ue=U.added[K],_e=M.indexOf(ue);if(_e===-1){for(let de=0;de<w.length;de++)if(de>=M.length){M.push(ue),_e=de;break}else if(M[de]===null){M[de]=ue,_e=de;break}if(_e===-1)break}let se=w[_e];se&&se.connect(ue)}}function k(U,K){K===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(K.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let K=U.near,ue=U.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ue=p.depthFar)),I.near=L.near=E.near=K,I.far=L.far=E.far=ue,(F!==I.near||B!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,B=I.far),I.layers.mask=U.layers.mask|6,E.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let _e=U.parent,se=I.cameras;k(I,_e);for(let de=0;de<se.length;de++)k(se[de],_e);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&U.isPerspectiveCamera&&(P={camera:U,fov:U.fov,zoom:U.zoom}),D(U,I,_e)};function D(U,K,ue){ue===null?U.matrix.copy(K.matrixWorld):(U.matrix.copy(ue.matrixWorld),U.matrix.invert(),U.matrix.multiply(K.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(true),U.projectionMatrix.copy(K.projectionMatrix),U.projectionMatrixInverse.copy(K.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=tl*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(U){l=U,h!==null&&(h.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(U){return m[U]};let q=null;function J(U,K){if(u=K.getViewerPose(c||a),g=K,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let _e=false;ue.length!==I.cameras.length&&(I.cameras.length=0,_e=true);for(let he=0;he<ue.length;he++){let Le=ue[he],He=null;if(f!==null)He=f.getViewport(Le);else{let oe=d.getViewSubImage(h,Le);He=oe.viewport,he===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let ne=O[he];ne===void 0&&(ne=new Nt,ne.layers.enable(he),ne.viewport=new Et,O[he]=ne),ne.matrix.fromArray(Le.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Le.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(He.x,He.y,He.width,He.height),he===0&&(I.matrix.copy(ne.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),_e===true&&I.cameras.push(ne)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let he=d.getDepthInformation(ue[0]);he&&he.isValid&&he.texture&&p.init(he,s.renderState)}if(se&&se.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let he=0;he<ue.length;he++){let Le=ue[he].camera;if(Le){let He=m[Le];He||(He=new pa,m[Le]=He);let ne=d.getCameraImage(Le);He.sourceTexture=ne}}}}for(let ue=0;ue<w.length;ue++){let _e=M[ue],se=w[ue];_e!==null&&se!==void 0&&se.update(_e,K,c||a)}q&&q(U,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let te=new Jf;te.setAnimationLoop(J),this.setAnimationLoop=function(U){q=U},this.dispose=function(){}}},O1=new St,rp=new Qe;rp.set(-1,0,0,0,1,0,0,0,1);function B1(n,e){function t(p,m){p.matrixAutoUpdate===true&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,nh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,T,y){m.isNodeMaterial?m.uniformsNeedUpdate=false:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=false)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Lt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Lt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),T=_.envMap,y=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===false&&p.envMapRotation.value.premultiply(rp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Lt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z1(n,e,t,i){let s={},r={};function a(_,T){let y=T.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,T){let y=s[_.id];y===void 0&&(g(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let w=T.program;i.updateUBOMapping(_,w);let M=e.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let T=n.createBuffer(),y=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let M=0,x=y.length;M<x;M++){let S=y[M];if(Array.isArray(S))for(let P=0,E=S.length;P<E;P++)u(S[P],M,P,w);else u(S,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,T,y,w){if(h(_,T,y,w)===true){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let E=x[P],L=v(E,true);d(E,_.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,T,y){typeof _=="number"||typeof _=="boolean"?T[y]=_:_.isMatrix3?(T[y]=_.elements[0],T[y+1]=_.elements[1],T[y+2]=_.elements[2],T[y+3]=0,T[y+4]=_.elements[3],T[y+5]=_.elements[4],T[y+6]=_.elements[5],T[y+7]=0,T[y+8]=_.elements[6],T[y+9]=_.elements[7],T[y+10]=_.elements[8],T[y+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-y),y):_.toArray(T,y)}function h(_,T,y,w){let M=_.value,x=T+"_"+y;if(Array.isArray(M)){w[x]===void 0&&(w[x]=[]);let S=w[x],P=false;for(let E=0;E<M.length;E++)f(M[E],S,E)===true&&(P=true);return P}return f(M,w,x)}function f(_,T,y){if(T[y]===void 0)return typeof _=="number"||typeof _=="boolean"?T[y]=_:ArrayBuffer.isView(_)?T[y]=_.slice():T[y]=_.clone(),true;{let w=T[y];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return T[y]=_,true}else{if(ArrayBuffer.isView(_))return true;if(w.equals(_)===false)return w.copy(_),true}}return false}function g(_){let T=_.uniforms,y=0,w=16;for(let x=0,S=T.length;x<S;x++){let P=Array.isArray(T[x])?T[x]:[T[x]];for(let E=0,L=P.length;E<L;E++){let O=P[E],I=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(T[x])||Array.isArray(O.value),B=y;for(let R=0,H=I.length;R<H;R++){let k=I[R],D=v(k,F),q=y%w,J=q%D.boundary,te=q+J;y+=J,te!==0&&w-te<D.storage&&(y+=w-te),R===0&&(B=y),y+=D.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}let M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function v(_,T){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),T===true&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let T=_.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var k1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function H1(){return Fi===null&&(Fi=new ca(k1,16,16,xs,ui),Fi.name="DFG_LUT",Fi.minFilter=Sn,Fi.magFilter=Sn,Fi.wrapS=_i,Fi.wrapT=_i,Fi.generateMipmaps=false,Fi.needsUpdate=true),Fi}var Bi=class{constructor(e={}){let{canvas:t=gf(),context:i=null,depth:s=true,stencil:r=false,alpha:a=false,antialias:o=false,premultipliedAlpha:l=true,preserveDrawingBuffer:c=false,powerPreference:u="default",failIfMajorPerformanceCaveat:d=false,reversedDepthBuffer:h=false,outputBufferType:f=Cn}=e;this.isWebGLRenderer=true;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=f,p=new Set([Fl,Ul,Nl]),m=new Set([Cn,ci,wr,qs,Il,Ll]),_=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:true,diagnostics:{keywords:false},onShaderError:null},this.autoClear=true,this.autoClearColor=true,this.autoClearDepth=true,this.autoClearStencil=true,this.sortObjects=true,this.clippingPlanes=[],this.localClippingEnabled=false,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=false,O=null,I=null,F=null,B=null;this._outputColorSpace=Dt;let W=0,R=0,H=null,k=-1,D=null,q=new Et,J=new Et,te=null,U=new et(0),K=0,ue=t.width,_e=t.height,se=1,de=null,we=null,he=new Et(0,0,ue,_e),Le=new Et(0,0,ue,_e),He=false,ne=new hs,oe=new al,re=false,ve=false,pe=new St,Be=new G,Ee=new Et,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:true},Ye=false;function $e(){return H===null?se:1}let z=i;function bt(A,V){return t.getContext(A,V)}let Ke,ft,ge,yt,ze,Ve,C,b,X,le,ie,ye,ae,j,Q,me,Te,N,ee,ce,xe,Ae,Ce;try{let A={alpha:true,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,false),t.addEventListener("webglcontextrestored",ke,false),t.addEventListener("webglcontextcreationerror",Re,false),z===null){let V="webgl2";if(z=bt(V,A),z===null)throw bt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw t.removeEventListener("webglcontextlost",tt,false),t.removeEventListener("webglcontextrestored",ke,false),t.removeEventListener("webglcontextcreationerror",Re,false),qe("WebGLRenderer: "+A.message),A}function Ze(){Ke=new Qv(z),Ke.init(),xe=new N1(z,Ke),ft=new Hv(z,Ke,e,xe),ge=new L1(z,Ke),ft.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(true),I=z.createFramebuffer(),F=z.createFramebuffer(),B=z.createFramebuffer(),yt=new ty(z),ze=new v1,Ve=new D1(z,Ke,ge,ze,ft,xe,yt),C=new jv(E),b=new eg(z),Ae=new zv(z,b),X=new $v(z,b,yt,Ae),le=new iy(z,X,b,Ae,yt),N=new ny(z,ft,Ve),Q=new Vv(ze),ie=new x1(E,C,Ke,ft,Ae,Q),ye=new B1(E,ze),ae=new M1,j=new w1(Ke),Te=new Bv(E,C,ge,le,g,l),me=new I1(E,le,ft),Ce=new z1(z,yt,ft,ge),ee=new kv(z,Ke,yt),ce=new ey(z,Ke,yt),yt.programs=ie.programs,E.capabilities=ft,E.extensions=Ke,E.properties=ze,E.renderLists=ae,E.shadowMap=me,E.state=ge,E.info=yt}v!==Cn&&(P=new ry(v,t.width,t.height,o,s,r));let fe=new gh(E,z);this.xr=fe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A===void 0||A===se||(se=A,this.setSize(ue,_e,false))},this.getSize=function(A){return A.set(ue,_e)},this.setSize=function(A,V,$=true){if(fe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,_e=V,t.width=Math.floor(A*se),t.height=Math.floor(V*se),$===true&&(t.style.width=A+"px",t.style.height=V+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(ue*se,_e*se).floor()},this.setDrawingBufferSize=function(A,V,$){ue=A,_e=V,se=$,t.width=Math.floor(A*$),t.height=Math.floor(V*$),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(v===Cn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===true){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,V,$,Y){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,V,$,Y),ge.viewport(q.copy(he).multiplyScalar($e()).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,V,$,Y){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,V,$,Y),ge.scissor(J.copy(Le).multiplyScalar($e()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){ge.setScissorTest(He=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){we=A},this.getClearColor=function(A){return A.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(A=true,V=true,$=true){let Y=0;if(A){let Z=false;if(H!==null){let Se=H.texture.format;Z=p.has(Se)}if(Z){let Se=H.texture.type,Ue=m.has(Se),be=Te.getClearColor(),Ie=Te.getClearAlpha(),Ge=be.r,je=be.g,lt=be.b;Ue?(_[0]=Ge,_[1]=je,_[2]=lt,_[3]=Ie,z.clearBufferuiv(z.COLOR,0,_)):(T[0]=Ge,T[1]=je,T[2]=lt,T[3]=Ie,z.clearBufferiv(z.COLOR,0,T))}else Y|=z.COLOR_BUFFER_BIT}V&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(true)),$&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(true,false,false)},this.clearDepth=function(){this.clear(false,true,false)},this.clearStencil=function(){this.clear(false,false,true)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,false),t.removeEventListener("webglcontextrestored",ke,false),t.removeEventListener("webglcontextcreationerror",Re,false),P!==null&&P.dispose(),Te.dispose(),ae.dispose(),j.dispose(),Ve.dispose(),ze.dispose(),C.dispose(),le.dispose(),X.dispose(),Ae.dispose(),Ce.dispose(),ie.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Xh),fe.removeEventListener("sessionend",Yh),Cs.stop()};function tt(A){A.preventDefault(),$u("WebGLRenderer: Context Lost."),L=true}function ke(){$u("WebGLRenderer: Context Restored."),L=false;let A=yt.autoReset,V=me.enabled,$=me.autoUpdate,Y=me.needsUpdate,Z=me.type;Ze(),yt.autoReset=A,me.enabled=V,me.autoUpdate=$,me.needsUpdate=Y,me.type=Z}function Re(A){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){let V=A.target;V.removeEventListener("dispose",nt),Jt(V)}function Jt(A){ti(A),ze.remove(A)}function ti(A){let V=ze.get(A).programs;V!==void 0&&(V.forEach(function($){ie.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,$,Y,Z,Se){V===null&&(V=We);let Ue=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=Om(A,V,$,Y,Z);ge.setMaterial(Y,Ue);let Ie=$.index,Ge=1;if(Y.wireframe===true){if(Ie=X.getWireframeAttribute($),Ie===void 0)return;Ge=2}let je=$.drawRange,lt=$.attributes.position,Oe=je.start*Ge,at=(je.start+je.count)*Ge;Se!==null&&(Oe=Math.max(Oe,Se.start*Ge),at=Math.min(at,(Se.start+Se.count)*Ge)),Ie!==null?(Oe=Math.max(Oe,0),at=Math.min(at,Ie.count)):lt!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,lt.count));let Ht=at-Oe;if(Ht<0||Ht===1/0)return;Ae.setup(Z,Y,be,$,Ie);let wt,At=ee;if(Ie!==null&&(wt=b.get(Ie),At=ce,At.setIndex(wt)),Z.isMesh)Y.wireframe===true?(ge.setLineWidth(Y.wireframeLinewidth*$e()),At.setMode(z.LINES)):At.setMode(z.TRIANGLES);else if(Z.isLine){let hn=Y.linewidth;hn===void 0&&(hn=1),ge.setLineWidth(hn*$e()),Z.isLineSegments?At.setMode(z.LINES):Z.isLineLoop?At.setMode(z.LINE_LOOP):At.setMode(z.LINE_STRIP)}else Z.isPoints?At.setMode(z.POINTS):Z.isSprite&&At.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))At.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let hn=Z._multiDrawStarts,Fe=Z._multiDrawCounts,_n=Z._multiDrawCount,Mt=Ie?b.get(Ie).bytesPerElement:1,Rs=ze.get(Y).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)Rs.setValue(z,"_gl_DrawID",dn),At.render(hn[dn]/Mt,Fe[dn])}else if(Z.isInstancedMesh)At.renderInstances(Oe,Ht,Z.count);else if($.isInstancedBufferGeometry){let hn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,hn);At.renderInstances(Oe,Ht,Fe)}else At.render(Oe,Ht)};function qh(A,V,$,Y){O!==null&&A.isNodeMaterial&&O.setObject(Y,A),re===true&&Q.setState(A,$,false),A.transparent===true&&A.side===$t&&A.forceSinglePass===false?(A.side=Lt,A.needsUpdate=true,qr(A,V,Y),A.side=kn,A.needsUpdate=true,qr(A,V,Y),A.side=$t):qr(A,V,Y)}this.compile=function(A,V,$=null){$===null&&($=A),O!==null&&O.renderStart(A,V,$),M=j.get($),M.init(V),S.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),ve=this.localClippingEnabled,re=Q.init(this.clippingPlanes,ve),re===true&&Q.setGlobalState(this.clippingPlanes,V),O!==null&&me.render(M.state.shadowsArray,$,V);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Se=Z.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let be=Se[Ue];qh(be,$,V,Z),Y.add(be)}else qh(Se,$,V,Z),Y.add(Se)}),M=S.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(A,V,$=null){let Y=this.compile(A,V,$);return new Promise(Z=>{function Se(){if(Y.forEach(function(Ue){let Ie=ze.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&Y.delete(Ue)}),Y.size===0){Z(A);return}setTimeout(Se,10)}Ke.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Vc=null;function Um(A){Vc&&Vc(A)}function Xh(){Cs.stop()}function Yh(){Cs.start()}let Cs=new Jf;Cs.setAnimationLoop(Um),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(A){Vc=A,fe.setAnimationLoop(A),A===null?Cs.stop():Cs.start()},fe.addEventListener("sessionstart",Xh),fe.addEventListener("sessionend",Yh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==true){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===true)return;O!==null&&O.renderStart(A,V);let $=fe.enabled===true&&fe.isPresenting===true,Y=P!==null&&(H===null||$)&&P.begin(E,H);if(A.matrixWorldAutoUpdate===true&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===true&&V.updateMatrixWorld(),fe.enabled===true&&fe.isPresenting===true&&(P===null||P.isCompositing()===false)&&(fe.cameraAutoUpdate===true&&fe.updateCamera(V),V=fe.getCamera()),A.isScene===true&&A.onBeforeRender(E,A,V,H),M=j.get(A,S.length),M.init(V),M.state.textureUnits=Ve.getTextureUnits(),S.push(M),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?oe.setFromArrayCamera(V):ne.setFromProjectionMatrix(pe,Xn,V.reversedDepth),ve=this.localClippingEnabled,re=Q.init(this.clippingPlanes,ve),w=ae.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,fe.enabled===true&&fe.isPresenting===true){let Ue=E.xr.getDepthSensingMesh();Ue!==null&&Gc(Ue,V,-1/0,E.sortObjects)}Gc(A,V,0,E.sortObjects),w.finish(),O!==null&&O.updateLights(M.state.lightsArray),E.sortObjects===true&&w.sort(de,we),Ye=fe.enabled===false||fe.isPresenting===false||fe.hasDepthSensing()===false,Ye&&Te.addToRenderList(w,A),this.info.autoReset===true&&this.info.reset(),re===true&&Q.beginShadows();let Z=M.state.shadowsArray;if(me.render(Z,A,V),re===true&&Q.endShadows(),(Y&&P.hasRenderPass())===false){let Ue=w.opaque,be=w.transmissive;if(M.setupLights(),V.isArrayCamera){let Ie=V.cameras;if(be.length>0)for(let Ge=0,je=Ie.length;Ge<je;Ge++){let lt=Ie[Ge];Jh(Ue,be,A,lt)}Ye&&Te.render(A);for(let Ge=0,je=Ie.length;Ge<je;Ge++){let lt=Ie[Ge];Zh(w,A,lt,lt.viewport)}}else be.length>0&&Jh(Ue,be,A,V),Ye&&Te.render(A),Zh(w,A,V)}H!==null&&R===0&&(Ve.updateMultisampleRenderTarget(H),Ve.updateRenderTargetMipmap(H)),Y&&P.end(E),A.isScene===true&&A.onAfterRender(E,A,V),Ae.resetDefaultState(),k=-1,D=null,S.pop(),S.length>0?(M=S[S.length-1],Ve.setTextureUnits(M.state.textureUnits),re===true&&Q.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function Gc(A,V,$,Y){if(A.visible===false)return;if(A.layers.test(V.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===true&&A.update(V);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ue=V.isArrayCamera?oe:ne;if(!A.frustumCulled||A.intersectsFrustum(Ue)){Y&&Ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pe);let be=le.update(A),Ie=A.material;Ie.visible&&w.push(A,be,Ie,$,Ee.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Ue=V.isArrayCamera?oe:ne;if(!A.frustumCulled||A.intersectsFrustum(Ue)){let be=le.update(A),Ie=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ee.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ee.copy(be.boundingSphere.center)),Ee.applyMatrix4(A.matrixWorld).applyMatrix4(pe)),Array.isArray(Ie)){let Ge=be.groups;for(let je=0,lt=Ge.length;je<lt;je++){let Oe=Ge[je],at=Ie[Oe.materialIndex];at&&at.visible&&w.push(A,be,at,$,Ee.z,Oe,V)}}else Ie.visible&&w.push(A,be,Ie,$,Ee.z,null,V)}}}let Se=A.children;for(let Ue=0,be=Se.length;Ue<be;Ue++)Gc(Se[Ue],V,$,Y)}function Zh(A,V,$,Y){let{opaque:Z,transmissive:Se,transparent:Ue}=A;M.setupLightsView($),re===true&&Q.setGlobalState(E.clippingPlanes,$),Y&&ge.viewport(q.copy(Y)),Z.length>0&&fo(Z,V,$),Se.length>0&&fo(Se,V,$),Ue.length>0&&fo(Ue,V,$),ge.buffers.depth.setTest(true),ge.buffers.depth.setMask(true),ge.buffers.color.setMask(true),ge.setPolygonOffset(false)}function Jh(A,V,$,Y){if(($.isScene===true?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Oe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Un(1,1,{generateMipmaps:true,type:Oe?ui:Cn,minFilter:Ws,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:false,resolveStencilBuffer:false,storeMultisampledDepthBuffer:false,storeMultisampledStencilBuffer:false,colorSpace:ct.workingColorSpace})}let Se=M.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||q;Se.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);let be=E.getRenderTarget(),Ie=E.getActiveCubeFace(),Ge=E.getActiveMipmapLevel();E.setRenderTarget(Se),E.getClearColor(U),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),Ye&&Te.render($);let je=E.toneMapping;E.toneMapping=Ni;let lt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),re===true&&Q.setGlobalState(E.clippingPlanes,Y),fo(A,$,Y),Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se),Ke.has("WEBGL_multisampled_render_to_texture")===false){let Oe=false;for(let at=0,Ht=V.length;at<Ht;at++){let wt=V[at],{object:At,geometry:hn,material:Fe,group:_n}=wt;if(Fe.side===$t&&At.layers.test(Y.layers)){let Mt=Fe.side;Fe.side=Lt,Fe.needsUpdate=true,Kh(At,$,Y,hn,Fe,_n),Fe.side=Mt,Fe.needsUpdate=true,Oe=true}}Oe===true&&(Ve.updateMultisampleRenderTarget(Se),Ve.updateRenderTargetMipmap(Se))}E.setRenderTarget(be,Ie,Ge),E.setClearColor(U,K),lt!==void 0&&(Y.viewport=lt),E.toneMapping=je}function fo(A,V,$){let Y=V.isScene===true?V.overrideMaterial:null;for(let Z=0,Se=A.length;Z<Se;Z++){let Ue=A[Z],{object:be,geometry:Ie,group:Ge}=Ue,je=Ue.material;je.allowOverride===true&&Y!==null&&(je=Y),be.layers.test($.layers)&&Kh(be,V,$,Ie,je,Ge)}}function Kh(A,V,$,Y,Z,Se){O!==null&&Z.isNodeMaterial&&O.setObject(A,Z),A.onBeforeRender(E,V,$,Y,Z,Se),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,V,$,Y,A,Se),Z.transparent===true&&Z.side===$t&&Z.forceSinglePass===false?(Z.side=Lt,Z.needsUpdate=true,E.renderBufferDirect($,V,Y,Z,A,Se),Z.side=kn,Z.needsUpdate=true,E.renderBufferDirect($,V,Y,Z,A,Se),Z.side=$t):E.renderBufferDirect($,V,Y,Z,A,Se),A.onAfterRender(E,V,$,Y,Z,Se)}function jh(A){let V=0;for(let $ of A)$.texture!==null&&V++;return V}function qr(A,V,$){V.isScene!==true&&(V=We);let Y=ze.get(A),Z=M.state.lights,Se=M.state.shadowsArray,Ue=Z.state.version,be=ie.getParameters(A,Z.state,Se,V,$,M.state.lightProbeGridArray),Ie=ie.getProgramCacheKey(be),Ge=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=C.get(A.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",nt),Ge=new Map,Y.programs=Ge,Y.programVariants=new Map);let lt=Ge.get(Ie);if(lt!==void 0){if(Y.currentProgram===lt&&Y.lightsStateVersion===Ue)return $h(A,be),lt}else be.uniforms=ie.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,$,be),A.onBeforeCompile(be,E),lt=ie.acquireProgram(be,Ie),Ge.set(Ie,lt),Y.uniforms=be.uniforms;let Oe=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===true)&&(Oe.clippingPlanes=Q.uniform),$h(A,be),Y.needsLights=zm(A),Y.lightsStateVersion=Ue,Y.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.sunLights.value=Z.state.sun,Oe.sunLightShadows.value=Z.state.sunShadow,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Oe.sunShadowCascade.value=Z.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=jh(M.state.lightProbeGridArray),Y.currentProgram=lt,Y.uniformsList=null,lt}function Fm(A,V,$,Y,Z){let Se=ze.get(A),Ue=Se.currentProgram.id+","+Y+","+Z,be=Se.programVariants.get(Ue);return be===void 0?(be=qr(A,V,$),Se.programVariants.set(Ue,be)):(Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=Y,Se.toneMapping=Z),be}function Qh(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function $h(A,V){let $=ze.get(A);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function Om(A,V,$,Y,Z){V.isScene!==true&&(V=We),Ve.resetTextureUnits();let Se=V.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,be=H===null?E.outputColorSpace:H.isXRRenderTarget===true?H.texture.colorSpace:ct.workingColorSpace,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ge=C.get(Y.envMap||Ue,Ie),je=Y.vertexColors===true&&!!$.attributes.color&&$.attributes.color.itemSize===4,lt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,Ht=!!$.morphAttributes.color,wt=Ni;Y.toneMapped&&(H===null||H.isXRRenderTarget===true)&&(wt=E.toneMapping);let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,hn=At!==void 0?At.length:0,Fe=ze.get(Y),_n=M.state.lights;if(re===true&&(ve===true||A!==D)){let Rt=A===D&&Y.id===k;Q.setState(Y,A,Rt)}let Mt=false,Rs=false;Y.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==_n.state.version||Z.isBatchedMesh&&Fe.batching===false||!Z.isBatchedMesh&&Fe.batching===true||Z.isBatchedMesh&&Fe.batchingColor===true&&Z._colorsTexture===null||Z.isBatchedMesh&&Fe.batchingColor===false&&Z._colorsTexture!==null||Z.isInstancedMesh&&Fe.instancing===false||!Z.isInstancedMesh&&Fe.instancing===true||Z.isSkinnedMesh&&Fe.skinning===false||!Z.isSkinnedMesh&&Fe.skinning===true||Z.isInstancedMesh&&Fe.instancingColor===true&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===false&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===true&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===false&&Z.morphTexture!==null||Fe.envMap!==Ge||Y.fog===true&&Fe.fog!==Se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Q.numPlanes||Fe.numIntersection!==Q.numIntersection)||Fe.vertexAlphas!==je||Fe.vertexTangents!==lt||Fe.morphTargets!==Oe||Fe.morphNormals!==at||Fe.morphColors!==Ht||Fe.morphTargetsCount!==hn||Fe.numLightProbeGrids!==jh(M.state.lightProbeGridArray)?Mt=true:(Fe.outputColorSpace!==be||Fe.toneMapping!==wt)&&(Rs=true):(Mt=true,Fe.__version=Y.version);let dn=Fe.currentProgram;(Mt===true||Rs===true)&&(dn=Rs===true?Fm(Y,V,Z,be,wt):qr(Y,V,Z),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,dn,Fe));let po=false,ss=false,Ps=false,mt=dn.getUniforms(),sn=Fe.uniforms;if(ge.useProgram(dn.program)&&(po=true,ss=true,Ps=true),Y.id!==k&&(k=Y.id,ss=true),po||D!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==true&&(A._reversedDepth=true,A.updateProjectionMatrix()),mt.setValue(z,"projectionMatrix",A.projectionMatrix),mt.setValue(z,"viewMatrix",A.matrixWorldInverse);let Qt=mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,Be.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&mt.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&mt.setValue(z,"isOrthographic",A.isOrthographicCamera===true),D!==A&&(D=A,ss=true,Ps=true)}if(Fe.needsLights&&(_n.state.sunShadowMap.length>0&&mt.setValue(z,"sunShadowMap",_n.state.sunShadowMap,Ve),_n.state.directionalShadowMap.length>0&&mt.setValue(z,"directionalShadowMap",_n.state.directionalShadowMap,Ve),_n.state.spotShadowMap.length>0&&mt.setValue(z,"spotShadowMap",_n.state.spotShadowMap,Ve),_n.state.pointShadowMap.length>0&&mt.setValue(z,"pointShadowMap",_n.state.pointShadowMap,Ve)),Z.isSkinnedMesh){mt.setOptional(z,Z,"bindMatrix"),mt.setOptional(z,Z,"bindMatrixInverse");let Rt=Z.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),mt.setValue(z,"boneTexture",Rt.boneTexture,Ve))}Z.isBatchedMesh&&(mt.setOptional(z,Z,"batchingTexture"),mt.setValue(z,"batchingTexture",Z._matricesTexture,Ve),mt.setOptional(z,Z,"batchingIdTexture"),mt.setValue(z,"batchingIdTexture",Z._indirectTexture,Ve),mt.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&mt.setValue(z,"batchingColorTexture",Z._colorsTexture,Ve));let ni=$.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&N.update(Z,$,dn),(ss||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,mt.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=H1()),ss){if(mt.setValue(z,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&Bm(sn,Ps),Se&&Y.fog===true&&ye.refreshFogUniforms(sn,Se),ye.refreshMaterialUniforms(sn,Y,se,_e,M.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Rt=y,Qt=0;for(let vi of M.state.lightProbeGridArray)vi.texture!==null&&(Rt.textures[Qt]=vi.texture,Rt.min[Qt]=vi.boundingBox.min,Rt.max[Qt]=vi.boundingBox.max,Rt.resolution[Qt]=vi.resolution,Rt.intensity[Qt]=vi.intensity,Qt++);for(let vi in Rt)Rt[vi].length=Qt;sn.probesSH.value=Rt.textures,sn.probesMin.value=Rt.min,sn.probesMax.value=Rt.max,sn.probesResolution.value=Rt.resolution,sn.probesIntensity.value=Rt.intensity}Cr.upload(z,Qh(Fe),sn,Ve)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===true&&(Cr.upload(z,Qh(Fe),sn,Ve),Y.uniformsNeedUpdate=false),Y.isSpriteMaterial&&mt.setValue(z,"center",Z.center),mt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),mt.setValue(z,"normalMatrix",Z.normalMatrix),mt.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Rt=Y.uniformsGroups;for(let Qt=0,vi=Rt.length;Qt<vi;Qt++){let td=Rt[Qt];Ce.update(td,dn),Ce.bind(td,dn)}}return dn}function Bm(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function zm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===true}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,V,$){let Y=ze.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===false,Y.__autoAllocateDepthBuffer===false&&(Y.__useRenderToTexture=false),ze.get(A.texture).__webglTexture=V,ze.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=true},this.setRenderTargetFramebuffer=function(A,V){let $=ze.get(A);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,$=0){H=A,W=V,R=$;let Y=null,Z=false,Se=false;if(A){let be=ze.get(A);if(be.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),q.copy(A.viewport),J.copy(A.scissor),te=A.scissorTest,ge.viewport(q),ge.scissor(J),ge.setScissorTest(te),k=-1;return}else if(be.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(be.__hasExternalTextures)Ve.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let je=A.depthTexture;if(be.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(A.width!==je.image.width||A.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Se=true);let Ge=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?Y=Ge[V][$]:Y=Ge[V],Z=true):A.samples>0&&Ve.useMultisampledRTT(A)===false?Y=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[$]:Y=Ge,q.copy(A.viewport),J.copy(A.scissor),te=A.scissorTest}else q.copy(he).multiplyScalar(se).round(),J.copy(Le).multiplyScalar(se).round(),te=He;if($!==0&&(Y=I),ge.bindFramebuffer(z.FRAMEBUFFER,Y)&&ge.drawBuffers(A,Y),ge.viewport(q),ge.scissor(J),ge.setScissorTest(te),Z){let be=ze.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,be.__webglTexture,$)}else if(Se){let be=V;for(let Ie=0;Ie<A.textures.length;Ie++){let Ge=ze.get(A.textures[Ie]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,$,be)}}else if(A!==null&&$!==0){let be=ze.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,$)}k=-1};function ed(A){let V=ze.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ft.textureFormatReadable(A.format),V.__typeReadable=ft.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,$,Y,Z,Se,Ue,be=0){if(!(A&&A.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ge=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);try{let je=A.textures[be],lt=je.format,Oe=je.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let at=ed(je);if(at.__formatReadable===false){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===false){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Y&&$>=0&&$<=A.height-Z&&z.readPixels(V,$,Y,Z,xe.convert(lt),xe.convert(Oe),Se)}finally{ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,V,$,Y,Z,Se,Ue,be=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(V>=0&&V<=A.width-Y&&$>=0&&$<=A.height-Z){let Ge=ge.getBoundFramebuffer(z.READ_FRAMEBUFFER);ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);let je=A.textures[be],lt=je.format,Oe=je.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let at=ed(je);if(at.__formatReadable===false)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===false)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(V,$,Y,Z,xe.convert(lt),xe.convert(Oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vf(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ht),z.deleteSync(wt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(A.image.width*Y),Se=Math.floor(A.image.height*Y),Ue=V!==null?V.x:0,be=V!==null?V.y:0;Ve.setTexture2D(A,0),ge.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ue,be,Z,Se),ge.unbindTexture()},this.copyTextureToTexture=function(A,V,$=null,Y=null,Z=0,Se=0){let Ue,be,Ie,Ge,je,lt,Oe,at,Ht,wt=A.isCompressedTexture?A.mipmaps[Se]:A.image;if($!==null)Ue=$.max.x-$.min.x,be=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,je=$.min.y,lt=$.isBox3?$.min.z:0;else{let mt=Math.pow(2,-Z);Ue=Math.floor(A.width*mt),be=Math.floor(A.height*mt),A.isDataArrayTexture?Ie=wt.depth:A.isData3DTexture?Ie=Math.floor(wt.depth*mt):Ie=1,Ge=0,je=0,lt=0}Y!==null?(Oe=Y.x,at=Y.y,Ht=Y.z):(Oe=0,at=0,Ht=0);let At=xe.convert(V.format),hn=xe.convert(V.type),Fe;V.isData3DTexture?(Ve.setTexture3D(V,0),Fe=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),Fe=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),Fe=z.TEXTURE_2D),ge.activeTexture(z.TEXTURE0),ge.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),ge.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ge.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);let _n=ge.getParameter(z.UNPACK_ROW_LENGTH),Mt=ge.getParameter(z.UNPACK_IMAGE_HEIGHT),Rs=ge.getParameter(z.UNPACK_SKIP_PIXELS),dn=ge.getParameter(z.UNPACK_SKIP_ROWS),po=ge.getParameter(z.UNPACK_SKIP_IMAGES);ge.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),ge.pixelStorei(z.UNPACK_SKIP_ROWS,je),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,lt);let ss=A.isDataArrayTexture||A.isData3DTexture,Ps=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let mt=ze.get(A),sn=ze.get(V),ni=ze.get(mt.__renderTarget),Rt=ze.get(sn.__renderTarget);ge.bindFramebuffer(z.READ_FRAMEBUFFER,ni.__webglFramebuffer),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Qt=0;Qt<Ie;Qt++)ss&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,Z,lt+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ze.get(V).__webglTexture,Se,Ht+Qt)),z.blitFramebuffer(Ge,je,Ge+Ue,je+be,Oe,at,Oe+Ue,at+be,z.DEPTH_BUFFER_BIT,z.NEAREST);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||ze.has(A)){let mt=ze.get(A),sn=ze.get(V);ge.bindFramebuffer(z.READ_FRAMEBUFFER,F),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let ni=0;ni<Ie;ni++)ss?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,mt.__webglTexture,Z,lt+ni):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,Z),Ps?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,sn.__webglTexture,Se,Ht+ni):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,sn.__webglTexture,Se),Z!==0?z.blitFramebuffer(Ge,je,Ge+Ue,je+be,Oe,at,Oe+Ue,at+be,z.COLOR_BUFFER_BIT,z.NEAREST):Ps?z.copyTexSubImage3D(Fe,Se,Oe,at,Ht+ni,Ge,je,Ue,be):z.copyTexSubImage2D(Fe,Se,Oe,at,Ge,je,Ue,be);ge.bindFramebuffer(z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ps?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Fe,Se,Oe,at,Ht,Ue,be,Ie,At,hn,wt.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,Se,Oe,at,Ht,wt.width,wt.height,Ie,At,wt.data):z.texSubImage3D(Fe,Se,Oe,at,Ht,Ue,be,Ie,At,hn,wt):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,Oe,at,Ue,be,At,hn,wt.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,Oe,at,wt.width,wt.height,At,wt.data):z.texSubImage2D(z.TEXTURE_2D,Se,Oe,at,Ue,be,At,hn,wt);ge.pixelStorei(z.UNPACK_ROW_LENGTH,_n),ge.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Mt),ge.pixelStorei(z.UNPACK_SKIP_PIXELS,Rs),ge.pixelStorei(z.UNPACK_SKIP_ROWS,dn),ge.pixelStorei(z.UNPACK_SKIP_IMAGES,po),Se===0&&V.generateMipmaps===true&&V.mipmapsAutoUpdate===true&&z.generateMipmap(Fe),ge.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){W=0,R=0,H=null,ge.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var vs=class extends Fn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ci;e.deleteAttribute("uv");let t=new gt({side:Lt}),i=new gt,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new De(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ha(e,i,6),o=new bn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new De(e,Ir(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new De(e,Ir(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new De(e,Ir(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new De(e,Ir(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new De(e,Ir(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new De(e,Ir(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ir(n){return new Ta({color:0,emissive:16777215,emissiveIntensity:n})}var xt=matchMedia("(pointer:coarse)").matches||innerWidth<=800,di=n=>Math.min(devicePixelRatio||1,xt?1.6:n),xn=n=>xt?Math.min(n,512):n,Qi=(n,e)=>{n.dispose(),n.forceContextLoss(),e.width=e.height=0,e.remove()},Ys=xt?"img/m/":"img/";var Tn=2.1,$i=2.8,Va=10,Ga=26,ys=26,Wa=.011,fi=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),nn=(n,e,t)=>n+(e-n)*t,vn=n=>(n=fi(n),n*n*n*(n*(n*6-15)+10));function ap(n,e,t,i){let s=new Bi({canvas:n,antialias:true,alpha:true});s.shadowMap.enabled=true,s.shadowMap.type=li;let r=new Fn,a=new Nt(Ga,1,.1,200),o=new Kn(s);r.environment=o.fromScene(new vs,.04).texture,r.environmentIntensity=.12,o.dispose();let l=new Jn(16777215,1.15);l.position.set(-3.4,5,8),l.castShadow=true,l.shadow.mapSize.set(xn(2048)*(xt?2:1),xn(2048)*(xt?2:1)),l.shadow.radius=5,l.shadow.bias=-6e-4,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:24}),r.add(l,new ks(16777215,.62));let c=new Ft;r.add(c);let u=new De(new Vt(60,60),new Ii({opacity:.2}));u.receiveShadow=true,u.position.z=-.02,c.add(u);let d=s.capabilities.getMaxAnisotropy(),h=e.map((D,q)=>{let J=document.createElement("canvas");J.width=3,J.height=4;let te=J.getContext("2d");te.fillStyle="#f4f4f3",te.fillRect(0,0,3,4);let U=new Zn(J);U.colorSpace=Dt,U.anisotropy=d;let K=new Vt(1,$i,ys,1),ue=q%2===1;if(ue){let we=K.attributes.uv;for(let he=0;he<we.count;he++)we.setX(he,1-we.getX(he))}let _e=q===0||q===e.length-1,se=new an({map:U,emissive:16777215,emissiveMap:U,emissiveIntensity:.52,roughness:_e?.42:.62,clearcoat:_e?.25:0,clearcoatRoughness:.35,side:ue?Lt:kn,transparent:true,shadowSide:$t}),de=new De(K,se);return de.castShadow=de.receiveShadow=true,de.frustumCulled=false,c.add(de),de}),f=async D=>{let q=await t(e[D],i);if(k)return;let J=h[D],te=J.material.map,U=new Zn(q);U.colorSpace=Dt,U.anisotropy=d,s.initTexture(U),J.material.map=J.material.emissiveMap=U,te.dispose(),q.width=q.height=1,U.image=q,_=true},g=(D,q,J,te,U,K)=>{let ue=D.geometry.attributes.position,_e=0,se=0,de=Tn/ys;for(let we=0;we<=ys;we++){let he=we/ys,Le=Math.PI*vn(fi(q*1.34-he*.34*(1-K*.4)));we&&(_e+=Math.cos(Le)*de,se+=Math.sin(Le)*de);let He=se+nn(te,U,(1-Math.cos(Le))/2)*(1-K),ne=J?-.0016:.0016;ue.setXYZ(we,_e-Math.sin(Le)*ne,$i/2,He+Math.cos(Le)*ne),ue.setXYZ(we+ys+1,_e-Math.sin(Le)*ne,-$i/2,He+Math.cos(Le)*ne)}return ue.needsUpdate=true,D.geometry.computeVertexNormals(),[_e/2,se/2]},v=1,p=1,m=10,_=true,T=null,y=(D,q,J)=>{v=D,p=q,s.setPixelRatio(di(2)),s.setSize(D,q,false),a.aspect=D/q,T=J,_=true,m=Math.max(Tn*2/(D*(D<q?.86:.74)),$i/(q*.74))*q/(2*Math.tan(Ga*Math.PI/360)),a.updateProjectionMatrix()},w=()=>2*m*Math.tan(Ga*Math.PI/360)/p;function M(){let D=w(),q=v*D,J=p*D,te=q/J,[U,K]=te>1.25?[7,0]:te>.72?[5,0]:[4,1],ue=Math.ceil((20+K)/U),_e=p*.075*D,se=.13,de=.11,we=Math.min(q*.91/(U*(1+se)-se)/Tn,(J-_e*1.6)/(ue*(1+de)-de)/$i),he=Tn*we,Le=$i*we;return h.map((He,ne)=>{let oe=ne+K,re=oe%U,ve=Math.floor(oe/U);return{x:(re-(U-1)/2)*he*(1+se),y:((ue-1)/2-ve)*Le*(1+de)-_e*.2,k:we}})}let x=()=>Math.min(Tn,$i*v/p)*1.002*p/v/(2*Math.tan(Ga*Math.PI/360)),S=D=>[D+(E.zi%2?-1:1)*Tn/2,-.1+(v/p>.75?(.5-E.zy)*$i:0)],P=()=>{let D=2*a.position.z*Math.tan(Ga*Math.PI/360)/p,q=F(),J=q+(E.zi%2?-1:1)*Tn/2;return{x:v/2+(J-a.position.x)/D,y:p/2+E.dy-(-.1-a.position.y)/D,w:Tn/D}},E={e:0,f:0,s:0,j:0,op:1,zo:0,zi:9,zy:.5,oc:-1,dy:0,hc:0},L=D=>{let q=0;for(let J=1;J<=ys;J++)q+=Math.cos(Math.PI*vn(fi(D*1.34-J/ys*.34)))/ys;return q},O=D=>.5*(D-Math.sqrt(D*D+.16)),I=D=>(O(D)-O(1))/(O(-1)-O(1)),F=()=>{let D=fi(E.f,0,1),q=fi(E.f-(Va-1),0,1);return q>0?Tn/2*(1-I(-L(q))):-Tn/2*(1-I(L(D)))},B=(D,q,J)=>{let te=v<p,U=te?Math.max(.62,$i/((E.hc||p*.4)*w())):1,K=te?1:1.24,ue=vn(fi(D*1.35))*(1-vn(fi((q-.25)/.75)));return nn(nn(U,K,ue),1,vn(J*2))};function W(){let D=fi(E.f,0,1),q=fi(E.f-(Va-1),0,1),J=E.s,te=nn(nn(-.12,-.36,vn(D*.9+.1)),0,vn(J*1.15))*(1-vn(E.zo*1.7)),U=vn(E.zo),K=U>0?Math.exp(nn(Math.log(m),Math.log(x()),U)):m*B(D,q,J),ue=F();{let[we,he]=S(ue),Le=U<=0?0:m===x()?U:(m-K)/(m-x());a.position.set(we*Le,he*Le,K),a.rotation.set(0,0,0)}c.rotation.set(te,0,nn(.12,0,vn(E.e))*(1-J));let _e=Math.cos(te);c.position.set(nn(v*w()*1.1,0,E.e),(-.1*_e-E.dy*w()*K/m)*(1-vn(J*1.6)),0);let se=M(),de=w();u.material.opacity=.2*(1-fi(J*1.6)),h.forEach((we,he)=>{let Le=he>>1,He=he%2===1,ne=fi(E.f-Le),oe=Va*Wa-(Le-E.f)*Wa,re=Va*Wa-(E.f-Le-1)*Wa,ve=.3+(19-he)/19*.3,pe=vn((J-ve)/(1-ve)),Be=vn(J/.5),Ee=J>0?He?1:0:ne,[We,Ye]=g(we,Ee,He,oe,re,J>0?1:0),$e=1,z=ue,bt=0,Ke=0;if(J>0){let ge=se[he],yt=ge.x,ze=ge.y,Ve=ge.k,C=1;if(E.j>0&&T){let b=E.j;if(he===7||he===8){let X=T.w*de/(Tn*2),le=(T.x+T.w/2-v/2)*de,ie=-(T.y+T.h/2-p/2)*de;yt=nn(yt,le+(he===7?-1:1)*Tn*X/2,b),ze=nn(ze,ie,b),Ve=nn(Ve,X,b),Ke=Math.sin(Math.PI*b)*.9+.02}else{let X=vn(b*1.25);yt*=1+.16*X,ze*=1+.16*X,Ve*=1-.12*X,C=1-X}}$e=nn(1,Ve,Be),z=nn(nn(ue+Tn/2*-1,0,Be),yt,pe)-We*$e,bt=nn(0,ze,pe),Ke+=he*Va*Wa/19*(1-vn((J-.94)/.06)),we.material.opacity=C,we.visible=C>.004&&E.oc!==he,we.renderOrder=he}else we.material.opacity=1,we.visible=true,we.renderOrder=0;let ft=J>0?Be:0;we.material.emissiveIntensity=nn(.52,1,ft),we.material.color.setScalar(1-ft),we.position.set(z,bt,Ke),we.scale.setScalar($e),we.castShadow=E.j<.5}),n.style.opacity=E.op,s.render(r,a)}let R=D=>{let q=w(),J=M(),te=J[D],U=Tn*te.k/q,K=v/2+te.x/q,ue=p/2-te.y/q,_e=1,se=U;if(D===7||D===8){se=T.w/2;let de=T.x+T.w*(D===7?.25:.75),we=T.y+T.h/2;K=nn(K,de,E.j),ue=nn(ue,we,E.j),U=nn(U,se,E.j)}else if(E.j>0){let de=vn(E.j*1.25);K=v/2+(K-v/2)*(1+.16*de),ue=p/2+(ue-p/2)*(1+.16*de),U*=1-.12*de,_e=1-de}return{x:K,y:ue,w:U,W0:se,op:_e}},H="",k=false;return{v:E,larga:()=>{k=true,Qi(s,n)},larg:()=>Tn*2/w()/(v<p?1:1.17),mede:y,pinta:()=>{let D=[E.e,E.f,E.s,E.j,E.zo,E.zi,E.oc,E.op,E.dy,E.hc].join();D===H&&!_||(H=D,_=false,W())},r:s,enche:f,px:R,rect:P,suja:()=>{_=true}}}function Mh(n,e,t,i){let[[s,r],[a,o],[l,c],[u,d]]=i,h=a-l,f=u-l,g=s-a+l-u,v=o-c,p=d-c,m=r-o+c-d,_=h*p-f*v,T=(g*p-f*m)/_,y=(h*m-g*v)/_,w=a-s+T*a,M=u-s+y*u,x=o-r+T*o,S=d-r+y*d;n.style.transformOrigin="0 0",n.style.transform=`matrix3d(${[w/e,x/e,0,T/e,M/t,S/t,0,y/t,0,0,1,0,s,r,0,1].join(",")})`}var op={f:"led",w:1600,h:1200,foco:[725,640,1e3,820],e:[{w:2160,h:1080,m:.85,fm:"interior",x:0,q:[[369.6,402.2],[1080.6,401.6],[1079.4,752.6],[375.6,759.4]]}],svg:'<path d="M388.6 734C440 752 520 757 585.5 751M585.5 751C660 790 800 785 864 749M864 749C930 765 1000 745 1048 723" fill="none" stroke="#5a1418" stroke-width="1.6"/><path d="M389 731V765M585.6 751V768M864.2 749V768M1048.5 721V757" stroke="#2b2a2c" stroke-width="4.4"/>'},lp={f:"ext",w:1200,h:1600,foco:[612,700,700,1300],e:[{w:1080,h:1920,m:.8,fm:"vertical",x:0,q:[[490.4,380],[732.6,377.4],[733.6,803.8],[485.4,804.4]]}]},cp={f:"fach",w:1080,h:1080,foco:[715,330,620,620],e:[{w:720,h:1320,m:.8,fm:"quina",x:0,b:.9,q:[[576.6,158.9],[646.6,91.7],[647.2,375.2],[577,417.2]]},{w:1200,h:1320,m:.8,fm:"quina",x:720,q:[[646.6,91.7],[853.8,144.9],[853.8,408.8],[647.2,375.2]]}]},xh=(n,e={})=>({w:1080,h:1920,m:.5,fm:"vertical",x:0,q:n,...e}),V1={f:"lift",w:1600,h:1200,foco:[775,660,1120,800],e:[xh([[268.6,530.6],[384.6,530.6],[381.6,729.4],[267.8,729.4]],{d:3}),xh([[1113,491.4],[1278.6,494.4],[1283.6,790.6],[1117.6,791.4]])]},vh={f:"muro",w:1600,h:1200,foco:[607,590,1100,480],e:[[[125,529],[271,529],[269,769],[124,770]],[[423,469],[560,471],[560,705],[422,704]],[[704,537],[832,537],[832,766],[703,765]],[[966,476],[1090,478],[1089,702],[966,700]]].map((n,e)=>{let t=(n[0][0]+n[1][0])/2,i=(n[0][1]+n[3][1])/2;return xh(n.map(([s,r])=>[s+Math.sign(s-t)*2.2,r+Math.sign(r-i)*2.2]),{fm:"mupi"+(e+1),x9:1})})},up={f:"est",w:1850,h:1040.5,foco:[540,600,1010,640],focoM:[430,616,430,640],e:[{w:1080,h:1920,m:.8,fm:"vertical",vivo:1,x:0,q:[[312.8,401.2],[450.6,422.8],[455.6,807.8],[319.4,831.2]]}]},G1=innerWidth<=800;function qa(n){let e=document.createElement("div");e.className="loc",e.style.width=n.w+"px",e.style.height=n.h+"px";let t=new Image;t.decoding="async";let i=`img/${n.f}${G1?"_m":""}.webp`,s=false;new IntersectionObserver(d=>{let h=d.at(-1).isIntersecting;if(h!==s){s=h,h?t.src=i:t.removeAttribute("src");for(let{c:f,m:g,w:v,h:p}of r)f.canvas.width=h?Math.round(v*g):0,f.canvas.height=h?Math.round(p*g):0}},{rootMargin:xt?"120% 0px":"250% 0px"}).observe(e),t.alt="",t.style.width=n.w+"px",t.style.height=n.h+"px",e.append(t);let r=n.e.map(d=>{let h=document.createElement("canvas");return h.width=Math.round(d.w*d.m),h.height=Math.round(d.h*d.m),d.b&&(h.style.filter=`brightness(${d.b})`),Mh(h,h.width,h.height,d.q),e.append(h),{...d,c:h.getContext("2d")}});if(n.svg){let d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.setAttribute("viewBox",`0 0 ${n.w} ${n.h}`),d.style.width=n.w+"px",d.style.height=n.h+"px",d.innerHTML=n.svg,e.append(d)}let a=n.e[0].q,o=(a[0][0]+a[1][0]+a[2][0]+a[3][0])/4,l=(a[0][1]+a[1][1]+a[2][1]+a[3][1])/4,c=Math.min(a[1][0]-a[0][0],a[2][0]-a[3][0])*.97,u=Math.min(a[3][1]-a[0][1],a[2][1]-a[1][1])*.97;return{el:e,n:r.length,pinta(d,h=-1){if(s)for(let f=0;f<r.length;f++){if(h>=0&&f%2!==h)continue;let g=r[f],v=g.c;if(v.setTransform(g.m,0,0,g.m,0,0),g.mu>=0){v.save(),window.MUPIS.pinta(v,g.mu,(d%MUPIS.T+MUPIS.T)%MUPIS.T),v.restore();continue}if(v.save(),v.beginPath(),v.rect(0,0,g.w,g.h),v.clip(),v.translate(-g.x,0),g.vivo){window.VIVO.pinta(v,g.fm,d),v.restore();continue}let p=g.x9?A911.T:NOSI.T,m=((d+(g.d||0))%p+p)%p;g.x9?window.M9(g.fm).pinta(v,m):NOSI.pinta(v,g.fm,m),v.restore()}},enq(d,h,f=1,g=1,v=null){let[p,m,_,T]=innerWidth<=800&&n.focoM||n.foco;v!==null&&(p=v*n.w);let y=Math.max(d/n.w,h/n.h,Math.min(d/_,h/T))*g,w=Math.max(d/c,h/u),M=Math.exp(Math.log(w)+(Math.log(y)-Math.log(w))*f),x=w===y?f:(w-M)/(w-y),S=(R,H,k)=>Math.min(0,Math.max(k-H*y,R)),P=S(d/2-p*y,n.w,d),E=S(h/2-m*y,n.h,h),L=d/2-o*w,O=h/2-l*w,I=o*y+P,F=l*y+E,B=d/2+(I-d/2)*x,W=h/2+(F-h/2)*x;e.style.transform=`translate(${B-o*M}px,${W-l*M}px) scale(${M})`}}}var Mc=(n,e)=>({...n,e:n.e.map(t=>({...t,fm:e,x9:1,vivo:0}))}),W1={...vh,e:vh.e.map((n,e)=>({...n,x9:0,mu:e}))},Xa={EST:up,EST9:Mc(up,"tB_vertical"),MURON:W1,LED:op,EXT:lp,FACH:cp,LIFT:V1,MURO:vh,LED9:Mc(op,"interior"),EXT9:Mc(lp,"vertical"),FACH9:Mc(cp,"quina")},q1=n=>Math.max(0,Math.min(1,n)),dp=n=>(n=q1(n),n*n*n*(n*(n*6-15)+10)),X1={cor:"M12 20C5 15 3 12 3 8.6 3 6 5 4 7.4 4 9.300 4 11 5 12 6.700 13 5 14.700 4 16.600 4 19 4 21 6 21 8.600 21 12 19 15 12 20Z",bal:"M20.500 12A8.500 8.500 0 1 0 17 18.900L20.500 20Z",env:"M21 3 10 14M21 3 14.500 21 10 14 3 9.500Z",gua:"M6 3H18V21L12 16 6 21Z"},hp={},yh=(n,e,t,i,s,r)=>{hp[e]||=new Path2D(X1[e]),n.save(),n.translate(t,i),n.scale(s,s),n.strokeStyle=r,n.lineWidth=1.7,n.lineJoin="round",n.stroke(hp[e]),n.restore()},fp=(n,e,t,i,s,r,a)=>{n.save(),n.translate(i,s),n.scale(r,r),e?NOSI.pinta(n,t,(a%NOSI.T+NOSI.T)%NOSI.T):window.M9(t).pinta(n,(a%A911.T+A911.T)%A911.T),n.restore()},_c=(n,e,t,i,s,r)=>{n.font=s,n.fillStyle=r,n.fillText(e,t,i)},Sc="Texto,sans-serif",pp=(n,e)=>{_c(n,"9:41",62,50,`600 25px ${Sc}`,e),n.strokeStyle=e,n.lineWidth=2,n.strokeRect(446,32,38,19),n.fillStyle=e,n.fillRect(450,36,26,11),n.fillRect(486,38,3,7)},Y1=["M609.5263,122.0394c.3872.2911.6088.737.6075,1.2216-.0013.4846-.227.9279-.6155,1.2149l-8.0467,5.9546v11.7115c0,.6168-.2951,1.2029-.7904,1.5701l-11.1228,8.2429c-.2363.1749-.5154.2643-.7957.2643-.2056,0-.4112-.0481-.6035-.1442-.4553-.2296-.737-.6876-.737-1.1963l.0027-10.801c0-.6168.2964-1.2029.7917-1.5701l11.7383-8.6822-11.7529-8.8224c-.4887-.3672-.781-.9506-.781-1.5621v-11.3203c0-.51.2844-.9693.741-1.1976.4566-.2283.9933-.1803,1.4019.1269l19.9625,14.9892Z","M630.7358,137.9779l-11.7516-8.8224,11.7383-8.6822c.4953-.3672.7917-.9533.7917-1.5701l.0027-10.801c0-.5087-.2817-.9666-.737-1.1962-.4539-.2297-.9907-.1829-1.3992.1201l-11.1228,8.2429c-.4953.3672-.7904.9533-.7904,1.5701v11.7116l-8.0467,5.9546c-.3898.2884-.6141.7316-.6155,1.2163s.2203.9306.6075,1.2216l19.9625,14.9906c.2376.1789.5194.2697.8024.2697.2043,0,.4085-.0467.5995-.1429.4566-.2283.741-.6876.741-1.1976v-11.3204c-.0013-.6128-.2937-1.1976-.7824-1.5647Z"].map(n=>new Path2D(n)),mp=(n,e,t,i,s)=>{n.save(),n.beginPath(),n.arc(t+23,i,23,0,7),n.fillStyle="#000",n.fill(),s==="#fff"&&(n.strokeStyle="#ffffff80",n.lineWidth=1.5,n.stroke()),n.translate(t+23,i),n.scale(.56,.56),n.translate(-608.95,-129.5),n.fillStyle="#fff",Y1.forEach(r=>n.fill(r)),n.restore(),_c(n,"gridx.luxembourg",t+58,i-2,`600 23px ${Sc}`,s),_c(n,(e?"Sunset Sessions":"The Shape of Speed")+" [CONCEPT]",t+58,i+21,`400 18px ${Sc}`,s)};function gp(n,e,t){n.fillStyle="#fff",n.fillRect(0,0,540,1170);let i=6.5,s=Math.floor(e/i),r=92-(s+dp((e-s*i-4.6)/1.9))*880%1e9;n.save(),n.beginPath(),n.rect(0,92,540,980),n.clip();for(let a=s;a<s+3;a++){let o=r+a*880;if(o>1080||o<-880)continue;let l=t,c=l?675:540,u=l?0:60;mp(n,l,22,o+40,"#111"),l||(n.fillStyle="#0b0b0c",n.fillRect(0,o+80,540,675)),fp(n,l,l?"feed":"quadrado",0,o+80+(l?0:67),.5,e+(l?1.5:1)+a*5),["cor","bal","env"].forEach((d,h)=>yh(n,d,20+h*56,o+770,1.55,"#111")),yh(n,"gua",480,o+770,1.55,"#111"),_c(n,l?"12 juin 2027, GRIDX":"Galleria, GRIDX",22,o+842,`400 22px ${Sc}`,"#444")}n.restore(),n.fillStyle="#fff",n.fillRect(0,0,540,92),pp(n,"#111"),n.fillStyle="#fff",n.fillRect(0,1072,540,98),n.fillStyle="#111",n.fillRect(190,1148,160,5)}function xp(n,e,t){let s=Math.floor(e/9),r=dp((e-s*9-7.4)/1.6);n.fillStyle="#000",n.fillRect(0,0,540,1170);for(let a=0;a<2;a++){let o=(a-r)*1170;if(o>1168||o<-1168)continue;let l=t;n.save(),n.translate(0,o),n.beginPath(),n.rect(0,0,540,1170),n.clip(),n.fillStyle="#000",n.fillRect(0,0,540,1170),fp(n,l,"vertical",0,84,.5,e-(s+a)*9+(s+a)%2*9+1.2),mp(n,l,22,1088,"#fff"),["cor","bal","env"].forEach((c,u)=>yh(n,c,366+u*54,1070,1.45,"#fff")),n.restore()}pp(n,"#fff"),n.fillStyle="#fff",n.fillRect(190,1148,160,5)}var Ya=n=>Math.max(0,Math.min(1,n)),zi=n=>(n=Ya(n),n*n*n*(n*(n*6-15)+10)),Ms=(n,e,t)=>n+(e-n)*t;function yp(n,e,t,i){let s=new Bi({canvas:n,antialias:true,alpha:true}),r=new Fn,a=new Kn(s),o=new Nt(e,1,.1,60);r.environment=a.fromScene(new vs,.03).texture,a.dispose(),r.environmentIntensity=.4;let l=new Jn(16777215,1.9);l.position.set(-2.6,3.4,5),l.castShadow=true,l.shadow.mapSize.set(xn(1024),xn(1024)),l.shadow.radius=8,l.shadow.normalBias=.02,Object.assign(l.shadow.camera,{left:-4,right:4,top:3,bottom:-3,near:.5,far:16}),r.add(l),s.shadowMap.enabled=true,s.shadowMap.type=i?Di:li,i&&(l.position.set(-1.3,2.1,7),l.shadow.radius=22,l.shadow.blurSamples=24,l.shadow.bias=-4e-4,Object.assign(l.shadow.camera,{left:-6,right:6,top:5,bottom:-5,near:.5,far:14}),l.shadow.mapSize.set(xn(768),xn(768)));let c=new De(new Vt(20,20),new Ii({opacity:t,color:0}));c.receiveShadow=true,r.add(c);let u=new Bs,d=p=>{let m=u.load(p);return m.colorSpace=Dt,m.anisotropy=s.capabilities.getMaxAnisotropy(),m},h=0,f=0,g=1,v=1;return{larga:()=>Qi(s,n),r:s,cena:r,cam:o,fundo:c,tex:d,mede(p,m){p=Math.ceil(p),m=Math.ceil(m),!(p===h&&m===f)&&(h=p,f=m,s.setPixelRatio(di(2)),s.setSize(p,m,false),Object.assign(n.style,{width:p+"px",height:m+"px"}))},janela(p,m){g=p,v=m},tira(p,m,_=0){let T=Math.tan(e*Math.PI/360),y=g/v;o.aspect=y;let w=Math.max(m/2,p/2/y)/T;o.position.set(0,-_/v*w*T,w),o.updateProjectionMatrix(),s.setViewport(0,f-v,g,v),s.setScissor(0,f-v,g,v),s.setScissorTest(true),s.render(r,o)}}}function Z1(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,512,512);let t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<9e3;r++){let a=i()*512,o=i()*512,l=i()*6.3,c=2+i()*9;e.strokeStyle=i()>.5?"#ffffff30":"#00000030",e.lineWidth=.6+i(),e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+Math.cos(l)*c,o+Math.sin(l)*c,a+Math.cos(l+.7)*c*1.6,o+Math.sin(l+.7)*c*1.6),e.stroke()}let s=new Zn(n);return s.wrapS=s.wrapT=cs,s.repeat.set(4,2),s}var vp=12;function Mp(n,e){let t=yp(n,24,.26),i=2.1,s=1.05,r=i*.25,a=Z1(),o=t.tex(e.inv_r),l=t.tex(e.inv_v);t.fundo.position.z=-.42;let c=(E,L)=>new gt({map:E,side:L,roughness:.93,bumpMap:a,bumpScale:1.6,envMapIntensity:.3}),u=c(o,kn),d=c(l,Lt),h=new gt({color:16777215,side:$t,roughness:1}),f=(E,L,O)=>{let I=new Vt(1,1,O,48),F=I.attributes.position,B=I.attributes.uv,W=F.count,R=new Float32Array(W*2),H=new Float32Array(W*2);for(let te=0;te<W;te++){let U=Ms(E,L,B.getX(te)),K=(B.getY(te)-.5)*s;H[te*2]=U,H[te*2+1]=K,R[te*2]=U/i+.5,R[te*2+1]=K/s+.5}I.setAttribute("uv",new jt(R,2));let k=I.clone();k.setAttribute("position",F);{let te=R.slice();for(let U=0;U<W;U++)te[U*2]=1-te[U*2];k.setAttribute("uv",new jt(te,2))}let D=new Ft,q=new De(I,u),J=new De(k,d);return q.castShadow=J.castShadow=true,q.frustumCulled=J.frustumCulled=false,D.add(q,J),{G:D,g:I,gv:k,o:H,n:W}},g=f(-i/2,r,36),v=f(r,i/2,14),p=new Ft;{let E=new Vt(i,s),L=new De(E,u);L.castShadow=true,p.add(L)}let m=150,_=(E,L)=>{let O=new rn,I=new Float32Array((m+1)*6),F=[];for(let R=0;R<m;R++)F.push(R*2,R*2+1,R*2+2,R*2+1,R*2+3,R*2+2);O.setAttribute("position",new jt(I,3)),O.setIndex(F);let B=new De(O,h);B.frustumCulled=false;let W=[...Array(m+1)].map((R,H)=>E*(.006+.011*Math.abs(Math.sin(H*2.1+L)*Math.sin(H*.73+L*2))+(H%5?.004:0)));return{m:B,g:O,l:W}},T=_(1,1),y=_(-1,4);g.G.add(T.m),v.G.add(y.m);let w=new Ft,M=new Ft;w.add(g.G),M.add(v.G),t.cena.add(w,M,p);let x=(E,L,O)=>.018*Math.cos(E*1.5+.4)+O*.05*E*E;function S(E){let L=Ms(s/2+.02,-s/2-.3,E),O=zi(E*1.1)*.34,I=(F,B,W)=>{let R=Ya((B-L)/(s*.75)),H=R*R*(3-2*R)*O*W,k=Math.cos(H),D=Math.sin(H),q=F-r,J=B-L;return[r+q*k+J*D,L-q*D+J*k,x(F,B,0)+H*(.35+q*.9)*.55]};for(let[F,B]of[[g,-.16],[v,1]]){let W=F.g.attributes.position;for(let R=0;R<F.n;R++){let[H,k,D]=I(F.o[R*2],F.o[R*2+1],B);W.setXYZ(R,H,k,D)}W.needsUpdate=true,F.g.computeVertexNormals(),F.gv.setAttribute("normal",F.g.attributes.normal)}for(let[F,B]of[[T,-.16],[y,1]]){let W=F.g.attributes.position;for(let R=0;R<=m;R++){let H=(.5-R/m)*s,k=E>0?Ya((H-L)/.04):0,[D,q,J]=I(r,H,B),[te,U,K]=I(r+F.l[R]*k,H,B);W.setXYZ(R*2,D,q,J),W.setXYZ(R*2+1,te,U,K)}W.needsUpdate=true,F.g.computeVertexNormals()}}let P=-1;return{larga:t.larga,mede:t.mede,janela:t.janela,pinta(E,L){let O=L?0:E%vp,I=zi((O-2.5)/1.6)*Math.PI,F=L?0:Ya((O-6.3)/1.9),B=F*F*(3-2*F),W=zi((O-7.9)/2.5),R=zi((O-7.7)/2.7),H=Math.sin(O/vp*2*Math.PI);B!==P&&(P=B,S(B));let k=-.05+H*.025,D=-.16+H*.06,q=Math.sin(I)*.25;w.position.set(W*.16,-W*2.5,q+W*.15),w.rotation.set(k,D+I,-W*.12,"ZXY"),M.position.set(-W*.3,-W*2.9,q+W*.3),M.rotation.set(k+W*.4,D+I,W*.35,"ZXY"),w.visible=M.visible=W<.999,p.visible=R>0,p.position.set(0,(1-R)*2.3,Ms(-.36,0,zi(R*2-1))),p.rotation.set(k-(1-R)*.5,D,(1-R)*-.1,"ZXY"),innerWidth<=800?t.tira(2.55,1.9,0):t.tira(3.15,1.9,46)}}}function _p(n,e,t){let i=yp(n,20,.17,true),s=6.25,r=.625,a=128;i.fundo.position.z=-1.25;let o=new gt({color:16184302,side:Lt,roughness:.8}),l=["p_vip","p_pub"].map((g,v)=>{let p=new Vt(1,1,a,1),m=new De(p,new gt({map:i.tex(e[g]),side:kn,roughness:.62})),_=new De(p,o),T=new Ft,y=new Ft;return m.castShadow=_.castShadow=true,m.frustumCulled=_.frustumCulled=false,T.add(m,_),y.add(T),i.cena.add(y),{g:p,G:T,O:y,s:v?1:-1}}),c=-1,u=3,d=1,h=g=>{let v=2*Math.PI*1.02*g,p=v>.001?s/v:0;for(let{g:m}of l){let _=m.attributes.position;for(let T=0;T<=a;T++){let y=(T/a-.5)*s,w=p?y/p:0,M=p?Math.sin(w)*p:y,x=p?Math.cos(w)*p-p+g*s/6.28+T/a*.012:0;_.setXYZ(T,M,r/2,x),_.setXYZ(T+a+1,M,-r/2,x)}_.needsUpdate=true,m.computeVertexNormals()}},f=g=>{let v=Ya((u/d-1.1)/.8),p=Ms(.5,1.42,v),m=Ms(.86,.16,v),_=zi(g/.66),T=zi((g-.3)/.52),y=Ms(Ms(.5,.92,zi(g/.4)),m,zi((g-.62)/.38));return{q:_,x:p*T,y,a:zi((g-.18)/.6)}};return{larga:i.larga,mede:i.mede,janela(g,v){u=g,d=v,i.janela(g,v)},F:l,pose:f,enrola:h,pinta(g,v){let p=f(v?1:t.r),m=p.q;m!==c&&(c=m,h(m)),l.forEach(({G:_,O:T,s:y})=>{T.position.set(y*p.x,-y*p.y,0),T.rotation.set(.3*p.a,0,-y*.1*p.a),_.rotation.y=v?-.25:m*(y*g*.42-.25)}),i.tira(Ms(6.9,2*p.x+2.75,m),2*p.y+1.75,0)}}}var Za=new G;function jn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Za.copy(e),Za[i]=0,Za.normalize();let c=.5*a/(a+o),u=1-Za.angleTo(n)/l;return Math.sign(Za[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Ja=class n extends Ci{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,u=new G(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,v=new G,p=.5/a;for(let m=0,_=0;m<d.length;m+=3,_+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),d[m+0]=u.x*Math.sign(l.x)+c.x*r,d[m+1]=u.y*Math.sign(l.y)+c.y*r,d[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[_+0]=jn(v,c,"z","y",r,i),f[_+1]=1-jn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-jn(v,c,"z","y",r,i),f[_+1]=1-jn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-jn(v,c,"x","z",r,e),f[_+1]=jn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),f[_+0]=1-jn(v,c,"x","z",r,e),f[_+1]=1-jn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),f[_+0]=1-jn(v,c,"x","y",r,e),f[_+1]=1-jn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=jn(v,c,"x","y",r,e),f[_+1]=1-jn(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var bp=n=>{let e=new Bi({canvas:n,antialias:true,alpha:true}),t=new Fn,i=new Kn(e);return t.environment=i.fromScene(new vs,.03).texture,i.dispose(),[e,t]},Sp=(n,e,t)=>{let i=new Ri,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i},J1=(n,e,t,i)=>{let s=n.attributes.position,r=n.attributes.uv;for(let a=0;a<s.count;a++){let o=s.getX(a)/e+.5;r.setXY(a,i?1-o:o,s.getY(a)/t+.5)}return n};function _h(n,e,t){let[i,s]=bp(n);s.environmentIntensity=.35,i.shadowMap.enabled=true,i.shadowMap.type=li;let r=new Nt(24,1,.1,100),a=1.8,o=t.ch||2.6,l=t.nomes||["b_vip","b_art","b_eq"],c=t.co||[2.75,.95,1.85],u=t.ca||[2.5,-.8,1.1],d=t.rt||1,h=new Jn(16777215,2.1);h.position.set(-3,4,7),h.castShadow=true,h.shadow.mapSize.set(xn(2048),xn(2048)),h.shadow.radius=9,h.shadow.normalBias=.02,Object.assign(h.shadow.camera,{left:-6,right:6,top:7,bottom:-7,near:1,far:22}),s.add(h,new ks(16777215,1.25));let f=new De(new Vt(60,60),new Ii({opacity:.2,color:0}));f.position.z=-1.1,f.receiveShadow=true,s.add(f);let g=new Bs,v=(R,H)=>{let k=g.load(R,H);return k.colorSpace=Dt,k.anisotropy=i.capabilities.getMaxAnisotropy(),k},p=new gt({color:13224396,metalness:1,roughness:.24,envMapIntensity:2.6}),m=34,_=.3,T=v(e[t.fita||"lany"]);T.wrapS=cs;let y=[-2.5,0,2.5],w=[4.2,6.1,5.1],M=v(e[t.verso||"b_verso"]),x=l.map((R,H)=>{let k=new Ft,D=new De(new ds(Sp(a,o,.09),{depth:.035,bevelEnabled:false,curveSegments:10}),new gt({color:16052716,roughness:.5}));D.position.z=-.035,D.castShadow=true;let q=(de,we)=>{let he=new De(J1(new Pi(Sp(a,o,.09),10),a,o),new an({map:de,roughness:.75,clearcoat:0,envMapIntensity:0,specularIntensity:.25}));return we?(he.rotation.y=Math.PI,he.position.z=-.037):he.position.z=.002,he},J=new Ft;J.add(D,q(v(e[R])),q(M,true)),J.position.y=-o/2-.2;let te=new De(new Ja(.4,.2,.1,4,.035),p),U=new De(new ba(.1,.022,10,28),p),K=new De(new Ja(.16,.3,.04,3,.015),p);U.position.y=-.15,K.position.set(0,-.27,.03),te.castShadow=true,k.add(J,te,U,K);let ue=new Vt(1,1,m,1),_e=T.clone();_e.repeat.set(1,1);let se=new De(ue,new gt({map:_e,side:$t,roughness:.8}));return se.castShadow=true,se.frustumCulled=false,s.add(k,se),{g:k,c:J,fita:se,L:w[H],x:y[H],a:0,va:0,y:0,vy:0,at:0,w:Math.sqrt(9.8/w[H])*.72,f:H*1.9}}),S,P,E=1,L=6,O=0;function I(R,H,k,D=1){if(O=D>1?D:0,O){S=R,P=(H-12*(D-1))/D,i.setPixelRatio(di(2)),i.setSize(R,H,false),r.aspect=S/P;let U=2.95/r.aspect/(2*Math.tan(12*Math.PI/180));L=U*Math.tan(12*Math.PI/180),r.position.set(0,0,U),r.updateProjectionMatrix(),x.forEach(K=>{K.x=0,K.L=1.2+Math.max(.5,L*2-o-.2-.62)});return}x.forEach(U=>{U.g.visible=U.fita.visible=true}),i.setClearColor(0,0),i.setScissorTest(false),S=R,P=H,i.setPixelRatio(di(2)),i.setSize(R,H,false),r.aspect=R/H;let q=R<H,J=q?6.9:7.8,te=Math.max(J/r.aspect,6.2)/(2*Math.tan(12*Math.PI/180));r.position.set(0,0,te),L=te*Math.tan(12*Math.PI/180),r.updateProjectionMatrix(),x.forEach((U,K)=>{U.x=[-1,0,1][K]*(q?2.2:2.65),U.L=L+(q?[1.6,-2.1,-.1]:[2.25,.45,1.35])[K]*1,U.L=L+1.2-(q?u:c)[K]})}function F(R,H,k){if(x.forEach((D,q)=>{let J=k?0:Math.sin(H*D.w*d+D.f)*(S<P?.03:.062)+Math.sin(H*.37+q)*.012,te=5.2;D.va+=(-te*(D.a-J)-1.1*D.va)*R,D.a+=D.va*R,D.vy+=(-3*(D.y-J*2.6)-1.3*D.vy)*R,D.y+=D.vy*R,D.at+=(D.a-D.at)*Math.min(1,R*3.2);let U=O?0:[0,.16,.08][q],K=Math.max(0,Math.min(1,((O?t.E[q]:t.e)-U)/(1-U))),ue=K*K*K*(K*(K*6-15)+10),_e=(1-ue)*8+t.s*9,se=D.x,de=L+1.2+_e,we=se+Math.sin(D.a)*D.L,he=de-Math.cos(D.a)*D.L,Le=se+Math.sin(D.at)*D.L*.55,He=de-Math.cos(D.at)*D.L*.55;{let oe=5.4/d,re=Math.floor(H/oe),ve=[.56,.44,.53][q],pe=Math.max(0,Math.min(1,(H/oe-re-ve)/(.97-ve))),Be=k?0:re+pe*pe*pe*(pe*(pe*6-15)+10);D.gi!==void 0&&(D.vy+=Math.max(-.2,Math.min(.2,(Be-D.gi)*1.5))),D.gi=Be,D.c.rotation.y=((q===1?1:0)+Be)*Math.PI}D.g.position.set(we,he,0),D.g.rotation.set(0,D.y,D.a*1.15);let ne=D.fita.geometry.attributes.position;for(let oe=0;oe<=m;oe++){let re=oe/m,ve=1-re,pe=ve*ve*se+2*ve*re*Le+re*re*we,Be=ve*ve*de+2*ve*re*He+re*re*he,Ee=2*ve*(Le-se)+2*re*(we-Le),We=2*ve*(He-de)+2*re*(he-He),Ye=Math.hypot(Ee,We)||1,$e=D.y*re,z=-We/Ye*Math.cos($e)*.15,bt=Ee/Ye*Math.cos($e)*.15,Ke=-Math.sin($e)*.15;ne.setXYZ(oe,pe+z,Be+bt,Ke),ne.setXYZ(oe+m+1,pe-z,Be-bt,-Ke)}ne.needsUpdate=true,D.fita.geometry.computeVertexNormals(),D.fita.material.map.repeat.x=D.L/13.5}),O){let D=n.getBoundingClientRect();i.setScissorTest(true),i.setClearColor(15132130,1),x.forEach((q,J)=>{let te=J*(P+12);if(D.top+te>innerHeight||D.top+te+P<0)return;x.forEach(K=>{K.g.visible=K.fita.visible=K===q});let U=n.clientHeight-te-P;i.setViewport(0,U,S,P),i.setScissor(0,U,S,P),i.render(s,r)});return}i.render(s,r)}let B=null,W=R=>{let H=n.getBoundingClientRect();return((R.clientX-H.left)/H.width*2-1)*L*r.aspect};n.addEventListener("pointerdown",R=>{let H=W(R);B=O?x[Math.min(O-1,Math.floor((R.clientY-n.getBoundingClientRect().top)/(P+12)))]:x.reduce((k,D)=>Math.abs(D.x-H)<Math.abs(k.x-H)?D:k),B.px=H,n.setPointerCapture(R.pointerId)}),n.addEventListener("pointermove",R=>{let H=W(R);if(B){let k=H-B.px;B.px=H,B.va+=Math.max(-.4,Math.min(.4,k*.55)),B.vy+=k*2.4}});for(let R of["pointerup","pointercancel"])n.addEventListener(R,()=>{B=null});return{v:t,mede:I,passo:F,larga:()=>Qi(i,n)}}function Tp(n,e,t){let[i,s]=bp(n);s.environmentIntensity=.85;let r=new Nt(20,1,.1,100),a=new Jn(16777215,1.4);a.position.set(-3,4,6),s.add(a),i.shadowMap.enabled=true,i.shadowMap.type=Di,a.castShadow=true,a.shadow.mapSize.set(xn(1024),xn(1024)),a.shadow.radius=12,a.shadow.blurSamples=25,Object.assign(a.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});let o=new De(new Vt(30,30),new Ii({opacity:.26,color:0}));o.position.z=-.55,o.receiveShadow=true,s.add(o);let l=_=>Uint8Array.from(atob(_),T=>T.charCodeAt(0)).buffer,c={aro:new gt({color:5592666,metalness:1,roughness:.32}),botao:new gt({color:5987424,metalness:1,roughness:.3}),moldura:new gt({color:263173,roughness:.3}),corpo:new gt({color:526346,roughness:.5}),antena:new gt({color:3947841,roughness:.5,metalness:.3}),furos:new gt({color:657930}),tras:new gt({color:3816255,roughness:.6,metalness:.4}),ilha:new On({color:0})},u=e.map(({n:_,p:T,m:y,i:w})=>{let M=new rn,x=new Int16Array(l(T)),S=new Int8Array(l(y)),P=new Float32Array(x.length);return x.forEach((E,L)=>{P[L]=E/20/500}),M.setAttribute("position",new jt(P,3)),M.setAttribute("normal",new jt(Float32Array.from(S,E=>E/127),3)),M.setIndex(new jt(new Uint16Array(l(w)),1)),[_,M]}),d=731.5/500,h=1583.4/500,f=[0,1].map(_=>{let T=new Ft,y=document.createElement("canvas");y.width=540,y.height=1170;let w=new Zn(y);w.colorSpace=Dt,w.anisotropy=8;for(let[M,x]of u)if(M==="ecra"){let S=x.clone(),P=S.attributes.position,E=new Float32Array(P.count*2);for(let O=0;O<P.count;O++)E[O*2]=P.getX(O)/d+.5,E[O*2+1]=P.getY(O)/h+.5;S.setAttribute("uv",new jt(E,2));let L=new De(S,new On({map:w,side:$t,toneMapped:false}));L.position.z=.001,T.add(L)}else{let S=new De(x,c[M]);if(S.castShadow=M==="aro"||M==="corpo"||M==="tras",M==="ilha"){S.visible=false,x.computeBoundingBox();let P=x.boundingBox,E=P.max.x-P.min.x,L=P.max.y-P.min.y,O=new Ri,I=L/2;O.absarc(E/2-I,0,I,-Math.PI/2,Math.PI/2),O.absarc(-E/2+I,0,I,Math.PI/2,Math.PI*1.5);let F=new De(new Pi(O,24),new On({color:0}));F.position.set((P.max.x+P.min.x)/2,(P.max.y+P.min.y)/2,P.max.z+.02),T.add(F)}T.add(S)}return s.add(T),{g:T,c:y.getContext("2d"),t:w}}),g=false,v=0,p=1,m=1;return{v:t,fones:f,larga:()=>Qi(i,n),mede(_,T,y=1,w=1){if(v=w>1?w:0,v){p=_,m=(T-12*(w-1))/w,i.setPixelRatio(di(2)),i.setSize(_,T,false),r.aspect=p/m,r.position.set(0,0,2.5/r.aspect/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix();return}f.forEach(M=>{M.g.visible=true}),i.setClearColor(0,0),i.setScissorTest(false),g=_/T<.95,i.setPixelRatio(di(2)),i.setSize(_,T,false),r.aspect=_/T,r.position.set(0,0,y*Math.max(3.75,3.95/r.aspect)/(2*Math.tan(10*Math.PI/180))),r.updateProjectionMatrix()},pinta(_,T){let y=t.e,w=T?0:_;if(f.forEach(({g:M},x)=>{let S=x?1:-1;if(n.style.opacity=Math.min(1,y*1.6),M.position.set(S*(.94-(1-y)*.12),(1-y)*(x?-.35:.35)+Math.sin(w*.5+x*2)*.02,0),M.rotation.set(.02,-S*(.24+Math.sin(w*.42+x)*.07)+(1-y)*S*.5,0),v){let P=t.E[x],E=P*P*P*(P*(P*6-15)+10);M.position.x=0,M.position.y=-(1-E)*.3+Math.sin(w*.5+x*2)*.02,M.rotation.y=-S*(.2+Math.sin(w*.42+x)*.07)-(1-E)*S*.5}}),v){n.style.opacity=1;let M=n.getBoundingClientRect();i.setScissorTest(true),i.setClearColor(15132130,1),f.forEach(({g:x},S)=>{let P=S*(m+12);if(M.top+P>innerHeight||M.top+P+m<0)return;f.forEach(L=>{L.g.visible=L.g===x});let E=n.clientHeight-P-m;i.setViewport(0,E,p,m),i.setScissor(0,E,p,m),i.render(s,r)});return}i.render(s,r)}}}var K1=n=>`url(data:font/woff2;base64,@@${n}@@) format("woff2")`,_s=(n,e,t="")=>`@font-face{font-family:${n};${t}font-display:block;src:${K1(e)}}`,j1=_s("Titulo","UT")+_s("TituloA","UR")+_s("TituloB","UM")+_s("TituloM","UN")+_s("TituloI","UI")+_s("TituloR","TITULO")+_s("Texto","MS","font-weight:400;")+_s("Texto","MR","font-weight:600;"),AT=typeof document>"u"?j1:([...document.querySelectorAll("style")].map(n=>n.textContent).join("").match(/@font-face\{[^}]*\}/g)||[]).filter(n=>/family:(Titulo|Texto)/.test(n)).join("");var Ap=()=>Promise.all(["40px Titulo","40px TituloA","40px TituloB","40px TituloM","40px TituloI","40px TituloR","400 40px Texto","600 40px Texto"].map(n=>document.fonts.load(n,"Aaé9’").catch(()=>0)));var Rn=(n,e="k")=>`<path class="t ${e}" pathLength="1" d="${n}"/>`,Tc=(n,e,t,i,s="mk")=>`<rect class="a ${s}" x="${n}" y="${e}" width="${t}" height="${i}"/>`,pi=(n,e,t,i="")=>`<text x="${n}" y="${e}" ${i}>${t}</text>`,on=(n,e,t,i,s,r="k",a=4)=>{let o=n===t,l=a*.45;return Rn(o?`M${n-l} ${e}h${2*l}M${n-l} ${i}h${2*l}M${n} ${e}V${i}`:`M${n} ${e-l}v${2*l}M${t} ${e-l}v${2*l}M${n} ${e}H${t}`,r)+(s?pi(o?n+a*.7:(n+t)/2,o?(e+i)/2+a*.35:e-a*.7,s,o?"":'text-anchor="middle"'):"")},wp=["M4896.32 107.79 4657.11 287.21C4651.55 291.38 4645.98 302.5 4645.98 309.46V619.6C4645.98 626.55 4651.55 629.33 4657.11 625.16L4896.32 445.75C4901.89 441.58 4907.45 430.45 4907.45 423.5V113.36C4907.45 106.41 4901.89 103.62 4896.32 107.79Z","M5103.55 52.95 4931.1 180.15C4925.54 184.26 4919.97 195.2 4919.97 202.04V569.98C4919.97 576.82 4925.54 579.55 4931.1 575.45L5103.55 448.25C5109.11 444.15 5114.67 433.2 5114.67 426.36V58.42C5114.67 51.59 5109.11 48.85 5103.55 52.95Z","M5377.53 286.22 5138.32 106.81C5132.76 102.64 5127.19 105.43 5127.19 112.37V422.52C5127.19 429.47 5132.76 440.6 5138.32 444.77L5377.53 624.18C5383.1 628.35 5388.66 625.57 5388.66 618.62V308.48C5388.66 301.52 5383.1 290.39 5377.53 286.22Z"],Ep=n=>`<g style="stroke-width:calc(var(--s)*2.835)" transform="scale(.352778) translate(-4422.05 -28.35)">${Rn(n)}</g>`,Q1=[14,76.67,139.33,224,286.67,349.33],Lr={rub:["Rubrique","Utile Display Italic, 13 pt",[14,16.4,31,5],[20]],tit:["Titre","Utile Display, 36 pt",[14,23.6,58,12.4],[34]],sou:["Sous-titre","Utile Display, 17 / 19,5 pt",[14,38.4,41,13.4],[43.5,50.38]],sen:["Sous-titre anglais","Matter Italic, 11 / 13,5 pt",[14,56,33,9.4],[59.5,64.26]],leg:["Légende","Matter, 8,8 / 12,4 pt",[14,101,26,13],[104,108.37,112.75]],tdr:["Titre page droite","Utile Display, 26 / 28 pt",[371,24.4,35,20],[32,41.88]],ten:["Titre anglais","Matter Italic, 11 pt",[373.5,46,32.5,4.8],[49.5]],cit:["Citation","Utile Display, 17 / 20 pt",[359,121,47,14.4],[126,133.05]],cen:["Citation anglaise","Matter Italic, 9,5 / 13 pt",[383.5,137.8,22.5,9.2],[141,145.58]],ano:["Année","Utile Display, 24 pt",[14,212.2,17,7.8],[219]],mod:["Nom du modèle","Matter Bold, 8,8 pt",[34.5,215.6,27,4.6],[219]],txt:["Texte courant","Matter, 8,8 / 12,4 pt",[14,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],ten2:["Colonne anglaise","Matter Italic, 8,8 / 12,4 pt",[76.67,222.8,56,25.6],[226,230.37,234.75,239.12,243.5,247.87]],tps:["Ligne du temps","Utile Display 12 pt, Matter 8 pt",[14,253,182,7.2],[259]],fol:["Folio","Matter, 7 pt",[8,269.4,4,3.4],[272]],mas:["Masque en X","36,9°, pente 3:4",[79,91.3,0,0],[]]},Cp=(n,e,t,i)=>{let[s,r,[a,o,l,c],u]=Lr[n];if(t[2])return Tc(a,o,l,c)+Rn(u.map(p=>`M${a} ${p}H${a+l}`).join(""),"r")+Rn(`M${t[0]} ${o}V${t[1]+e*1.5}`)+`<circle class="a p" cx="${t[0]}" cy="${o}" r="${e*.16}"/>`+pi(t[0],t[1]-e*.12,s)+pi(t[0],t[1]+e*.98,r,'class="v"');let d=t[0]<a+l/2,h=d?a:a+l,f=u.length?o+c/2:o,g=d?t[0]+e*.5:t[0]-e*.5,v=d?Math.min(g+e*1.6,h):Math.max(g-e*1.6,h);return(l?Tc(a,o,l,c):"")+(i?"":Rn(u.map(p=>`M${a} ${p}H${a+l}`).join(""),"r"))+Rn(`M${h} ${f}L${v} ${t[1]}H${g}`)+`<circle class="a p" cx="${h}" cy="${f}" r="${e*.16}"/>`+pi(t[0],t[1]-e*.12,s,d?'text-anchor="end"':"")+pi(t[0],t[1]+e*.98,r,`class="v"${d?' text-anchor="end"':""}`)},Rp=n=>Rn("M0 0H420V280H0Z")+Rn("M210 -4V284","r")+on(0,-n*2.6,420,-n*2.6,"420","k",n)+on(0,-n*.9,210,-n*.9,"","r",n)+on(210,-n*.9,420,-n*.9,"","r",n)+pi(105,280+n*1.5,"210",'text-anchor="middle"')+pi(315,280+n*1.5,"210",'text-anchor="middle"')+on(420+n*1.2,0,420+n*1.2,280,"280","k",n),$1=n=>Q1.map(e=>Tc(e,14,56,252)).join("")+Rn("M14 0V280M196 0V280M224 0V280M406 0V280")+Rn("M0 266H420M0 14H420","r")+on(0,-n*.9,14,-n*.9,"14","k",n)+on(14,280+n*1.9,70,280+n*1.9,"56","k",n)+on(76.67,280+n*1.9,132.67,280+n*1.9,"56","k",n)+on(139.33,280+n*1.9,195.33,280+n*1.9,"56","k",n)+on(70,-n*.9,76.67,-n*.9,"6,7","k",n)+on(196,-n*.9,224,-n*.9,"28","k",n)+on(406,-n*.9,420,-n*.9,"14","k",n),eM=n=>wp.map(Ep).join("")+Rn("M53.06 134.7L230 2M247 2L369 93.5M79 88V-6M340.9 88V-6M171.22 32V22M175.64 60V22","r")+Rn("M53.06 134.7H76M65.06 134.7A12 12 0 0 0 62.66 127.5")+pi(58,134.7+n*1.25,"36,9°")+on(171.22,24,175.64,24,"","k",n)+pi(171.22-n*.5,24+n*.35,"4,4",'text-anchor="end"')+on(79,-n*.9,340.9,-n*.9,"262","k",n),tM=[{n:"Format",b:"420 × 280 mm",p:"Une double page. Chaque page mesure 210 × 280.",c:[innerWidth<innerHeight?224:212,138],l:474,h:338,g:Rp,t:2.7},{n:"Marges, colonnes, gouttières",b:"14 / 56 / 6,7 mm",p:"Trois colonnes par page. Le français et l’anglais avancent côte à côte.",c:[210,141],l:456,h:338,g:$1,t:3.1},{n:"Masque en X",b:"36,9°",p:"Une pente de 3 pour 4, celle du X de GRIDX. 4,4 mm entre les formes, coins arrondis.",c:[212,116],l:366,h:268,g:eM,t:3.4}],bc=(n,e,t,i,s,r,a)=>({n,b:e,p:t,c:i,l:s,h:r,it:a,t:1.7+a.length*.62,g:o=>a.map(([l,...c])=>`<g class="i">${Cp(l,o,c)}</g>`).join("")}),nM=[bc("Page de gauche","13, 36, 17 et 11 pt","Quatre niveaux, un seul départ à 14 mm du bord. Le titre se lit en premier.",[40,44],176,112,[["rub",-6,18.9],["tit",-6,30.5],["sou",-6,45.1],["sen",-6,60.7]]),bc("Page de droite","26, 17 et 11 pt","Alignée à droite, elle répond à la page de gauche en miroir.",[380,79],180,160,[["tdr",426,34.4],["ten",426,48.4],["cit",426,128.2],["cen",426,142.4]]),bc("Les récits","8,8 / 12,4 pt","Les deux langues partagent les mêmes lignes de base.",[56,232],196,100,[["ano",-6,216.1],["mod",40,205,"v"],["txt",-6,235.6],["ten2",104,205,"v"]]),bc("Repères","8,8, 12 et 7 pt","Les petits textes guident sans prendre la parole.",[72,190],250,200,[["leg",-7,107.5],["tps",-7,256.6],["fol",-7,271.1]])],iM=["rub","tit","sou","sen","leg","mas","ano","txt","tps","fol"],sM=["tdr","ten","cit","cen","mod","ten2"],rM=["rub","tit","sou","sen","leg","tdr","ten","cit","cen","ano","mod","txt","ten2","tps","fol"].map(n=>{let[e,t,[i,s,r,a],o]=Lr[n],l=Math.max(58,r*1.35),c=t.lastIndexOf(", ");return{n:e,b:n==="tps"?"12 et 8 pt":t.slice(c>0&&!/^\d/.test(t.slice(c+2))?0:t.search(/\d/)),p:n==="tps"?"Utile Display et Matter":t.slice(0,t.search(/, \d/)),c:[Math.min(420-l/2+8,Math.max(l/2-8,i+r/2)),s+a/2],l,h:10,t:1.55,g:u=>Tc(i,s,r,a)+Rn(o.map(d=>`M${i} ${d+.35}H${i+r}`).join(""),"r")}});function Pp(n,e,t){let i=R=>document.querySelector(R),s=t/e<1,r=i("#plan"),a=i("#fios"),o=n.w/420,l=i("#pagina"),c=1.5;r.style.width=n.w*c+"px",r.style.height=n.h*c+"px";let u=s?{x:t/2,y:e*.36,w:t*.94,h:e*.5}:{x:t*.635,y:e*.5,w:t*.62,h:e*.86},d=s?13:Math.max(14,Math.min(17,t*.0104)),h=s?t*.74/420:Math.min(t*.56/420,e*.68/280),f=12.5/h,g=(R,H)=>{let k=f*3.1,q=R.map(te=>{let[,,[,U,,K]]=Lr[te];return U+K/2}).slice();for(let te=1;te<q.length;te++)q[te]=Math.max(q[te],q[te-1]+k);let J=q.at(-1)-282;if(J>0){q[q.length-1]-=J;for(let te=q.length-2;te>=0;te--)q[te]=Math.min(q[te],q[te+1]-k)}return R.map((te,U)=>`<g class="i">${Cp(te,f,[H<0?-f*1.6:420+f*1.6,q[U]],1)}</g>`).join("")},v={mod:[310,215.6,32,4.6],ten2:[349.33,222.8,56,17]},p=()=>{let R={};for(let k in v)R[k]=Lr[k][2],Lr[k][2]=v[k];let H=g(sM,1);for(let k in R)Lr[k][2]=R[k];return H},m={n:"Anatomie d’une double page",b:"08–09",p:"",c:[210,140],l:420,h:280,z:h,vx:t/2,vy:s?u.y:e*.52,t:s?2.6:4.4,fim:1,g:()=>s?Rp(13/h):Rn("M0 0H420V280H0Z")+wp.map(Ep).join("")+g(iM,-1)+p()+on(0,-f*1.3,210,-f*1.3,"210","k",f)+on(210,-f*1.3,420,-f*1.3,"210","k",f)+on(14,280+f*1.1,70,280+f*1.1,"","k",f)+pi(42,280+f*2.4,"56",'text-anchor="middle"')+on(196,280+f*1.1,224,280+f*1.1,"","k",f)+pi(210,280+f*2.4,"14 + 14",'text-anchor="middle"')+""},_=[...tM,...s?rM:nM,m],T=_.map(R=>({x:R.c[0],y:R.c[1],z:R.z||Math.min(u.w/(s&&R.n==="Format"?500:R.l),u.h/R.h,o*4),vx:R.vx||u.x,vy:R.vy||u.y}));a.setAttribute("viewBox","0 0 420 280"),a.innerHTML=_.map((R,H)=>{let k=(R.fim?12.5:d)/T[H].z;return`<g style="--f:${k}px;--s:${(s?.7:R.fim?.9:1.15)/T[H].z}" class="ps">${R.g(k)}</g>`}).join(""),a.querySelectorAll(".ps").forEach(R=>R.querySelectorAll("text").forEach(H=>{H.style.fontSize=R.style.getPropertyValue("--f")}));let y=i("#ns");y.innerHTML=_.map(R=>`<div class="n"><div><h2>${R.n}</h2></div><div><b>${R.b}</b></div><div>${R.p?`<p>${R.p}</p>`:"<i></i>"}</div></div>`).join("");let w={x:210,y:140,z:o,vx:n.x+n.w/2,vy:n.y+n.h/2,cinza:0,cx:0,cy:0},M=[...a.querySelectorAll(".ps")],x=[...y.children],S="power3.inOut",P=gsap.timeline({paused:true,defaults:{ease:S}});M.forEach(R=>{gsap.set(R,{opacity:0}),gsap.set(R.querySelectorAll(".t"),{attr:{"stroke-dasharray":1,"stroke-dashoffset":1}}),gsap.set(R.querySelectorAll(".a,text"),{opacity:0})}),x.forEach(R=>gsap.set([...R.children].map(H=>H.firstChild),{yPercent:112})),gsap.set(x,{visibility:"hidden"});let E=.1,L=[],O=(R,H,k=.7)=>{let D=R.querySelectorAll(".t"),q=R.querySelectorAll(".a,text");D.length&&P.to(D,{attr:{"stroke-dashoffset":0},duration:k,stagger:{amount:.2}},H),q.length&&P.to(q,{opacity:1,duration:.5,stagger:{amount:.18},ease:"sine.inOut"},H+k*.45)};_.forEach((R,H)=>{let k=M[H],D=[...x[H].children].map(U=>U.firstChild),q=.95,J=k.querySelectorAll(".i"),te=H===_.length-1;P.to(w,{...T[H],cx:s||te?0:1,cy:te?0:1,duration:q},E).set(k,{opacity:1},E+.2),R.n==="Marges, colonnes, gouttières"&&P.to(w,{cinza:1,duration:.8,ease:"sine.inOut"},E),R.n==="Masque en X"&&P.to(w,{cinza:0,duration:.8,ease:"sine.inOut"},E),J.length?([...k.children].filter(U=>!U.classList.contains("i")).forEach(U=>{let K=U.matches(".t")?[U]:U.querySelectorAll(".t"),ue=U.matches(".a,text")?[U]:U.querySelectorAll(".a,text");K.length&&P.to(K,{attr:{"stroke-dashoffset":0},duration:.9},E+.4),ue.length&&P.to(ue,{opacity:1,duration:.6,ease:"sine.inOut"},E+.9)}),J.forEach((U,K)=>O(U,E+(te?.55+K*.08:.6+K*.62)))):O(k,E+.35,.85),te&&!s||(P.set(x[H],{visibility:"inherit"},E+.25),D.forEach((U,K)=>P.to(U,{yPercent:0,duration:.7},E+.28+K*.08))),L.push(E+R.t*.82),E+=R.t,te||P.to(D,{yPercent:-112,duration:.5,stagger:.03},E-.22).to(k,{opacity:0,duration:.35,ease:"sine.inOut"},E-.2).set(x[H],{visibility:"hidden"},E+.35)});let I="",F,B=-1,W=()=>{let R=w.z/o/c,H=`translate(${w.vx-w.x*w.z}px,${w.vy-w.y*w.z}px) scale(${R})`;H!==I&&(I=H,r.style.willChange="transform",clearTimeout(F),F=setTimeout(()=>{r.style.willChange="auto"},180)),r.style.transform=H;let k=w.vx-w.x*w.z,D=w.vy-w.y*w.z,q=((w.cx?t*.285*w.cx:-t)-k)/R,J=((w.cy?(s?70:96)*w.cy:-e)-D)/R;r.style.clipPath=`inset(${J}px -9999px ${s&&w.cy?n.h*c-(e*.635-D)/R:-9999}px ${q}px)`;let te=+w.cinza.toFixed(3);te!==B&&(B=te,l.style.filter=te?`grayscale(${te}) contrast(${1-te*.14}) brightness(${1+te*.04})`:"none")};return P.eventCallback("onUpdate",W),W(),P.set({},{},E),{tl:P,pinta:W,volta:R=>{gsap.to(w,{x:210,y:140,z:o,vx:R.x+R.w/2,vy:R.y+R.h/2,duration:.95,ease:S,onUpdate:W})},fim:E,pts:L}}var Op={14:{name:"14-inch",w:31.26,d:22.12,h:1.55,baseH:1.09,lidH:.46,lidD:21.4,screenW:30.24,screenH:19.64,chin:1.26,topBezel:.5,notchW:3.2,notchH:.87,padW:12.9,padD:8.1,padFront:.75,padGap:.45,r:1.05,bevel:.13,px:"3024 × 1964",diag:"14.2″",ppi:254,weight:"1.55 kg"},16:{name:"16-inch",w:35.57,d:24.81,h:1.68,baseH:1.18,lidH:.5,lidD:24.05,screenW:34.56,screenH:22.34,chin:1.3,topBezel:.41,notchW:3.2,notchH:.87,padW:16,padD:9.9,padFront:.9,padGap:.55,r:1.15,bevel:.14,px:"3456 × 2234",diag:"16.2″",ppi:254,weight:"2.14 kg"}},Bp={black:{label:"Space Black",body:2829105,rough:.52,pad:2829106,edge:3816003,etch:"#5c5c60"},silver:{label:"Silver",body:12369605,rough:.34,pad:11974847,edge:14474979,etch:"#8b8d92"}},Ka=1.9,ja=.28,Nr=1.9,aM=1.9,Sh=.13,oM=.1,Ec="#e4e4e7";function Ur(n,e,t){t=Math.min(t,n/2,e/2);let i=-n/2,s=-e/2,r=new Ri;return r.moveTo(i+t,s),r.lineTo(i+n-t,s),r.absarc(i+n-t,s+t,t,-Math.PI/2,0,false),r.lineTo(i+n,s+e-t),r.absarc(i+n-t,s+e-t,t,0,Math.PI/2,false),r.lineTo(i+t,s+e),r.absarc(i+t,s+e-t,t,Math.PI/2,Math.PI,false),r.lineTo(i,s+t),r.absarc(i+t,s+t,t,Math.PI,Math.PI*1.5,false),r}function Ip(n,e,t,i=0,s=0){t=Math.min(t,n/2,e/2);let r=i-n/2,a=s-e/2,o=new Fs;return o.moveTo(r+t,a),o.lineTo(r+n-t,a),o.absarc(r+n-t,a+t,t,-Math.PI/2,0,false),o.lineTo(r+n,a+e-t),o.absarc(r+n-t,a+e-t,t,0,Math.PI/2,false),o.lineTo(r+t,a+e),o.absarc(r+t,a+e-t,t,Math.PI/2,Math.PI,false),o.lineTo(r,a+t),o.absarc(r+t,a+t,t,Math.PI,Math.PI*1.5,false),o.closePath(),o}function Dr(n,e,t,i,s=.1,r=4,a=30){let o=Math.max(.002,t-s*2),l=new ds(Ur(n,e,i),{depth:o,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:r,curveSegments:a,steps:1});return l.rotateX(-Math.PI/2),l.translate(0,-o/2,0),l}function lM(n,e,t,i,s=16,r=128){let a=Ur(n,e,t).getSpacedPoints(r),o=r,l=[0,i,0],c=[];for(let d=1;d<=s;d++){let h=d/s,f=i*(1-h*h);for(let g=0;g<o;g++)l.push(a[g].x*h,f,-a[g].y*h)}for(let d=0;d<o;d++)c.push(0,1+(d+1)%o,1+d);for(let d=1;d<s;d++){let h=1+(d-1)*o,f=1+d*o;for(let g=0;g<o;g++){let v=(g+1)%o;c.push(h+g,h+v,f+g,h+v,f+v,f+g)}}let u=new rn;return u.setAttribute("position",new It(l,3)),u.setIndex(c),u.computeVertexNormals(),u}var bh=(n,e,t,i=26)=>{let s=new Pi(Ur(n,e,t),i);return s.rotateX(-Math.PI/2),s},Ac=(n,e,t,i=26)=>{let s=new Pi(Ur(n,e,t),i);return s.rotateX(Math.PI/2),s},Lp=(n,e,t,i)=>{let s=new Pi(Ur(n,e,t),16);return s.rotateY(i*Math.PI/2),s};var Th=(n,e)=>{let t=new Vt(n,e);return t.rotateX(Math.PI/2),t},Dp=(n,e)=>{let t=new Vt(n,e);return t.rotateX(-Math.PI/2),t},cM=(n,e)=>{let t=new Vt(n,e);return t.rotateX(-Math.PI/2),t.rotateY(Math.PI),t},Fr=(n,e)=>{let t=document.createElement("canvas");return t.width=Math.max(2,Math.round(n)),t.height=Math.max(2,Math.round(e)),t.getContext("2d")};function Or(n,{srgb:e=true,aniso:t=8}={}){let i=new Zn(n);return e&&(i.colorSpace=Dt),i.anisotropy=t,i.needsUpdate=true,i}function ki(n,e,t,i,s,r){if(r=Math.min(r,i/2,s/2),n.beginPath(),n.roundRect){n.roundRect(e,t,i,s,r);return}n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}var Ss=(n,e=500)=>`${e} ${n}px "SF Pro Display","SF Pro Text",-apple-system,"Helvetica Neue",Helvetica,Arial,sans-serif`,uM="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z";function hM(n,e,t,i,s){let r=i/1e3;n.save(),n.translate(e-814*r/2,t-i/2),n.scale(r,r),n.fillStyle=s,n.fill(new Path2D(uM)),n.restore()}function zp(){let t=Fr(1024,512),i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#1b1e24"),i.addColorStop(.17,"#2b2f37"),i.addColorStop(.31,"#59606d"),i.addColorStop(.46,"#3b404a"),i.addColorStop(.5,"#23262c"),i.addColorStop(.58,"#101115"),i.addColorStop(1,"#08080a"),t.fillStyle=i,t.fillRect(0,0,1024,512);let s=(a,o,l,c,u,d)=>{t.save(),t.filter=`blur(${d}px)`,t.fillStyle=`rgb(${u},${u},${u})`,ki(t,a-l/2,o-c/2,l,c,c*.35),t.fill(),t.restore()};s(1024*.2,512*.27,1024*.22,512*.17,255,22),s(1024*.66,512*.3,1024*.17,512*.13,205,20),s(1024*.92,512*.36,1024*.1,512*.09,165,16),s(1024*.45,512*.505,1024*.6,512*.035,150,10);let r=Or(t.canvas);return r.mapping=Gs,r}function dM(n,e,t,i){let r=Fr(e*260,t*260),a=r.canvas.width,o=r.canvas.height,l=o*.075;return r.textAlign="center",r.textBaseline="middle",r.font=Ss(o*.46,500),r.fillStyle=i,"letterSpacing"in r&&(r.letterSpacing=`${l}px`),r.fillText(n,a/2+l/2,o*.5),Or(r.canvas)}function fM(n=512){let e=Fr(n,n);return hM(e,n/2,n/2,n*.94,"#ffffff"),Or(e.canvas)}function Np(n,e){let r=Fr(n*230,e*230),a=r.canvas.width,o=r.canvas.height;r.fillStyle="#000",r.fillRect(0,0,a,o),r.save(),ki(r,.5,.5,a-1,o-1,.26*230),r.clip(),r.fillStyle="#fff";let l=23.23*.866,c=Math.floor((a-6.44*2)/23.23),u=Math.floor((o-6.44*2)/l),d=(a-c*23.23)/2+23.23/2,h=(o-u*l)/2+l/2;for(let f=0;f<=u;f++){let g=h+f*l;if(!(g<6.44||g>o-6.44))for(let v=0;v<=c;v++){let p=d+v*23.23+f%2*23.23*.5;p<6.44||p>a-6.44||(r.beginPath(),r.arc(p,g,6.44,0,Math.PI*2),r.fill())}}return r.restore(),Or(r.canvas,{srgb:false,aniso:16})}var wc=null;function pM(){if(wc)return wc;let n=256,e=Fr(n,n),t=n/2,i=(o,l)=>{e.fillStyle=l,e.beginPath(),e.arc(t,t,o,0,7),e.fill()},s=e.createRadialGradient(t,t,n*.22,t,t,n*.5);s.addColorStop(0,"rgba(20,22,28,0.95)"),s.addColorStop(1,"rgba(20,22,28,0)"),i(n*.5,s),i(n*.34,"#0b0d12"),e.strokeStyle="rgba(125,138,160,0.28)",e.lineWidth=n*.013,e.beginPath(),e.arc(t,t,n*.332,0,7),e.stroke(),s=e.createRadialGradient(t-n*.07,t-n*.07,n*.02,t,t,n*.27),s.addColorStop(0,"#22314a"),s.addColorStop(.55,"#0a1119"),s.addColorStop(1,"#05070b"),i(n*.27,s),i(n*.125,"#020305");let r=t-n*.1,a=t-n*.115;return s=e.createRadialGradient(r,a,0,r,a,n*.1),s.addColorStop(0,"rgba(195,220,255,0.55)"),s.addColorStop(1,"rgba(195,220,255,0)"),e.fillStyle=s,e.beginPath(),e.arc(r,a,n*.1,0,7),e.fill(),wc=Or(e.canvas,{aniso:16}),wc}function Up(n,e,t,i,s){n.save(),n.translate(t,i),n.strokeStyle=Ec,n.fillStyle=Ec,n.lineWidth=Math.max(1.1,s*.085),n.lineCap="round",n.lineJoin="round";let r=()=>{n.beginPath(),n.moveTo(-s*.42,-s*.13),n.lineTo(-s*.22,-s*.13),n.lineTo(-s*.02,-s*.34),n.lineTo(-s*.02,s*.34),n.lineTo(-s*.22,s*.13),n.lineTo(-s*.42,s*.13),n.closePath(),n.fill()};switch(e){case"bright-lo":case"bright-hi":{let a=e==="bright-hi";n.beginPath(),n.arc(0,0,s*(a?.21:.16),0,7),n.fill();let o=a?.31:.26,l=a?.2:.13;for(let c=0;c<8;c++){let u=c*Math.PI/4;n.beginPath(),n.moveTo(Math.cos(u)*s*o,Math.sin(u)*s*o),n.lineTo(Math.cos(u)*s*(o+l),Math.sin(u)*s*(o+l)),n.stroke()}break}case"mission":{n.lineWidth=s*.075,ki(n,-s*.44,-s*.32,s*.88,s*.64,s*.1),n.stroke(),ki(n,-s*.3,-s*.18,s*.24,s*.16,s*.04),n.fill(),ki(n,s*.06,-s*.18,s*.24,s*.16,s*.04),n.fill(),ki(n,-s*.12,s*.04,s*.24,s*.16,s*.04),n.fill();break}case"search":{n.lineWidth=s*.1,n.beginPath(),n.arc(-s*.06,-s*.06,s*.28,0,7),n.stroke(),n.beginPath(),n.moveTo(s*.15,s*.15),n.lineTo(s*.4,s*.4),n.stroke();break}case"mic":{ki(n,-s*.13,-s*.44,s*.26,s*.5,s*.13),n.fill(),n.lineWidth=s*.085,n.beginPath(),n.arc(0,-s*.06,s*.28,0,Math.PI),n.stroke(),n.beginPath(),n.moveTo(0,s*.22),n.lineTo(0,s*.42),n.stroke();break}case"moon":{let a=s*.42;n.beginPath(),n.arc(0,0,a,Math.PI*.32,Math.PI*1.68,false),n.quadraticCurveTo(a*.3,0,Math.cos(Math.PI*.32)*a,Math.sin(Math.PI*.32)*a),n.closePath(),n.fill();break}case"prev":case"next":{let a=e==="next"?1:-1;for(let o=0;o<2;o++){let l=(-.42+o*.42)*s*a;n.beginPath(),n.moveTo(l,-s*.32),n.lineTo(l+.4*s*a,0),n.lineTo(l,s*.32),n.closePath(),n.fill()}break}case"play":{n.beginPath(),n.moveTo(-s*.44,-s*.32),n.lineTo(-s*.06,0),n.lineTo(-s*.44,s*.32),n.closePath(),n.fill(),ki(n,s*.1,-s*.32,s*.12,s*.64,s*.05),n.fill(),ki(n,s*.32,-s*.32,s*.12,s*.64,s*.05),n.fill();break}case"mute":{r(),n.lineWidth=s*.09,n.beginPath(),n.moveTo(s*.14,-s*.18),n.lineTo(s*.44,s*.18),n.stroke(),n.beginPath(),n.moveTo(s*.44,-s*.18),n.lineTo(s*.14,s*.18),n.stroke();break}case"vol-":case"vol+":{r(),n.lineWidth=s*.085;let a=e==="vol+"?3:1;for(let o=1;o<=a;o++)n.beginPath(),n.arc(-s*.02,0,s*(.1+o*.13),-Math.PI*.36,Math.PI*.36),n.stroke();break}case"touchid":{n.lineWidth=s*.085,ki(n,-s*.4,-s*.4,s*.8,s*.8,s*.24),n.stroke(),n.lineWidth=s*.075;for(let a=1;a<=3;a++)n.beginPath(),n.arc(0,s*.1,s*a*.11,Math.PI*1.12,Math.PI*1.88),n.stroke();break}case"globe":{n.lineWidth=s*.075,n.beginPath(),n.arc(0,0,s*.38,0,7),n.stroke(),n.beginPath(),n.ellipse(0,0,s*.17,s*.38,0,0,7),n.stroke(),n.beginPath(),n.moveTo(-s*.36,-s*.13),n.lineTo(s*.36,-s*.13),n.stroke(),n.beginPath(),n.moveTo(-s*.36,s*.13),n.lineTo(s*.36,s*.13),n.stroke();break}}n.restore()}var Ct=(n,e=1)=>({t:"letter",label:n,u:e}),qt=(n,e,t=1)=>({t:"dual",top:n,bot:e,u:t}),Fp=(n,e=1,t="c")=>({t:"word",word:n,u:e,al:t}),mi=(n,e,t,i,s=null)=>({t:"mod",sym:n,word:e,u:t,al:i,icon:s}),Cc=(n,e=1)=>({t:"glyph",glyph:n,u:e}),Qn=(n,e,t=.975)=>({t:"fn",icon:n,fn:e,u:t}),mM=[{h:aM,keys:[Fp("esc",1.45,"l"),Qn("bright-lo","F1"),Qn("bright-hi","F2"),Qn("mission","F3"),Qn("search","F4"),Qn("mic","F5"),Qn("moon","F6"),Qn("prev","F7"),Qn("play","F8"),Qn("next","F9"),Qn("mute","F10"),Qn("vol-","F11"),Qn("vol+","F12"),{t:"touchid",u:1.35}]},{h:Nr,keys:[qt("~","`"),qt("!","1"),qt("@","2"),qt("#","3"),qt("$","4"),qt("%","5"),qt("^","6"),qt("&","7"),qt("*","8"),qt("(","9"),qt(")","0"),qt("_","-"),qt("+","="),Fp("delete",1.5,"r")]},{h:Nr,keys:[mi("⇥","tab",1.5,"l"),Ct("Q"),Ct("W"),Ct("E"),Ct("R"),Ct("T"),Ct("Y"),Ct("U"),Ct("I"),Ct("O"),Ct("P"),qt("{","["),qt("}","]"),qt("|","\\")]},{h:Nr,keys:[mi("⇪","caps lock",1.75,"l"),Ct("A"),Ct("S"),Ct("D"),Ct("F"),Ct("G"),Ct("H"),Ct("J"),Ct("K"),Ct("L"),qt(":",";"),qt('"',"'"),mi("↩","return",1.75,"r")]},{h:Nr,keys:[mi("⇧","shift",2.25,"l"),Ct("Z"),Ct("X"),Ct("C"),Ct("V"),Ct("B"),Ct("N"),Ct("M"),qt("<",","),qt(">","."),qt("?","/"),mi("⇧","shift",2.25,"r")]},{h:Nr,keys:[mi(null,"fn",1,"l","globe"),mi("^","control",1,"l"),mi("⌥","option",1,"l"),mi("⌘","command",1.25,"l"),{t:"blank",u:5},mi("⌘","command",1.25,"r"),mi("⌥","option",1,"r"),Cc("◀"),{t:"arrows",u:1},Cc("▶")]}],Ah=new Map;function gM(n,e,t){let i=JSON.stringify([n.t,n.label,n.top,n.bot,n.word,n.sym,n.icon,n.fn,n.glyph,n.al,e.toFixed(2),t.toFixed(2)]);if(Ah.has(i))return Ah.get(i);let s=96,r=Fr(e*s,t*s),a=r.canvas.width,o=r.canvas.height;r.fillStyle=Ec,r.strokeStyle=Ec,r.textBaseline="middle";let l=a*.1+3,c=a-a*.1-3;switch(n.t){case"letter":r.textAlign="center",r.font=Ss(o*.3,500),r.fillText(n.label,a/2,o*.53);break;case"dual":r.textAlign="center",r.font=Ss(o*.235,500),r.fillText(n.top,a/2,o*.335),r.fillText(n.bot,a/2,o*.695);break;case"word":r.font=Ss(o*(n.word.length>4?.185:.205),500),n.al==="l"?(r.textAlign="left",r.fillText(n.word,l,o*.72)):n.al==="r"?(r.textAlign="right",r.fillText(n.word,c,o*.72)):(r.textAlign="center",r.fillText(n.word,a/2,o*.52));break;case"mod":{let d=n.al==="l";r.textAlign=d?"left":"right";let h=d?l:c;n.icon?Up(r,n.icon,d?l+o*.11:c-o*.11,o*.36,o*.24):n.sym&&(r.font=Ss(o*.225,400),r.fillText(n.sym,h,o*.36)),r.font=Ss(o*(n.word.length>6?.155:.18),500),r.fillText(n.word,h,o*.73);break}case"glyph":r.textAlign="center",r.font=Ss(o*.26,400),r.fillText(n.glyph,a/2,o*.55);break;case"fn":r.textAlign="center",r.font=Ss(o*.155,500),r.fillText(n.fn,a/2,o*.235),Up(r,n.icon,a/2,o*.615,o*.3);break;case"touchid":r.strokeStyle="rgba(255,255,255,0.16)",r.lineWidth=Math.max(1,o*.018),r.beginPath(),r.arc(a/2,o*.52,o*.24,0,Math.PI*2),r.stroke();break;default:break}let u=Or(r.canvas,{aniso:16});return Ah.set(i,u),u}var wh={screenTex:null,logoTex:null};function kp(n,e){let t=new Ft,i={},s=ae=>new an({color:ae,metalness:.58,roughness:e.rough,envMapIntensity:1.15,clearcoat:.12,clearcoatRoughness:.45,reflectivity:.6});i.body=s(e.body),i.edge=new an({color:e.edge,metalness:.9,roughness:.2,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.05});let r=[i.body,i.edge];i.dark=new gt({color:789518,metalness:.35,roughness:.62}),i.void=new gt({color:328966,metalness:.2,roughness:.85}),i.bezel=new On({color:460553,toneMapped:false}),i.key=new an({color:855312,metalness:.02,roughness:.7,clearcoat:.06,clearcoatRoughness:.6,envMapIntensity:.5}),i.pad=new an({color:e.pad,metalness:.35,roughness:.15,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.35,reflectivity:.6}),i.rubber=new gt({color:1315862,metalness:0,roughness:.92}),i.trim=new an({color:1250070,metalness:.3,roughness:.62,envMapIntensity:.55,clearcoat:.35,clearcoatRoughness:.4});let a=n.baseH,o=6*Nr,l=n.d/2-n.padFront-n.padD/2,c=14.5*Ka+.55,u=o+.45,d=l-n.padD/2-n.padGap-u/2,h=d-o/2,f=n.padW+.09,g=n.padD+.09,v=a-oM,p=Ur(n.w,n.d,n.r);p.holes.push(Ip(c,u,.34,0,-d)),p.holes.push(Ip(f,g,.58,0,-l));let m=n.baseH-n.bevel*2,_=new ds(p,{depth:m,bevelEnabled:true,bevelSize:n.bevel,bevelThickness:n.bevel,bevelSegments:4,curveSegments:30,steps:1});_.rotateX(-Math.PI/2),_.translate(0,-m/2,0);let T=new De(_,r);T.position.y=n.baseH/2,T.castShadow=true,T.receiveShadow=true,t.add(T);let y=new De(bh(c+.25,u+.25,.4),i.dark);y.position.set(0,v,d),y.receiveShadow=true,t.add(y);let w=new De(bh(f+.25,g+.25,.6),i.void);w.position.set(0,a-.13,l),t.add(w);for(let[ae,j,Q,me]of[[c+.25,u+.25,.4,d],[f+.25,g+.25,.6,l]]){let Te=new De(Ac(ae,j,Q),i.body);Te.position.set(0,n.bevel+.02,me),t.add(Te)}let M=.3,x=-.01,S=new De(Dr(n.w-.03,n.d-.03,M,n.r-.015,.075,4,30),r);S.position.y=x+M/2,S.castShadow=true,t.add(S);let P=new De(lM(n.w-.21,n.d-.21,n.r-.1,-.055),new an({color:e.body,metalness:.58,roughness:e.rough+.04,envMapIntensity:.7,side:$t}));P.position.y=x-.004,t.add(P);let E=Dr(1.25,1.25,.16,.625,.055,4,36);for(let ae of[-1,1])for(let j of[-1,1]){let Q=new De(E.clone(),i.rubber);Q.position.set(ae*(n.w/2-2.2),x-.08,j*(n.d/2-1.7)),t.add(Q)}let L=new Map,O=(ae,j)=>{let Q=ae.toFixed(3)+"x"+j.toFixed(3);return L.has(Q)||L.set(Q,Dr(ae,j,Sh,.16,.035,3,12)),L.get(Q)},I=(ae,j,Q,me,Te)=>{let N=new De(O(me,Te),i.key);if(N.position.set(j,v+.008+Sh/2,Q),t.add(N),ae.t==="blank")return;let ee=new De(Dp(me,Te),new gt({map:gM(ae,me,Te),transparent:true,roughness:.85,metalness:0,depthWrite:false,opacity:.95}));ee.position.set(j,v+.008+Sh+.004,Q),t.add(ee)},F=h;for(let ae of mM){let j=ae.h-ja,Q=F+ae.h/2,me=-(14.5*Ka)/2;for(let Te of ae.keys){let N=Te.u*Ka-ja,ee=me+Te.u*Ka/2;if(Te.t==="arrows"){let ce=(j-ja)/2;I(Cc("▲"),ee,Q-(ce+ja)/2,N,ce),I(Cc("▼"),ee,Q+(ce+ja)/2,N,ce)}else I(Te,ee,Q,N,j);me+=Te.u*Ka}F+=ae.h}let B=new De(bh(n.padW,n.padD,.55),i.pad);B.position.set(0,a-.012,l),t.add(B);let W=1.18,R=u-.5,H=c/2+(n.w/2-n.bevel-c/2)/2,k=Np(W,R),D=new gt({color:526346,alphaMap:k,transparent:true,roughness:.95,metalness:0,envMapIntensity:.25,depthWrite:false});for(let ae of[-1,1]){let j=new De(Dp(W,R),D);j.position.set(ae*H,a+.004,d),t.add(j)}let q=new gt({color:0,metalness:0,roughness:1,envMapIntensity:0}),J=new gt({color:e.body,metalness:.25,roughness:.3,envMapIntensity:1.8}),te=a*.5,U=(ae,j,Q,me,Te)=>{let N=new De(Lp(Q+.09,me+.09,Te+.045,ae),J);N.position.set(ae*(n.w/2+.004),te,j),t.add(N);let ee=new De(Lp(Q,me,Te,ae),q);ee.position.set(ae*(n.w/2+.008),te,j),t.add(ee)},K=n.w/31.26;U(-1,-6.6*K,.92,.34,.16),U(-1,-4.3*K,.94,.3,.14),U(-1,-2.1*K,.94,.3,.14),U(-1,3.9*K,.44,.44,.22),U(1,-5.9*K,2.7,.3,.13),U(1,-3.1*K,1.62,.5,.16),U(1,-.6*K,.94,.3,.14);let ue=.53,_e=.623,se=new ma(ue,ue,n.w*.235,48,1,true,Math.PI-_e,_e*2);se.rotateZ(Math.PI/2);let de=new De(se,new an({color:e.edge,metalness:.9,roughness:.24,envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.06,side:Lt}));de.position.set(0,a-.47,n.d/2-.1+ue),t.add(de);let we=n.d/2-n.lidD,he=new Ft;he.position.set(0,a,we),t.add(he);let Le=n.bevel*.55,He=new De(Dr(n.w,n.lidD,n.lidH,n.r,Le,4,30),r);He.position.set(0,n.lidH/2,n.lidD/2),He.castShadow=true,He.receiveShadow=true,he.add(He);let ne=new De(Ac(n.w-.22,n.lidD-.22,n.r-.11),i.bezel);ne.position.set(0,-.008,n.lidD/2),he.add(ne);let oe=n.chin+n.screenH/2;i.screen=new On({color:394759,toneMapped:false}),i.screenOff=new an({color:526604,metalness:.2,roughness:.09,clearcoat:1,envMapIntensity:1.4});let re=new De(Th(n.screenW,n.screenH),i.screen);re.position.set(0,-.022,oe),he.add(re),i._screenMesh=re;let ve=new De(Ac(n.w-.22,n.lidD-.22,n.r-.11),new an({color:16777215,metalness:0,roughness:.045,transparent:true,opacity:.055,envMapIntensity:1.9,depthWrite:false}));ve.position.set(0,-.052,n.lidD/2),he.add(ve);let pe=n.topBezel*.88,Be=n.notchH+pe,Ee=new De(Ac(n.notchW,Be,.16),i.bezel);Ee.position.set(0,-.034,n.chin+n.screenH-n.notchH/2+pe/2),he.add(Ee);let We=new De(Th(.52,.52),new On({map:pM(),transparent:true,depthWrite:false,toneMapped:false}));We.position.set(0,-.042,n.chin+n.screenH-n.notchH*.5),he.add(We);let Ye=n.w*.09,$e=Ye*.19,z=new De(Th(Ye,$e),new On({map:dM("MacBook Pro",Ye,$e,e.etch),transparent:true,depthWrite:false,toneMapped:false}));z.position.set(0,-.03,n.chin*.5),he.add(z),wh.logoTex||(wh.logoTex=fM());let bt=n.w*.108,Ke=new De(cM(bt*.814,bt),new an({map:wh.logoTex,transparent:true,depthWrite:false,color:789519,metalness:1,roughness:.05,envMapIntensity:.85,clearcoat:1,clearcoatRoughness:.02}));Ke.position.set(0,n.lidH+.004,n.lidD/2),he.add(Ke);let ft=new zs(10339583,55,34,2);ft.position.set(0,-3.2,oe),he.add(ft),i._spill=ft;let ge=we+n.d/2,yt=(we-n.d/2)/2+.03,ze=n.w-2*n.r,Ve=3.2,C=a+n.lidH/2,b=new De(Dr(ze-Ve*2,ge,n.lidH,.16,.05,3,16),i.trim);b.position.set(0,C,yt),b.castShadow=true,t.add(b);for(let ae of[-1,1]){let j=new De(Dr(Ve,ge,n.lidH,.2,.06,3,16),r);j.position.set(ae*(ze-Ve)/2,C,yt),j.castShadow=true,t.add(j)}let X=5.4,le=.19,ie=Np(X,le),ye=new gt({color:0,alphaMap:ie,transparent:true,roughness:1,metalness:0,envMapIntensity:0,depthWrite:false});for(let ae of[-1,1]){let j=new De(new Vt(X,le).rotateY(Math.PI),ye);j.position.set(ae*7.7,C,yt-ge/2-.004),t.add(j)}return t.userData={mats:i,lid:he,sp:n},t}var xM=n=>Math.max(0,Math.min(1,n)),Eh=(n,e,t)=>n+(e-n)*t;var Gt=Op[14],IT=Gt.d/2-Gt.lidD,Qa=Gt.screenW/Gt.screenH,Hp=Gt.notchH/Gt.screenW,Vp=(n,e,t)=>{let i=n/Gt.screenW,s=.52*i*(1-t),r=Gt.notchW*i/2,a=Gt.notchH*i*(1-t),o=Math.min(.17*i,a/2.01),l=Math.min(.1*i,a/2.01),c=n/2;return t>=1?"none":`path("M0 ${s}Q0 0 ${s} 0H${c-r-l}Q${c-r} 0 ${c-r} ${l}V${a-o}Q${c-r} ${a} ${c-r+o} ${a}H${c+r-o}Q${c+r} ${a} ${c+r} ${a-o}V${l}Q${c+r} 0 ${c+r+l} 0H${n-s}Q${n} 0 ${n} ${s}V${e}H0Z")`};function Gp(n){let e=new Bi({canvas:n,antialias:true,alpha:true});e.toneMapping=Ra,e.toneMappingExposure=1.25,e.shadowMap.enabled=true,e.shadowMap.type=El;let t=new Fn,i=new Kn(e),s=zp();t.environment=i.fromEquirectangular(s).texture,s.dispose(),i.dispose();let r=(I,F,B,W,R)=>{let H=new Jn(I,F);return H.position.set(B,W,R),t.add(H),H},a=r(16777215,3,16,30,18);r(12571903,.95,-30,3.5,8),r(16777215,.55,30,3,-3),r(16777215,2,-6,9,-26),r(16777215,.42,6,6,30),a.castShadow=true,a.shadow.mapSize.set(xn(1024),xn(1024)),Object.assign(a.shadow.camera,{near:1,far:140,left:-32,right:32,top:32,bottom:-32}),a.shadow.bias=-6e-4,a.shadow.normalBias=.02;let o=kp(Gt,{...Bp.black,etch:"#b4b4ba"}),{lid:l,mats:c}=o.userData;t.add(o);let u=c._spill;u.color.set(16767416);let d=new Nt(28,1,3,400),h=new G,f=new En,g=new En,v=new St,p=1,m=1,_=[1,1],T=(I,F,B=new G(0,1,0))=>new En().setFromRotationMatrix(v.lookAt(I,F,B)),y=-.022,w=Gt.screenW/2,M=Gt.chin,x=Gt.chin+Gt.screenH,S=()=>{let I=[];for(let F of[-1,1]){for(let B of[-.2,Gt.baseH])for(let W of[-1,1])I.push(new G(F*Gt.w/2,B,W*Gt.d/2));for(let B of[0,Gt.lidD])I.push(l.localToWorld(new G(F*Gt.w/2,0,B)),l.localToWorld(new G(F*Gt.w/2,Gt.lidH,B)))}return I},P=new G,E=new G,L=new G;function O(I,F,B){P.set(Math.sin(I)*Math.cos(F),Math.sin(F),Math.cos(I)*Math.cos(F)),E.set(Math.cos(I),0,-Math.sin(I)),L.crossVectors(P,E);let W=Math.tan(d.fov*Math.PI/360),R=W*d.aspect*(1-B),H=W*(1-B),k=S().map(U=>[U.dot(E),U.dot(L),U.dot(P)]),D=40,q=0,J=0;for(let U=0;U<14;U++){let K=-1e9,ue=1e9,_e=-1e9,se=1e9;for(let[de,we,he]of k)K=Math.max(K,(de-q)/(D-he)),ue=Math.min(ue,(de-q)/(D-he)),_e=Math.max(_e,(we-J)/(D-he)),se=Math.min(se,(we-J)/(D-he));q+=(K+ue)/2*D,J+=(_e+se)/2*D,D*=Eh(1,Math.max((K-ue)/2/R,(_e-se)/2/H),.85)}let te=E.clone().multiplyScalar(q).addScaledVector(L,J);return{alvo:te,p:te.clone().addScaledVector(P,D)}}return{larga:()=>Qi(e,n),mede(I,F,B,W){p=I,m=F,_=[B,W],e.setPixelRatio(di(1.75)),e.setSize(I,F,false),d.aspect=I/F,d.updateProjectionMatrix()},pinta({a:I,c:F,z:B}){l.rotation.x=-I*1.885,u.intensity=xM((I-.45)*2)*40,o.updateMatrixWorld(true);let W=Math.tan(d.fov*Math.PI/360),R=O(Eh(-.62,-.14,F),Eh(.62,.2,F),p<m?.1:.26),H=l.localToWorld(new G(0,y,(M+x)/2)),k=new G(0,-1,0).transformDirection(l.matrixWorld),D=new G(0,0,1).transformDirection(l.matrixWorld),q=Gt.screenH*m/_[1],J=H.clone().addScaledVector(k,q/2/W);return f.copy(T(R.p,R.alvo)),g.copy(T(J,H,D)),d.position.lerpVectors(R.p,J,B),d.quaternion.slerpQuaternions(f,g,B),d.updateMatrixWorld(),e.render(t,d),[[-w,x],[w,x],[w,M],[-w,M]].map(([te,U])=>(h.set(te,y,U),l.localToWorld(h).project(d),[(h.x+1)/2*p,(1-h.y)/2*m]))}}}var Wp=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Rc(n,{movel:e,aoPronto:t}){let i=document.createElement("canvas"),s=i.getContext("2d"),r=new Map,a=Array(104),o={pronta:false,t:0},l=null,c=1,u=1,d=false,h="",f=null,g=-1,v=-1,p=false;n.prepend(i);let m=M=>l?.contentWindow?.postMessage({arena:1,...M},"*"),_=M=>`img/arena/${e?"m":"d"}${String(M).padStart(3,"0")}.webp`,T=M=>{let x=r.get(M);r.delete(M),x?.close?.()},y=async M=>{if(r.has(M))return;r.set(M,null);let x=null;try{a[M]instanceof Blob?x=await createImageBitmap(a[M]):(x=new Image,x.src=_(M),await x.decode())}catch{x=null}if(!r.has(M)){x?.close?.();return}if(!x){r.delete(M);return}r.set(M,x),h=""},w=M=>{if(M===v)return;v=M;let x=S=>S>=M-2&&S<=M+(e?7:12)||S%26===0;for(let S of[...r.keys()])x(S)||T(S);for(let S=Math.max(0,M-2);S<104;S++)x(S)&&y(S)};return o.sequencia=async()=>{if(!(d||location.protocol==="file:")){d=true;for(let M=0;M<104;M+=4)await Promise.all([0,1,2,3].map(async x=>{let S=M+x;if(!(S>=104||a[S]))try{let P=await fetch(_(S));P.ok&&(a[S]=await P.blob())}catch{}}))}},o.cena=()=>{l||e||p||(l=document.createElement("iframe"),l.title="GRIDX Arena en 3D",l.tabIndex=-1,l.src="arena/index.html?film",l.style.opacity=0,n.insertBefore(l,i.nextSibling))},addEventListener("message",M=>{!l||M.source!==l.contentWindow||(M.data==="arena:pronta"&&(o.pronta=true,g=-1,t?.()),M.data==="arena:semgl"&&(p=true,o.larga()))}),o.mede=(M,x)=>{c=M,u=x;let S=Math.min(1.5,devicePixelRatio||1);i.width=c*S,i.height=u*S,h=""},o.pinta=M=>{if(o.t=M,l&&(l.style.opacity=o.pronta?1:0),o.pronta){r.size&&o.limpa(),Math.abs(M-g)>.001&&(g=M,m({t:M}));return}i.width||o.mede(c,u);let x=Wp(M/.3,0,103),S=Math.floor(x),P=S+1;for(w(S);S>0&&!r.get(S);)S--;for(;P<103&&!r.get(P);)P++;let E=r.get(S),L=r.get(P);if(!E)return;let O=L?Wp((x-S)/(P-S)):0,I=S+":"+O.toFixed(2);if(I===h)return;h=I;let F=(B,W)=>{let R=B.naturalWidth||B.width,H=B.naturalHeight||B.height,k=Math.max(i.width/R,i.height/H),D=R*k,q=H*k;s.globalAlpha=W,s.drawImage(B,(i.width-D)/2,(i.height-q)/2,D,q)};F(E,1),O>.02&&F(L,O),s.globalAlpha=1},o.viva=M=>{M!==f&&(f=M,m({ve:M?1:0}))},o.limpa=()=>{for(let M of[...r.keys()])T(M);v=-1,h=""},o.larga=()=>{o.limpa(),l?.remove(),l=null,f=null,o.pronta=false},o.dorme=()=>{o.larga(),i.width=i.height=0},o}var An=n=>document.querySelector(n),zr=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),$a=(n,e,t)=>n+(e-n)*t,Br=n=>(n=zr(n),n*n*n*(n*(n*6-15)+10)),vM="power3.inOut";function Xp(n){let e=null,t=false,i=null,s=null,r,a,o,l,c=matchMedia("(pointer:coarse)").matches,u=31,d=5.4,h=5.4,f=9.4,g=7.7,v=12.6,p=17.5;An("#gx nav svg").innerHTML=An("#let").innerHTML+[".xa",".xb"].map(y=>`<path d="${An(y).getAttribute("d")}"/>`).join("");let m=()=>0;function _(){let y={m:0,a:0,c:0,z:0,y:0,q:0,e:0,t:0,f:0},w=An("#gx"),M=w.querySelector("nav"),x=w.querySelector(".pag"),S=An("#ar3"),P=w.querySelector(".n1"),E=P.querySelector("canvas"),L=Math.max(a,o*Qa),O=L/Qa,I=l?a:a*.94,F=l?12:Math.max(12,I/100),B=(de,we)=>w.style.setProperty(de,we);w.classList.toggle("mb",l),B("--gf",F+"px"),B("--gc",I+"px"),B("--gh",O+"px"),B("--hb",Math.max(0,(O-o)/2)+"px"),B("--gl",l?I*.5+"px":Math.min(I*.22,o*.37)+"px"),w.style.width=L+"px",w.style.height=O+"px",_.f||(_.f=qa(Xa.FACH),w.querySelector(".fo").append(_.f.el)),_.f.enq(L,O,1),s||=Rc(S,{movel:xt,aoPronto:()=>{r=true}}),s.mede(a,o),e?.mede(a,o,L,O);let W=P.offsetTop+P.offsetParent.offsetTop*(P.offsetParent===x?0:1),R=P.offsetHeight,H=P.offsetWidth,k=P.offsetLeft+(P.offsetParent===x?0:P.offsetParent.offsetLeft),D=Math.min(W+(o-O)/2-(o-R)/2-F*2.4,x.scrollHeight-O),q=(o-O)/2,J={x:k+(a-L)/2,y:W-D+q,w:H,h:R},te=P.querySelector("em"),U=w.querySelector(".hx em"),K=w.querySelector(".hx"),ue=gsap.timeline({paused:true,defaults:{ease:vM}}).to(y,{m:1,duration:1.15},0).to(y,{a:1,duration:2.3},.5).to(y,{c:1,duration:2.9,ease:"sine.inOut"},.4).to(y,{z:1,duration:2.2},3.1).to(y,{y:1,duration:2.2,ease:"sine.inOut"},h+.1).to(y,{q:1,duration:.5,ease:"sine.inOut"},g+.02).to(y,{e:1,duration:1.35},8.1).to(y,{t:d,duration:v-9,ease:"sine.inOut"},9).to(y,{t:u,duration:p,ease:"sine.inOut"},v).to(y,{f:1,duration:1.9,ease:"none"},v+p+.7),_e=l?0:206,se=[{l:h,x:l||c?"Touchez ici":"Cliquez ici",p:()=>{let de=U.offsetParent===K?K:w.querySelector(".he");return[K.offsetLeft+(de===K?U.offsetLeft:0)+(a-L)/2+U.offsetWidth/2,K.offsetTop+(de===K?U.offsetTop:0)+q+U.offsetHeight/2,U.offsetWidth,U.offsetHeight]}},{l:g,x:l||c?"Touchez ici":"Cliquez ici",p:()=>[J.x+te.offsetLeft+te.offsetWidth/2,J.y+te.offsetTop+te.offsetHeight/2,te.offsetWidth,te.offsetHeight]},{l:v,x:l||c?"Touchez votre place":"Cliquez sur votre place",p:()=>l?[a*.885,o*.43]:[a*.822,(o-_e)*.685]}];return m=()=>y.t,{id:"c-arena",nome:"GRIDX Arena",dur:v+p+2.8,pontos:se,tl:ue,pinta:(de,we)=>{let he=y.e>=1,Le=y.z>=1;if(An("#mac").style.visibility=Le?"hidden":"inherit",w.style.visibility=he||y.a<.3||!e&&!Le?"hidden":"inherit",Le&&e&&T.tiraMac(),!Le&&e){let Ee=e.pinta(y);Mh(w,L,O,Ee),w.style.filter=y.a<1?`brightness(${Br((y.a-.32)/.5)})`:"none",w.style.clipPath=Vp(L,O,Br((y.z-.72)/.28))}else Le&&(w.style.filter=w.style.clipPath="none",w.style.transform=`translate(${(a-L)/2}px,${q}px)`);x.style.transform=`translate3d(0,${-y.y*D}px,0)`;{let Ee=M.style,We=1-Br((y.z-.72)/.28),Ye=Hp*L*We+Math.max(0,-q)*y.z;Math.abs(Ye-(M.d??-1))>.2&&(M.d=Ye,Ee.paddingTop=Ye+"px",Ee.height=`calc(4.2em + ${Ye}px)`)}if(U.style.transform=`scale(${1+qp(de,h,we)*.085})`,te.style.transform=`scale(${1+qp(de,g,we)*.085})`,S.style.visibility=y.q>0?"inherit":"hidden",y.q>0){S.style.opacity=Br((y.q-.35)/.65);let Ee=y.e;S.style.clipPath=he?"none":`inset(${$a(J.y,0,Ee)}px ${$a(a-J.x-J.w,0,Ee)}px ${$a(o-J.y-J.h,0,Ee)}px ${$a(J.x,0,Ee)}px round ${3*(1-Ee)}px)`,s.pinta(i??y.t)}An("#top").classList.toggle("some",y.z>.35),s.viva(de>7.2&&de<v+p+2);let He=An("#entra").style,ne=Br(y.f),oe=An("#tel1"),re=Math.min(o*.74,a*1.45,l?o-176:o),ve=l?(o-88)/2:o/2,pe=re*.487;He.visibility=y.f>.9?"inherit":"hidden",He.opacity=zr((y.f-.9)*10);let Be=y.t>27.4?2:y.t>20.8?1:0;An("#pas").style.opacity=zr((y.t-d)/1.2)*(1-zr(y.f*3)),[...An("#pas").children].forEach((Ee,We)=>Ee.classList.toggle("ok",We<=Be)),y.f>0&&(S.style.opacity=1-Br(y.f*1.5)*.94),oe.style.visibility=y.f>0?"inherit":"hidden",oe.style.width=pe+"px",oe.style.height=re+"px",oe.style.transform=`translate(${a/2-pe/2}px,${ve-re/2+(1-ne)*o*.95}px)`,oe.firstElementChild.style.transform=`translateY(${-(1-ne)*o*.95}px) scale(${$a(1.18,1,ne)})`,oe.firstElementChild.style.opacity=zr(y.f*5),An("#tfi").style.opacity=zr((y.f-.8)*5)},vivo(de,we,he,Le){if(window.MOTOR&&de<5.8+0&&Le%2&&_.f.pinta(we+2,Le%4>>1),window.MOTOR&&de>5.6&&de<9.4&&Le%2){let He=E.getContext("2d");He.setTransform(900/1080,0,0,900/1080,0,0),NOSI.pinta(He,"nq",(we+5)%NOSI.T)}}}}let T={cap:null,get pronto(){return!!e||t},get semMac(){return t},set semMac(y){t=y},get pontos(){return T.cap.pontos},tempo:(y,w)=>Math.max(.1,w-y),mede(y,w,M){a=y,o=w,l=M,T.cap?.tl.kill(),T.cap=_(),e&&T.medeMac()},medeMac(){let y=Math.max(a,o*Qa);e.mede(a,o,y,y/Qa)},poeMac(){if(e||t)return;let y=document.createElement("canvas");y.id="mac",y.setAttribute("aria-hidden","true"),An("#mac").replaceWith(y),y.addEventListener("webglcontextlost",()=>{y.width&&(t=true,e=null)});try{e=Gp(y),T.medeMac()}catch{e=null,t=true}},tiraMac(){if(!e)return;let y=e,w=document.createElement("canvas");e=null,w.id="mac",w.width=w.height=0,An("#mac").before(w),y.larga()},pede(){s.sequencia(),!(T.f||xt)&&(T.f=1,setTimeout(()=>T.f&&s.cena(),1500))},salta(){return i=T.cap.tl.time()>v?m():null,v+p+.7},solta(){i=null},pinta(y,w,M,x){T.d=false;let S=T.cap;S.tl.time(y),S.pinta(y,w),S.vivo(y,w,M,x)},dorme(y){s?.viva(false),An("#top").classList.remove("some"),y&&!T.d&&(T.d=true,T.f=0,T.tiraMac(),s?.dorme()),y||(T.d=false)},larga(){s?.viva(false),s?.larga()}};return T}var qp=(n,e,t)=>{if(Math.abs(n-e)>.01)return 0;let i=t%1.7/1.7;return i<.62?Math.sin(i/.62*Math.PI)**2:0};var Ch={911:{cap:"c-gal",nome:"The Shape of Speed",heroi:0,lado:0,P:[{k:"g-fa",onde:"En façade",n:"Écran d’angle",m:"1920 × 1320 px",s:"Boucle animée, 23 s",f:"g-fa",tipo:"sitio",de:"FACH9",seg:10,abre:1,alt:"L’animation 911 sur l’écran d’angle de la façade GRIDX"},{k:"g-ex",onde:"En façade",n:"Écran extérieur",m:"1080 × 1920 px",s:"Boucle animée, 23 s",f:"g-ex",tipo:"sitio",de:"EXT9",seg:9,alt:"L’animation 911 sur l’écran vertical extérieur"},{k:"g-mu",onde:"Dans GRIDX",n:"Écrans verticaux",m:"1080 × 1920 px",s:"Quatre boucles animées",f:"g-mu",tipo:"sitio",de:"MURO",seg:10,pan:[.13,.62],alt:"Quatre écrans animés de l’exposition 911 dans la galerie GRIDX"},{k:"g-le",onde:"Dans GRIDX",n:"Écran intérieur",m:"2160 × 1080 px",s:"Boucle animée, 23 s",f:"g-le",tipo:"sitio",de:"LED9",seg:9,abre:1,pan:[.4,.52],alt:"L’animation 911 sur le grand écran intérieur"},{k:"g-an",onde:"Dans GRIDX",n:"Bannières et mobile",m:"1000 × 3000 mm",s:"Toile polyester, 210 g/m²",f:"g-an",tipo:"foto",im:"clara911",y:[.17,.1],alt:"Suspensions de l’exposition 911 sous la verrière de GRIDX"},{k:"g-ga",onde:"Dans GRIDX",n:"Mur imprimé",m:"12,40 × 2,55 m",s:"Vinyle adhésif mat",f:"g-ga",tipo:"foto",im:"mur911",y:[.4,.46],pan:[.2,.82],alt:"Mur imprimé et panneau sur pied de l’exposition 911"},{k:"g-ph",onde:"Sur les réseaux",n:"Publications et reels",m:"1080 × 1920 px",s:"Boucles animées",f:"g-mu",tipo:"palco",q:"tel",seg:9,alt:"Deux téléphones avec les publications animées de l’exposition 911"},{k:"g-co",onde:"Dans les mains",n:"Invitation-billet",m:"210 × 105 mm",s:"Non couché, 350 g/m²",f:"g-co",tipo:"palco",q:"bi9",seg:12,alt:"L’invitation 911 : le recto, le verso, puis la souche qui se détache"},{k:"g-af",onde:"Dans les mains",n:"Affiches",m:"500 × 700 mm",s:"Couché mat, 200 g/m²",f:"g-af",tipo:"plano",im:["pecas/g_ah","aff911"],alt:"Les deux affiches de l’exposition 911"},{k:"g-ac",onde:"Dans les mains",n:"Badges",m:"90 × 135 mm",s:"Carte PVC mate, 0,76 mm",f:"g-ac",tipo:"plano",im:["pecas/g_b_corea","badge911","pecas/g_b_verso"],alt:"Badges de l’exposition, deux rectos et un verso"}]},nosi:{cap:"c-nosi",nome:"NOSI, Sunset Sessions",heroi:10,lado:1,P:[{k:"n-cr",onde:"Dans les mains",n:"Badges et tours de cou",m:"90 × 130 mm",s:"Carte PVC mate",f:"n2",tipo:"palco",q:"cr",seg:10,alt:"Trois badges NOSI suspendus à leur lanyard : VIP, artiste et équipe"},{k:"n-pu",onde:"Dans les mains",n:"Bracelets",m:"250 × 25 mm",s:"Tyvek, 75 g/m²",f:"n-pu",tipo:"palco",q:"pul",seg:8,alt:"Les bracelets VIP et public s’enroulent et tournent"},{k:"n-ti",onde:"Dans les mains",n:"Billet mobile",m:"1080 × 1920 px",s:"Code à scanner",f:"n-ti",tipo:"plano",im:["ticket"],alt:"Billet numérique NOSI"},{k:"n-af",onde:"Dans les mains",n:"Affiches",m:"700 × 500 mm",s:"Couché mat, 200 g/m²",f:"n-af",tipo:"plano",im:["affh","pecas/n_av"],alt:"Les deux affiches NOSI"},{k:"n-ph",onde:"Sur les réseaux",n:"Publications et reels",m:"1080 × 1920 px",s:"Boucles animées",f:"n-ph",tipo:"palco",q:"tel",seg:9,alt:"Deux téléphones avec les publications animées de NOSI"},{k:"n-le",onde:"Dans GRIDX",n:"Écran intérieur",m:"2160 × 1080 px",s:"Boucle animée",f:"n7",tipo:"sitio",de:"LED",seg:10,abre:1,pan:[.4,.52],alt:"L’animation NOSI sur le grand écran intérieur"},{k:"n-an",onde:"Dans GRIDX",n:"Bannières",m:"1000 × 3000 mm",s:"Toile polyester, 210 g/m²",f:"n4",tipo:"foto",im:"galeria",y:[.1,.2],pan:[.25,.62],alt:"Bannières NOSI suspendues dans la galerie GRIDX"},{k:"n-li",onde:"Dans GRIDX",n:"Ascenseurs",m:"1080 × 1920 px",s:"Boucles animées",f:"n7",tipo:"sitio",de:"LIFT",seg:9,pan:[.22,.74],alt:"L’animation NOSI sur les écrans des ascenseurs"},{k:"n-mu",onde:"Dans GRIDX",n:"Mur imprimé",m:"12,40 × 2,55 m",s:"Vinyle adhésif mat",f:"n5",tipo:"foto",im:"mur",y:[.4,.46],pan:[.22,.8],alt:"Mur imprimé NOSI et panneau sur pied"},{k:"n-mx",onde:"Dans GRIDX",n:"Mur des losanges",m:"Deux losanges",s:"Vinyle adhésif mat",f:"n5",tipo:"foto",im:"murx",y:[.3,.4],pan:[.3,.7],alt:"NOSI imprimé dans les deux losanges du mur bleu de GRIDX"},{k:"n-fa",onde:"En façade",n:"Écran d’angle",m:"1920 × 1320 px",s:"Boucle animée",f:"n7",tipo:"sitio",de:"FACH",seg:10,abre:1,alt:"L’animation NOSI sur l’écran d’angle de la façade GRIDX"}]}};var Pn=(n,e,t,i,s,r,a)=>({L:[["Format",n],["Support",e],["Impression",t],["Finition",i],["Tirage proposé",s],["Calcul",r],["Pourquoi",a]],n:"Papier, impression et tirage sont proposés. Rien n’a été produit."}),$n=(n,e,t,i="Format du fichier animé.")=>({L:[["Format",n],["Durée",e+", en boucle, sans son"],["Couleur","RVB"],["Fichier","Une version par format, recomposée"],["Pourquoi",t]],n:i}),Rh="Film PVC polymère mat, 70 µm",Pc="Toile polyester 210 g/m², ignifugée M1",yM={mag:Pn("210 × 280 mm, 20 pages","Couché mat, 150 g/m². Couverture 250 g/m²","Offset, quadri recto verso","Piqué à cheval, deux agrafes. Couverture pelliculée mate","3 000 exemplaires","22 enseignes × 100, plus 800 pour l’accueil et l’hôtel (hypothèse)","L’offset garde la finesse des photos et la même couleur du premier au dernier exemplaire."),"g-fa":$n("1920 × 1320 px, deux faces","23 s","Se lit depuis la route : peu de mots, gestes lents."),"g-ex":$n("1080 × 1920 px","23 s","Le format vertical suit le visiteur qui marche vers l’entrée."),"g-le":$n("2160 × 1080 px","23 s","Le format large laisse passer la voiture d’un losange à l’autre."),"g-pk":$n("1080 × 1920 px","24,4 s","On arrive en voiture : la coupe d’une 911 accueille celle du visiteur."),"n-pk":$n("1080 × 1920 px","18 s","Le soleil s’ouvre sur la scène : la soirée commence dès le parking."),"n-cl":Pn("Mobile 2800 × 2000 mm et 2 × 1000 × 3000 mm",Pc+". Mobile en carton alvéolaire, 16 mm","Sublimation. Mobile en UV à plat, recto verso","Jonc alu haut et bas, câbles acier au plafond","1 mobile et 2 bannières","Une pièce par point d’accroche sous la verrière","Le soleil flotte entre les deux losanges : c’est l’affiche, en volume."),"g-mu":$n("4 × 1080 × 1920 px","23 s","Quatre écrans lus en marchant : une année par écran, puis les dates."),"g-ph":$n("1080 × 1920 et 1080 × 1080 px","23 s","Le même mouvement que sur la façade, recadré pour le téléphone.","Publications proposées pour le compte de GRIDX."),"g-co":Pn("210 × 105 mm","Non couché blanc, 350 g/m²","Numérique, quadri recto verso, numéro du billet","Souche perforée. En option, logo marqué à l’argent à chaud","350 exemplaires","300 invités au vernissage (hypothèse), plus 50 de réserve","Sous 500 exemplaires, le numérique évite les plaques. Le non couché se sent en main."),"g-af":Pn("500 × 700 et 700 × 500 mm","Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir","80 exemplaires, 40 par format","20 emplacements × 2 formats × 2 poses en 13 semaines (hypothèse)","Le mat évite les reflets, et l’affiche est changée à mi-parcours."),"g-ac":Pn("90 × 135 mm","Carte PVC mate, 0,76 mm. Ruban polyester","Numérique, données variables, recto verso","Coins arrondis, fente oblongue, mousqueton métal","40 exemplaires","25 personnes d’équipe et 10 partenaires (hypothèse), plus 5 de réserve","Chaque nom change : le numérique le permet sans frais de plaque."),"g-an":Pn("2 × 1000 × 3000 mm et mobile 3000 × 2400 mm",Pc+". Mobile en carton alvéolaire, 16 mm","Sublimation. Mobile en UV à plat, recto verso","Jonc alu haut et bas, câbles acier au plafond","2 bannières et 1 mobile","Une pièce par point d’accroche sous la verrière","Le textile tombe droit et ne brille pas. Le carton reste léger au-dessus du public."),"g-su":Pn("4 × 1000 × 1700 mm",Pc,"Sublimation, quadri","Jonc alu haut et bas, câbles acier au plafond","4 pièces","Une par année, 1963, 1993 et 2018, plus une pour les dates","La galerie devient une chronologie que l’on traverse en marchant."),"g-ga":Pn("12,40 × 2,55 m et 2,67 × 2,55 m",Rh,"Latex, quadri, en lés de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose pour les 13 semaines","Le film reste stable et la lamination protège du passage. Cotes estimées d’après photo."),"n-fa":$n("1920 × 1320 px, deux faces","18 s","Le soleil tourne l’angle du bâtiment : on le suit depuis la route."),"n-le":$n("2160 × 1080 px","18 s","Le format large donne de la place au coucher du soleil."),"n-mi":$n("4 × 1080 × 1920 px","15,6 s","Le soleil saute d’un écran à l’autre : quatre écrans, un seul mouvement."),"n-li":$n("1080 × 1920 px","18 s","Une boucle courte, le temps d’attendre l’ascenseur."),"n-ph":$n("1080 × 1920 et 1080 × 1350 px","18 s","Le même soleil que sur la façade, recadré pour le téléphone.","Publications proposées pour le compte de GRIDX."),"n-cr":Pn("90 × 130 mm, ruban 900 × 20 mm","Carte PVC mate, 0,76 mm. Ruban polyester satin","Numérique, données variables. Ruban en sublimation","Mousqueton métal et fermoir de sécurité","190 exemplaires, quatre accès","58 VIP, 12 artistes, 60 équipe, 40 invités et 20 de réserve (hypothèse)","La couleur du bandeau dit l’accès de loin, avant le nom."),"n-pu":Pn("250 × 25 mm","Tyvek, 75 g/m²","Numérique, quadri, numérotation continue","Fermeture adhésive inviolable, prédécoupée","3 800 exemplaires, dont 80 VIP","3 600 entrées, dont 58 VIP (hypothèse), plus 5 % de réserve environ","Résiste à l’eau et se détruit si on l’enlève : un bracelet, une personne."),"n-ti":{L:[["Format","1080 × 1920 px"],["Support","Écran de téléphone"],["Couleur","RVB, fond sombre"],["Tirage proposé","Aucun : 3 600 billets numériques"],["Calcul","Un billet par entrée (hypothèse)"],["Pourquoi","Rien à imprimer : le papier reste pour ce que l’on garde."]],n:"Code factice, non valable pour l’accès."},"n-af":Pn("700 × 500 et 500 × 700 mm","Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir","120 exemplaires, 60 par format","30 emplacements × 2 formats, plus une série de réserve (hypothèse)","Court tirage : le numérique évite la gravure des plaques."),"n-an":Pn("950 × 1700 et 1000 × 3000 mm",Pc,"Sublimation, quadri","Jonc alu haut et bas, câbles acier au plafond","3 pièces","Une par visuel, une par point d’accroche","Le textile est léger, tombe droit et ne brille pas sous les projecteurs."),"n-mu":Pn("12,40 × 2,55 m et 2,67 × 2,55 m",Rh,"Latex, quadri, en lés de 1,30 m","Lamination mate, raccords de 10 mm","1 pose par mur","Une seule pose, retirée après la soirée","Le film se pose et se retire sans abîmer le mur. Cotes estimées d’après photo."),"n-mx":Pn("Deux losanges, à la mesure du mur",Rh+", découpé à la forme","Latex, quadri","Lamination mate, pose à sec","1 pose","Un seul mur équipé de cette forme","La forme du X existe déjà sur le mur : l’affiche l’habite.")},Ic=(n,e)=>{let t=yM[e]||{L:[["Format",n.m],["Support",n.s]],n:""};return`<button type="button" class="ma" aria-expanded="false" aria-label="Infos techniques, ${n.n}"><span>Infos techniques</span><i></i></button><div class="fi" inert role="group" aria-label="Infos techniques, ${n.n}"><p class="ft">${n.n}<button type="button" class="fx" aria-label="Fermer"></button></p><dl>${[...n.onde?[["Emplacement",n.onde]]:[],...t.L].map(([i,s])=>`<div><dt>${i}</dt><dd>${s}</dd></div>`).join("")}</dl>${t.n?`<p class="fn">${t.n}</p>`:""}</div>`};var Yp=()=>"data:image/webp;base64,UklGRvrOAABXRUJQVlA4IO7OAAAQ2AOdASo4BFQGPj0ejUUiIaGQ6KygIAPEtLd98Z3bmnAf/APz///+StdAK/bwf9Oc17+1+RjleANheBi6rbmf2AYgB03PsA+wD7jEb83vx5/T/7X/iP71/a/+H89vkH5//Wf7J/g/8l/W//D7E/ivyv9W/s/+O/w39q/7v+7+P3/H8LvpH8//0f8//n/Yv+PfWv7h/Wv79/qf8D+1f3p/cf8F/Vf65/yv8z+3ftD8Xv57/I/uZ/f/+t/wfsF/G/49/av7T/kv8p/ev2k+x/6r/Cfsd+n3j+bR/r/+x/p/YF9mPof+K/u3+O/5391/eH2dv5T+//uv/Rv//8pfqv+C/1H99/eD+9f//8AP5T/R/8t/d/3K/vv///9X3r/uv+N4wn3//ef9L/HfAJ/N/7B/tv7z/mv2h+mT+N/6H+I/x3/0/2v///+/xf/O/7//zv8Z/pP/v/q////8P0L/lX9O/2P94/zX/i/z/////n3af/72/fuD//vdK/Yr//f6v/ZCVucU6DHfyCntMwXQd1pntM9pntM9pntM9pntMwXw/X+B3OOk3afZx3OO58KSJ/IKoY/2EYn83HF/gdz4UkT+QVP/wO5x3gbQBT2mfgwHc47nyZAp7TPcDl/gdzlQkT+QU/BgO5x3PkyBT2me4HL/A7nKpap7TPaht/gdzj1uT+QU9wOX+B3OVS1T2me1Db/A7nHsEJ7TPaaf/gdzju/YRifyDG3+B3OPYIT2k5b0LwM25dfDilQq5c+23eTB5CYjYgNU9KYVS+Q5fH/bPzItiWuTomFaK55+74mW7y7C3mHlt3kwrQL4HD1c+9Puex8DY9/Upem6hUMMmsuaXxNnGMq8h7TPaWo4mWJ/IKezi3AMx5rykbGBq4FWVOIBhVAwKS2xf4yeHgFNnHW/B+o/YRieEkt1bnHc47v2EYn8gxt/gdzjrmT5vmKmEYn8Xi6O8hBYyEM/YRuI2w9pn4MB3OO5yoSJ/IKfgwHc47m3eVx5H+q/8L13MGPtIxvHBBdWChZXxx6+f0v8DucqEifyCn4MB3OO5yoSJ/IKfgwHc47nAj2SJELx9pGN73gAorofWi8ps47v2EYn8gxt/gdzju/YRifyDG3+B3OO79hGJ/JHQf8DucetyfyCnuBy/wO5x63J/IKe4HL/A7nHrcn8gp7gcv8DucqEifyCn4MB3OO5yoSJ/IKfgwHc47nKhIn8gp+DAdzjufCkifyCp/+B3OO58KSJ/IKn/4Hc47nwpIn8gqf/gdzju/YRifyDG3+B3OO79hGJ/IMbf4Hc47v2EYn8gxt/gdzj1uT+QU9wOX+B3OPW5P5BT3A5f4Hc49bk/kFPcDl/gdzlQkT+QU/BgO5pWy/m2vIbVPrTVKBjG8c0JEn027UEyzQzT5jt+dFc+BmiWuUMeWVCcTCtFcnUMPl03vwVVr/tt3krOe0+mGssi6b5MKsi+OBsOpgrN5MJ5cKsMTm09duUyXgaeRMusd0jbD2me0z2me0z2me0z2me0z2me0tWTdAK3kwnTAAeaCRP5BT2me0z2me0z2me0z2me0z2me0z2mfimIZ+wi68PgquO8tLcdzjucdzjucdzjucdzjucdzjucdzjucdzlUtU9pntC1c2Y7nHc47nHc47nHc47nHc47nHc47nHc47nHsEJ7TPaaf/SUecX6+wnqS6P+cuzZmJQWzWRJFZU3rg7x8YlDDK7p+sDd44slRchNSdtnHRihR9OD4fozlvykmSbJYiNaZ7TPaZ7TPaZ7TPaZ7TPxTEM/YRjWM02bl95WC03zqcpiROWDmj+de7gGajphncPVEvwI9iGnCdMaQ553Vxo3YIsZuxzQsFJGXck8Hfu/Fp2zPTAXh4RWkjbDTDQP5Uy+95OdhU2RprEnNE9k+9O9Wf77MHLWbMmiIvzrbD2me0z2me0z2me0z2me4QNnHc47v2A8CE+U8TNt/ZHag3tdkr3HC2P/+NaNyRC1o9J/t0mIwoOqb4sZoj0BUolwIXQkWT5G3A5lUylxMWitqDEpQmhZoyqH1UsGqPrsn8+0CK5wrZsPTtzjucdzjucdzjucdzjucdz5MgU9pnuBy/wX2SmCA7nHc51Gx3OO5x3OO5x3OO5x3OO5x7BCe0z2mn/4Hc47nHc47nHc47nHc47nHc47nHc47nHc+TIFPaZ7gcv8Ducdzjucdzjucdzjucdzjucdzjucdzj2CE9pntLS2eOrjlOAlpQXWrv6tX8xsUK42RLODDEWrIxO8BhDamOZPkhSvRXgjt/AOMrUvH6F8EajqDUeJGH+hMH3TjfUvwMBWe1ogi4psyKjuifRuV8pAkr76ybndhrgdgO5x1pP5Q324JeVHfIBV7Cn0305vbUrBzIcyVXJpDaTD/z257hKzbDBSZrhqxnN4UVMWKMu5R8WhglFMNLeB5ddXanReFWzrBYH2V49tDBke/dmRrTWK0uFIv8Dubaqn+UUqZJdnc5UJEYMgOoNmSVKlZimp3SrIEvmEnrLLPws/oil6UI47+ypHS3JgyfuSqL+R2st/xgHaep4ugJ7TPaZ7UQZn7CMUAovGrHRFn4UuX2aEYgvwDyUKCsQQBM9T3J6eWkqEFEurXmstt3zNPI2abo5q9FePBItqiG6uFQhYg6aQB43OpwTVQm3JJMxWGq8Zeo3EVEuWKLaaToNfs8PB44jbj0Wfv7TOny9obMiV7pntM9qIMz9hGKAUXjVjokcRW3Llzdyma45A/bAuaj64PF8/Cz+feLcU2Tjd9rU04VhiC0t4EjDVyi9/aXqJo/9gSZbu5TZx3OO8DaAKe0z8GAyz8LQTfNa5ElIBimMJdCoV2TyHWrHRItb26+8dxg2IsjNRfCVTW1KKRYYIxBIn8gp7TUMf7CMT+bjiqDZ2/FHYz73AinoH507zLsRm596ci816Sz5nGvelPage79PCwqU8SDOv8N29eZ8b6l460ik/TRJ08RFBcZ1lMcYSA9agrIcaZN7STQczgKyJFLneEr5Ga4WLEjcyV69wXRIYmA1LvA+XNJn7CMUAvGO5x3OVCRQIw2227k8SOE5vgUF7QcycfXY7oPadjucdzj2CE9pntNP/wO5x3OO5x3OO5x3OO5x3OO5x3OO5x3OO58mQKe0z3A5fGm8HIMu18HxuO3/cltUtxrSC8kXvg5c19iF6RZ10lVCByaRNr+Lv///bOOKV9aU36KZDYvyZPdm9eFcVg5BUGEch/Ofc22017kVgCm14pZfNGeGdSsgYebrx/iccEv6eFlr38gFRsQn4PYB07x9h8sl5TZx3OO58mQKe0z3A5WBR0T7MHo3wZcpNd1SUKabt9D9spDtXZoWJyHo21CofnatED2oi3NrKblnpjOjZXw4HmfEHh7CciqewJG+/hXmC7ytQrm2HtM9pntRBmfsIxPQTOKrMmHrGtZkJ1X0XmMLg+BkCRDgBprDSMIblswjFyx+YX7t6qV8sgR5MNLS+DGuItDQynBpo42HtM9pntLsYCGzjvuQ3T1E2SmzGdNKwhKP/y4LhCfYvdM/4CVk9ZHqq2M0E8B8mBxQHAvxwO4an0fLusJm7QwaVmGGmVRP7XiUC1VNuTDL/z6T8cxkKBpwUfoqE/LWTk+bCTtLYj/60ZTSvovKbOO5x1vim9tazXL5Chx2clmsQvJbpoVAbty4u9tTcIsPLEAdZ/wOuaORJnHwovU5ohBzZ/EVdmfEHh8ydEVKiQJQV0NqwBT2me0z1l857TPaZ+C/br4REyaZJqJ8tRKMx/X/2hOgYn0DnGe5HlCWOD9mIuzqQRVrrFjbc51sSAHmgjyYaW8Du4HBZmuFtnLsc7d1aNh7TPaZ7TT/8Ducdz4Ujwgur9lWmyif3o92V+zaeVdE6AkDw0EuX46m+M1XI3sqAVg/A5wr3w2g0/jRnSApYbmCr6YRPRO/uoLaKWHN4dLan1+TRuQefe+jyehZZn4TmpdQWeDLhRs2b0QQYm6M6sTw2hNtA6/rHc47nHc49bk/kFPaht/gdzjucdzjucdzjucdzjucdzjucdzjucd37CMT+QVP/wO5x3OO5x3OO5x3OO5x3OO5x3OO5x3OO58KSJ/IKfgwHc47nHc47nHc47nHc47nHc47nHc47nHc5UJE/kFPcDlWFfl4USi7xq4yZk+0qHK/qmk/NA3mQ6p8S+ShKgL4HTLaUJNotODElI+SrVZfFva+633AmwZ/86h16QXp7PqguXXxkf/722BhQiSh6sJMXH4iBD05lVXER+49z96Oi/cYTyXlIjgBDI39fv40QiIM4ubYOjBJN3BBT2me0z2mfgwHc47nKhHeOlx0N30P9NsEpfXpA2mcpGCrqx7b+QibZkU/Krp6dAU2MtxwekJ8IZNqiE9LOo1r2dfjHOhvoLVkGMr+qb3kZxC7O1BPa3joHxi01iyMFmIuDLdZCNXAyp9GWzGgEl9CPU9C89nwZGAjD1pkNJl4ck/kq5dIEcEPlCTf+Kb1OE4QWdN19pIx/rCDbluaD1mzjucdzjucqEifyCnuByr9H6eOrxlaOES+JQ+0+JGGNCm6u1yF2YLnGkkEO9yrh1ph68vfFnegkXrArkokrpF78TrkVhQTkjQK9UgW6kacj0q8dNpXEJvHZPl2vSEYm4pf7Kifb0BUgyJmQ+cbw8/N+4h9R7vVr/xyAuE2ViaV/VeKJsN2jB6YdNTtbDzOuCAGyjxoXItvHRbpvyFIav2nkBHJ3fl3aRqf4Hc47nHc5UJE/kFPcDmAaO5x3OO5x3Nu+0y8Aps47nHXDeLF/gdzjucd37CMTj6vrcDNuSu/fN7sv8DucdzjucdzjucdzjucdzjucdzjucdzjEGnnBduUy/IcbHcctZSB5TZx3OO5x3OO5x3OO5x3OO5x3OO5x3OO45CKKCntM9qG3+B3OO5x3OO5x3OO5x3OO5x3OO5x3OO5x3gbQBT2mfgv0inxtFOxAAvD6jPiU/ExWsgBhcasVKRb2ubnG+u8j3Sg9g2aUjhtMeII2s3UuCr9wGbj6budKOpAdzjG5imJbdkThRxCj7GX/NRfKVHOUXinWRAZXE/wUoLS6EyGUpFva5uRreTlm/7SX1yk6JSHzXPS2v3ZjfmEJrJ6DHww0vuGs+KiQnrFVTBvWvbdO2pkzwloWeKIp8dyXst/qtHoDIoVvoqJURiVntM/FMQz9hGNYzpiyRrV7MeSNRz56kKeJ/f8mM/yJbFgbg8vrqjQ9rriACTfwUtgDjucZg/jBsRdAGlLIHOeoraU+M5XjVw03sQnu3ssuS1lC6a3V2tdc7bKSAhJr2lrb7zDhjwavM9NTjOgN/8a6QTbzuQWcy6Eiu4BHdIHZQz9hQc5f4Hc5UJEMG7TcdrPsvESMKWwo2C56oA4qZ+uoARcHXY4H2qnJjaZQKInujzFv75qF27MXMGIJ4t8lgwAzZ+eoWZvk7IAInTtbWf2+hEw2WveR44PjEmhCY1MEcsd7adDMfHQ3PIIB0g4Fn2YasflA7WnRvMIs6FJ6iR2IwKq1+BPBnI+IFRROKZ7TPxTEM/YRjWM06aw0H2waHvu9FfTLi+4LFRfycNUgw8c/lHW2es5umNvboD5kChzKqvQPjeNaiVfFkT/H1KOxpIa2aGfqkeB7OvHLKsjd5jX7rKsIYW7csfIBLux2EUM9JyxSqDLJJn8QLIf81NSl+/pAzX5EYFY2PuedRPLWtTfqCqtsYLvwBF11tIrlzII0FRmUFcVG3E37TZtLFjg4onKi+QcakggMqogE6Mf3xK0EqKJjuNsPaahj/YRifzccYvFNnE0Zpn7CMT+QU9prhGe0z2me0z2me01DH+wjE/m44v8DucdzjucdzjucdzjucdzjucdzjucdzaxcWobjbD2mn/4Hc47nHc47nHc47nHc47nHc47nHc47nHceFsKQcdzjucqEifyCntM9pntM9pntM9pntM9pntM9pntM9KAT2mXSSm8DNuU4++UqL5o+0jG97wNXAqypxGrgVZU4jVwKsqcRq4FWVOI1cCrKnEauBVlTiNXAqypxGnl7CNokY3nQdAMS8tNwoSXxR3x/7OGoOvgbHwNj4Gx8DY+BsfA2PgbHwNj4Gx8DY+BsfA2PgPk8ME/4moKe0z2dBoAp7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ6UAntM9pm4rYe0z2me0z2me0z2me0z2me0z2me0z2me0uVIFPaZ7Ogz7vfewVf/qxjIUpdS5p2HqVhb2MK8lyDXJX97hLDdBHei+Sf6C56jLTDYp9w8aBpvJjze2036+N5jqLUaI+ZiIbblYTz54aBsRQ1mn0ucHkSRtRdV3RcU0B0vSCdtKoVXjAw2Yv+/pibgnD2A7nHc47nHc47nHXq4dzjucZcL9qEH4JZa8FcNdzwO+Zz1p1qfJbstkM26bpOwni6cAWT0G9tiRDCWiTbQ9wKg3LMeQqOFMIX6YuB21OQZx7sMW65vlal2RIRK+IH/xITOIhzReUia6BW5m4vxd9PY5bpLB0kO8dB00BcbMW0h8hWThS6f4fZB5X6yqyc/WxQRyCntM9pntM9pntM3FbD2me0uVH/vX8QldTWLX/7SmmCNuI8o4oUjiRMVBJ46dtLWRVK9Dx3vikRCgmc81JGiZ/Is+fmBs6oel0IPNGN6KC5tV9pWwIy5Rgzg4POlAYMsrMSK1eV/PynSuF9hTH9EhBjG0ltVo9A+wjnWnrPB2TN6rYwSAissbYe0z2me0z2me0zcVsPaZ7S5UgVo3yCBT2me0z2me0z2me0z2me0z2me0z2dBoAp7TPSgE2C2v7sK3FUXgSFIH8h+KaSXPmWWXY0KMGDiBuxwISeGAp9jH0yzC3Zijl13D5ryKMfCCplsW1oNyoZvIY6ulttEZ0KP5Zz4gyD02X4L7+S/FrMfPxXkC92cJhstbDc+AonFTYExIPSz449SaOQXt80IkCeiYoC708WVgrIP/wO5x3OOvVw7nHc4y4X6U0CftikM26OJrI9gP5xC1wyuup3qQQY1R44cW6uBOGFIrNAtxiu91YU8VrDsQLQ+Wiy8JlyblKyWUwZ8RWzgExqs8Ui3a6MYZ0ntzr4YIYPDkznZuaC6m4cWjpesYoCYGuR3pVpESgjZPWg6+eyTp0Sb1rbhUcRKS6kjlfW72Y8gqEG3SFiF9YwA0FcRSpk6lJHzGmkTdR+FE3k6RqvZvm+e458l8BcoqlYRw9el2gWjIHh1GVFki87DT8Zk54qExTPaZ7TPaXKkCntM9nQaAABwpuB2mEtE4qRcwchI2Ay1Sd+5PQ3wc+6zNgBKajOHimlCI/FxTZjlwRtER9SQ+fmpDK7N8I5daLbjqwX4KNWHJIY0pA1V+i0BJhsYT2ZhtZKMlwAkCv5sG0ISuLMaIN8S0JB/4qrbFsBrsnrBLQY+tzgRrdqGm4Op7TPaZ7S5UgU9pns2LXVepu2n8U3uKNdhVvayX+8BUC/PaZ7TQN5BAp7TPaZ7Ng4/J5Cf8CCPl4PgZveDuGG0N584vP3ldAl4Y93kX/ey+xIMH3VrDz6KeWvHTF9/KJi36XBWoMyC+H5dSGG37fSDIJviW2uJu2jXKGQKGLX7venFqT7aOuF+mq5xGui/upAM/CARNfoyCXAKQCyCsE4x9r/3mYvwByH2hmk1BuGUEmqY7AIel50se1g12YAp7TPaZ7TPaZ7S1yuQxbc0MVz25ieWHIo3fp1WopCFvFMsYlgfXHpA91G7xa7pgVxHhS7/TAmektr192jdZOuiv3oGQAyp8L10jjqu7eclEbnYv7gn1MncC2ZJuHQDfYLIeAQX2E8fPy+9k0Qy+do/6lioNCpSMNj0h5hgUxWYm4Z5/7ZwCDpZIKE0ScapoKJ/5dfig86W8yo7OZZ69anlwTk6Ae42kt5CrwFPaZ7TPaZ7TPaZ6UAntM9pm4rXuQ1/gMjQUS98ez9Oo+rWzoBOmkDjYKI/Abl/fHL0+PITYaXVQqUBr+yDZVp2XUSYW9LpVkML/C7QiUsYUp4DW3GhFoUVG4EKeO5x3OO5x3OO5x3NxX/A7nHcgJv8GZvkOXyHL5Dl8hy+JvWdzjucdzjucdzjucderh3OO5xlwwHciPF82cdzjucdzjucdzjucdxuOUyYe5anhpHx+pQAGEZVU2moySOPu+VIbcQtM24aOiUQ35Brlug0AU9pnpQCa/t2ouB07+9ePVXYFM5+y/eLzHY5w0QIJYkdLI+bgQfgSQsD9oexXG2HtM9pntM9pnoOC3iv81I4UqVMUodGo7rsfeBXrpHOh4/NHh+iHQ1Pe0vXO48wmc/EK8aE2PZkIqu1aRx0ew0Ij3E6X+fa9XDucdzjLhfpzOnK9jKEKBgUiTOuetcg3m/EbqssI6xjA8dETfOU0fTzIYEtsquG4qpBrMrknQMqttPb/HQl2VbnoEifyCntM9pntM9nED2pe+11B2YAcGozb4XpgzQKQi4Z5qBjI7BanDWcv9GYSM2DLJk7C1QCe3ML+AwzP/7U3sxWsCmG95fY6LCFheJr8gp7TNxWvIa5qCHh60PYYRZs470PESaJUP1zMl08WTpjgAsLg2SWtQQTYeEiA5jyaS868DC77BL5t1qV1ieXWSMZ7TPaZ7TPaZ7TNVh3qG6vXOzcROfzjYw5xFAFrwkl8CKjml7yWhGAxryP6aoWrfTkxXz7XAFbcrZS0ACGrw+SYLQbp9dV9haxjcVsPaZ7S5Uf+zG9tU9pntM9pntM9pntM9pntM/6z2ptth7S5UgU9pns6DQB3NsPaZ7TPaZ7TPaZ7TPaZ7TPaZ7TPaZ6UAntM9pm4rYe0z2me0z2me0z2me0z2me0z2me0z2me0uVIFPasSuyXuqVHeDjtKIMfaRje94Gn9C1b3HLv4QY+0jG97wNP7T9QzbRqTXvA1cCrKnEaep2oTnzC4FWVOI1cClkzNGYQSPEcXAqypxGrgU7qOZW6FESUXCtEAn7T52me0z2eUm8dzjuca/Rf8gp7TAljv2EYn7GcUUM/YRfn8QBT2me4HL+qQU0//A7m6iPH+wi++ZnQPQB4l/KBAuLUnxkB45Vpp/+B3OO4197C959OTlF62uMTV8Ckfdzh8E2GLRlCGrBbsE0PP1Hl7jP/S9raKPrQcJ8k86G0jDrdpTuysrQ64NIVhASVeS0D1GEybDrrCdokXDWQom5UJZIrnRaYSVw127HM5hK5yUfzjCW9/wpfS2lOW3iRiepsSjLh2tHjWR9c6VOT7E/5j/EuhuLssXDTD+UQhd1i03ePJD8w+TvjjyzoMftMxN9LhmF83pG89l3WAfqDWaxpD8oLU/XzKyhObQGsWr78DWx3uj+BgHuUSFSHtD4ClOsAVpftCgGuxhmsv/ZN3GoXoyhFZaQE77FfhKAagy+ekM9us6lvSvMVj0oAgCcjrjy3zgo8XXL4SOYke6ZDxLLWPE1FMK1JZ2/2La1gfY6GS2oPamaaAi8kjkmhlQ7yKILo0z1VpV23mk3LU5URxZMG4hn7CMRNPZIktLKCgvNJrElJG0V53AMN796wsDmIV4Pfd7HzYi3XtHMIZi3yguqC856tENBuJr+EkSmp7YiV/e24R9kYseFRXFplKZIRTIeilGm+rT4PCxoNQbMOIy70rb6+jKLra12JpUhzM6sKx9UnTdidAP92mDDAKAIHIe9wxYV4gxc2LLID4OFyvVDQF8D+kdUQpCt6uJZgb4c9bpIwyApqMt3WvOCQATmQsjAqqYfPK5VphbDIsIfDlwu8P55rix1T4dsDeChFZPRWS1vUKR51RxZmPEb8G5t4cOUhXDJ9CA6Bp2JwhvuKK2Es5GAcKQnUsAF4sxkcICJnZtxDP2EYo9sPaaBu0IA05hx3fsIxQIwxt/gdzj1uT+QVAzHL/A7nHrcn8gp7gcv8DucetyfyCnuBy/wO5yoSJ/IKfgwHc47nKhIn8gp+DAdzjucqEifyCn4MB3OO58KSJ/IKn/4Hc47nwpIn8gqf/gdzjufCkifyCp/+B3OO79hGJ/IMbf4Hc47v2EYn8gxt/gdzju/YRifyDG3+B3OPW5P5BT3A5f4Hc49bk/kFPcDl/gdzj1uT+QU9wOX+B3OVCRP5BT8GA7nOpe8lwv49NVWfAdFc+BsRy04CPP4Ubjc0vkOXu/7IRxljAoaaYVornn7viZbvLs0zLd/bbvJg8bUTHQxVZ8B0Vz4GxHLTgI8/hRuNzS+Js4xlXkPaZ7S1Xl1HU9pns32jcdzjubaaEG42w9m8csOmme0z0R2gmPaZ7TPwYDucdz4UkT+QU/BgO5x3PhSRP5BU//A7nHd+wjE/kFT/8Ducd37CMT+QVP/wO5x3fsIxP5Bjb/A7nHrcn8gp7UNv8DucetyfyCntQ2/wO5x63J/IKe4HL/A7nKhIn8gp7gcv8DucqEifyCnuBy/wO5yoSJ/IKfgwHc47nwpIn8gp+DAdzjufCkifyCn4MB3OO58KSJ/IKn/4Hc47v2EYhgA/v8vMX/xYO8QmHRcUaYvYj9gX9//HfT+d1LQAUZhG3Yj9gX83+yuT+d1LQAUZhCP/xYO8QmHRcUaVV1AbKcAAAAAAAEJqsRmoWk/wX1CXs/r379Vj/UDXeaLzUOHO62KlnElbyseqDYyB208k/J4ybswZikG8p2mA1loovXXE9UWDy4elYt5WpHfwQJRhgjjjasCUOX5/E2Xj0tsWuhtdR9M3dkvoU1BL8ckKDuL7PQHvkURODspLRReuqyaiNPfBT/iyhrduUkRZog3lO1CnL5nHIXligIVl0hZf3LuhfUJez+vfv1XCl7cRLD9SjDBJQ1u3KSJH1zBYloFuB8zjkLyxQn9eFClVF66tF109+l9K2QNd5ovNlcIo9+2luvtszM9tykeKAU8SQIaiqCwhgARcvQX3AWJqAwRn1tXia9RGnymRbbufEhgmKXw/j5L5RSj23TDGMsTGezP3wO6H6++V+otx1iL/FB3xttHwEzz3zNdmbGlGKY1VlCVc8Z4e/mQiZ7nHu8RS2jWtCED6kT2aPOzPmbdQt7Qr65Sfttdk1LGeqe+BGAKU7EHQMmAzeTiu7b8LuL3aYETA1JzbPrOgv2mTMAgSYNd+GgbkUF/gKusdwiG1SQh6FSciJfBq8Yr258S4V3L/Co3V/xQd8dSoZAWbZKbsW2p3BM898zXZmxpRAhx8cmC2A3FYHHBVLsUnhi9FV1he6UoQuCSORJJEQXrdXDzLdFOxJOaXwmO88d9Lkf3qaxAPstqdUrufN09iVzElUurLZr61oKnpDuUfrQ7U11QTNaAvWiW/9kE3fdQHlZaFtrj4467TmKThF1IAaIsnKDbb5R1ZU7Z/xSbQL9scUQlHMs5vLWF2lNYFAcZSRu3p9yW6dmb8aCyWFnn44Ixkr0+v2Yi002qituBPYwiWO+RqRK2wgSkrDl0hsE19n0OzeEjyylP1DCRWWWahmynQT2YyyGAQOA4+wnD8CthPcBrhcu50l3qG5nKWg5e3vvvqVQlOFoY9AAngCUeuJvzEIMICxSAohlI36FSdrUIQ9yBDip9BuJmtjHXH4VLJ7nOaJtEfK1o2QnuAy2QhiYD574adwlClVF66tF109+l9K2QNd5qkbbufEFArhleKgBPldppAMQLglQEdHjnVVMQGbqUcpZ1wEj7kuAeWTYrRfaFyJrVowASQV3kH7v1bV4mvURp8mCzib7EcDRUCyWxD7MYP6onHxkgzFA6GQhTyeLP2tsx13DuAHsp2rxJPs4m+xHA1DA2dGZlLKgETYaX0rZA1274Z697FZl/rpFVCbeVzDS3pwY0LNLFwaMOqx8V9OcxFY66Lrp79L6Vsga7faYAr9seyvEad4hTD+ujq7vqbgUZJDrVgAGktFF66tF109+l9K2QNd5WQ4OGEhDR9ILJbESRiBwnKmgQc6bl+qlLYp3rUvoa4Un8F9Qmu4//25qx/t7eIkc1pO65t0W0AGf+xx8ZKlrduUkSPrmCxuyTvCvZJFmvxeiQcqpcGhreoLM6eplcFd2UFcmspHlagPMKL7O/elMbSFfVaU88gZLAovB49AAAE7gYu+v2On7eUjl2Y18JCphun+GcH4xogEABIMQDCGKNYfe3yoJCsM6v6sYAAKYAABABtVG0Xkqzx/5WSTAQkXhF36Q+NA92WSoT/cZYW+zeQfwHGgOFIzeHGUj7qd9NX7yzEHHNhxHPqgE1Stg9eT1Y69vFveQ0Eex7YkEUzf1c3BuwaI66TgsSWoA+7rLq5F28yFG7H5qRUlhWZiUyGlzTATtWxRaNC2tsu7sIkMglMDgLt4Sy7mfdQFUtiS0IFzUVTNJI/iat8KG42OPNg4+4baOQZcS8eh/DyQR7Eoj+Vc3bXkyBvTK8eemPksElGGMkoSPVIkbQMwpq33ZiWckIFJ5fhbk/4DrX4Hrm7TlmkbOiNZ+ZNlNczkohkFDGXLbiPrO4cDME7R+fTfgGlsMWqGoC9MV+9nU/Nur91MjdAI95o8uqlulzJ9QjgYpmRVpaSuETqglXU874L+eIOqY8+mvnFl9zbq5S4qQo3ajo0zJpiuh1z4p97y0KspQ4eAQPOPNqscP6ocW5/P0DHd696e7IN79mPcYgynZ3LLfa8/axu7aQXRnWYpFC00RsRkv+pK2e4pCm7jYuxovKit/jslGKp3j/oqwkWO43Iux/nqzQkvUTtJSS3y8lEUAmVrx4OVTLGc5O+fSrGeq8FIFPCqrZnvSUJsMhq78U7qDDCM5hEIpuYHHI3y72pm3WowKv87bi/ZDVIXx9vk5XF1haI7YW2FqUCFMwgbJmOUOjGd/BVsjhZ8DM/7DtSonEEXMx5laqyOgV7Ryvaad4KAc5+rxu8W90hf1OI7Vf7wriv9z5qaEY42W9maHBN5NsnDl0QGyX9kWRK7qW6z34RnVM5CCpP2uK23req6utRjxHMxc/Svfs2Y4GYwEw8hxugL7ocjr8N/6gcT/go7GP3UFiM5uorhLBJyI+H+AqOldnfYPjsSNqHGhcxo+DzjctAMk4c962TjWVCov4U6vShaMKsjUQ3tL+aQ7HrdSWfdBIPJ+kSSirIOo/Y7pHQVQzWoZPcLTTKRqlC8QEyTIZaBFJO2P39zl7KUDtO0FK6JeLuhWk5BM5Rt387Sqz25qFEDNwad/86Pek4xRtRr87IhdGjf+Ug38m2mn7y4rM+z9EWK79KAj+4HdFhJnLL8YAoJPOGIdCIcWrGA9pJ3D8R3TGnhvsoez7lMYx7yxXyBzqH15FG7f7VYZJIuQeiLQ+xZPg/E8+Kfdf3L6xKaUnfjBDsRBntV8jggZzsREPpGk24HnbvxNSJlOvbHkhmYhB7fJBpzpE2qyAV3XOgsE6mWlXaM9utH2uDO4hLIOT32RufxOCbUr9X6K72r43r03CEaXl6AIfXebIHmpmy8u0bq0Ty9g45Z0vRuDN/PzIixi+cyh/SFriTeV8IfsLVgUQgooenMPi8lTQi5tpboIgUMoFEnpTovnC20OAEJr/o/QqzH5jB4RJYoGucqq/FoX8MDFsMaZJck6N9mmcjcvQgu9noUZAtQGeSdgk4Mq0WeNUuTdKTJpJ8AGR0jp0pi5s1DyI8VZnfiz09dvSfoTn74yHQDlTEEhU0RpArpRp4KkFIwrJrt8doqn7LO/+GWL20jsAxhpabYDXVlN9f7Pn2n93d9NAZS3Jrj1JXXbWos3gnJrHpr9gV3IiNxGiTrJcdlPTVUSD9rUAQl6tfWBiLNrbKWJnjzEb3nRmpGM3oLQa1ayYUzRgRgXUzd1dze/RMGK8E5s+HWpLRXZeicDSJ8KKPU+2U0a6VwS04yVt5F3mZQgmqUXb2uoZGzHMxhj8AGx6ocWigJYEKoAcKLFMEJ7E3ujGpPRWa1AMxj7/nSnBp4NR6QUH9Lul+9C9bdSbiWSVYVEC6ebJfYeg2OcOwWHZ/9tTITqnkxtk4e6dzl4LKdc1e5/90PL/w+/5klF1DS+Emm3oXYEtjxvDsi5L66SgAsWfC8araJnJvjNYBOSdj0czltOFqPtwe6BdGrLIltZWuJRBpIi+oEoRl1vciaR8x2AsQ104ND+gZHai1E7ZHoTe0g7s0NL4cyRWynQL7qkaZnl4I347tS6qnYlGayYwlT/n/RxhCqHqbeVfQvRdiZvKSAuiPPCvRdhIWbmGbAt1q0fjjDPodvRv3ZYuj//DRxB6WSuynJcMwxse/+oYDP5Vl+WMDUT/Qct0EwSvyp5o7P+0wLkgrFQ9JUuSIVEdxT3d8ZsBs/WqGHPUUFFqQwpkuADx7S0AOIAf394+Qn0iJVzto4BjEpljIcjlJi+hcV0rC6mkmIrZgnmRUlgVMYqgnOfz9I+tfWLL8FAOVjhnQ2tHQ/D9OMLprGV/4J8Efpz17i/Zbf5wHU/bdUMmyhqo7E8f8FoQb/sV4E15c+3x4uV26G/pSTIG8tA5HZYeibS6k/w3FfWYHBSxma3XAsbpSO+N8c8h+14HseaCz4rG63AAFPxoKGXCsD/HT5yzOJOcNQtijFgmm/lTVhRu3MKWDvieJ7VyMKlqm/60mOB3XHyKZaIGjG58eLuz3hFAz4AdNPNxvJH+e5JO/MCaiklwS0fTe3FfQTaJLCp+9DFCRKwAEHMIpDRRP8yNimISfq4iyqq8V6omzSDukA+ZnvrUr/akApWZ5+MVK9SgvpyKvpNHxe4F3ks/1icPcC0phXn/e4S5+DvFiarmOpugnqyh3mCddcuahSaMXNz+xRYqMearGyo1I2tT8hJ+g51FGHKn2ismZI3S0eWDCyxVqjOBqUMgHMFdtgf+oXPjtJbhET4e8nOfjHqkVHjM5SQwAnWf3UA/UVEvRf6et6SujLXS2eytx/tOyUyaGpaj9O7Hw3KQMUqHoGyF4BNxOy0nHdPL7VRwaGEllACdr9tcjA/edaBpYmPbNoAdrN6OgHl3JthkzlZNaFYxNnuwaxnRp6I1WvdiHq62ZnbLnvlf6HdUCsmYX0Iv+OwX9PMYpfRngDib4bsDlZx65dZBPEKSFgRSPx9WVJIMZX6b/9O7rJDVce9h0n+83Tuwjcrjdx7e2XZsP3oRPZjiROUWF5v5w04GuW+UPmvAoHXXQzV8INb21xmM0CUsySdRfQ0HpZI7H6cXrkJm0g48dlV/nIjpY81r8quFpXcxWQ6ZwQrMuQJ4I8zlrGOlrZw9ceDV9QC9O0FHAf62zbA4rXNAmvvmwzkMpNapWdZfZN52A7dRJvg7kc/3SVpyccjau2qT5t9elYiaP9NpQwkbOaPLNoNcsXb/1IPy8XEFN8pORjpM7S+RdIifF6j50zkIZwwjYDS0gWfB8po6jSFZjTTaH7SlX6Sg8Iw9dXIe2I7+y0Ty8eJShsqe5GUKnhYNSGG8PwrmS+tbRYrahkwVQJ3s4R5d6yvDUzO+iswABAHjNgshaQLUXh7thGMx8JtQCRbpxYb4IZxeUjawZR1PqW4fCoslFuibqnLYBxSBC7aYR74a+vlhPuPOmHqQxO+Z44npRoPgW6WREnunjouJyA9vKuLeQA4yQkxwACGFS6gFc7Xe/AAAAAAAACrjRU4NoaM6SqT45QvAUKMLrCmVC3RyukiaoYMIp8WIQ26yOFEZzhc8Htlz00dKYFzv7L8lYXcbBBkTe/bKiBfy3eoAwGIkKeBF03lapieN3SPxtnrZQzZjRKmUcYXJLUTAF7Td9irY9UDYJj0eyGu7Rn+bDRNgP53cAHe3wsdo25Xcj7TQA3NYKnfHrdaq4QWEasAlGvfzXpDbF2US7OIj/ihg4bE6YQZMnbkqv50yPbc9DFRxcqJHsjdMoBHm4eQcydNiJUZD7RhlHPbZeZnBMaU6P+vRcNWPsdZqAdI/7urWrHClIIvalvohagEj5TlSx27hgFBsT2az+6BZS89q93fRKFoD+gvh5ib6UnJ/L7dWEDeGiNz0/qIfkp19z/lafFBdtT3O/oVtg6qwJc/Rf+eEb7JinGtJLgPwkdJhplixwQXYQnSFrHAHqxmlOtokkpKFyY+Gi/gbGPb3pIXwG/u2Kyt5XAkgIl5Lm/kXLZLZKfYcjd90YGt6BWvYfty1x+9r933wU3mk9+bnbJ+bsjamVwx7pfo9Ebt38xQCzMKkGTeqVuNc0V9JGOw2a1RQJEsEgijN3q32HqX0iVY5mvvrIfavVTjnqxz/oDRvCDddYbgp1vU81I6NSGMt/nmyimAqlcAXedpZ9FTfQNXUlfbOiuzb8FfbPV0Qx9O4hPE/s2oBpwG3g0HlsG43FbPOWhVPjfcverbW4sGmdNfQvCUdgPfJEA11sHa54UJeZxElQp0jUkwNhJ1PFEgv7vcRcmE4zopgTuWr5D0WU0FBiMlAeWKRgZafDW/NkZHpJ4ZAAkAh4fPwm8g+3YEcErk8WnOZ+lY1FH1uHq3nIWz733tn7mt47cOndVj4CONGksD+ZDre3GAODvKBgJrLMBeBBXpkwtkGTYMA6YhpNqsxgtaEQSn3afWqtGFypSBUIH2768QMXuqycekcewIu26vJhjFS9E/ePsTy9ypN+cwy6QswCtEL+5YrJlghqDryzYspSL0tLnbh6VJJh8WMgcKfwojbLxtUZTYJIio+3odWIAfNVD9JCjlNpIYYQ7D3e7pt9MhCHOuYonOFgy0V044NJcgiy/W1YuLGlkZFnitE8Zy4n2GvJWNdgrZs9+9IaqLbf+Gfy6xGQ3eXs1+api3BO2S/vbl42BJ9S/j7N30hR8AB65cWAc79VvaBrv83DH9FLi7tPm+vtsjLu8FJXKlKOKN+S9CQf9k+mr/Z9I0xv4EtV35y9u3woCtri8QKZSZdGbrF5/llYAQ6P2oqiPBbpganKCrjKEbZs7sDfNrTyeK8QOPHxrdDBxZJ+y2JqOsEcmmc4v3gJcZJ/7ZJl4i1obSXJubB+eOtecfHPAS0MK1OxkbpiyYluzISOh84j6dMNRVKZilHeALWWgvSi7I8W5ji9zNVj16PKYh5D/40XOf0TTRvsAdi+O/acJ60JyvFNEGyG7t0WSBPYt++q4Qvt0SBPxuwIomdTEQ81LfZpnF4PqImvN1Ayb5VmstyWEsiyzx/BNeYc56GOVMj0agpyeNJbGY7+92Np+i3JQmLXQ2uo+mbuyX0KaxgA9v1OVFAwNNgp3125DGQNjjAe21N1zobt6TiVGWIKxEmXMA4pLbPhEDYPRZLFEWWEZsEPrVvZh+kJ4BRbb/5rGaSDiMPRi9FnZ5ER0SpWSrI7VNr5L2iMBINEUOB6GUMND0e6fRxobHLFpIHGbioZq4tJbqa+8RsXGq865z49C+Uu+nB1fnMagmIh21/vkXAFJQtzV+U28IdcweWQGqj0vYwa2OzM6tSUrwnpSctZrCpiGyCd+uxCvvRgeZsrHagzyGHHgDJA9NZMI0dsWhpuG4X64NYkEi8Z1lE80Rp1OxbeAPH+h0arXplfj8iH2zODXjkU1HTy5MKj/kLVwfpR6joQ3MSbxFESWCobZbWJcTJJbK4ug+3yY/cD6Ym3q31pBWt0qf0y/OEAruiM+fGZ8Jbx1OwsOc3QvmQvJoa9jlsqJfX+5mRfJQzyMRuNy3wLl9dDlkzPcjUf70Tgb2nvehTFGsZvFoqv/W508NLWmhoUaAkbZDXZeberoa+HVt6zAUi/bLrJGLb4hs2S/56xi7PbUANRbcsMDcISvD/7//IMIHalf4IA1GF4wMx79UcwfYGI5SSie65nprUhVoP6ymT7rae9ZOt6Ch+QexYYuD+h26QG0pXbtGanZmcCX3gC0N1EAKgeFXAtPNJVonV7h2oh9pt4lXMaN9bl1tvlXAhTO5hUUgyJBTpEWquSKFd+bDj+iL5FApIKcxO9YfyR8IwWjGvXKgZyOq7O22mpjrrvQUuJQG7ywiSY5iiqlCWBNbbVoy2PAFuBO8BA4UQVkZhsJu2yavNW1tjhR1FPOFj7PY0s54vUWo3fwMeJ1rEkIFbGq80k9Rz49xih5UdRilOGmaKwacU3dFvRPpYwh3NVE8HczKxh739PRHBoouBdlP2NuE7nLWic0WhJ6a8AJCVNIWzQkrKOB+CgggA5ev7+mE9h/d+eqyKan48QjN6881AwRWMRn+CbgkZEgpeA2gOeRknBovK1A5XOCizNlfsJteqLoW9NU0bYHg5Jahe1VDwFXlINZS0qRMO2V6d7z3iEv7SAL7Gf1DPNGGbzEHzclpdcLWTEWkUkjuL0H4TRG/EQmiIONqrEWwJjuNiBhgY4f3hKJiojyYQnpWSOdxIh8pmIOHavZZAVVnFSVflxbv7LH4ozFsZk29gPrsuEA2xj2SXxltY/0ZywGn6GvtYtoXrZa2t2VoHwXgTBTR58LgrtKdBFWE+Vk4AJKMQxemDUI9nQ5glaZLA5KiYJ3dltQOUy75TemqHlzO7/WU01E4rUJ60cdy0SBsLj8h+p85gAC7vfgAsvcVpoKQHx2H9l2Ei1e1llEizcKqQLRK0VQ/Q7kdY9FnQtVrdO6CdcqAl0uH+/TkcPj/KAgA/K3hadgMK+smwAAxX2dWg+Rv7710Cr0ZGXoZhZBpqdMc4bqSfCATiwjHBLGd6zRLtg3e5XEAzc3jA4mdXhwnhJHd9sb1SFcdEk4umpvQgFpRv/XgODR2LgIYrh08CRAb69Abfu2KzvwhJcTxTbjerTnOTa0L54Wo7zcrtqUDsqcgZ7zVKWTzgo53fdwo30AE7M+DayvdtqnD1GLffDcNvqaP5FVOK7dUwfcLAchAHGHeLkO2vMlckvjMeCjuYUw604fmRC8YQ9Mn90C35m7UrbEiIG0uY14HX1/05a4PcDmL81S3h0IqGRdy1X6pB7qfNYuzfIAbBu/hzC3HaMbwnB9UOrc90E+hkKZ4sQ8F/FjCWS0B6+trW12NPjSJJrr6mi/F5H5S9kSlHMUqcbHEr3Zndagd4RKZLtub+roMuXpPaMDBYgRLvwa6MPHJxMn7HzXZCNKo5rfkiCrcc0RgChhE0YFF0iFM7ipnFEqvbEc9Zrg+zFPVNTmBDd6RKnhD4ya1epCn2/5YCT9+90C8wOY9vZPeRkkY1eocx9NovaqltqHi7DlLIzZqAAre22aItMzgRCbsi9h0hJ8lAjB+tpqeTIiYxG1/zFfofP8iXkIRxRhnbL8LZqAz0Jlzrz9Rv4d/cQynMAYfHywbmlvK3DwT+h3WUduLrhFrMTvpOmR13LbaskmvjJUbpm/9Qr4BuWoxC0JD/2leZbGavjdmBpzPaep/3nuC7WC0J5YCMq+oakklIUBRIveTDZgYJNVrLter+CsMRWaeFdo/U7y3Yow8dKd6PHVgbF8LhhZF8iE34Gq2KJQ6XVSFCrk5NRp5isSkLiqUK5Kl3ZxLYJtxZML+x4CNHDhrNJPkxyFM1DinNkBH88butfhtYgNat6uKiJCxNd2MwO6xcPsLOfwJr6b5Aw7A3xt1N6QG2vjvrOZp782YQhsjMEDbeLM0+pba+RuZhP8h9ssvV4CtFgY36CHShHxVVJRMplsey1GJ4Hjj10jgN2KynbUVir5Mza5ZXT+QWDm38dVmBtIqKds15zIpw6SRFJ6ErzH/F+Ot9po4VjDdLXkVM0PZRY9paVxm9KOjqidRfIZWIZhEwIbkQvxrOI1SBmngH7hRm54aw/l/gy2XBmVgrFDLLW3RBOYF3sj/da6hSGwr0YnHHkm6uUuuuvlWIPSDBjzSnHJ9zujIghkWDDMEC+PZw63C7333kols/ky3+rZNKvxs/c10tsJDJLh3LEA6q7F5na3SaMCqEfXnKt78/zTp0QhK1zVOgd6NUHRFTIaT/6MKQcZXXYS7F4yyRRSL34B3wZ1Hgoyf6+HV15nm5K6m5ujSVP6zJXycnvMM6/W3wYiNVRcViYICKOnnlaIS8BuONzSJ1Tk6I51mnWLBhwgFQmsn/f/NtGJJDnbxVaoYH8CR3eMBOWSb826+RItHCSNam8ttwwa0C6J7CsxDhDNsSfK1VqJXKLtfkQQoZ7S2lCDfUHS9jzMK51TSLIp+sDh4xodUksEQTqHRO1AAAAAAAGSlFHb6qcem14mttFL0hTmuqhFmdFBl7Qof0l0EOb39DHsxgmLue7iecoyxbUrW+W67mAYSJEOScccFNRcL6E+vYpQTAD7xs9aPuSZW4IH81GngAtb7OEPdoUYbwoGU6y/2DT2aYwgg9bp0INd3oT0XJFhl62Q78esaS/O4EvDWcM/D0be7W0VsU1Afy/ZdJNaa2W4gIRLSIZm4VCtz7nJ9azxKkTEQszcmMVLQTzfZ6bzcULVi9z7+dsFIty8F3PsWsHukFnE1/dNLJBn4RXQhLGezP/+5XlGpqgIzc/RYil8LHHxSdx8/gqO0mB4YhcYsTvIZn4xD85Y4X1EN9tBQfBXwe0bsTepTtSUhNmCbnNYy3/ksIqEt13w/iUq4mUS9zyoMB9vsEbRKJtJ7xS70Jq0hK3VmSe1xJlsp32riU1HJ9312+MPfiK90eqWZgKtl23+E1q7x+gTad5tPD6JbgU1ncZaxm8bmtVDjjbUl88Z5/S2wBYrpjaPu0BI82gNd6wFVVmo2BhR6JYDYp7rT8eI/TCtDkmzc++VZX2S6eMNhwRhTGsuO8VIY9LtZUyNZH6SY49y/svL2wD2X2nFCTM8hphlp/CKGzkvZMl4pDVEa3oHEM1VpCLGCTn0QgVW6L6QHZiYki6kM2MPU/XjpJ8N7pHt4QdDYHFdizf8RCpbLWmqL3CYIIati0tnqsGo/d6awyZUUp+gsUxVNpGzicojpYiYIaEgUoLnv/As+hz9PEIBhAKw3wc/9FyaqH/0MSB6oJ38LssaLcPSS1EIwFGG0gayRinI6ljYKg76aZmvZUl9lr5YHIBiNbf5PavgROrxS28pIsweK7q4WwZ5tkm4UgSVSfdxrYJgdAWExy/ZtSlyji2WYajehJdrWwk4Ej6RSGo2lvkRpNh57qICOiDO9MMNgMNtF7IP1wnt/s4uxXE6yDJrEOtP3fey7LsWxYtqTk82CNlwVlzB8n3sH/utouOihABJJsd1CunKa0OFql6glDLb5jqUxm37m2FKU8oXFEJdeEN3DGwQ2ydB3y9TqHwJXcfuf5plWeRFwMl4kju1cwqDpFBd+U1gm7MeE8k1+agOIllKKX6rKORvSdcikxVJamb/IUqZkDoULXIdo7o+46af8J2IKfzGrOhE6NSM0JyysfujcJqw7QWhHlJ3Qpifvgq6n+y/xwjZ96osLPFNvdKf6Q+UvwGJU6itHVpBOIIGSgbnwTnhA+juKT+xZWoSriVZuaxGAd3+oD2n4WWP6vlH1ZpgQ6haNYEKS84MDfmdmcW5OwA4YMdY3y5dqRrkKoCpDLDrfh1S5WKyuupRnRc5csY5tla09F8SVgIgskEWo8Hl1Eo/DFvmcyUeZDuoW1VoWME703zjOQ0b1Io937+UcPOJ+CJxeEV667NzJ3m7nQwlC47iYR03wb495l1Zok1bQ15WoBXqSkCsZui61VfNQAhvX7gf2GxgjH1Leef86insDBOv7l9pyU3Xzjjd02b8rq4agpTseYJd85L1J5plNB2FtFxdp9l/rCRPyMXhMyEU6ix/stS9bDqTW29NgwbHFW7UW9/vdP/OG4WA1WLdsQ/Zn+q6ssrNG4Jl97FhdvI2rFKtci/jHhMQCZUGVxtpmYzBIlqaeGvudJG1aIOFFhznOqcb3E5cIIU1OTIbP/BXSlBh2LhkXmjhpA09Ue8UCPuDi9x/L5qHuSgWAcoKVgm8TblwkkcoKo5NWYbqIZ2uYjnXf5X7s1dtsZlORIZ4ChuM7oziAcZYhfErXhkbTEBBV9vvuCsNMmIi4I+brBDktQvT4QxabKSgojq8m+yesiFlrIUIQkYlNPG8PvQ0PVv9EUakHP543A6rJeIHY/UsS817ip+DCAITQy8PSnp8AMOyiHfnUgnWA9Z6GGSqrX8aL6Ffuh0WK/iDFYZhpID/lzD5z26uwFpuf2fJ6MsuxVX2h7XIWmFPcRSVG5oOBsxNG+vMHFJAHyMoHqDEpaJqNHc8TDNbpsK9hiiKa5pkv4YYsyLKoY24K0kAUNWl1Gk3hTS8LRudWwm1iZMPQBbcOIljW8mAJ+Xjx6q98XzbBj8f+a0wYDK9xs8P2MCZY1Aww+KygQDLObGpZjxEjuQnMAvBD5qN1C3s/SKCbWjpK+jfXjuHjtuogM1LBg+sLKC1lQSCH/P7b47Xs6eZLcg3RpMDVRWJ+ARyhqh7SAy4O6Z7FApWzPT4T7NKu38sfbH6rrl1BZ5GY7puRPXOpw/WVJwjikcEJJPTJi9hQsZcy9G06ZBgUWMxFZI++hmgnjo1SlJAC+xqyTFHpCChpEiEr77acaH5cDkcShWhTgk7OXVSVx0hKaQ9S6noIelSWhgO6MhvZwmyExOFVrcKGLcD3AJU1cxQta6oY0YoXhX2mpkjh3VwkFQRri5uVJvziBhsfO8ZHfPStDurU7YRR75FEV9SD/jBe0hNnUtTpDArZUMKAWhYNThitDLRwLpAtG2nMolLK08r221xJtT1nslfQnPHAbn+rxYGkpJgpKkAwb/HhhpriWW7VvWHGDGhc07UWgByMM2MHVClTdoCWQHYTARGF1BBGH1x7ZEa0dPfQYf0ws3jONGd5Tg/LYOVPMcnuFo52UyRmoxx44yJA2ady//kc5Ro5TIdjnvNcU7vWnBpbnVvFDkDkUGtMPqWjEj3wWdCcxkxaLJ7UuvUx6hF4Rfv0IujQHuhGT1Mfn7fB7Ig8DgMRX8zPnUpGaMeAjTqEbTk+R7aDsQSXOLwg1D4anmk++krG0Ae7+d7xT5Jk84mn4dLeab5T5csuW98ygPgvQiGegIUYW5yYcQ106UwVcoKImdu2FpkgX81lwlIlnZF/ME04cBHL0fWAi7UZYgnE/0oQJyAJUbadafbaIimTbuVvYw3mrW5JXn7aQp98u060TadQgBexhz7EzSBbGD1VULKEBu1AGx/pK3jM3xXtvlV3EP+7d5DhY1bE6DJ04ummm215910VlF3kXUFSI4qBcEMHA1DP1nX//QVLP+CLcAzUD3MGKbOdZG0zhQ2dgCzPNhsVhWUg7hirI07gX82AHerlXjUuv7zr1eTvcPEai1dHcnF8MrzTDQ0BQTQd8NsVk6c2yrvzbV/B+kWs24l1PV5VJ3sxmIQsGMtOwPWeNykRa2EZCqm59zPK/cLKZpnQP+aceAYXYN9kQER4Spfp7I5LZ/EIFAOHI0rMb1HL8eMkF3tJxrM7OmMykARINhXlLz1QZrWu/zcW4lxG8rSnrSRNDqgpY462ekx1zmBGNvd4n/5OxmJy8ZKx5WPVCD1Do/2nadRaW8B4GdrpoeokcH/TZcs8kO47+YoVEH3IcrNq8QT3LssjHEg8CQkn9egyU/ms/I5UG4z8sMDtWXP3jV+2gAwPG6pKeaKRiQ/lmaixGWnK19UcgQs7VFeZw2lM3NZDR8BQUMprOQCKZWsbnIaxr+ldddY8Oq1g15ljFqEHAsDMiDFQxobAKxzJtqVgxo+DgMcO5ntaGVVPOeyjuC+dkNgcJg8KuS5lJKO416rP2cdhKhQMQM4aHnerqmqYVADeu7lNCvgBqYEZcVXE4wBYBlU/OE0DJ7Ka5P4ojjWiSNnS61FWlbcvd6/crnYMF+UtgZFl3DJzvG+Di6CsZkkjulSSLsXdSwPVECm6HhcsHhReYruJboRDg2gZ31oqE8+fvZelHlJ4h00OX6Sa3amat8xUvbKA/TGnnIs3xVElAIMBP6ATEKoZB2h9Qo2jSSW2zlBErUPrXOCp3MlbVeIF+xZESQ8AGZ9mC+x3Tcv2CZPOceR6Ye7WYDjWN7OrzYV4nrnpK6dXX9H6JNE+VVWgEUlJLUePTLsadbTEtalj/uYsBXDWM1dShu4geRlSsR3/CyTQDaMKcyKkEIEQVNosO/a0/royQCNd61RTLQ0hfIaI+Cx5CkWI+ZrL9Yiii44bt6CX3yscb4e6ygDn/qt1B2rNviECaBGA8MqsXcqBL6hUyJYH3DQJhKLmwDFgtcy4ql3YaubJNgI56WElGUzl+4XX6ftscBw29kYMzPQObJazNDss8U0wETmfEr7y//GkECr+DH1986HPx61Ww5Mb4rcN8AVuqUvMOz+Nnp4QqAiFWj+O80BrPHwsY3/wZ6JDvsEpPl2gSVS5mRZU1gYdyTr02/QSp1zDPxTLg21MlCmuh2idGOtiBsULAyMksyM8MD7DDva5O2fFQcYab5H6zEwOg3JeypZ99cS2RWmFgVRCuDzM1OWuUfEJaVp+eyjF4jUjCISBUP11q5VwNfNBrWbkiry+ziah+ABWcsVYSOrCdOS43LugeIy82nxCIwlxWkcgl5kFjq5I2KKOkCbzIoULKbJxQ2Y08b8zuVLVUbPO1hPVwQyEAaTp/cA4vN+z7sSF8BVkotYZE9xUpVxz0rCiAq2/3RbOz5ZDQAZV9/TVee5R5dGDJQH0h2L652E65Yw9jDR/wjSdH+zuncFtTzUcRGNTxts5ibq8SGfGVrLmOXSt16m+YngPFKZPZwoy88Z3mfNuyNgoa/9/1iFy3h6cJOrFCYfsDPIKOaMV93SJ8/eSweEI63x1/3HpnwVJeKWA4PFWSYRRNqEGEyYBDE9lOZz2AC/D+GoN2JkKbvqKd+Umi75v2ONo5WU2S/BqxdMvaB45PbYD1jHP8skjaSD9FlSQjlldtrz8bDK64x+xvIpP4AuK89DiqiCwJtHM7y1iH4MtGUrxOXEZvhL+ofi3iQQou939kUkHn8Aw0kHXpxrz1PEVbcIqT9DgEvqXA/2XUrSe14c3eVIDALQ9i+vZOzUQhVolD81FDj1I7KXw13axtgqH8QK0WCBx0iNBmXAlLlCC8HndL++/qqyCygZjUdTXDuRlUfyI3zhqmAJabj8nrUoz8ZAOFwdb4WP4+KAiACE312Paw+x8Gmjh3kIbeLk1nBv3dpVMfIQg3empvvS1hY13wzfNKnjq9qHME0TxiKYlRUyUvpexftiz3aTxtVu4wVuMzIcPtvV7yghJSc6jAKukdo8suwKl/zbRiSQxORCTzrd9YQoEjtzE5UgFFCKLdS2wRMbznulmtMvTKtnaQp4mcTZTrhOTbFemmhokk++KkEN/Dkdx7tt4j4EqcWG6ASP8M6CShbJvvzAoal7L9P0fAJYlbfX+X9+1Pu4/XnVE9/z4VXeU7ymoGf8LyPqvmmSAOiLA2ksZEzsfDcKUfZKzYxdlFTuC6Q8cYfUda3FBcMqzYtMNiUjZO0adR9B27AB6z9dAHl4HgXQGYvmTDEcXdjsqIYB0uXwQVtAAAAAAAAAAQ128XiBfeGR7wMkh72XXgb6VpIfR3S0pJP5gQF99B2bfdiMn5Cb/AnHifA3u/0Q7oDAq89Kgs5KFdt8XKimxBXqUtDKVaUv/XU07H2fSBYPF4KvMzIi43+ixmJ0sk5L5jjMyl0n7DYf4XNq/6I+4T8A/+GFU7bjzusjg8vRArmfU7KHk5mflOvBmr9NAKidxj+48KDL+cbv+4HgoUjlUXMJp0ViP0WiMz5UcdAAQ/CwDVk3d+xLOYkXKNCSieVOjLA3zty14VEN6hSWc2hOxsVwYNQUPWp/K/tgG280VX0psWPLL85GKeGNmBGL7l56n14uAXqaNFHWZtvKxgUwsfT9YTZ6BcWPKJQ9u3vK/8kHCETPMdVjWN50We1ejoMo/UiSa5Nxz8hRNLSvgM8GUE/gkM6FRLIKrfU/JM8Vx0QU30jS5SEjLNTZbjlWurnOAurXLoO8+oCr719kMzGY4Nf5BzGalO2GXGJ8bTMq1F+ETYkYZqD0sWc3DOLTdFSCjjeclljiyvabkrmoE6QbTXnj+Xnmeo1HHn1SxJjBSf1nY9xlrfg/+e6IIgknSOHe49pGa/7soYVNLEkTdvX34lmyxhtKFQ6Sr/HUdHswBLPBYPZaDlIwJLeCQF+/9x+rWmy1JnlYfip/BLM4LNyV7LYjW594iPCVE5mrLaxj97/OHfA8r/lb/rCZHCYac30mGnST4U367OWishNFJIjls4IQkNBqL4TgRD8v/PWqLZHGcA/scM+bNDcwvfLNw4+um/2BWQS3COK4QOpTn+idQhtaKarjZMdY2nqI5oZSlU9IPG2z+CWpT9SO/OC8sJ/E9xrnn1kq4u7mmSvSWqpsG8s17ho/g1I2DQ9p3xT/8xLSuEQrrB95AH5ajNn0+BX5VwjrHjE/560h5xtMBueItrYLpplzqfsJmgFmej9qVFdh6FiiQ5Gta0syZUJT559tu9uOEdrP41b97bE/41d1sxKiY2mq67zxXQtcVuRfI/Yhyo+JHBabj1ZFE5LQMEVAFnJ9RZaUQOfuI5YXfBBraJlYl1I03lFsCKVIK2x8RHA+Nx82zomSbodfznvIF4JgCVtqB3jMmGCmN/71NipLmPP5rSERe+JfrlQ+9dCI+PPRyx7QuQT2HvCTx0qQ2lFQLdOuDKVs6o3cN32KTs3jihjGp/uDNNcyGoxNAgmbi+P4klRP9z2OjbWbb8ICjIbDP2WcN0+o17B+3rAtDSiXXsBV09esc5Qu1sqnfSdlskg4KDzfJYqYPhsclYaHkzSU0W/ftCfXH8U+7ri+Yay6h5AbrN1HVq2IntFXa2IgrjwoTAVGXcCVW71Bt/IPQLwe4kvuesYmZRX0m18cM2jnd4/Meinh4UesoO3AVcx7LD4TOWJsAbW42XQy1ZOwwese2QSCPLiHRBkw18DEx+iqZPpMm7AII+mHvxFe6PK1tUkg3WWeYcdudnrv1D2hWaeGhD7nwX+SO/rorJSu2L6SDj+WcUWcW7W+j8HPaNg2q/qOzMe/fAxF7uALId+2mIPn5FBdRvhfimacyMW+YBVxVNlWuLpOXIFOgMTYMgMy0hEr3sD+CVLq2NVt89GC85TTvXrzovGnSyqm5cdOcU5KiGHdKkG8Fs8D0fQXvIFQ+oZFyc3MM51rzujzPDLdYApFgik7izmKGt4zjGas050SiKMgv1uVlrQ0DZMrDdnvFP0iWHNg8lcyIs2q1oHKHxSIAloWnxzKxYy6rf+uBXixRaRzrvjCZTZGNT59AvUEQwxZSe6bObaUqWr9EsZog62N+T01cBoaLB2tCnm2gr4GbmJiLNPSnMfAKhCK+9h6HB5B24l/5ExgK1+pZ47ahwGPa61BqorLHL5ZRLiZ1eAGdM8cIGVs2563i5ib6ejZ0XbwpjXlvbYm57vlw7UyCDpVZtoGQEmH3YDT/H+ngEcMqFTNW1cxjHLE/b2TE5Po+GM+VGC5sCEAZcI0hrLJrqiNAsRu/TQi4dhLfzKZ2ec6DlSc2xhp8Fr88q0FvmOkwSC23ntpeADGqC2ZNsY9mBnJil3o3GYUT2/nwbHtzUBqYfsxAhGuFh6vTAr9uGZ0WaMtMCl4DGO30PkTXlQOsWN0xuECOFV3Tlo6vBqDr+G2m00TP+vex3jDLdZFaWd1zYUoK9d/bpIGPWzgkDWVSUEkAjecbAajpFFPm9/hQvhdisNjhtTgDVUDyuIlMEzJ3p8F+w/QJj0s3GMa7UqCC2ZQPCR5KKpW7lnmKFEZVOWUUvDxjBxQnEfWO9FNfMhIHyM14KHfSd4imhsW5euXF/58MywSksbFBJBoHTUaoXABBuXbI56tM7eGGIv+YZW5b4xB5qqYPaxn2RGGoDZDyI2x24fb7f/GEQax6dloO0pXjUumr4GNQYo5pnJ5bYZ6FGEnPa3PflbizGdPiBgDRQRF7sdjgrGRPk84iS8w1/Zi0gg0c9V1v6lsCzDjFo7Atem04LJ4IRjRaq/SsFqgF5iv26+e9OiGPjvSIaFXh2msfc2CaGfClv8hhRB1yB2DIgaTNYLnby5YLOYClV5w3N3XlmkEEh/oY+9N6qdA05FmfoX9sXwy9JbP+SKHIbpZ3P3qk2QHbrwgqCWazTwUGbz2H9qMLyE/kCCu6Bkuf20IX6k+NWJbYpdksu2y/I2d8HUssU1vAoAktP50B2Y76lEK8/vJBp/eW8df05FtX7hZDIIZDx6fv6G88XcyuUaPk4FKKsNaEVylsk92yn7OLzyDEx9HoyY+Zqhd7FwEVz2+Y+G9g1IMlfJ7576V3SSaJE9bTu7N8byUHElz+9u8RV85xKfX54EltbpfZIc/ZfyeZG5Jfk5A6lNhUieTraDCgVjmfKikEv3V8rO7dib//dYlZtm5jhxrZIKh3syMMWvcmirFcHHR3lPjfPkeuYPrXOyUjEMFHPXMncTkVqRUTFdo4hAJssVyeRDxC0bQC1gR/MFNti44hs9fP/FztN2Eps7gWaIUKpL1YSfC3VENSMz/8Vk4RTn1I3H6lAXqSQG4stdzYVK8s1Ge+a+U6SyqEmetJY0ZIJAI/9ggtKTpPSpF9QfR3XOaj/HhVfUdA9zgA9DfHKv09I/7b+7qkEgW0rknJ78vcy6mASL/BSaJct3xHya2JpVX21S4RSFowgnaiUvCvXYahtuVKziA/HgSKmuaqE7T204heAqM95WUU9PEW5MoxWBpIyBSnl1WJPQ17J+OqRN2FFV3gMSukXKHFULRVb7YSzGpJuthXxKUdAVcQZ9PjI4wS5NXIZ8XLKB0upoPdrzUNleHJFvPZ5tvw68D5TG77l6YaOc9Mwa4IA9/v3DNYm2dBWJIQzpuXmz6V5YevO9Y9cixt2qV66rcLl9pSpA9YeNX10mS//+DMGfmigamoXO1WXETKL+pJtAc76qw/qHBKvJbbOPvArWWDK16ZoWTRLlsXgfGGsvw9mKeOXP/a9Pb5N+Igr+rcCPJoJ1LM6Af3LdE0ZgF5xMHqfC9ahaexubfw55xK5alIhNi5um3Qa1X8sFFPeeXuK+K98u+EAfwT+/yqCcgnaqPXSYhlsoLgBW1Xg/UpIMPcBDqn9OYPwCZP9Gt30sg0QUktIf1Ohij0YMqNu53xz2Ma4vVnjT+XK/u/aI9DUsTc4nqCUGjyvTeS3hZtqan8d5kjAplyeD7O5yPVWAahdiAasCmfp1ze+LkKTspn8PJck0u5OCgN7fDuhTdel9BFwo/h7B2d5ESzL58HFAQoCzWL4ZRvEASKgkj2Er9b40qrtFe5xB2Q0T9DZSKgWJaJeS3Hb+HSg5nXv4jQcvbWLQGKzhfpJ8EdjZE50hF1hrBymP1/hjqG2BAmK7XYAlN+KKRlPYA2QHrqSdvXkxmTdvqJ8Kvny7GJbr176Cw8niBNPMeTZeS+o6ujjyo8gvNNhmV3lJxzpRf1dQongZy15zEza55ETAXuw5jkoBLcdDe1t9sWuzQpcEBnxnZoAgHUk9rK690fVZPxJ11Y4OLbnVH5r4k1C5BcFvXtvqOq4DArclfjckZ/fBPGZgXdn/E9GAx+n7DRz+p/0kU2rfMGZBgJobz1uZvgRkdROFO+BM/dNwmlmdsKJoSp9d794+54MZcWBzRFsuleBBcyCvB2ZR7dDYObom9p6/lroBWBxdo3hAUF5Ib0s3XXXXEb19DRmMZfWB50lAKiR0Pcw7rdOD4hTtvXTggjlcj4rnbMcIBWo6hgPvWGPVq6d2Gh5k72EHoT+qSjugTboytjot61wudDCo1xJ2SKhlRCd29OTLdjaOzzO8y/GWh3ugy8KZPQh6CfgkPK5DUk7yIk1GLFm2IXb3uQZRF5G2k+HcjSWvLnxJ/HIUmuxc4J5Do5Kkf9QZFuwyfgJH15bxx2oFHhjHx9jXeibwQ0izPPCaGtMGr9v852BhNaFRDZC8g2XneH52hI9B+9zQ6v1LqxBZ4ePVHPqHBMjPFr045kOTnURlBbcXvui9oJXtUCmQUn3E2Y7LYMaGfn5d67di1gqnJ5scuPRfcd2zIGUzQ+V9bxJ8bxKCWhkBdxdYYlhoKCD2l3wFWES4I+rIi8XPCnLFQ0TnwoAOUD48c0ON9FjH/MziC5IyLmbO6MroUCebeuNcGC5lVQOzVn/WtyUE2Skv7EPDNXWioSSawckuhpvHGdNCfx6vtimzsB542nHyRqtl7E2HWRPKUBJJJegcYwP7/Dah0xsiFH2uyJpx1MVGzVSiue9o6kqjovWx79IldBBvusFDKNaHjraddcCbfvRpOdETdYuHDtcQkSl6/gohkL3aZzPa5y4795swt9PqXvKHwZxFsbuz7jYx9L6lQC4ihQZz+phio8kEFVfexVks/OYuN5Y93kW1E0LhUDGcaQbpzJWmq5bp+UKcbLB3z/uGp7pfo52C5xMRWt0pcAQcPb5q2UGjknBMyHsrdRiCUt3xe3X2lG2QsP/T3Fp6x6wywELonAjzvLa6Q07dLsGggdm4Qn8BCwtLXKPgOUeuX1h3i/JXORtXGUeX+8+mQtp7sNy49zxMDvRKnGwZJbC4xrRAuCd6X+QeZGr66WGwJcyvaRVlz8RuupVr8/mZ7jL8gD6g+wqpdOxSZTLE+JaZNXQkNhJkBH4ikdipX0DlEGiRMy/dM/7Y5iK+NRTtB20N29VDBHUUZDOnYu47XsdWMdt0uLhpVLMX/fcyPMr6o2p411vvIywOXjvmneVBgwV2dFBqedxjGQigHP8buc+MkrxkuuFQ4tnmJJfCtvVhNiAXLJNbK6W8ufTW1e5nnv2oul3k61zNHmZWAIja5yJUKKBRErwHWYivLHGx2hb/DSEJzzWz5Jt1ccINUkb1z0557bx9BfYAuDcGqqxqKWenuyNtHxK5w1WcQOB9APmwquhdD2bam9rYVLbIuVnLvsY+8oeidLL3N2bG1hZkg90kESpMDmym90yn4mpBtG4wpnMw5BevsQ2RTmFYklFyrBb2TnNRnTdxSXRz7WQIofHeYtGFfhfvSvuCRA3Kra/7KMyssrsbv5muM8IL1MX2fAxA9fALAZsRbvuA33+8ash10d/6mdIZ3zLx4ayT0aOcVdF6UtWF72x/0PjqBR5CsAGuEXMud0xx2apkpXLY23g+F45cME5TeIRVwX5FL2NG2sBzBGnN9bsNDOUOlzf26vJ/nqOJ8iGn+pTToWq4KJBLQDjaISK3bxpn2r9QKK/640Jcn/pLy+lGjX1J7AQyiEYzdlxA97aadM/7c4FLwBBarEZqFo4iiSmYGxnSVSfHKF4ChTArA490NWiF/csVkywQ1B18acQyCUjACNBVZMvmMWYGARg0s5m6THmFqsIuXALLDHz9NemeJW6XL0F94wsBytSz/NuP93WXrmGAAEnpg75PwgWDt+C+wtgGsBZX3qMU9TuAaYjdQwJcyn58aH5XTSPHABiwBOBVW1KQN/rcKsHSt8oSKH2cGvOWOGh6rAamMU5pbaSarq72O8VetVAOWvO4g5TGyNxPdvXQ8oSxg3Aw9fOTwJrBWWLu+Y3Qr1wwKUWHeTiWC2IM0G2lDV5DIa0EwZZnilMe4q+p/fHbVapP/ax+tdZHau0tE92k2YKI2x8XsZmkxPZiSMUw/8R0dIS0YQP0SjeJJgxrCGuX9T5uUDf/3ESI7rfzoZH1EXCYJ/NOR8qxKypbyrLTGEhCalqd6XHfFB7kyo7zwN+YGTiKvp42Ivyd2MkzmomPILIH/qNrCexGGf0fWdr40xxWiAXwPXaOANvkvVs9yr4y12k0Og42MaDYAXqy3kLYs8bzyTMdwzv4Zqd4G1vL7cd4CAxgz0dO8+pk5gG0xxz0cosdSLtm7wdIPeTkHyPyau2eKo47wbK6zZ0TBhk4W67D9tVp4KDbpqgWpLbPx7PEf9oSfLfDagMWY9pSZIHoxNIWe+LfoTyWLjb1KB0biOoHqMAe+KiCBcXgDBxzaXuojssP5bt/HtMtcB0TcW1k5rgU7km4ubZeZ7lyUT3RuHfVo34ipe5IEzGQEvOIJGejDtLNU7S8+8eIGNYFBCwAaR2nfmoQrZjSf9gpJJDf0AYfT2+rasIi5XSPaB2Oq9mWFPOSynaNaIWVTSHdzWY2l3wlCBXiZlbvOp7DDE69GxZ02KBuRMVw8J9E5NnQviDN21nDInE5/5NN93tZ6vPUcxLUO2sA7tD50hbhOzNyp2TakW78YrzyM5G23P6lY2bYqDzGwPD29W3PND+uiqghsrGYJi6WEwvgfMaqOP9sAiX/vkllX/M6Gq2lcChRPZJAybMOTvaQclllTzpPMcSbDo5UrSuppmbJEgO/7PJ/MjDpm27CvoMmbMmLeVkbdzx80SL/Eu2tlEdeNkAPE4C1B+cayFOA2p4u+c9XgAP19DqKDi0Z66nPh9vUq2cX1i4zL8rXk+4GDWaEfGQ6ALLofX5AEiDfFT0PYaQpL2cZ+L26bBWKjjKs09ffJTFuXQsOuNZXdZ3ZS6vCMxwKtlQdLbRWkBpoB4+ZIJ9t6RU07xXKXpr6wiOIXA1iOLlQkUZXJkMKEyV4Xvh1jesNl07U+ZBZi2uDP/cMLRP0j03NV0DVddXH9oQ/7lL5G/qyZ5B/zFc4n6LYCczLrQRyDwNJKY0iTe/mssJBnToZ4hvbYbAKJ+1gJF7Tl250W/XTSOLivLi0Co9LE65LfAf6h3nMNkT09Ey43zpbgnPz0VwhfmUwdVYwytcxy/SUDCw4knhB594OeixwBJUKr7ZKoI7MErrN4g+2VVs8U4VFZsxKh05/Q2u0LkWloQH18TGEa3+58MFJNBoLoroCjtBIksKSBAKSyU5+Wvkof3o1NOIxKkMVpPVYHQtt7kLqqZpp3tQQ2DFQBmSzFYf/g84eGm5sW4HVOEHLzr9/CoyUY4hjBzu0LaG1SoJwO4aNpZ9fB7+pPBXEWNOczWIxIZnN/OF1upb3wNeKs5cfoZBigBRlqC6Oaf53iOvZ9mN8q3zZkTjJguQumdTaYaRXlwkSx2ZrG0EJvtlY7c0Rj6CvqVkbEkajIzWO6oKd+KdN1NE3zGv1d8cpZWyjzzMVfEbAZJRQR109wzjXpA7HuGnBKXrWjkQZWim4cg9Imt4D3B9qDIa3YuEy8v/0/F+0+E7XDLMJHFo7xTXFaMyF7LEVy7uPFjZHPEXuReya+BOfyBeqLgKtFkiOkK2t/eD6i0B7fG5/RNllVH2vda2R3VSCuE+aa0umZnOAmC1dVq+Nh4j2hlmJ2gzN7NCthwn2Y1wAYXP7AoXrOTU66XjezmB7sp9Fn4JKdDGDQggpklo5Q3bvear5REBE5djYUwvwQUCu8SXfUbnugwz3g/DWz2d/qs/z7BRxCVmDYuJAFAjwFkIQ51zE/cNhpfpKkezQ29e7KGcqbo/+u3iZYqVO9jWhiht/Jyz6LYbzSKEyPl6hPX4TsTPmx0J/qw6+Jmy47CDz1jFB4mNtrGkV56gr4PZb4l+fl6bMHNg7u3UneMeIuwd2ingkB0aB2Bsyw6xnMXCLucHVwgU8YErB3BJ6gUPlaj28FZWS8WfEitLNPyJgR0dFrG65Ot/tz5LeOhU1NX7jiIUeskQoVEhfXYtDPtWZNXPRpiTk/BZWGUffvdIR85LqqauKRKhv6tePd5B9DzJT7SOF0heK9kFbzyvjhbjrd4crySAhlpeNQFyXEZHbsndN1BmdQsNP2s3NUlMAMi/fZdoFfeKQ8fp59TG5a3+3jaqbIWRcIeGZNplP1J12AWV42OIPqDdFo+fadh2Q9tyWMhn9qlRF52RwqcipU1bPbuI9Dg+laT1ZWihzw+HntYf4AQwB+uctVRNU1c9FkuThIw8sBiwiYT1o7ZmH1ghpgialUET6NfwyHSQ2+eHnyamFIocaUqVUz81Eli82x0q3cBl/TR19uuQeDvV1jyCNWPV6lRuq2WS+h7ZFpem0IOQXJyXvt4iBWPR8vh0EgWZ/9AeC4b0Mj2LgVgqa421BLWykjRxyXMs4V3KV6KA8MYp5KomCpqn8NILNm/mm6t3bQxzA+8bXXL0ecdh2soep0OUzx8Rl/6pnTVGaZh7HGFZZrr2HyBmLaPbrHfgNGQTxvEe8jg3ojGqqaTf2SsFAFpa0JwGVSN99bQlkPmHyzqZYsAAuaFYgv2iWkhPboUK5+za36nazHEktqaLJ2dlFqJLc6DfxnjzKHSVew0ft/z6oP5zWMk9G39ydBvW0Wnw1umHh3sWr6jeOb9/eC9osDUaWgLLT5/ISIbuiIRCViRP3M3t2prWi2obhQQ/fh8noU9VQAHYO0IsVmVKBEw2I0v8JakmKZdn22BYwrebwAjhQiKiKojFW0bif+19qJXTfQZ+znK/+YtBjsX/3G1xFw/1A8XSxa90OtrjoWwyPiBMHinK1GJ2060y3Sn8xIB/osumqGo8FipiTNXxVNU0HJyjmM05MDgqplHCAGa3WneU0HwTxSqnViXqze+zbUL6RHadGrDJGP4QbdtXWeK+HNaLHYTxqqJlpB3AkSOCqykJ5TEC1q8tpfTRwEGL8OmZpXIHfB4iRxEXAWvnjcFJqdDnuW7lpt6fv4PFIp7nMPzcELenkwqWpVyqyPjfDg+3RiNEu4L/6rwSHwhT57l2DIP/4jfwlfK5ixf6m9Q/H+uf5qs0wu2/0s1XwwEBaYDce7hTBP0QcXYJ3qEsOCh/GErqxjWPkpnWYZyzpf8TOXJi6kij2wEqAHtgOpBfJaVqcy1Z7WmcdgRd25eXBdGJtzmUB+jeGABvKsvn/wj9xRxoKy8X7JySRvL4KNlg0CYGqbfq7/hJmCPidmUya4s7NHLkYrNlS1xCtSCFMyR6sshzjvZpxw1c5lsxR/yDeqYHSNPWEVUYA919tE0++PHPW6rZCt3sZJmXf58owDzfo+ZOajntCdInYMsEzmmhe0dgmSLHJriq03+Nx7RwRNPCW+2t7RJVvRL+PX8EBLGAETYmi8cF/AaYKQLLypnKd44dS90aL4K1AbqqkA4ZMf+GsefvumJl7Zoni/DYRXUVRdT3z/pC15yHAyCzE6KixCVvIJWDz0xNwBm45grOoSjWgTbeisER8dOLyvS2YktiKGZ1zZgB5WCePdLNcakdSYjGn66C9T+yFYiAmFav2xhYcngYN1oD9rLNjChXpKFieq4Qzkfr4hz0xrwLZ7cLnYL9bj4f/7LARUrgKZanml6Zzqyh+tV+/hIiNAocUfljiUFjlEHWOC2/3droHi6CWmZsERSFCRvlv6+1NPqg+gEix/dCKH0c54c5i4fmdE2qPcsEzFbEPl2sxHNu+0/S+aXP7PR1H+QStBDs+HHxNL+zhHsHAlFW+/dRTVbHuucnb5CNhsbRLcDoFbLM170RBIgq963nmmpx8Gquxrxxh2C6L87FeibJkgFMC23niBo/VrfyrLWAIVNBoSm+7fIQLfhzxgX+mAjNQlLV3lEP7TjLNuGkwK0QlbkeKFCjgJjTxA6LVew46oVrU/EqHHX9iqrBIHfzJ7v2iOF6VUlDSwCmTKJMjaGAFV8u2zO2kjPgMDBrjw1jGuwKrBpcpJpdiK48Z7/vDuzx6HTmxomabfznQ70YvufG+VnM4mPaDWaDUhj9Xn0Nv+60JAskjxhJxmDelaFei57LyyeSL0mcObFagRfcStXdmwjO8lLtKvVYCCjE+TSFUvyPJ2JdBXx/gZxfZZL1jguc0bdXHST133IbgDzBqIWzT5rlolevhHRU9hOnB3P2PNYsYs0i3BmQ84GYkPC5FeLYSND52thXkthsbIg62q1xQ3hYmXub5pPYFNkQz6aAbtYL4YZreispmS+LmBdE1jnFGddKhoQdHQYBqERsTHenhfRTGWzEneFU9utbCldFKaE4vKCcsSkyxRQuxH8hXqphkv3QP/juZ0V8E7mlZPWNLpomxS6aywPjTIm+YejFV9eab6wdB+PETshReS5dhkcfqKLF9V/4AYHaX+6R2MhKkUEulpruelixY+HxLzdEUs7fq/o5pfGzr/sDWnCx9lVRCRGDr4ziKM8l7BTBhhbXt3hrYOBavlIInwbhIMy9WgsFJbqxmaw15swXMet0BWAv+qDBdYGU80vf5x2f5ye0ufl1B16Q6/yiWDhsWw3dt00DiAYrzWkK6k19ahq/bOFHdlxiAsrYIXS3M62h2sUzmhVFH8T8VdCkT0w5dzeKSx/RxdVnM/QCCbwTdbMFEuCdl7QhZjY/3UrnmfYE/Bd9vfY33Qj+IO8xLWKoLlOvSBTJ/eRQBmgrhm3T4iwLMMmPj1+3hZzyATAO3zr5F2UgnkcUA3UnCGyRDJo+JdwFGyKagN37IcGUfbQCc9j2OmGjN2sbNH0/lpD+FvvzVeXPeIkx9EqKv7GZyoDrXaaArnZHhUB6N/Nu9LfltcXC0GNp1K6Terg8/BATAbtkkRg4E+9qOUC4L6RlyVxbWXDKx7Nwu+RZCs74GIBt6rpB3VFLm4DzpvIM63HFpl1qHa0s4VQeh8IfSOiEKsYFaRyN4ygKLx6j3I7flrr0LrEX5POJ2tOxVR5lFsGfWe1nUUFff4TnZS5Q8/H8xQG7HrQY8GGC4T+9bIIMRy2TK409jMnH18BwgyKjRxetJaWP1NLirwlZLAIKdaHfeut/Lk7Lk9Af23/S/gWzZtF0Bb9/AtESA3AUYUeW9zcIzhof8GiEiKUjzrj/tXidjmHV2EnjrtP2orQHIkX1io5ExznpSoeV+iuldQKKCAf+9EkygYndbBGNSl9Gh2zkE+8cAS3FhUvOAdU6gs2p7oWucRikfiCUbv2tdftLbP+nUGJRHWSv0ibHe+p8C9twpmhrMFCxlgsD1TblgCnjz95Wa0y4pplaiJGZBvjWqvlsvFmgmYh/K1yGtNzdDmnyoCvCOCgt79IZ+6r1J/yy/x82/pILtiJHjLUSBDgcJfMko/biG7LjLN/qwitUFbIo8gHw9JiRyrK17NUD1tiEfve+80/Kzr+pnfTZDfF8DcilMEXsq/u8o74Ut3ryjpcvkcCBPswEcyaaWR3oeIqfgpNs3GKpkAUSWd+i8dVnPMC9/m70HaGggpibgcDkqOcuwhZYJ/ahv4/C1bydW8/0LQR8LrSayPMRZc7gJTj3F8Nf3EimsJljlVK0PEe0Pg6lgXKubRWLVOhvzClTaeAgu1OZFgQqjFkgWgYXyZ+C/keDQRUYtDlRIHH+LOdljH2+8a49+pPfA+CdSYlzrCTp7ZZvD184vLyvlXK9HYcVwjE39ebE1+8LDAm8iDGMVyNTO7ufkiqV7YwyUj+IZLTq+WnDyMnABnTWiPjfniynhS5rNSQtNTIEVvntC7XJf/uKuEnTrVQdi1+s+9klORzt7bN4YfEJnC2/2wnp8pFySVe2/fXyt4hTO9vMo9oxk9V6VrOsJ3Z2ysVlkkhn2EOvk2/n4gcbfe3HqtHM2xAlqxrUv0Tqak6sCzAB/L3/zAaV4l0MUDSXNGDBM0y4YWLbtCT5Or6rtppzgF3+dJ1+4SipEuvvdA82wclhB7ciKmo9bTzhZGXcwOeTH8pkn4THi5TPbB4nIBFRCSpx1PcHwMAhUwqu+vtMGXIiY5LHDv78XgG7j4LsLJ+GdonijWPaDzbdBOFQYCaa3/Vpt8uRDfIanBRF0WPCZpM7LHxwnAsnCXiuyFtM9i/DUu0pPUJAsIDxiP2IL18XxaO20BH9vbbBf98YCsGAxrZh5fPqJ8qBaCzqhti8N6PuiSuW+4YldypvKrI4L2XCM3+zLkQbunMvKiHGmyw3ETPcH4TPUdzfBzxgNQsPIPgs91qmlLUtNnewAdQO3oTBwsxxvFE5AtuEY1fEY3bKgN5p1wUTidh+R7ikr8tIS+SqaDV0onkm5evFdALujV9oa1tcSg1Ho/ILmAipmF5dCpbb0u04KU9YwB++cR7jIroZgrgNZd3vYbf0+J8E4nw5TnnJAnOvEvPGu2w/zWm7iBnOONqJ3jR77d2cJncodR+O5rKTgH8wFVhv0rbQnpmJ5AeObYuFYi+b7SS5sU+nQudYywFf84RDj7vF/4rSMYSr1x0iPbk5q3FrHoP3TNNrTI010tVCW7FVzODXdcs7M2OAJV4AzD4ptt3NYzcfarEA3UNMu/kSDYT/m/hqYD6vmD6mkq8xqURTvxtf9aYkANmOZaYkps0+tAWCoTwfrwqjBkJgeaMnNk/QmyfZooZVkS4WheEFfGVerbfDyJ9LllD9y4IgapU+ZwU3S1L2QkhNvCdd6L0Lv+pm6sadtF+1JlFVfNiJmX8Uj27A2hz5Mb6ZUSstGpsrmGo0k4Zc7RgqammEpgzGoZgUbT00m1SieENuEm31N9dbslSsBNPaFMcVvwor6/gAV0Lch+lgmr1rLJ01HA97L2o+DBUyFn8uNby5gwG53lyQdoYAZ5b5IRuWsZoswk24Zglmepx/5rq7V6DCxWKrMQyYufehJgbkV0fZdpcEfK0tIsgBR18Z/i0sJvyOECzN1yWfHrTXv65Y3Q1QhjR61HFu+sTXUjo5gZu1ks44pX1NfYVH+p6PTiYKg8/QcoX1DdJejiYzl53cpodSlT8A9Dc7NWOn6o5nmg7zyqmdTTUGeS8BEoc0nghqr1gOSjOZHwwYICw28B0mBP1d9dOG16utbGV0ujQdZL9GuE6OuXMWjvOuqQoRHsgdIZza95FiDFuFoi951AE+c9kc3xFCLwvdu+5jeL0u7dwTXx9M3cAN0utqwMUlUJ3Kby+EqAdPjFyKT626RGLxfxx+Q/4cXLC4cKbC7dSy+PSMf/2zZiB7EjhcJcJN5kj/7pdOo3cfLSwAA2Ihj/lCi2Yq5WWSgVfVgDcDQTGQKCcjBQ1rNTa3PMIMi86GbCSzL4ylD6GXg6Exn/VthBHMbiYNAFj9ZNKdctMac37e63GmtDu2qWR+ikgaSqz+f4CrN30vpnoNElJo6HAURXK9R5BZ/+zS+kgsz2quk2j36CeewR2xO8Qdwz2iR7u7DZjqxatAiJNB1EKF8WoQ0E8bsXs8ypOu/FJ0FU3hwNlIt4/bNkPe/K/BmKQ78A9h4w5/WqHuBu099jUf81dBt6PP3ICuSyIiMxxxkH/IBjs8VBprUbCj8UZ1ePUzoy9Pwpta9jExjOphiB3NoiffqLJlrHikQvH2wHLJ53auAEykcQpcACURMh/2mcIeJ03+WYVTeng35Mps5f3whZplkz6X0XjoPWnyhFY6MmTX5+r7cr7C+C+oEerQtvZ5IinmjZO35xmh4/MT4pAk2eGjXLysuSvJdm79J8zgbVrjFq3rMXr0U6NMU7J63+VJqCM0hJawTpJ2srTRyAPrzFj2/pgOIzrDOXu6fQK883gHXvZOuDGYuBMMXT7IUL48FukJHFdgC8VRLz9cdZjBdApj0tt322Kbf8wNYd5ySJHcVDu+jAo0m3hN5U8tH7a94EO0heVP021/n1LT6Cn7swhAPrOQrkiyziq3PXLGlHlqvfLSDyXPLq8CbWshXIfkQY1Gy6Um9IqKGZ7YClwopTXr7/EixKaEdKdfBcAQ73ve3iYhp7FL3/zHPfrwQQwbUw/GgDL05u9t7sAka1nyNcnDNda+CYeII6XnaucsvzSZDRd/5QLE8E3QLPHesSuO/CZGKTIYndZxFzDWUSYvpQfAAAAAAAAAAhF4Y3s4Fc9RqI+GpN3CRsz8sONhDzABpDwLyydgfMEKmQABQ775p3CT7UU+yUG7wrGZfJrAdOtSwzo+sOPdDUTCTEhScNRugwyZL0WxoBo9uoABe8Z8rMMgApFT8XeOnAonLpdyscActriVkVYMCViqTeMqUIam4OsUhYWRhSvVrbgNfkixN3bX062se3hMAlzY737ug7qtjSvin0jzjko0XnWZ/FI+uYLG7JO8K9kYN+QE0fufNeyALuM00EAAAOD+VXpCc3RL1ArVFF1SRXT7RI3AAzBiABK98CAGHktKbpEhwGcgpROXGVWHJubi30zBbThhtcnBz0+UYolXuCkez0/kz9KV2i7Jj5/Tin6408c0arpqJxVF9keM15YkkSrO2lvEE35/6h5DVkUPxiSP5Tn8VeML1zgmI9pHHtc6zw2Sln9gVN6EddanlPdyAcLCK7JlLaS5dicsfo2YlbuJxlbKbh1Vq7kAdOUvSjN1v86gtPs5j6SiC0W704ZPDGLWKKJe27rmfazNvcDdhML9gpr/nfefT1QLHs9XqiyAc4KS7Uz79nkOujP6gdUnVh+228NFhKbf+l2UMqJ0321I3poEdewS+GBdDCE+kMz8XV8IezXnfrplHdMq+STw4z/qXdZ/qYKH4MFLc8gLxus+5/ykCVsM97VKBrnWrm7QJ8TgEbQPF59qQnihzoG8hKOfvCxKj85wL9t1WkrnPGzSh9cC5TFJXetD1GrlaUueOenML+3w8t/mVuaUNtwlR2911ptBKsGr/F8Xt2p6FUCcpFvamxQurYoeHX3zzHHXTm/CXSSLdi2sMA2pIvsIbX2MLpSy0ab3BAkainXxqddBwZeBQkbe7hlSwuLDk85KCoXECySrlyGc/yxS1J5E1xHaUtMrqJmSCCLFudBa7LAXTrKMipcWQUPwdKBe3IZvfTosV3IZK5+SoH7aXeWTzlK2LY1dY89uu3ItCNsQdZ7Dp9+3bM588blKBmwUCaoc/Pz6TOMYfNUMZPpUS4xF6T1y2cSbByPCaEnxI1Q/U4JtuF0R2tA/WyVVuGQYIWcHuwcIYdSI2IEgYGassnSe8hiYD6DGV0EdjYkVnzFfmnrZBeBU/V4bmsUAJ97GlA7doU40G88dhD65tvY7qBC4bPZk3//hb8U0TM0dQh4KGW5Ck3cVxXSSx3MiwFz0M2tEd9+UyKhwe2mlzENPkZoYiitYOWSSgxFDiq5aw9YCu5jM0wUkOJsCCldrxrcBTOgV7Yefwg7NbOoT8U5p7/5Xl4ShSvn3vlw9yx3khyry+lCnGsCAmXEu297Xn9yGPn8Nel9KOH1TgWy3LWEAtOREMt2j8ARMn0EU05kQNGtpSxs8xVXzeiCVBWSBR8qQiXxWUdan4Mr0+rz60Mmh6rkwqRlJtbH58fAQUusGC7pljox8ATplzOeTlicW1plwvSKRZz8ruqiAk/qPlQCbWjKZMDvTmB5okRHOS6BYTxv8OJi5b/REF7oSFVa3gGkEkRU6lJYmkGrw3FilKFiZJTjuBAc/4AqIFy4MhbEATIyEONsPsHG+PKXiHaBF2VyRx+2sx8IWunmorQtCzSiPX34Bq/2xBWg4yLnrdPeQg0MUsfYc9ZtFsO2OKD0oIUHjAQy/RcL83TTRFLvnpJl29LsUWflwdaiQsj/TJ9s9QmiBqTARL8ax+L7N9CUUL1vpVANXiM1sLFEPyuzSm4m9cAlotJEzEQE9CeBhxIzZnvRM5ulxktmKSniBxGmKzrI2bB23wUroaFpzN1JCxlJp1wBXiARJ7ypseqffRUhPPAlet3EW1DDqWmIPKm0jkvgaIYwdbNjUZtBJt9/iPwgMjShpGF4ZuUyZjN72nif0QlXR89WUwmLgf/YEX+Xh92DLjIcGTVAh8W2CduspYMgriCDCJMtAlZJ5wwGf77/fHGI6DlOut2A+HWjGrRFVPh0zBOErpSJ+rZbwMmNVYD7LIQDO9od4zLKRErmTpmE2I+O0/INoiJI7AmuKlxJIuppBmSK8hFNkfnnP3Jmvtyalkw7Xx54+5pgopEWq89UQnljlqBBQCVGUBxs+NSu8KgTq3RpLqwIw+DA5EtVkrflFQUi69vMQHmQRxqE67gLiM3c0fAtqNrccQSrvSlbRb9C3REU5HkfzlLQKVBnXkb8xl4W0savTui7srlZH5S3Cq18rfvVyV1Yy0c3lckpzyMEBYSvws0RCpxXrH1Ag8AeBPFbDPFBsEE6rFYxkEP6aLl1R6b66rXDX9B7w4/UNdo1p+3bVaMkteA/0mHv359yJ5pYbNoL6DBGqb8yKZI9wyxgBs9W9N924FNq+nRA+uu67IYZSZEGbTAJiKApU7Ch/ohyP+aokLR0kj9c1EpzArfa16PEMaJwR7NjX4zfS8Ph+hw7g3mEngyDk4ZfE2xpXM900haFuJq1UFaYVRYGxKVLu+C+1LjHUjlURp4hWp0OvPOGxTJR3EySYtsWIm21hJr/yChUUf/lQgUoQm72QShSaCMkGSL41meWIZdXLwrI3ILC5gjsNmbjdR6IfQHL8CvP0oAN4qlYblZmJb9NNvDJmdyl1QmwARTE9AKLvEpadNAVeRVs8UVQgmDbrB1eciKLW9Nav1BdgIFUeE5LPH392/1Q1xkb2/gugS7wMHwv2WEhhTIBvln7JrPdyoyBQQg+NzC+f4aCt7qgG/FZN508ahxy38T1U6JjdtbVtYHHAkqk+xCS0MdOYNPTKYDlzCaLUKcdiXSfOYiIDakVvrFPjG0anfWcP9BaG3VfeUl7pw/4wUKpKb/UlrdlHVcDx68ZA6bjbEN7Go74SpzM95WA9H/shNj9VMe9nK+K+2QUCDTzSDmtDPeMo11YQEQ5ZsW9PKHdgaBBA6cVKNH2x9DwI5Fyb6rAXDXxgTzC/8/tbews58REqAoF/b0jheDHMvc4KAt08tze4BmM5d32Jav2kQajA/8FEZymhfMm6rGqXr6iG1gfZtvknyIEXAy2KzhfKDBOegemtxlUMYHOeI2GCxbIVuJ7Z3gUd8uQdfMbsq3RO2Y89FS9SLzBLUkwgQYEYX0x/xaR6/bguE/FyD0QOH4Nxd5BT4YMwmXSR8J9n6kvWZrzCczmjlFdjSpajpsyf9ffQ2Te62VKJe3Y4d5ymghKCbTFgBtPePyQ1gRaS8cDfWpNn1COrFwx2h3QnrvsvBSOExIQlk+iLZd/DKkg+fzADuiG8HGFHzFNQHZP7aUK++adkNBK6Vzj5COHK6bKTbMv5hVOh/meXdYTm02/qaAr5NK2ZPwGNp1nc82q9OipbBzvrC5Vp+SYdkZ1iAMaNTtJND02fwDS7hQRpMHwNNbt5HD0oDxMNgXm7o+cMdccs1Xrc2o6gOX0DwGAMwFcT906HSuGpLsRyH845nVpv+wY+Vc7VN7z7r7RxP8Qg/gYQqQtKjQl+KRg6eH/NVKZYATvLiVsBpEXOWREhyU+OKnDFSL94bz2FrqLOjD96pdK17S2abkHA6HoMzvZazTFEvhrzNurarp0QM4MnWAXJ3zx6crjNcZGii9uSUaouvfi2Iq4wllUt/hpjNLZL4H7QsFOtVnit4N68MbAmIS0SB32JkZ/d5HJptalQw3nX157dt7oT1Cb0NptYQJoMhMIG0JB17AyHzmLw5DKcNAo6Uw1UBTwg5KB3H0omf7/ijQxuh/embBhKm3rCzZmakhYeT7Vc4Eolxlz3TbUEHDg3evZeaK9UGtrS0SHB7OvxeT30YkrUHKsAlw2CvJk347wVqbvXqjY6kLeZNlkXaUtw+Ws83uVIyZWxMb/+gvJw/8S94D6YyohqkB1hkYxujxN8dkyQUlfI+JNRTHK2ZexGikkDbEdNiWpsjbQx/o7dfcwgqvS11zAT0z45oHS+XsELPlm+Ob7duQQywtLatX03vNZCdhs/efrIIyDtDUGX3fs3qxJShlmYxrRcOMZdP2ne2Ftk8My3VZo/oV7JXFVTbwvcrZmEXzI2MYr05ACIHljLRATKehJDwhAVZF2VM5uUPPhlD2S4qRWHrTxNu6uFPph5pXS/ZjkeHOzdnhpmpvDWa+Df5XcHn6QOPUnpCTBQqNes/xRMCuEPKCxnR+IUX6xkylR81yhRPooSnb+tTu/IpSoGUOzU2YCFeyAODVdGFlKev9wPOUIloUlJldZtoilhYaZYizBpWdhZoxgJiB4eTSZkAa1Bla1fQwUNxLyQp5bi/fycY0q1ZPQc5L0Z7UFKCTchpWDJatRrB4k2BYCMgpz9vcDNUs3LFYQkErktL69h3s7cLh1NWKoXqy3c88LZPLJ5zsC0k9ck+eCUarthgGnaiNEY8Di1+1l56ZhjDTOkFfU3fimYOHsUbGtT8XcWfaRG0ZBu7utp/X99S7CpFWuAJqEGM3EBUQPxulNpFuwb61zY8dNUr7k6lTX637s9Lo6aAqlG4wiTftROqC4+Yg4zT7JowZJNHrfR2wxFjM5ngx9l++AuLFxHzJ4MNu1hee6roO9C0tpS46+l730DKOyk3dhhJJhVC4URC3+L64F88kue/ERkNldFUT91Sxf/EZwvUFMQJG/vZgqJ9bXsPw/xmtWolAfTd8iMJbAKHm7hFOIIg6U4BkJw2K1DN/xZwstqEawa7unPIE6M33jt+NR2+g+CxVS0X8ZcKI/JBmKThI47eiPzdCtlA3UuRpWPRfPVunF6tSMFCneDtPRn7bSwY/JXFX2uFTF8dbchnjYPqpgGsIbDVVxmvUBaH98iUh+NZEUm+TvzkhFhPHgL2QDamnnIikcJA9y3BoA++s1IgsbkCzt/OgIX3zmNVfg51qpIWo3MJTVbtKn4HbN8kv8io+MalujptB9bfOFLbn5mju8FkFPAAuCBCmB3B4LWefB8dY2Nd1RQ9Kp/Oy+0E+cZOX/mQdtwJsQDS4ZoItEbeU7wyfASscAwf952YmK6yAuuQhV35k27gCZ0RhGVePW39W+Xtiib5BKi8FVfMnkktbmZjSqeErwvE/7xC8A6WR3zmprtgSuV8Cdwf+AQ3E+OJD042TCu9wR+mSmR5tm3HHd/gjNJhBq8+eaPxG+a6i1rOvogAAAA0z8xvX28qNT5/zQempdOOWf0tyJkuXwvwYCNifn1LhCPUEVrG9qwnnOp/HV7AYMIbac5+gPxpWNJshqlfEPXdu/GmoKOhKtb5QB2VN6GTiTT3p8L4GSg189HumDNd4vw2jcCbB7xfNkVhvvHosIDtOW5cDIfHeKhHFsRm5rO3/7I8sD18QpUQypaowNG+T9T+j2GlW48dXXnSQfQSxRPHSbZArIgM9dwswusoS0gj3YqJUI60p4wnPkiKhcH/Kx7rp0nlAw8h0MAjCnSSYcCFgTwEBJQaqmmVkTFrnABCo3bq8tUeOrZ6clxC7CC0NMNJoX8/Jce22AEeqzYhxvxGmBK7IeyiIzHcKcsEenotB4+QqgrtD27rYOYGz4sJ8UwgndrxVJTrROPHhn2SMxuesq4DQl60NZJcCQiQvFu2K4OTNAyv1dT29LzZwh1/XNJ+TN+5X+KHRtCt7quSduRbiDJfxLrp70H+NjTWulAt82RKsy76nwyDF4FvthSA5LIUX8PQDF+xgrfucFzQnWfpI0KUetqbcBhOlvrEvCES3nqXZ/BnxRlwptrWMSAjtUMYM07SkSkhMDw0ea2RN3cJUbjVTjrJtCApKtZxXKRcBov5W+puG1L6USD3k0QQNxg3VMa+cEQu+W9kvOFpKxMVD9aZcus0DZXJZ//0mLZXnWIzzbRQZszcR/N4IZHDSto+IkDU6jUvzSVlONnjZlnx7WdHo03OISIevS+m2gg3Z4nvgBMuaBbDdm3GSIcM8VInFyWzEXaeaSMwwsy63Wg7re1NBLLa4chXCqahVB6S5ZkILKVxSBrkSo5MU3HuX7EGi6rlYIablMhUp1lrTdvT/zI01ck7NnzQfVtSsVOgtVAZ0iNq6R+wbC6y1itmvMHlj7GqRC03sHoFwMlqhNW94hG7UZ1qVvqlSoJBC6R4PfHfP15xy8ZNj0AhRdbyt0IrJp3Y18Mz2EUJfkHHj5l0aBSSniFzVJn1BtlU0/MBS9n0Jf5xM/fuHRero+MXQ7OGiqg6f61g1LCqhmnFj/Q3OZM3YuZDAskN67OWsryxNKNE/wnyh2yEERmsriY8kuotBX+cctEUY4VvWIGmZ5Xgd5bCXXSIHZfmEhM6ZKUJZMCnM0TBZV5RfgFaVLZv7zWVglEKUqLptRF4AGEtD5CzaOZAdncZXddnB4xFOEgUNR39zu9wQNRHysborhv8G9z5LwqkDBjIAwi7pbkdhA9r7tLCvD6pBwELeTYBMKBoWLCBGMUNhyKgEkUDTwQz4kWX2G7bdTS+Nn/MKWt2cfnWcGT4QeEssvOc33VGSMvnqPaoDY3EL9+Civ/aBvOtHhUY3IA0ms57uyScsJpVWgFhMAJ2O1mQoFSfkKo5hoCaO/mqGFMzaK+9z0ukUKzkQn+RkUC4/eLXEFk3YrIaRxQD2na+Y1qUjAlm5Lp1dwQDsDZdLxtJ8xPuRNW6bMXR0nu7a1RC1bOCz9Pc0tY29ndFEAlY6AAKUuLhaSJ9NO3WAfI475zMUPdqSL7Lpdv+/QW5M5vnltq/ShxmFG9d8IbYIvjb6d7gtn/XGeMeU9wz7Hdqrgly+Ii6t41P2BaW0qejTOoidE8vMASSsbH5cfoOKuz/SxddteA+f8veI0/a0hqG7Rw4OzN4/vv6sf2kjozRsNw1K/ftwF7oRq3djXk0MeR3f4VGDdqIEQmUvdD867DOZqFLyemgvBeegjejYSRUoFNtApXln4PknC33GL798Qb0bmPB4y7Goo65xRd8CTjHyZv/9U3NkE0YVbpiaYYdRfgVJs5rdegCSnujxa4jKIbUxYfnHt7eAsgJpOSqtbt4dyutKY/2ZLKmu8uCCGZjAt5nX6bb/ur+0m7hXY9hajswjx8pYpT9dXQqjyrW4OmM99BVevr5PwldeGyQjX9UHYBZACvAPOzOagjKItWkH+bnGoClvCjadkO17eTBcIoucfyJe1A9VbLYvp5Doizy3ZgZEbhZvP4b5XZTxWfcQ4C/ZbSkIs9ky7Evn+oQ+Y87vlySDiTXaz3nyBr7x/a/zikrcpJP9urJnEUI1g6PR/mXLZ92EkQUoDAPIlVIQ9f5WeqY+xqcV5U26vYahW/W8rMUs4F5yMYVCxK5/DBv4LnshC42XzarIiACEIONEZnu80Z27s+ghvuQMoAe0I3wMTO/qr7cFIQcgYCH8NM29MlTxWB2VIEByDOTQvWEbKJKCUsF5bZqUBoAd01m5shhrhJ63acBThYQPUrLesuGfsZgzhgz1wwGvoPV94yAlX8OFjcfcLP7OQK0LZmV4UWXgEw/JhIC+7azPYtWDBQGZNhwtFdHw0im7o3BljUGVlFOoW0u2jye3tDJoeQELuACYHeIRg1xJDeupBH0b++RGpMgkqGl39PENYOn/TTv1PTPNIClGY7W9Yst0Gwg1FK4HT2Aww12KRNwnAD9dIPbMmredYACDtPCFxk1TWsNk5aWnpWTLW4sRntx5Ieec5NWz6gFbQJBJlv35PZofxnEfXDtmoubSKB1YzUJZxSfg1ZseN4PG2o0MsVitSdEgZ3UzTU4CVOkVeAFYqN/pXXjWBjtDeloWR7o8ScrfT11OKXztFAFYmZaxKWHt29oEPuOxqKO+dV71yuvntCVUS+GmMKxuBLL+DKqbx7ihY+9ae9ptfWOm1orrl3KskdofQThwuRiwUFteGczthYO1aOrS3Ty6vXASIUXmzTiAnN2xwUG0kikqgdHBTjfCUVyD8wEcTryhW1ZySU4Gz1va1d3UMJe80TVrWyoaKFHDh/eG+ti5SaOC4DCS9XNofUvgwLGrUXWuUKGq5W9homz3N76jFr6Zy/myfRCc1o6ibx/+tS2Ih7iODeNAmbl2aYB1qQjIaLfn2VpG2OpSIFEs2NlSLNsLmJV2/N8T3yDPg+pFanPrysq7rhcBylfhe3txZsiUH+bFK7m9J0zPdqhm/Us0WrxXTV1VvBgp5lXZLsfSNxt/KgRZv/kVCQIShlM5F9HWimyVCcdUaTp134RBo2AiryihxbQ2ghB9CKbak/9QrdHlrup6Wf2kCAv4J4XBxNB6uho2zTRtKmoU2lhVaCB+TWUqZXQMQZdSKavHczCTyVPhIne+5gL59ZsiohSz8kv0rACa7vfeP6hhbIoTlnPn79hj8DCZ+VdaTGwXBtyshZqUT+Ek/6Ru61p4bs4q0ohMxOVzRg38ZOJfQKgsvYsRkucpVSEmvsbGlbN4Wmasm3pJOMEqq4bqNffqJuT2lkhQsmJCtCwfM+xYl6ircGdkSAKpBx8KgJpHFMrH2hKln/sdrqzENEQuiPc3k/HtQAk6uL8eyCIEU7IDx7uQbq6idMympDksjhIHon0YUXwGbNW5Foj+q1GA5+8JOwEIgPEC96J1PxNRxz5zFLm8kVc9iS3eOMbmo3S2TX2jn+Uvxr+lU6VuCSZQohTdV6MrPJO6dGCpmCEDRSNmPIaZYi49sT3wbd4i7V1O1Z02n1ZZDc/dIKYFMWYlwAM3tGhJifAvptWqjg7R8jMjSupvWtYtwRwitDLa+Ih5VCqy1gFQjPAhUdhGqDcm+DpYxX+b4JKLebTPEUxXVX+Yc5zMMzcqfCCNrF0I4Jw4PrOXdRgOSqlNSen5hHMuZiLzFn9FOxgGF1RgVzBHlp6W7lnnrww6KX/MemnkbBNax2jKi6XiNfNOMq6ccTHO5+kuL8EBRUPA/VQzG6p/tCPW0uOLn535Urwv/KBswY/6j4djQMIaPro2+cWF+ntvk0DBdhltLDMMyRfrWI6rV4sWEmnhkr7fhZbSvPcebYD3dwyJQYQgwsKiZsIQ/CwOUhqBztW1DZcuWjm0TxzCiDHsOcBhEfEwp7igl3Har9jnPHJN38UefciZ2/5Atyh/B5/EWJ3DZNiABqWIn43napmeV4JaDMdEu362lFE8FJ37JbfFfv+OvGz0x57ch5K/e0aO48xDap7tqJ3Okw6BDkrr2F2zL6UlryCDFwi5EAEgq5b8GRPBPdNh1Tg67aPiXxmDwmaBl2Ms+EotCdkdDORutjIVsookCEb0P/rTH+gUoMfD4pY1XFQYQr4CgKvHcOc8M4TkFjq4nDeb3cSFkwGEnRFoEDjQaHq0ksnyksd8z+7k6Kml1uyWN85Byqv/1hEcXQsSVJNMDpJUlnIPmeF/MVS0TpK+ksusD+iK6ra5KKfNfAZr+zMrhzwpvnI9JoqmYMbjalJpAFisSEI/j2Ipr2Y36UaTHvd1NoYi7QsnIHAVuxT/toCocomkeoXkq9no4ik4B4myosqTkT1D8x4i3dexxejGmKr0/71scmU4O/+cD09WCbRTPFeAvttXvIc2b8c0W6e9isiaoNW07ovkESCT2lAN65IEASFswf7P8FdqQwyimgYUWift2FQE2YyyjZrLaFTPXHwb5XOdX10miJxhAILapa2Vg32LhxHTxuc0ZO+zfoTVmuGVjgYfxSdPyParp0UQLHrOLsRehTkC+Nt2BVnEDr6+xov53zUcTsIE4sSnOr31fhqDjvRgHrRw1YKPskNUTfyk/YPOnXLC5zH6jX9m3XhmdTXgIg4AbwFDJJ3hjUBRakLCXPecvUEKNwQdz09G24qm5VmtV4g1atzkRtwmg9/P4xQc7ezzreuscJ2qlFbgwGrsuYKS/QCdVJ240IZxLbvfmK1sCOqH78BjGEtMxYpsBGF8o+x8D27dtbYsry6+7DZSdIMyLuCENa6FYNmUxyeUKaBxTI233Cre8H13/ySVu3BbIPGyxUrY9IeceXENHKI8grVc6RD6pL9e5ThtpLOJg/tZShnfURBKL2Cv8X9lr8ZwmEzuBHPtaYA15GJeoCcwXsYn4syAF93XVmSTksMR8KkmPtiZ+cNXwy+U94GRgY6oMfGRIsmcP+LzY/rm31fOnX0flJzscQlaJRut/VI2O9G3AEVUUC/nUXUoERutYtT+vjdiX++Km1wxX3YKw2CaY9C6iWOooI7tL1pL/+SWimJ3Hyq8+mdRFaDgrwwHrcfromj8hrXHRyxbxJMN/3tDY6A8eBVNAyzyzwH5/2OR+ToW3w5G+PzlvBtZNUAgKogfKWCWJubgXeYDp4YohsHRPzQIVco7uwCqeryuVqduPrNVFOMbRWWN6k+jk8R+PKG5wNe00SuhGI815J+GtxsbU+0h3kdRPxJl4cc0Bato8+diURoA0meA1/M17JPsanUignlEwjxC7S3UCUqfVR6KRfGcDHgrI0cH+adpULOTdI1WxKzWzlheabKeGr9UxyZYpf9AJ0khdKtvJKJHscQB6W1edzukCjJFisV3l0cpShnzOf2XKtkSei3H0tXA5EHzSKYDXrdNOkrq/rLeZ7bMEc5dD7PhXw4E2OchofpdMyk+NnZTXVGF5durSPxh28Wx6WK+5KjjpokjD8KVmZoH8XG+y6CEVTBnL8W4Ux/20lTzIp8lcxnD6rU0iftaet6i9AE1Qffh9ZbWNdMZ6Cqo0cWeSjYFOcx2kAoNUlIfXMIBDmTk6SeNlujrBll3UCLjYNZ9UUkxGXBhHn+C23LtfqtilmoFese1SO38QPW3eY94rLSnl6BJ/zDwGLtyRYPv5lngUjavstzPxpRSJ4h12oQs/yOS3Ue7TVe4BQDGHDsa9AkZQT00c5/o9u5Qr4dLHWdChKwgkdaCQ1vshDOFfnAdbU8pmbsumPCHFtCvkMhzfKgNO9C2jealZoBOhWCE4KYcj+jpqB+NbBVDBZ3AHUdVWv1/kLyXoEu1FnIkG42PjE/1qLS+vnhHwmW+6UPOBYrVWFTfa1twTOloLii8rVqYJ0ZCpgJeA9gJPH59CZmN4mjUZjOPA3L/Mmo5QUPOZRwSmui84hySA8n3ImIhzKzjRhQvzGBGMUIhDh8FYHuTJgKBdbhitpEIHkkbE6QwjPU8j3PkDgQ1lIgYQ74sXSautBkGvNNwra4PDeFLVxD3lfEgmA6Wns7X9Yh4rLyQTlYkR9XR5YI/ASQsmr2YLPT6K+zRnbOd/3a2nsIh+ZwEt1u8e3GAF/6orpUvXuPzw9aOm/fgDSKtDAVdemjDIvwCqpWDFXBRIAfSFwi9gFodttdpUNr76NRfAiYqMxmJyIi4DfF9vCyCe1anbCKPfIoi3hP6mYL2kHi6xp0hKOCdEDbANrDfjdsVZ/wMIJRG/B+SIwQ3oTzZPjcwrtbZd6UCjVsRExgxg4JI9JarFqND0CHV8kz18mCpMTrNvzMHUwV21pRtyGnrxq1Pq+LTReaZc4ILpr8YQLugs5Quu7lTX8J1aJknKwAvDKypC9pvSxyFJdY1AlOa7va8h+HKSJyIpYJSuUMzC5IROWI4d7j6kVFqxlx/8zWVP34tokFMyyx2QRe3UOf5A7xAQyc2bVEmVNRfBSoUSaRRS4o1c3UosI2NHZuCcvuTrAITOzCA1EkozFRw9v+BlCm4sE/KXIP+9/Uh3PsN1SkESqqtZUjCtm/+E0x3KnLoSeEN7OYEi0vj0U3l22W5Zr30s9J5lf7qHktJWd0WvKjrHuITn3d8hQyzVKGD3Wfv91d/fuZHuoDNq7X1xIVF0q58KKVhCbiC5SrsFPFeuduQgx7Hb+b6RTU3kbjVCEVWruAnKfJxYFDMZ/P8XQmZcDiC+EqvIpE4kz7441twnyVaI0VzjcOmSvRFGLL1xithWPbiPd5Dwb+qhKgpRyfSmDvE/ix96Bs/xjKf9dqBi/KSEAfoSO7vB0HN6tWD5CUnxhOGxX8xkSVEvwZYCjNzv3q6VKQBL3/ojYd+Tc7+OFoBdvy5Ps6fo/Mh0J7A4Vc7aLTqRaBt3wWTgCe4ZONat7lBk7xBN9fIl29QRwd/msGF7DzOqDxuideHd1YAnETcVftTuv+c0G76zSj20DKMBrNHVxT+BJCKm3TPOjjVTxZRLjwMbr1Z+OqGSleUKbrtrYDSF37w6e3cJrvNTJPaLiXs/5Aqya791VUofNPx9P1PPc0wlEmAqwk7GCX7ABDKoRj8gPHho2D3w0Wt0H0OGxfW9/6n5Co/J386vH0AdwzS62ZoG4TG5cQeUW6RQsOjHNWm+TvK7b4DSe4F2MBv7cLr/ICVIQqqwqJrlTlthpB0sOkf7jXEuWA8rx9s9YeXmCRRrS1/5DUKSdkQj/E4Zx4NjQrdx2timBL2Pa4FdKyZ0zAeg1iPqOLctJ8ycyhLY86BpSjm1ufZ8laShnUPUBhj75ZFTI5oVXvYCYkRrSsNmBjOx803grcbN4wPNKaL5fz7SOyl/73EdCvvFpIaBaWcdbbDnj7HXKbCgcymKiWVZoi0KwciKNCkjCTYqJU1TXdtOwOb+xZwuuH1oaH+S7BFAqyUIXvcjPArNBW8PZQ5q5HQ14hOVB+FEi8aUuT21Qr8RAipDf/iot3cxFJdfb/22mS+D/p4X6666MsPWE+r6iqY7fSA6p1Dww9u3WWy712Fu1J+ExwThTYq4UDZVUBRLdae3SM7Eo8cvr9lqDZzqDQsb4bsyr3b0+yjKXeE08V8u8vwkvyLpGrCbgXcELP0Zlt7g6xLIxAyNIZobXop7M03zEafE/oJcVXdQ+ENIv34NmFf99yeFpRL5E0pFn7HuIj3Zfc5mnG/aRSiRAzMU5z+sD0f9agLEXXbO0F61OBhHYtoqLixZlc37tj2bkoYdcfw0TI2U3JEsijrBCBzK3X76waWJb8JIOHBpMpbcmkBhE2IswnQhVhUyiCvM9aE2tzCHUSsjo797rQz2cMK0cP+K102/x5yCxtL3hn7XKFjAb73lqsbGgbQF1hb5NtE7IKXUeBGWQqYToQF1HYzZGbIkzPncwyeynZaDsWmKkk0bUYFM6GmSWR4w7XeYAlRLdSx6tQL7R/6kPglCPn2vYb4BHFH4NZuc6oWIXTSFBXuN7611Ajd/yxPWrEtUy5JApN3HdsGntxcjX0kqZIhe3En9Bjwsc7+e5QCjomkjNJzCNGWA6xb3SOVzUacjZyJVvckgotjp8AAgjcu0pcky5kLhQphA4u3GVNP8id0pZsLNpkX+GVQyTimGNyXoDiK68mAMfqyKIcd+L4TRrALdjQjgRCbiqeS1EguV6hWK3irz85lk43dAxZEGZKZEFHTYM+iKFfj3C3xfGBR8LMfruR/oiSJb1ojlFgEfG2OYyI7QzErZxx2O9mhjdgHlBPyGu4FaNLTioKDKtkLL2moLlaURrm4NM8owB/YgKFh/k+J36ki6zUV6FE1FbtykiR9cwWN2S+hTUAFDN+4psPPpm9ddECez2OGLhVOSxs4uj7qyeJ0/yc9PoPqG63yXRSWgMhQFKPBpNO8rAo+QVkwp02sJ17oVNxl5ItcXB7U/8OVQZnUcb+9x0x/8JsISsN9ab/X7ZaGXO6yxvBj6HVyYRYAYXXE7JQ8p+uT3QJqANR3lJFlUqxP9Tb80Ywkoi1nxTd7SUTiD8MubFGRq/ZdiY9en+3o6A/SXFnDdsc5L7Mf/6BFMMgu1NLOufbqqGetKcL5qVC1wF3paPtJ8v9Uzfqni+NqWUj3vUfbEkJJDzgnHdWLmm6bBBE9RT+9ksu9xvt4zEO4I+XJ+CCI8BdNpXmYOQDruz/wtvx8vPPiZDIlKSYdLPOcP3wnYeXpCKlyPWCj9KqC2CKMf6W0J8LxdFUCHKI556B0FGqnGbIw760pLtrVjTsAsuvDrWoprQQuuK/uJxNa0a7S9Pog3AwUGlZc6RR444XbNDY7Bm3cLwTzzJFhTN6xBT/Fa8/ckt8HsDPqaRoTlOncQiuVwfwPMip0LdmcF5QWzLtjaZKN7BYLW9ZA2Wig2CjkS5gJ6kiqKBxij6dzN5DWVz5CCbLp9cqEP3bnnx47+8zBbbmZ3vW5kU/QTi/jElGrzJPo4ZE/UwKJIkC8dRi+n/dkmb/Sjat7h1QApjDglfSqFiT67BydQxzSUBNnE3uVA8+pSw8ykMKlK16BUizeiXpEKkzMYkqqTM/lBVXeI1Zw1ksoPljFwF1ZrYXORKcfnWwJN8FLuelXFynCqp7WHrkvASeWAl7xvnh9YAoWzyPSn+5JZ/Qx4dhcWzsDZwGj92rGfFrJ+UZSG+/ERm4scpW5hV8poLrprxgGXya8JEY6ZgsZdqgsJlDKkRm8HOI/FZZl5IDSDAs+9rriYC9v/GRKKiOFN8bNhLo2rP30xi+YVZ7tMqbo/bveEvU6GgbYJ49isUM6ehsbHxxeBKhD0EZND8elOD9Sev71cZl8KSAy4AgjFSrP0+EmZTKJxAG0U3ANtOupAtv54bV+EGr08xAoy9ZQA+KRW7v7ccf/s2KoygRPdvTNYZaj9hiyP4xI7hpad6V1wZ3irRvE9ExoxjOpXJtDxYJHkLh+tgmBIo3DiU7UJo60lzySRIVd1HyFdVXzODqIsKi+KCVJEsKkUE45AXLh6EWcNkdny1iH+IzzEhhktyPZyaBkG9DJ2A2p0oJDXEv9Fpyd+hLdg+XH1vIcfElkHJoAJjaYmBB0jjfwmXyjSuN8somZLVjtxsJfLb7dTT02bWsW+PWUh03pWCwLrnV6IWYDuLQ4/9TkoMkgM7JFyNP507YSpTa025ACnvbpsj8kyMvva4RAyDYx/m9yqqGxnVQB9MvW6AtUF6tikYLI/v38Gql7uUFerV0ZJJs/EElytuzYmIK59lEnBiiZDjCbJAa7g/RFhUiiIiLCG1qJSBVJ5q18wfagxKSKY7vfyoMn6/3M/qOnVAjlVy0HY2XS0KbHEyxn4hBIx3FdSEY5xsE2WO7Wj0kCWM3jI1gvVHXwydAY2guWch2XbhDPbR8O0Io3DPvrKrmmcmcD3KAcW1egNlKcd6uormM7dpdOJt1SrIpG77GJgyElWb6uE+Xct/WwMmmOdCd8aoQwrxZn9SxWKf4rtxfaOKhbEnQcSlvZefV2R8yPMMI7eq3fvqzDF/SI3d47jwtIT38rp8FmpEAaINxxbOYgCqhlLj5O9z3f1bXDJUjBPE9R/sco/UtrmZ9zrNAuvgHmKZgnoPuUzaEJnrbtD8yyFt1Z0kIECAqLlhg8+Nx3g8RhXoFGEamUPELDkj7unw39dXnHCLb9k3SC060TTOzaq7Myc1WZonWJhAd53yHed4Syk6WJ4e0zeK840K6I4bJTAJGM8PU02gQ+gSEyMt9MPCsglBioGMeIGfKrV0TMU+66/gC6agFlzw8LkRausnzl53g6QUsXYD2ZBgBXxSO749ztXegW9Q9OZD7uzi5J5yhYSThnE+5MauohZVNOnAsDq/Zx3L16q4RE2U9CkuWTt4pvqSUkbKw5sfRCj7OByBtqdz3J1GuwCEhDbssuoznSga2nVkG29CUhTqDJ38mO4q8EgqHwcF6TAYvWtSXrMTz6H9hgN1WhmEVGjYkENE1az3uhS4F9mq7lmqTVgzpMYOmJPAR6ZCBzYJTmVFxeh8k6syPc/GLVpssChv9DrKgHqetqC2uXkcs0bQNo6GXyvP4kM96mkJe0P3E6IY0ovHpehX/o0lvh7u/PWXSNaKocHtXccEgJmpMsLUsWvuKHg5gmLVHH3nvtW0erzpd/ZipWi64llnLEB/bqklcL95ihapLwC8QtcFv6o/+WrLahoVl7W+1WenZtUqPHpswMrRboJeiDnGxy7a0UDMJ7dimP7XRIZr6ofT3FS4lPDsjmfMDPmRgQkxZd8RQF9wRZ2wQUaJ6bvU+G00o1TJsJdc8Ip8vmQr90GdxnR+D518HNQRQoJCkHHD0ZusM06J29OaPPv3CJ74uLfYudm1WbHWWHpxCLoXyqcNVP+cLACfCYyYsJWhRPixGz8ExSrXW9amCNTybLeE0apF8nA7KZcVYNRnmEHWUP1YjN8A8K5utEZk0FZ28p46WMPY2NNfHEmSgcbLMO6J6tGthy8PyaTZ8Eq7LPF1dVVe2qRn5Wzhl/vrPoQXzEiWtLPuydTDP++OyJj0uYh1KaCWl2FLYId8e/8/j/SZDsTNfZBi2si0q8If9H8Pv1QArsiFRBtH799sZaEWoA2Q7t+9Y4L9wXTcOXO2GET3jx6AkWoIcgVP0QQG+RDI9YkWI6AjbKEU91m2ruJclNuSlMfcrpRaXNhZeqNpcS3CVdM7P7Y5RvxHSt1H7fzoki5zvyEZ+F6HHDDXUgP09qo0i9lpCA9vMTH6wmTHUNm3bVsI2kDGh8zHicdoc5T+S3YXa6rmi8DbrYOFo9ba3ZOp25u0FLUO2NiMn+dYcOg4/CAAAAAZOyxcB/msLkFssoD81Jc8ArTbSPRrkqRB5/VV319TUJNxuYRLSzq0g05RlRRbBv9qejrAWp6AC8MXbsR9oxXqO7ATd0BnVtGNPcRdUlNw2RU1mX8kh7iaf1QyMQl3bNKifZXBH/Rb+njAlZTO1wAl+B2q/vjrBHjEWtuQmCeaWjE1o4cYd4zmbOi/VBpG68NZyUC041sMswjdI1Jydg88xCZ+Mr+qDQ/qqMCXMNvOYnfavQS7O5OCOUMRutT6Y37TgxmwUb6BLSxnVQeup3TJmApaBizUfQBytlcunf7k/hpahB3FYWFqfW50uhHNBjeClzABHBxGmJP+Emd/Tt5nluxHUxjNbrJIOr2ramsqIK9ONFM46QeYt0JUbun16dvqQ0iczdTD86iwUeHatMks6WpQnDMpgJF6Dx+fLiViHQdbTdpx2N7q8zjCQDp+3m8qhIdCcgT2RgVTl7ha02Z/1Cgchu4XDHllEKfzDwLiHMLspacp9b3UUvpotyE2m9e62I23Mi8l9rtKcb9Cn+3uDH/7hkohAwwAUqX7cwv7fDy4BMvwgtmiW44YMPVCDI7accrmfRoNALY4776n/AXMTpA+Ngd61KMF/22PrfTbPhwmJNr13k6/QmCQ7i4NiJ6jMztxO81bCpl2Vfo9IOUx2azREQpSHZKgNN1wcWs+O4uc64dU6Ugp9wu+GNUlnA2jULVPxSvAgb8a6Hkve4Ao4VmP/bFN70dRY8cAjAsfpu4oxKFYaLgn3FpFMxE9ymUilDZeLchjQtDrnDB5GT9kNtBYwhdR8+c9ZGbCHKnmQn9FDUEtLUM3uGmADC93wccI/6wwzSDYpWsNx2h6xOHoaGCA/6NFoAUr9dw05WTfzQlq+B6dFalt6gmwlyhG3made7qDFNJ8/35uHlXqL1Mujk7a8oKaUcDW32Tycg1ohDuBFtnCEPkzkGn3Ffu6zPghjZv6iW/zFGhdxsoVtdsd+PxtV0L+DYGN2p/CzXAsdzewy74ZIx3wAJppbQeA1353I04yYQ6UwahAW4AOR5SwRW6GDJfW1rXCg5aYLzxGxmiN1vJtjbqdSgO6BjvSLmSSEggT0v9KISTgEdgHAbialPk7DPSXYSLXeV6SCREyHEO0l0Mk3zJyzTNhYd/dYeSjyumbdtrcX/gUK+QK7+0QQ8K9+Yg5XYhzVD6TYdN4yA95m7nOWsFdUNJ+IDKqQu81JiYR8SLMKZiQLvcQDqi45KIAAhuLi4ccqrxqRKSaWxHe71Sh2R4qdbUoEGmNIfDQzaCdg0pJ17i2Cuy/tlq12pvNUnBzjqEN4xeHIeyS383JF2uFazKZrkr+xSneCb9IXEhX5vb8wvoEkkyxdUwhDM8DdQx+lHq8x/xxI8epDZhF45CGjHU5pCkYnbaDK5uA5mahkP00TqZdxTTTCzP9AUEDzgs1+KaaL1fuizCXDhKqIlkMWyW7S6fW5pSX6f50nnaLdjKArYi/yg4dMh6N3XtubmAvZn3OXqbKKEI1t2eIq9rgvgIdgecylgQLjSiMLrwPu62k2/nlt+wuTeLcHCvuJU62yS05GK0SYDomezg++4/jgB6ljILdCr6UqLLZINHonDp5nR3yJBJ5Jq9SAD5zTrkvGy/S60vW8hIF1ntuojsLJ3FRouPWfWhK/zyRjWg9fyIbxK3gMUDSo1TqDeQ09RQz6gcZF/A3lGuzPoB41th4ITwVE3uC30UAfkBBUla5zt89cl7heCehoO0RASORmnJ2fYd9SCL06Cchb4r+XUTXiInOzAxtLaq0uXvwUhQMmkx5fIFYfz8Mc+bqUYdUDY2xiTvfMWxcVnBU/6KtTC7AB/ZaKBTumnJQ9oROIKQ4c2jqoBm89z1o0N/s654Vsi8YwdT3odUNPbIDMrBqyJZKZB7RYSuU/gHXfR9Yl7/nbqkDRzbiOC0ueaCvc9CMUY9KDLmUwLkInFgzlw0L3hr7juzkaqp5ftln0hnwrKj9mCkdRNdvKIzZQ2BC6sLkc70H7G0fjzrR250WnZ39B+7bYnBLttJ9hvW9zEut/VMZR0zcl898SBGEFrPIvl17NVohr2iWAXv2mzL5q0wLm51IVdVXCbUvG5kzLbIDsBHXTqF+MQBttsFnrSxgp+mUT3CS6MLHUCsBqvMegvkhli66TJAqrnvwxxBYPtuD8iMpMUYgovnwIGBTHj8Yo+EdJpa0lTrXYYwjimNddv9Ik2MwvmSA4zIVdPFsYvwaRoOJmzZaTBY6R/WrrkUsAFudI6pCSlryE5r3ZwTQQpbVuewdro570P8BPeQPfO1x5CsGsoCo7BvUkvZEOpTyTq5+HX/nPEA1hTwX9vh5ZcPj2eVVNNfBNJ026jmQw5hdYy+NUV1n1sr7Lbpt/D0PbLtaQrcBQX+USVrjpvd/y0hFsJDF6VPZWZ/mVc8p5aoNfp3RPxx9USc9fhM8D7UxWJRqfIlvefiOiO8XJzx6gt9z84A9sy56WAtZwYqa+DT07eX6xndtHU4vofN94MybeM//Gi4++LJQpmZ9Vp5fNIdsyGvxrTRKLCDN4du32J//MO3VM7l74R7LIIlDCVMD7q4BjYJrONq4D9/NwYHlO/PiT90Ktpj+tLxQTmmp1XYwu8md2s3x4oh09Tua86gEOMWDBTZ4z+0iUsKlmNcw10u2HbG9JNZN3oRk5IJgQaK+urHBQnorsrqyXYZbDz2RAQwB5CZ3AWbwoSR61mRhh4YiVtFLqfcWYjkqnnusrjCLkF5XHNGK5D4AXX4sRw45bSyLJDSe++O1Q/3+j+2N+guf8cgUSKzZDe/j9ZO+oTBmxuiAjUmxgLkggym2BCZyZqHasEbO72uCNsYAzjv/XDfXwa2AEVZtXH50QDD4PVkby5i0UheAR8LS6P8sHqEoIUkpy+7XVquv5qsAHoA5w/xEvOagxcfPj1sWok9NFrEHeFz9OYUCeggRRxHyH2Ww+7SUv2jzM9ERnzLt1wQjiKa6XDfo5Z6QneFFsWcjf4FS/p75rOx/o/IYAC7AGH5KT/n274xW2DJQc+nGeRz/wzFYUOzAmQgobF5TmEqikvoR2CvJE1gQXPKzlTPfizCTO3do9nRlT/Ab4fwm35rm+EydYr5auSG/oFOjRUkt1lrMzXFJkE50cPWfnQTZybXxYNAWktjUUES1Vp2nQLlPY0o6aayardSlod5ITgKSgwdQ0jzrTjl8xm9IZOIJhk8MRXyvfyToRLoocgdbGuFmiLXYr1hgWsW1TwptTGgMJmHxt+3wc0CvRxnf0956TMAS9sC95Voxac3hnGnGA51pFcMW3fbCYlXm5JxKZAWFco8rs0CGoRAGPXh+uFUTkZvE8idqMyf8uEaMLquX3TB3Xbc+GnGvjnGqfPs6V4ll+EiBfN2LmyQyph5yGt3U92+kc/y5aHdrbb+ZSADsX+Egi1e+FE/F4Xuand14VHZYDekoYgAFKRVpYhrnVEmCLvP4XfFtmoNgEo11K6toLQmZTRvDsE1Arg+OfMWEf+H7KMPIQcyp6o+Ftv42R1gtXELLsQRtXmI+9WTXPEclSKZOuT6ajKLFMKriKWpo6JrIx1HzqKoOEpg4LBGvwOHos1pzR7RKuBh18WcnlUe6Ov0C676YEMAMRbSs+2C9/itDQOhMRGh8jQoYBd9+nTrVexFs3zxq/Bhqj3A1Z9GKgtM0uQwJw81/uqkIuwqj8jjcM7iCwkBCT7+s1JDHb+x8AUyifsDLJfJr2QWRuPhiYy0zGb4oMrWcyCrbVLm6SvUFmHV1UXhAj7J5xdpYoIKv1dKlpFNyxP7yAjIKEHVKNPr4vN7rGQ6By2l1n234iCueR7OArXdWjSazDoU3RwvTwkTI4Edr04AECgfdhbbAfhj2tUjSKR9EWCayi8YNcK5bTktHlQK4THKMccSuOaOFIURzG3X5SXYMaPq6PAv1TcBZQQf7vNaFeO+rLf8zvoqeRNsBTMAdmvwqHIydzhxQKJzqGQBmAVlUoHMZJOxZYW+xtRlDmYB487hbsH9NcwcWc4fnxoDzAm02TRscDpcpmVeCGwI/J1We0hXQ4Ymuk+XnGx2As0JNYZxV63RR8ogs9hniKnSmi+vEFaflr8gKmSCsk3MivRs96P8oE7EjQltIhqd41QyA1Q1/zuSpllf4/NRa8UvbAFGK2DNMgLImWe2P8+JWf6Od16TMRxXpdhwq0IJbEv6s2w+NlOgF+8hmK2WGcCmIb0i2hukFDmeAbzyT2ZwdhHO7w4aoWK8JKqfEAuAiDj8Yszm9ParQ2CdjaaEpaEIP+ddQ9Rv313SR/USifJYU/fXrWt/vqr7FbU/SNklKm8bQ229LAUj+vrPfg7+u6kQmAAVNi8J5cp8NcvJ2TgnDlqSFtmPRBOtJqRTY5w+oB5UCNx0hGnue2ZQRBkQElgGxx/93uHxESgUloMnuf9jy38kB6aEwlNuOYkZbBnQO2misTuzmfEOJGbaBHuvl3FSQZnK9xRl8RjwkmK3bnYd+EZy32qCGciKva4NAvQesnkgHt1kTH5m1/nPqrEahtV5Te7iuKkjv4wGdI9ZUXHg0ED6V96mETiTO6L8xvHYPZLij63qhKO177xahACFYYAAAAAAApX7IBSPV3hIKgjXFzcqTfnD72BXSlQwDdzj9GSF6tTthFHvkURaulPYMj7LycgumJ9oowNklmOuytAGBrhUBi1H4DYnso9IS1NYCjia6NqQh9m6NsBpCUraHn2Lk+8rF4wZX/wcIYN0gR6JilAEH61IaCQVeKYA1cucpT8HoK5gCFPJAhqHtAZjjszz3zNBUvca7y3iK1ePvULySifzg6Y4u3YNgUjJ8zjjqjtBmSZ575mgZhSB2ySwkiGLq+KYG/KuUhezdG2A4NMKP/OnJW0OIkzAALITct2gJzS//LRABSmlwlIcj/FOO5HEXzJCkUYGySzAWxqrKh1wyAnRd+QawAah+vvlfqLcAsbbYANaCLAbnWGAbOWGAbnWGAdCrlAS7ds4dbVT2/4cY+HfRVftKDxs+IYQ56iL4b6WeewKawJb5uBWQgR/vlZm/uJ17isFfxykdI+cE7xofaJpKrZJVjl2w34IUlr7BMHPLY1/55ufEV2cA71h7gWhily+FXOLnCiwLAqALBafKo4v51rcX4pm2YejvuxWzaREZOu3nV3ofOYR3gS7VkNfgg75kojmvu+IWlHkuu43etSz45FtgwbctZkZwHZjzBhWmSln/x1JyeLUn6+1LWyaMsEkqJzpMPsWwOiLsedczZMgXZYeMtmzIN1PYj1RajrQd5rO+8he4J2AU1kZssjYGKLjZXU4VgpztLLoHOzaDsBK3EXNhnbeZAl1sYAYppd+XToT8C21B1dIF4F71Dz8fU5EuN8TokPtwISQnz8tn/Iwx/oftYj1WDRdC7dax5vX9PZWSSSxyC+6wHDaoGeZLWxpN+vsuaBUr+lKX4Y/dpdIEdX9Lsdpelx4iuhedqg93n/NDyoDLhMufpl5q2gwbrqrv8A+xMQx8aAGJuG6TaqTWq4+Ng96IELcHenIu0O1UCAXkO0OJVhiyEo1nZNN/HkYYlcxtPkhMausU6oNWFZgrewY5j3Rjv9TsZOy0512zUPP89ZidGc6SP/OGnQ9pwTQHqAzkyuZ9Fzc7REmf6tB0EIl6wbJlClt3ISjtADMv//HECWmeaHvLrg3oqfCqL/7WUKeQd0nGd2pB2UPxMP3WVwlsZRhUOWVy2di0W1JaT66FlCZS9Ly/MG4goZZWt/3yx0b/m+AV9fO04IUncVudyQjnbpoVJ+E9WBe5AFV+7LMy9MjB9bBQ4lRx8EDnjuRndnTf/RkMboG9M6LqZ3yC1LwAYunR4Lw7BuROoorytNiW8Mh/dDAOtDUZ6Cg1mA7l1762lxuofxnw5riRFGlVwrSNdeqprWwy6TL6N2j1ywAZO1PZXb2wLJu7AO46QPLeEZ8wYr2kr3wpfO2oxt21S88zmDdH1yZQT0Ovgre1meggJ8R0cntyyuiCUD4EzttU3ZhfRkKxqRTdzIx7vJ2ZxGLhxL+E5PmFCjnmiTHX0i6D4eWjYkuo4DqbvwQPJAScxPsWx3OssEoCWmt03/z2rVlHFAUT75in1P7al9/Oke4zSRY6Y0bmzqqnBL31LbEetMRxzlB4jxMS+9ha1gqx3hlNxaRxjThSSC5e6Q+BrqlZbmzYTdbY6Xlpz4+jmzXQKNeDnGWWd81olrbg9Uq3fM865gOH/KbbRox0w/9wHjlqdhV0zmFynJ5JVWF7eBwpK+0OrJon7JL6C6g8HFnfNpMpJD3fBP4yQ+wWc9/ys0FHMk3S5XrCD5+svyXacT6egWBbbfSnGEmhqSAPrOwYkuLKh3WcaQmpE2uX0IJGUoBKKjRqEE5Fv+aAfZDC24vNvtVEAQIm3/ZN1ELBZ8FFFwOi/i19iKrwm5DhNLt1/TxJbPDJABKfH6So+oV4hcJrHyvS5K0hkpVpLbELiC2mciHBaLLiCFiB/DqoQuSIIMsgXkTh8+40LDRVfTLUO/WaxVLbJWJ+KfovX/rtrytawUARhWgwJQXicpzOd5Ft1iOhisbR7ZVMAYrEfSyOyeH+CXOtP1Aj9+a0VaB7MDNdJZH3slu7LjIv96Aw87jKjNTdUVYqvdxZQo5wE2cQcSATn7USH/v10OQrkkZ1Gm9B2JsvG21mh+FbTPYfCNxDois1U7jnjWsCJLnApf/HQdya2tB6z9p1WFx3Pn2u28JlRbREJT+rtYxWUtkM9KgAbjk3BndvJGkx5rKxfG2usjOadFn5oPIOOj70Za8PKnvBd2KAHEAVyI0o4kT/tl7aUw9ai6owR34hi85tFRdMUxPRXlul+c4G7qVlgFdVPgE4uPv4I3J9/nzzQspLKv5C9ym6B865eal1HJXqkiZygka9nTjppKC6SE1r4tP+f1Br4e67bRNNU76mq7xc9GkXCNSQPunZygojCfsGYoxS12lSdmJiyXl1Z0heUZKdZ2WV+BcaO3R1T/FFt5LWRGpOOIPEvkjkbPuRqLKzCl0Cl2tF8sfe4nYxlQnr6YUi8u8r/fMSz+tbBbva4ceba/tu1sd3/2OmNFkzot5fxQ0jnw5qiva0jAQN6LVpvk2TaZ4kV1sDzeknkDwYSrs0ZjbjIdo799xuO7AE5/ctjPdEDnbkbOrjaBCqHPCPh6um6BMFLwVTLa8NjEFYxJDF2Fzy9groTOkw8PdF0EKeD9rKdChkYnoN8FTkzvvZp7/uohypMtEZYDuZ8x1LeN/DmHTop328QlcE9CJMfYmFARfi3EObO7B6Iqacs/qiOS0o0hcVetUwGnfmm/OwwbrpGp6rjWO/iK01otzkDZHZBuLOjG2fwR8DjcYSR6pJchDzCZk2EZSwkpwr2J8kw3xdu/Sjlv85ieAqiK04J+oBhVyq9WigqYlDfTP+TTPpuRqhax9itfgYHnY2RaIdRALEQSbI1TDOClDk5SAzBmb/gtdu0qNMBYxEnYfPr0u+HtNL3Qgvgbre44FIn6Vy59qpx13310ypn1JHfOrTU2SxP9swJ5WT6sUo1Pc2Tp75Vb0U/3bmb496WGmM5DEBEWPH5Q2+FoyhB0eCjD8YTJwhbRPD/kBw9u/2PGZDbi6v3vFzVYNjNsf6uWyMlTO70Y/ZUFohiWqyYjG4/F5dN3I+iBaPseZVngQCgr8Gk8KCMw/0GKOrkA1gtJ/aTVcfJQkHohGodJtRnt3iYZ/UH+PDLLTV+Nyt4DJeNtVduSJ7HPWO4oYG8duc07gsE3tHS2gIC2leMq+JE5h6m7H1s22ZXyRKHe24R2qUqQ3FR2543Cn3g9R8SPrDG908VyjYjZQNEeySzYcilpOFzovflO+ThdxnpkIS/7+hV1WbByeRqriLk9MZ2xVCOOrUrngdiSiVNwL7nNPGQ+5x6TbegXkc+uYDuYyh1FKMkGmZSX9mjml9yf6oJw/4yS6S8kbPmueuZa51u/pfCRDqrdMIEBFq3rcCFL9mpwZY08ZXoMh5uJqNiYUxBV5dIovinh4UI4LfbzJ7J9fpsMKLP52fjIUkSMIqIjeSyfuqRcqc/3J3EuerwnrRTZRecAex7/lAa5lhvSlAs9f5ddv44jWQSwsXpS7Ti+eSnNz80N0E5XC2Y9Cx9dmlFwNqzdDYMmBWI0hFv/mH2KQRmzYik1sPU/VuqtUfqMqjrKJTaeDkDccT7V5pcmvH0rtvaon/bKBcG7J8m4MzI+Xo1jR3+SLYBNFsg/gfScGLUHDTIZyW5Fs0ojawynPnA2SPbEzJje5jPjhDqXGPZ5v/qvg0MZWEJMpm++2M2xIkTRCTwzRS0WPrWJ3d9CgJmTygsORXGa2XSbpLLguab4PrtTc36rSqw0Ru6cBEJad0yYL0wWn+gGulRt13ObErUpyF+BXnUutLnHdzRzdNpIBm8EDFKgq/32SuQMf/+xjrROTWf36cq06hQUKNYmSvTD3ZHhs6HNYH/fgyY+zHVTuUivlpODnhXtRB7PMDd2vBz/lo00mgph+b8OhRuWAiTm/L8tPGWPb9cvBIKitI2AF+5/i0uJ16+0RjlKVBiGpOmHlx5Waa7gir1tNJc5tFKaDpxJV38ZMxL83a/H7ZitI629fSbTqk0H9C99AkHURp9vZW0GveyKqCqb5XI5SvBdhBFUA1Bo+VsRqrh3WdLDQtE7gos65KMTxISEBRAXebrl2+6MgA+ZLmTSyd2Rl2Gk1qi1cF4mRcorZfdk1NpyxzxqFjexdhy/jEgbfJdWNkSMcWiaN+ozH9yLuCqo7C+INOYV4NsuS3XH+Ul3ADILc2u4yTs5NvUBYv1kOdEB4y3ZySHABRYQPD4mebKZDHMNIQdCl1r5ez2BMW+OEdzlvliLoISn1Rqb7l64Yt/eFyEy68V5uHpNXik4lBVCy0CtbU4xQKU08Q8pFNTl9m0twNI5VhWRH6IPuUvwSF4iMLm9EN2gBKqcitkAURIZMMB8UD7c6twkjLkaaNTU4OZqVsBahCT1vVXa1oWRlyTwRrbgzuiRJMuwcL34ZZFekL4ULcdzzGmDxXG7hNi6JpBI+0nZxRPqIEy1Bv6+LH+3cmtUBpg2TJt1QUmJr50PpgcsFx8W/CNkhgtlK20zX1tz30zfSPs37Z7QW9yX/GSBiyg2TJHFJyuZqhdbztTcy67h+3/9Vbl7eWj/Gn3MoX8Mb1v+jRgPo5cCZVhlxJEI3n1E1Sax1NOVcJDgEnAxSSwFYuCGZZdRSSVVCz/7AjfKHxrVygOl2RG3sq8lg69WxAa+yOBVCutlLkdHCkkdO0pAjZn03y5OZNUuDb7BoUG3myxwTjBzaVpdzsRcnrd7tePmKFpUe4YTfR4qvw6Z9gu4lcyj8rbITOHsQYDny96TTarB+4xwiTU0OI3Koi6qSXyUdlN0BjXadoIymRcIhfeYAmx+ulZ7LiChUVqL35yJAfhy1qb3ZNzO/96vr+IKCmPcbV8StqjRRydwmEfCkKqLZBcsb6a6W0bgzzYvdq05xCJ+Vd0WDW3hJ6zRHOqQ5yBsFDWMLwTQf7SrxUfIqW7UqbL84HlRjfoKYqarnWrZX5c5ZyuL4K7MaJ49Jo3emKC8hClW/3Z5vnunD3nYQfrGBepCklG0r652hDTkPON6UxrwduL0OvDYe5LLmbkAED2azywBid0O+NZ+ovssTvXMqcxweNJ+6JnX//31bddeppngBmO8bMaaXM+Bjt2yXh4AZ+UtGyLCRJ+3HjHYDp38Fy47FbWDqP0hpVmYNhr7DP7F2legiSKd8n6AW/x5C2SS9j/gG9Xla4+R2SBHI1VhoUeQASa1zVDSH+pRZM5SHMgKZz+WoVpUAsFjjcgZEiMBir4X6mTtSHsO3y2gXlFsFldEYPGZ4IKJRIZLznBU10Z29m5NxNCDLS1sukPKkmiOi2h+xFZRO/raRzzBmYfigmfPonjJ8iZkbihVqP+ZzVJ7ykNwiKVhwr7CQvuAQxabvfWF4qA/LLb937whheE0v3z7f4/23iNosi7zuHGicreO1+ZAtKXNgfR6I1/X2Cz++wZDHmkGrXS017mE7Bry26/08FRd+q4NTIRlDI18KxcH8nQICDBMdQhbsoK2t7mz2UdobT2C85p9nOWJ8gen0+PkESwNz98kkJtiQVWDos6/RzikeobXbLFI5yPn9iUKC0tI3AjuHq0N2vKghm65olNPKKld9YEVf0+ja5O/bTuc+2jnnQCMaACkQxkOMXZnUt0VuMZg6ezalcnYVC+GsgHhvzytragjGl8dgqptvSoIHU53uWf9zfplne5xmRi0Ehz7Xd0YehHImRZ1xDHm+E1HbZaqEhtqI62mBTobakAcL6n+lgLXO4Vbp8vywYHGjcQz7sCQB21V0weNNnc2vN34t+rt+XTQGb6QrW8rUNTaHZfKshCZPAV3+pLeBQR8R8HC6YyL6/w0fzvvQvTBnh8bOs35bTlesB2c/w6bQopT1Yupet0Q1Jn5Ou9PO+HQnryRmkvP617sovkqMb6uVD+x4l14ebOKr93EaA7rAXlLuxIyo2ty0Ffqir1JPU56Xb/5WVqHMB4n1TFDV+laKdgOrdC4D2bbDkjWpJZD6nFMUs7X5+mj0Ym0pMxVk4Ui8UZ2ZcwKp9e1IKGeXCJLxyoqJTX9Q8RN32Rngear4fOyZe8qBj97/VLem7lHxx3/y1hdubWvq/W7VALF6zVZt1GC+p0iCbrC5b41Svu8HtuMaHP4y5fgjikd59v9xxBLl37lAlLmRXEtgjbTNrxD3w0KwPKfVH+lohNY1rYfVZo86QBmEQgVf8p0YX8GxWzXam70Jlsq3U0uzcqwTHiNI2k8MU2nI1lR3PGpE0iCDpzTQNRJ+bwpBzF5H7YdGQqNMWxENJoGHhiZvcIiMixQjZBAhUa0kb4iZp7VR1P+7nZSx7+Da4fjIb1Yl3eODhNl0wUXC1aLrJhJhv1j1lNkj1mpQF2uObOaaOKDOkumQsiMzVQV4sxwS7heFrCYp70kJjCBoZd/5WkrQYscueWFkynAmD72zzWpwwyg1oYKCkKT6N9uWFtXFMwPUA8O4SUv7h8dn6ldoXUrx1xvMtz+4+cLibzYarA4CuAmPPOBgDN0+gqKl6sFMguLzYVGwBrO6U6SILSBdZ+cmlNRPckvr+MfVcg8BfyLgjT8a608GZ+Xh+IHotPTRAyudnHXDBUVJpk7py+3EMZ3m6ZhLfZgvZvLFAAR9MEIkv+L1MApMHwc/onamAmvlZnJigYmkam3mV+7396ct/T8Yw561BDtmW6QB3IEerV/z9c81FGmMKr+FnRaB1+ZQ58PpXJHrpzKSmUsFJKFPqJYJd0/Gr2lD1eL9OQMcj5phVZ88970yiHV9YB8yJ0txJmCECvrFJPvU8bZq3Qi2eaHU5xAhof9iyLVhOkn6XsyHOoc/KpPGWjo/O9Cf+QamBTNoAEeNpWqYsLguYD1MjpZmveEtmaYl/BFtqXPSQaMoBIKjaiuAg61aQz0yYq0xK81x9VtkPamK59cDm8edl6AsToQjwuYaxhI2sYRh2JEWxz/Y9H6JyWyZtRiEGlHaP8BoOWB9Eaz4bds8h//bmbbiZqyhcD6fAvOt5At1KhGZY8fq4qoYwpYqx0FHVBgLsB1pJPXTU+8k7B2YGPq4YSjrhs/CPmE3IAvy6yX0pmAWe+A4KgztBV6uSS6SafvF7Rs6lGoLIQTtbTLKpCU9GIfEoUl+LlGOG+38gqwnGgT0YK2nBaHtWzi2BV4bOLgvqDqIre1R9i7hDAiFv+HqwX+frmzFAXTmTfRdzC7OHav7TTlV6Ov/3yViD+Wr71+0aFsSc5npvdcZlCorf5LVWJXSBXiwqyPcqbjjjZ4cjbYIuz/xeGW9SgE9agQMqH6zeYe/aO5piUUyqFZhEXWtf0YZJy26KhDcBo1+KW/28l/H/312q11jIZfX3ZaaPw7PZF5O2HtVDT8m2CwcVjHkRV4QG3P1m380BfaFFypt02ViTZnfEkYhth5vCZLgcTL6LDh/L0xNpqwC4dz1yVvcWNouwCk13e8lC7agtF4hmHgX5TSRHJ9yity+eZP3rR+Oya1ERrBrWVBExkn0occTuE5qF/ILNmFOEgTvOLALAlgdM+jayTj11BSSueACgdviZ0oJgCxjXpq68SyGWTBrzqOJRiG63tGBzSTDMdeJgwqhKGEUjx2ZT7VtqYngXX5x9a4XHeG1fI1xvQKLkABE+uoWgv7/Jy0CoxY6AvoPlEzSdfH2wyBYRIFn/ARmh764wc2TyhGMnB/f9nfAfsUDZrjyb1ApiRWopjTuSVkQIiM/FVY6cXD8KPkeKnqlwdhgqFgEfS3jYhqUkubBOREHUkoLxyzl+XBTgAJGXj5N4B1oxiN4yyoIaxRmOXX1TumzgrHbn7uoFQ0wlWywPIC/ryh18cDi9bsRQo6e3BhGV//AN/abvdARPDVtvkEGTa9uueWrBe5Udx6jvZAJyA2K67bRTShvlW2iNDeKl4z8Y+GGJav+IeWBz1//cBMw9QDfkJpCpK3clP5rVD2nNDoARjy1GHoLAGwD5he08skJeOFtke9Ruma6bE2Ah5CPpeuHNrMcOttgleZXTjEurkxow5SSjzEzG0sTjriQOCBqHASRzay0Hgc+bM4dxI5fJbCRtrjQbNhPQ0+Clr9rHA7iZuzOHifxlSFGEAKtOj7azazIv0cQ7eRgZN57C4OZRFsxrXAD9p8JdD3ejEERWgyaqABqInY1Q93eP6Ys3r7VQ4/0HdWniJXm0653/O6SdTm2o42+YuPhAAnRtNVoa8rT8RVxQjEEVg3jCZGBC7jdojVCYy6/EW3znhKJtEnbmKduHKANVQHDLOPVpiKce6BNYabNChSu21g/6pX5fel3AG41b2iEOWkiD+FXqmKIHgRi8SRTfj/a13mBzWsf9tZeA/43eDFFVn7Ie6/SKv5fk1PUPB0gtyvCz3csSlQHAFPpk2Ur+AkDCRdrYCi9Bn31q2i/KxT+3y9bTONUNTa2SF9d5szb3HMsuc70/TZ3SYKzdSINlcxkU3R6+ti8/1AvrIl1x0E32iFOLL858zU7TtBiAs1GPtRD15x7rV8JmrjhIIZKp3jQ7KdWfWq1hWZ5qhTayAWohs6EK18Hsi7SwLAphBuNT/DWUFea1sCrJ7t3uluRBTSAY0Xv7K0uKVQoaGYEQ0CCYl/3InqdV+UjrL6aKX8TvD2b4AAtinSsgO+qjTUVUFvsf+mUes+upRE8etwdufJZ6Eb6nUiFDofZNgEQ7jh2bmXO+SFYVYPjyFOJSSync0jUjO79dPb+Kqy4w94bkaQRiKbd8M3fqAPR+O+7hweVN5ScRCTz8J/4ZkFBJywaw2T2QdluW/0nNwzAayoAeahcNxktufFbIx6H6SRGtpAuQY9ew6STkJNFvBVF9fbZGSM8xu36xpc2JmF6Lzmk2pToVjSixJqA3aJ0fLs9/8gjuL/Z0WCvWCn4eLxtRp3oAAQtAjQ1NcTUh8o2hiqIJ0Q9kEMVmZKEJYzAaCpPsV/3Oi14Dh5RI3bIQsSeMJy3cvaT62wNEZ1oDBVOMulrbBLYCjukb2LlIsYIvjZJxtC49SNjgE7dnqmyXktSxHssleKsFM4eJ/3dIJUi4SfnkfYgtxLvk6FzZJ7jkCfn5J1t4z2m1tF6fkqtHDAWWSX3Y5yZAMkMg0vhBEBpyWDyBrwJTrYcpxNmnRu1Vze7Ew2PuRh/iZ+q3d51ST6KJnORatii/Q1Mh1E/Mq8En2vo0QJFsmevwZ41yCripLzacVE+BTuHelOlFHzi7sKr0+zqXUrwwRXOGKO2bUTeET8EhUIKwxnS5AGXhQOfVJRQWJuWa4gJFZN8mdbZy0udw5gGU/OrL6R8auPEtFiavJKaRD8bwMH+flmqbYVG/Q2fS2cnixQzH5eB3S90AKf477uBSQiDEG64xHPZBHIagR5W8PpQzXN3td58/NpuXRwsdtC2cMZ5PheLozS2sOENYXmf2oYhwm5HA2wF2LfNZjYeZ4eQZlU6E7DIHQNbP4w3jVeQnxi2LA6vOqHDYRPT9fjB6UGvnO0GExLgFjdSthZL3GQd0vdcw7jIeVjT9pGo8657RKU1dvHsVo/FTNXUpmMXznyyyFluLo9NRHAKtCWBDVE+44rX/tp85vzHU5B65Ngqh2EA2ZaN2TzWJv2X9Y/H6A/hLl8xB2LGS83DukqL84+KgYxqu1vQNZFcWMZiCpVC3l1ANyibAg00+f/eDtDitLJpbnAaH4nAHu1F4UoAAAAAAAAAAAAreifrNcJ5O5Um/OE7oX1CXs/r32xtD6ZGy/Yy6QswCtEL+5UHJS8HlX9cFVNR6FPXybswZikG8p2mA1loovXXE9UV/yfStsReahw53WxUs4jjjcDECDOONFlhkBOi78g1gA1D9ffK/UW4PAw2POglLZuHRgsqyiX6gY94Tbd9tofTI2XfgeKjnsz+E0RCfDxEYZeGscx12VcJRtVHcg2KHWnixwi7tAoUI/1aa0yzVKlnElDW7cpIizRBvHO7T075tgOJn2U/exxihSqi9dWi66e/S+lbIGu80XmyuEUe/bS3X22Zme25SPFAKeJIENRVBYQwAIuXoL7gLE1AYIz62rxMjjsAuLeVqR38ECUYYI443AxAgzjjRZYZATou/INYANQ/X3yv1FuCYJb5miLw0AHA8UHfrtXKAIb5fQsH3rnATBLfM0Srpjgmee+ZolXM4BwPFB367VygAFqWqAAAAAAAAAAAAAAA=";var ut=(n,e="",t="")=>`<path class="${e}" d="${n}" ${t}/>`,Vn=(n,e,t,i="",s="")=>`<circle class="${i}" cx="${n}" cy="${e}" r="${t}" ${s}/>`,MM="M4 21 15.5 12.4V30.4L4 39Z",_M="M18.2 18 29.8 9.3V31.3L18.2 40Z",SM="M32.5 12.4 44 21V39L32.5 30.4Z",Dc=[["Exposition",ut(MM,"sobe")+ut(_M,"desce")+ut(SM,"sobe d2")],["Visite guidée",ut("M6 41H20V27H34V13","traco")+Vn(6,41,2.4,"cheio")+ut("M34 5 42 11V17L34 23 26 17V11Z","pulsa")+Vn(6,41,2.6,"cheio anda")],["Dates",ut("M6 10H42V42H6ZM6 19H42M15 5V13M33 5V13")+ut("M10 26.5 16 22V30.5L10 35Z","cheio dia")+Vn(24,28,.8,"cheio")+Vn(35,28,.8,"cheio")+Vn(24,36,.8,"cheio")+Vn(35,36,.8,"cheio")],["Horaires",Vn(24,24,19)+ut("M24 24V11","gira")+ut("M24 24V16","gira lento")+Vn(24,24,1.4,"cheio")+ut("M24 5V8M43 24H40M24 43V40M5 24H8")],["Lieu",`<g class="poisa">${ut("M24 37 11 21.5V13L24 4 37 13V21.5Z")}${ut("M20 17 28 11V18L20 24Z","cheio")}</g>`+ut("M13 39.5 5 43.5H43L35 39.5")],["Invitation",ut("M4 13H31V36H4Z")+ut("M9 29V24L15 19.5V24.5ZM17 29H26","")+`<g class="solta">${ut("M34 13H44V36H34Z")}${ut("M37 20H41M37 24H41")}</g>`],["Photographie",`<g class="aperta">${ut("M4 15V7H12M36 7H44V15M44 33V41H36M12 41H4V33")}</g>`+Vn(24,24,9)+ut("M20 25.5V20.5L28 15.8V27.5L20 32Z","cheio obt",'transform="translate(0 0)"')],["La 911",ut("M10 32.5H5C3.4 32.5 3.2 30 3.5 27.6 4 24.4 7 23.6 10.5 22.4 15 18.4 19.6 15.6 25 15.6 30.4 15.6 33.4 18.6 36.6 22 41 22.7 44.6 24.4 44.8 28.6 44.9 31 44.4 32.5 42.6 32.5H40.4M18.6 32.5H31.6","desenha",'pathLength="1"')+`<g class="roda">${Vn(14.3,32.5,4.2)}${ut("M14.3 28.3V36.7M10.1 32.5H18.5")}</g><g class="roda">${Vn(36,32.5,4.2)}${ut("M36 28.3V36.7M31.8 32.5H40.2")}</g>`],["Catalogue",ut("M24 12V41M24 12 5 7V36L24 41 43 36V7Z")+ut("M24 12 43 7V36L24 41","vira")+ut("M10 15 19 17.4M10 21 19 23.4")],["Accessibilité",`<g class="rola">${Vn(20,7,3.4,"cheio")}${ut("M20 14V27H31L36.5 38.5H41M20 19.5H29")}${ut("M15.4 22.6A10.6 10.6 0 1 0 30 36.4","")}</g>`+ut("M5 45H43")]],Lc="url(#so)",eo="url(#es)",gi=(n,e="",t=Lc)=>ut(n,e,`fill="${t}"`),es=(n,e,t,i="",s=Lc)=>Vn(n,e,t,i,`fill="${s}"`),bs="#17181C",Nc=[["Billet",`<g class="balanca">${gi("M8 11H40A4 4 0 0 1 44 15V20A4 4 0 0 0 44 28V33A4 4 0 0 1 40 37H8A4 4 0 0 1 4 33V28A4 4 0 0 0 4 20V15A4 4 0 0 1 8 11Z")}${ut("M30 14V34","trac",`stroke="${bs}" stroke-width="2" stroke-dasharray="2.5 3" fill="none"`)}${es(17,24,6,"pulsa",bs)}</g>`],["Bracelet",`<g class="balanca">${ut("M24 11C34 11 43 15 43 21V29C43 35 34 39 24 39S5 35 5 29V21C5 15 14 11 24 11Z","",`fill="${Lc}"`)}<ellipse cx="24" cy="20" rx="14.5" ry="5.2" fill="${bs}"/>${es(24,32,3.6,"pulsa",bs)}</g>`],["Scène",gi("M4 9 13 15V25L4 31Z","abreE")+gi("M44 9 35 15V25L44 31Z","abreD")+es(24,20,8.5,"pulsa",eo)+gi("M5 36H43A2 2 0 0 1 45 38V40A2 2 0 0 1 43 42H5A2 2 0 0 1 3 40V38A2 2 0 0 1 5 36Z")],["DJ",`<g class="gira">${es(21,25,18)}${ut("M21 12A13 13 0 0 1 34 25","",`fill="none" stroke="${bs}" stroke-width="2.2" stroke-linecap="round"`)}${es(21,25,5,"",bs)}</g>`+ut("M42 6V22L33 30","braco",'fill="none" stroke="#FFD9A8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"')],["Coucher du soleil",`<g clip-path="url(#hz)">${es(24,24,14,"poe",eo)}</g>`+gi("M5 32H43A2 2 0 0 1 43 36H5A2 2 0 0 1 5 32Z")+gi("M13 39.5H35A1.7 1.7 0 0 1 35 43H13A1.7 1.7 0 0 1 13 39.5Z","onda")],["Loge VIP",es(24,16,9,"pulsa",eo)+gi("M6 22H14A3 3 0 0 1 17 25V29H31V25A3 3 0 0 1 34 22H42A3 3 0 0 1 45 25V36A3 3 0 0 1 42 39H6A3 3 0 0 1 3 36V25A3 3 0 0 1 6 22Z")+gi("M9 40H14V44H9ZM34 40H39V44H34Z")],["Bar",ut("M10 8H38L34.5 40A3.5 3.5 0 0 1 31 43H17A3.5 3.5 0 0 1 13.5 40Z","",'fill="#FFD9A8" fill-opacity=".28"')+`<g clip-path="url(#cp)">${gi("M0 18Q12 14 24 18T48 18 72 18V48H0Z","liq")}</g>`+es(37,9,7,"balanca",eo)],["Horaires",es(24,24,20)+ut("M24 24V10","gira",`stroke="${bs}" stroke-width="3.2" stroke-linecap="round"`)+ut("M24 24V16","gira lento",`stroke="${bs}" stroke-width="3.2" stroke-linecap="round"`)],["Accès",gi("M7 5H27A3 3 0 0 1 30 8V15H25V10H12V38H25V33H30V40A3 3 0 0 1 27 43H7A3 3 0 0 1 4 40V8A3 3 0 0 1 7 5Z")+gi("M17 21H34V14L45 24 34 34V27H17Z","entra",eo)],["Line-up",[[5,1],[13.5,2],[22,3],[30.5,4],[39,5]].map(([n,e])=>`<rect class="eq e${e}" x="${n}" y="6" width="5.6" height="36" rx="2.8" fill="${Lc}"/>`).join("")]],to=(n,e=true)=>n.map(([t,i],s)=>`<li style="--i:${s}"><svg viewBox="0 0 48 48" ${e?'aria-hidden="true"':`role="img" aria-label="${t}"`}>${i}</svg>${e?`<span>${t}</span>`:""}</li>`).join(""),Ph='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="so" gradientUnits="userSpaceOnUse" x1="8" y1="4" x2="40" y2="46"><stop stop-color="#FFC079"/><stop offset=".5" stop-color="#F58A46"/><stop offset="1" stop-color="#E8433C"/></linearGradient><linearGradient id="es" gradientUnits="userSpaceOnUse" x1="24" y1="8" x2="24" y2="38"><stop stop-color="#FFD9A8"/><stop offset="1" stop-color="#F1703F"/></linearGradient><clipPath id="hz"><path d="M0 0H48V30H0Z"/></clipPath><clipPath id="cp"><path d="M12 12H36L33 39A2 2 0 0 1 31 41H17A2 2 0 0 1 15 39Z"/></clipPath></defs></svg>';var Bt=(n,e)=>`${n} × ${e} mm`,xi=(...n)=>["Format","Tirage proposé","Support","Impression","Finition","Pourquoi"].map((e,t)=>[e,n[t]]);var Zp=n=>xi("500 × 700 et 700 × 500 mm",n,"Couché mat, 200 g/m²","Numérique grand format, quadri","Coupe au format, cadre clic-clac noir vissé au mur","Court tirage : le numérique évite la gravure des plaques. Le mat évite les reflets."),Jp=(n,e)=>xi(n,e,"Toile polyester 210 g/m², ignifugée M1","Sublimation, quadri","Fourreaux et jonc alu haut et bas, câbles acier au plafond","Le textile est léger, tombe droit et ne brille pas sous les projecteurs."),Kp=xi("12,40 × 2,55 m et 2,67 × 2,55 m, cotes estimées d’après photo","1 pose par mur","Film PVC polymère mat, 70 µm","Latex, quadri, en lés de 1,30 m","Lamination mate après séchage, raccords de 10 mm","Le polymère reste stable dans le temps et la lamination protège du passage."),jp=n=>xi("A4 paysage, "+Bt(297,210),n,"PVC expansé blanc, 3 mm","UV à plat, quadri","Lamination mate, glissé dans le trépied noir","Rigide et léger : le panneau se change à la main, sans outil."),Uc={id:"911",nome:"The Shape of Speed",sub:"Galleria 610, exposition",G:[["Invitation-billet",5,xi(Bt(210,105),"350 exemplaires","Non couché blanc, 350 g/m²","Numérique, quadri recto verso, numéro du billet","Souche perforée. En option, logo marqué à l’argent à chaud","Sous 500 exemplaires, le numérique évite les plaques. Le non couché se sent en main."),[["g_ir","Recto"],["g_iv","Verso"]]],["Affiches",6,Zp("80 exemplaires, 40 par format"),[["g_ah",Bt(700,500)],["g_av",Bt(500,700)]]],["Badges",1,xi(Bt(90,135),"40 exemplaires","Carte PVC mate, 0,76 mm","Numérique, données variables, recto verso","Coins arrondis, fente oblongue pour le tour de cou","Chaque nom change : le numérique le permet sans frais de plaque."),[["g_b_van_woensel","Recto"],["g_b_corea","Recto"],["g_b_endres","Recto"],["g_b_quitin","Recto"],["g_b_rippinger","Recto"],["g_b_sanchez","Recto"],["g_b_poncin","Recto"],["g_b_verso","Verso"]]],["Bannières",0,Jp("1000 × 1700 et 1000 × 3000 mm","6 pièces, une par visuel"),[["g_k0",Bt(1e3,1700)],["g_k1",Bt(1e3,1700)],["g_k2",Bt(1e3,1700)],["g_k3",Bt(1e3,1700)],["g_k4",Bt(1e3,3e3)],["g_k5",Bt(1e3,3e3)]]],["Mobile",0,xi(Bt(3e3,2400),"1 pièce","Carton alvéolaire, 16 mm","UV à plat, quadri recto verso","Découpe à la forme, câbles acier au plafond","Rigide et très léger, donc simple à suspendre sous la verrière."),[["g_mo","Trois losanges, "+Bt(3e3,2400)]]],["Murs",4,Kp,[["g_mp","Mur principal, 12,40 × 2,55 m"],["g_ml","Mur latéral, 2,67 × 2,55 m"]]],["Panneau sur pied",1,jp("4 exemplaires"),[["g_tr",Bt(297,210)]]]],M:[["9:interior","Galerie, 2160 × 1080 px",1],["9:vertical","Entrée, 1080 × 1920 px"],["9:horizontal","Écran large, 1920 × 1080 px",1],["9:quadrado","Publication, 1080 × 1080 px"],["9:mupi1","Écran 1 sur 4",1],["9:mupi2","Écran 2 sur 4"],["9:mupi3","Écran 3 sur 4"],["9:mupi4","Écran 4 sur 4"],["9:quina","Façade d’angle, 1920 × 1320 px",1],["9:tA_quina","Losanges, façade d’angle"],["9:tB_quina","Coupe, façade d’angle"],["9:tA_interior","Losanges, galerie",1],["9:tA_vertical","Losanges, vertical"],["9:tB_interior","Coupe, galerie",1],["9:tB_vertical","Coupe, vertical"],["9:tA_horizontal","Losanges, écran large",1],["9:tB_horizontal","Coupe, écran large"]],MF:[["Pièces","17 boucles, trois scénarios"],["Durée","22 à 24,4 s, sans son"],["Couleur","RVB"],["Principe","Une composition par format, jamais un recadrage"],["Pourquoi","Un écran se lit en passant : gestes lents, peu de mots."]]},Fc={id:"nosi",nome:"NOSI, Sunset Sessions",sub:"GRIDX Arena, événement",G:[["Affiches",2,Zp("120 exemplaires, 60 par format"),[["n_ah",Bt(700,500)],["n_av",Bt(500,700)]]],["Billet mobile",0,[["Format","1080 × 1920 px"],["Support","Écran de téléphone"],["Couleur","RVB, fond sombre"],["Usage","Code à scanner à l’entrée"],["Pourquoi","Rien à imprimer : le papier reste pour ce que l’on garde."]],[["n_bi","1080 × 1920 px"]]],["Badges et tours de cou",8,xi("90 × 130 mm et 900 × 20 mm","190 exemplaires, quatre accès","Carte PVC mate, 0,76 mm. Ruban polyester satin","Numérique, données variables. Ruban en sublimation","Mousqueton métal et fermoir de sécurité","La couleur du bandeau dit l’accès de loin, avant le nom."),[["n_c_vip","VIP"],["n_c_artista","Artiste"],["n_c_equipa","Équipe"],["n_c_convidado","Invité"],["n_c_verso","Verso"],["n_la","Tour de cou, "+Bt(900,20)]]],["Bracelets",1,xi(Bt(250,25),"3 800 exemplaires, dont 80 VIP","Tyvek, 75 g/m²","Numérique, quadri, numérotation continue","Fermeture adhésive inviolable, prédécoupée","Résiste à l’eau et se détruit si on l’enlève : un bracelet, une personne."),[["n_pv","VIP"],["n_pp","Public"]]],["Bannières",4,Jp("950 × 1700 et 1000 × 3000 mm","3 pièces, une par visuel"),[["n_k0",Bt(950,1700)],["n_k1",Bt(1e3,3e3)],["n_k2",Bt(1e3,3e3)]]],["Murs",5,Kp,[["n_pa","Mur principal, 12,40 × 2,55 m"],["n_pl","Mur latéral, 2,67 × 2,55 m"],["n_px","Mur du X, dans la galerie"]]],["Panneau sur pied",7,jp("4 exemplaires"),[["n_tr",Bt(297,210)]]],["Mobile",5,xi("Trois formes, "+Bt(2800,2e3),"1 pièce","Carton alvéolaire, 16 mm","UV à plat, quadri recto verso","Découpe à la forme, câbles acier au plafond","Le soleil flotte entre les deux losanges : c’est l’affiche, en volume."),[["n_mo","Losanges et soleil"]]],["Écrans de scène",9,[["Format","Trois écrans, une seule image"],["Couleur","RVB"],["Fichier","Au pixel des écrans de l’Arena"],["Emplacement","Derrière la scène"],["Pourquoi","Le X de GRIDX encadre le DJ, vu du fond de la salle."]],[["n_ef","Visuel d’ouverture"],["n_ex","Losanges, pendant le concert"]]],["GRIDX Arena",2,[["Format","Scène 3D en temps réel"],["Support","Navigateur, ordinateur et téléphone"],["Parcours","Visite guidée, puis libre"],["Interaction","Choix des loges"]],[["n_ar","Vue générale"]],1]],M:[["n:interior","Galerie, 2160 × 1080 px",1],["n:feed","Publication, 1080 × 1350 px"],["v:horizontal","Sur scène, écran large",1],["v:vertical","Sur scène, vertical"],["n:vertical","Entrée, 1080 × 1920 px",1],["m:0","Écran 1 sur 4"],["m:1","Écran 2 sur 4"],["m:2","Écran 3 sur 4"],["m:3","Écran 4 sur 4"],["n:quina","Façade d’angle, 1920 × 1320 px",1],["n:horizontal","Écran large, 1920 × 1080 px"]],MF:[["Pièces","11 boucles, trois scénarios"],["Durée","15,6 à 18 s, sans son"],["Couleur","RVB"],["Principe","Le même soleil, recomposé pour chaque format"],["Pourquoi","Un soleil qui se couche se comprend sans lire."]]},GT=["GRIDX Magazine, numéro 06",8,[...xi("210 × 280 mm, 20 pages","3 000 exemplaires","Couché mat, 150 g/m². Couverture 250 g/m²","Offset, quadri recto verso","Piqué à cheval, deux agrafes. Couverture pelliculée mate","L’offset tient la finesse des photos et la même couleur du premier au dernier exemplaire."),["Typographie","Utile Display et Matter"]]];var no={g_ah:[992,709],g_av:[750,1050],g_b_corea:[432,648],g_b_endres:[432,648],g_b_poncin:[432,648],g_b_quitin:[432,648],g_b_rippinger:[432,648],g_b_sanchez:[432,648],g_b_van_woensel:[432,648],g_b_verso:[432,648],g_ea:[1e3,688],g_eh:[1e3,563],g_ei:[1e3,500],g_ev:[560,996],g_k0:[560,952],g_k1:[560,952],g_k2:[560,952],g_k3:[560,952],g_k4:[420,1260],g_k5:[420,1260],g_m0:[560,996],g_m1:[560,996],g_m2:[560,996],g_m3:[560,996],g_m4:[560,996],g_m5:[560,996],g_ml:[732,699],g_mo:[1e3,800],g_mp:[1984,408],g_tr:[882,624],n_ah:[1e3,714],n_av:[760,1064],n_bi:[560,996],n_c_artista:[460,664],n_c_convidado:[460,664],n_c_equipa:[460,664],n_c_verso:[460,664],n_c_vip:[460,664],n_eq:[1e3,688],n_k0:[560,996],n_k1:[420,1260],n_k2:[420,1260],n_la:[2e3,44],n_mu:[560,996],n_pa:[2e3,411],n_pl:[760,726],n_pp:[1400,140],n_pv:[1400,140],n_px:[760,1013],n_tr:[882,624],g_ir:[1100,550],g_iv:[1100,550],n_ar:[1100,536],n_mo:[2800,2e3],n_ex:[2200,684],n_ef:[2200,752]};var TM=n=>`img/pecas/${n}.webp`,AM=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),kr=n=>{let[e,t]=n.split(":");return e==="9"?[M911[t].w,M911[t].h]:e==="m"?[1080,1920]:e==="v"?t==="vertical"?[1080,1920]:[1920,1080]:{quina:[1920,1320],interior:[2160,1080],horizontal:[1920,1080],feed:[1080,1350],vertical:[1080,1920]}[t]},Qp=n=>n[1]===":"?kr(n):no[n],wM=[[Uc,Dc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[Fc,Nc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]];function Hr(n,e){let t=n.w,i=n.h,s=Math.min(1.06,n.sobe+n.hov),r=n.fo.length;n.fo.forEach((a,o)=>{let l=Math.max(0,Math.min(1,s*1.35-(r-1-o)*.117)),c=l*l*(3-2*l),u=o-(r-1)/2,d=n.fw[o];a.style.transform=`translate3d(${t*.5-d/2+u*t*(.05+c*.15)}px,${i*(.2+.04*o)-c*i*(.5-Math.abs(u+.5)*.06)}px,0) rotate(${c*(u*6+(e?1:-1)*2)}deg)`}),n.fr.style.transform=`perspective(${t*2.4}px) rotateX(${-s*24}deg)`}var $p=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("");var em=(n,e,t,i)=>{let s=[],r=[],a=0;for(let o of n){let l=Qp(o[0])[0]/Qp(o[0])[1];r.length&&(o[0][1]===":"&&e>700?o[2]:a+l>e/t*1.12)&&(s.push([r,a]),r=[],a=0),r.push([o,l]),a+=l}return s.push([r,a]),s.map(([o,l])=>{let c=Math.min(t*1.18,(e-i*(o.length-1))/l);return`<div class="li">${o.map(([[u,d],h])=>`<figure style="width:${(h*c).toFixed(1)}px">${u[1]===":"?`<canvas data-m="${u}" role="img" aria-label="${d}" style="height:${c.toFixed(1)}px"></canvas>`:`<img src="${TM(u)}" loading="lazy" decoding="async" alt="${d}" style="height:${c.toFixed(1)}px" class="${/^g_mo$|^n_mo$|^n_ex$/.test(u)?"nu":""}">`}<figcaption>${d}</figcaption></figure>`).join("")}</div>`}).join("")};function tm(n,e,t,i){let[s,r]=wM[n];return`<header><p class="g">${s.nome}</p><p>${AM(s)} pièces</p><button type="button" id="dfecha">Fermer</button></header>`+s.G.map(([a,o,l,c,u])=>`<section><div class="fx ca"><ul class="ics ${s.id}">${to([r[o]],false)}</ul><h2 class="g">${a}</h2><dl>${$p(l)}</dl>${u?'<button type="button" class="bt" id="dar">Entrer dans l’Arena</button>':""}</div><div class="gx">${em(c,e,t,i)}</div></section>`).join("")+`<section><div class="fx ca"><h2 class="g">Pictogrammes</h2><dl><div><dt>Série</dt><dd>${r.length} signes animés</dd></div><div><dt>Fichier</dt><dd>SVG vectoriel, écran et impression</dd></div></dl></div><ul class="ics gde ${s.id}">${to(r)}</ul></section><section class="mo"><div class="fx ca"><h2 class="g">Motion</h2><dl>${$p(s.MF)}</dl></div><div class="gx">${em(s.M,e,t,i)}</div></section><p class="nt">Tirages, supports et procédés : propositions de l’auteur. Projet conceptuel.</p>`}var nm=n=>`${Ys}pecas/${n}.webp`,im=n=>n.G.reduce((e,t)=>e+t[3].length,n.M.length),EM=[[Uc,Dc,["g_ah","g_iv","g_k0","g_b_van_woensel"],"g_ei"],[Fc,Nc,["n_ah","n_k0","n_c_vip","n_av"],"n_pa"]],CM="M0 8.5C0 4 3 1 7.5 1H34C38 1 40 2.2 42.5 5L46.5 9.5C48.5 11.7 50.5 13 54 13H92.5C97 13 100 16 100 20.5V72C100 76.5 97 79 92.5 79H7.5C3 79 0 76.5 0 72Z",RM="M0 6.5C0 2.5 2.5 0 6.5 0H40C44 0 46 1.2 48.5 3.7L51 6.2C53.5 8.7 55.5 9.5 59 9.5H93.5C97.5 9.5 100 12 100 16V49.5C100 53.5 97.5 56 93.5 56H6.5C2.5 56 0 53.5 0 49.5Z",sm=n=>{let[e,t,i,s]=EM[n];return(n?"":Ph+`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="pfu" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0126582)" d="${CM}"/></clipPath><clipPath id="pfr" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .0178571)" d="${RM}"/></clipPath></svg>`)+`<section class="dz p${e.id}" id="d${n}"><div class="dl"><p class="n">Dossier<b>${e.nome}</b></p><div><h2>Toute la campagne, pièce par pièce.</h2><p>${im(e)} pièces, de l’invitation aux animations, avec leurs formats, supports et tirages. Ouvrez le dossier, puis touchez une pièce pour la voir en grand.</p></div></div>
  <button type="button" class="pasta" aria-label="Ouvrir le dossier ${e.nome}, ${im(e)} pièces"><span class="tr"><img src="${nm(s)}" alt=""></span>${i.map(r=>`<img class="fo" src="${nm(r)}" alt="" style="aspect-ratio:${no[r][0]}/${no[r][1]}">`).join("")}<span class="fr"><span class="vd"></span><b class="g">${e.nome}</b><small>Ouvrir le dossier</small><i class="mais"><svg viewBox="0 0 16 16"><path d="M8 2V14M2 8H14"/></svg></i></span></button><ul class="ics gde ${e.id==="911"?"i911":"nosi"}">${to(t)}</ul></section>`},rm=n=>({e:n.querySelector(".pasta"),fo:[...n.querySelectorAll(".fo")],fr:n.querySelector(".fr"),sobe:0,hov:0,w:1,h:1,fw:[1,1,1,1]});function am(n,e){n.sec.style.setProperty("--pw",e+"px"),n.w=e,n.h=e*.79,n.fw=n.fo.map(t=>{let[i,s]=t.style.aspectRatio.split("/").map(Number),r=e*.5*i/s,a=Math.min(1,e*.62/r);return t.style.height=e*.5*a+"px",r*a}),Hr(n,n.i)}var om=(...n)=>tm(...n).replaceAll('class="ics 911"','class="ics i911"').replace('class="ics gde 911"','class="ics gde i911"');var Bc=Array.from({length:20},(n,e)=>"p"+String(e+1).padStart(2,"0")),Ih={},_m=async(n,e)=>{let t=new Image,i=Ih[n]&&URL.createObjectURL(Ih[n]);t.src=i||PAGINAS[n],await t.decode();let s=document.createElement("canvas");return s.width=Math.min(e,t.naturalWidth),s.height=Math.round(s.width*t.naturalHeight/t.naturalWidth),s.getContext("2d").drawImage(t,0,0,s.width,s.height),i?URL.revokeObjectURL(i):await new Promise(r=>s.toBlob(a=>{a&&(Ih[n]=a),r()},"image/jpeg",.92)),s},ot=n=>document.querySelector(n),is=n=>[...document.querySelectorAll(n)],kt=document.documentElement,As=ot("#corpo"),Wt=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),yn=(n,e,t)=>n+(e-n)*t,In=n=>(n=Wt(n),n*n*n*(n*(n*6-15)+10)),Xe=matchMedia("(prefers-reduced-motion: reduce)").matches,ns="power3.inOut",Sm=()=>new Promise(n=>(window.requestIdleCallback||(e=>setTimeout(e,30)))(n,{timeout:300})),Ts=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=`js/${n}.js`,i.onload=e,i.onerror=t,document.head.append(i)}),PM=[{t:"rev",id:"r1",f:[0,5],zi:9,sitio:"FACH9",leg:["GRIDX Magazine, numéro 06","210 × 280 mm, 20 pages"],nota:["Vingt pages au format 210 × 280 mm, mises en page spécialement pour cette candidature. La grille, les marges, les colonnes, la hiérarchie des titres et le rythme des doubles pages ont été pensés pour ce projet. L’identité est celle de GRIDX&nbsp;; la mise en page est la mienne.","Numéro fictif, projet conceptuel."]},{t:"txt",n:"(01)",s:"Exposition 911",h:"The Shape of Speed",p:"Trois générations de 911, trois losanges, une seule coupe. Elle ouvre une page du magazine, puis elle sort&nbsp;: sur la façade, sous la verrière, dans la main.",o:[["Identité de l’exposition","Logo, grille, couleur"],["Animations","Façade, galerie, parking"],["Signalétique","Mur, bannières, mobile"],["Imprimés","Affiches, invitation, badges"]]},{t:"pcs",q:911,L:[["g-ex","me"],["g-le","me"],["g-pk","gr"],["g-mu","gr"],["g-co","me","claro"],["g-ph","me","claro"],["g-an","gr"],["g-ac","gr","claro"],["g-su","gr"],["g-af","gr","claro"],["g-ga","gr"]]},{t:"dos",i:0},{t:"rev",id:"r2",grelha:1,zi:17,sitio:"FACH",k:"n-fa",leg:["GRIDX Magazine, numéro 06","Pages 18 et 19"]},{t:"txt",n:"(02)",s:"Événement",h:"NOSI, Sunset Sessions",p:"Un DJ luxembourgeois passé des scènes locales à Tomorrowland. Sunset Sessions imagine son retour à la maison : un soleil entre deux losanges, de la page 18 jusqu’au bracelet.",o:[["Identité de l’événement","Affiche, soleil, losanges"],["Animations","Façade, galerie, ascenseurs"],["Signalétique","Bannières, murs imprimés"],["Accès","Billet, badges, bracelets"]]},{t:"pcs",q:"nosi",L:[["n-mi","gr"],["n-cr","me","claro"],["n-ph","me","claro"],["n-an","gr"],["n-ti","me al","claro"],["n-af","me al","claro"],["n-cl","gr"],["n-pu","me pe","claro"],["n-mx","me pe"],["n-mu","gr"],["n-li","me"],["n-le","me"],["n-pk","gr"]]},{t:"dos",i:1},{t:"txt",n:"(03)",s:"GRIDX Arena",h:"Et maintenant, réservez votre&nbsp;place.",p:"La réservation commence sur le site de GRIDX et se termine devant la scène. Suivez le point : il vous emmène jusqu’à votre place, puis au billet.",o:[["Format","Scène 3D en temps réel"],["Réservation","Simulée, prix fictifs"]]},{t:"arena"},{t:"txt",n:"(04)",s:"Profil",perfil:1,h:"David Cruz",p:"Né au Luxembourg, j’ai grandi au Portugal. Après mes études à Lisbonne, je suis revenu en 2021 pour travailler en agence.",o:[["Expérience","PC3 Creative, 2021–2025"],["&nbsp;","Projets indépendants, 2025–2026"],["Formation","Master en design de communication, Lisbonne"],["Langues","Portugais, français C1, anglais B2"],["Outils","Adobe CC, Figma, Framer, Wix, WordPress"],["IA","ChatGPT, Claude, Higgsfield"]]},{t:"proj",L:[{n:"Car Protect Center",s:"Une identité visuelle inspirée des circuits automobiles.",p:["Pour l’ouverture de son espace au GRIDX, Car Protect Center renouvelle son identité. Le défi était de moderniser cette marque haut de gamme et de créer un signe lisible à toute échelle.","Deux lignes rouges parallèles dessinent le monogramme CPC comme un circuit vu du ciel. Le signe se décline sur la signalétique, les vêtements et les supports numériques."],o:[["Client","Car Protect Center (CPC)"],["Espace physique","À GRIDX"],["Rôle","Refonte de l’identité visuelle"],["Discipline","Branding, motion design, communication visuelle"],["Cadre","Projet réel, en agence"]],im:[["cpc01","Atelier Car Protect Center avec l’enseigne lumineuse"],["cpc02","Construction du logo CPC sur sa grille"],["cpc03","Monogramme CPC rouge sur une façade"],["cpc04","Enseigne lumineuse CPC"],["cpc05","Cartes de visite CPC"],["cpc06","Affiche CPC dans un parking"],["cpc07","Vêtements de travail CPC"],["cpc08","Icône CPC sur un téléphone"],["cpc09","Affiche CPC entre deux escaliers mécaniques"],["cpc10","Site CPC sur un ordinateur portable"],["cpc11","Casquette et veste CPC"],["cpc12","Publication CPC avec une voiture rouge"]]},{n:"AITAX13",l:1,s:"Identité visuelle et web design pour l’intelligence fiscale.",p:["AITAX13 aide les multinationales à analyser leurs données fiscales pays par pays grâce à l’IA. Le défi consistait à rendre ce sujet complexe accessible tout en inspirant confiance.","Le dégradé du cyan au bleu profond et les séries de barres évoquent les flux de données. Le X prolongé vers le 13 en indice devient un signe autonome."],o:[["Client","AITAX13"],["Rôle","Identité visuelle et web design"],["Discipline","Branding, web design, communication visuelle, motion design"],["Cadre","Projet réel, en agence"]],im:[["axondes","Logo AITAX13 sur des ondes bleues, animation","2283/1457","aitax_ondes"],["ax01","Affichage AITAX13 dans un couloir","3/2"],["ax02","Construction du logo AITAX13"],["ax03","Site AITAX13 sur téléphone et ordinateur portable","3/2"],["axstation","Affichage animé AITAX13 dans une station","1350/1920","aitax_station"],["ax04","Charte graphique AITAX13, logo","16/9"],["ax05","Coffret AITAX13","3/2"],["ax06","Casquette et sweat AITAX13","3/2"],["ax07","Publications AITAX13"],["ax08","Panneau AITAX13 sur une façade","3/2"],["ax09","Classeur AITAX13 ouvert","3/2"],["ax10","Charte graphique AITAX13, symbole, couleurs et typographie","16/9"],["ax11","Application AITAX13 sur un appareil","3/2"]]},{n:"ServiPay",l:1,s:"De la carte bancaire à la carte de visite.",p:["Comment rendre ServiPay reconnaissable dès le premier échange avec un commerçant&nbsp;? Lors d’un rendez-vous, tout tient parfois dans une carte de visite.","J’ai repris les codes d’une carte bancaire. Au recto, une puce et le symbole du sans contact. Au verso, les coordonnées du conseiller. Le dégradé rose et violet relie les supports imprimés aux interfaces de la boutique."],o:[["Client","ServiPay"],["Rôle","Design graphique, web design et motion design"],["Année","2026"],["Discipline","Fintech, paiement, web"],["Cadre","Projet réel, en agence"]],im:[["spcarte","Carte de visite ServiPay, de la carte bancaire à la main, animation","4/5","servipay_carte"],["sp01","Carte de visite ServiPay, recto et verso","3/2"],["sp02","Pochette et flyer ServiPay","3/2"],["spsite","Site ServiPay, animation","16/9","servipay_site"],["sp03","Cartes de visite ServiPay","16/9"],["sp04","Carte promotionnelle ServiPay tenue à deux mains"],["spshop","Boutique en ligne ServiPay, animation","16/9","servipay_boutique"],["spcamp","Campagne ServiPay pour les réseaux sociaux, animation","4/5","servipay_campagne.mp4"],["sp05","Série de cartes de visite ServiPay","1220/1181"],["sppay","Page de paiement en ligne ServiPay, animation","16/9","servipay_paiement"]]}]},{t:"fim"}],un={};for(let n in Ch)for(let e of Ch[n].P)un[e.k]={...e,c:n};un.arena={n:"GRIDX Arena"};Object.assign(un["g-ac"],{tipo:"palco",q:"cr9"});Object.assign(un["g-an"],{im:"clara911",cx:[0,1]});Object.assign(un["n-an"],{cx:[0,1]});Object.assign(un["g-ga"],{cx:[.33,.84]});Object.assign(un["n-mu"],{cx:[.33,.85]});Object.assign(un["n-mx"],{cx:[.1,.66]});un["g-su"]={k:"g-su",c:"911",onde:"Dans la galerie de GRIDX",n:"Affiches suspendues, proposition",m:"1000 × 1700 mm",tipo:"foto",im:"galeria911",cx:[0,1],alt:"Quatre affiches de l’exposition 911 suspendues dans la galerie GRIDX"};un["n-mi"]={k:"n-mi",c:"nosi",onde:"Dans GRIDX",n:"Quatre écrans, un seul mouvement",m:"4 × 1080 × 1920 px",tipo:"sitio",de:"MURON",alt:"Le soleil de NOSI passe d’un écran à l’autre sur les quatre écrans de la galerie"};delete un["g-mu"].pan;un["g-pk"]={k:"g-pk",c:"911",onde:"Parking de GRIDX",n:"Grand écran du parking",m:"1080 × 1920 px, 24,4 s",tipo:"sitio",de:"EST9",alt:"La coupe d’une 911 sur le grand écran vertical du parking de GRIDX"};un["n-pk"]={k:"n-pk",c:"nosi",onde:"Parking de GRIDX",n:"Grand écran du parking",m:"1080 × 1920 px, 18 s",tipo:"sitio",de:"EST",alt:"Le soleil de NOSI s’ouvre sur la scène, sur le grand écran vertical du parking de GRIDX"};un["n-cl"]={k:"n-cl",c:"nosi",onde:"Sous la verrière de GRIDX",n:"Mobile et bannières",m:"2800 × 2000 et 1000 × 3000 mm",tipo:"foto",im:"clara",cx:[0,1],alt:"Mobile de NOSI, deux losanges et un soleil, suspendu avec deux bannières sous la verrière de GRIDX"};var IM={clara911:1.0526,clara:1.0526,galeria:1.947,galeria911:1.947,mur:1.3333,mur911:1.3333,murx:1.4943};un["n-fa"].de="FACH";var Nh=(n,e)=>{n.setAttribute("aria-expanded",e),e&&n.classList.add("visto");let t=n.nextElementSibling;t.inert=!e,(n.closest(".pc")||n.closest(".st")).classList.toggle("ab",e),e&&(t.scrollTop=0)};document.addEventListener("click",n=>{let e=n.target.closest(".ma"),t=n.target.closest(".fx");is(".ma[aria-expanded=true]").forEach(i=>i!==e&&(t||!n.target.closest(".fi"))&&Nh(i,false)),e&&Nh(e,e.getAttribute("aria-expanded")!=="true")});addEventListener("keydown",n=>{n.key==="Escape"&&is(".ma[aria-expanded=true]").forEach(e=>{Nh(e,false),e.focus({preventScroll:true})})});var LM=["Ce magazine n’existe pas. | Je l’ai imaginé pour vous.","Vingt pages pour découvrir GRIDX au printemps&nbsp;: l’automobile, la table, l’art, le sport, la mode et la musique.","Puis deux de ses histoires sortent du papier."],DM=`<section id="contact"><p class="n">(06)<b>Contact</b></p>
<div class="ca"><h2>Une identité.<br>De multiples expressions.</h2><div class="lt"><p>«&nbsp;Ce qui me séduit chez GRIDX, c’est son univers contemporain, technologique et résolument tourné vers l’avenir.</p><p>Au-delà du lieu lui-même, je suis particulièrement sensible à la richesse et à la modularité de son identité visuelle. Une identité forte, mais suffisamment ouverte pour permettre de multiples expressions créatives, à travers différents univers, supports et expériences.</p><p>En tant que designer, j’y vois un environnement stimulant, propice à l’expérimentation, à l’innovation et à l’expression créative.</p><p>C’est cette conviction qui m’a donné envie d’imaginer une candidature différente, en explorant le potentiel de votre identité à travers ma propre sensibilité graphique.</p><p>Non seulement pour vous montrer ce que je sais faire, mais aussi ce que nous pourrions créer ensemble.&nbsp;»</p><p class="as">David Cruz</p></div></div>
<div class="cb"><div><h2>Fin de la lettre.<br>Et si on en parlait&nbsp;?</h2><p>Merci d’avoir pris le temps de la lire.</p></div><div><ul><li><a href="mailto:davidcruzstudio@gmail.com">davidcruzstudio@gmail.com</a></li><li><a href="tel:+352661669912">+352 661 669 912</a></li><li>Portfolio <a href="https://davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li><li>Instagram <a href="https://www.instagram.com/davidcruz.studio" target="_blank" rel="noopener">davidcruz.studio</a></li></ul><p class="mi">Création et direction artistique&nbsp;: David Cruz. Projet conceptuel indépendant, non commandé par GRIDX. GRIDX et ses éléments de marque restent la propriété de leurs titulaires respectifs. Les événements présentés sont fictifs. Les créations originales de David Cruz restent protégées par le droit d’auteur.</p></div></div></section>`,ht,Ne,Tt,zc={c0:0,c1:0},ei=[],Zt=[];for(let n of PM){if(n.t==="txt"&&As.insertAdjacentHTML("beforeend",`<section class="tt" id="s${n.n.slice(2,3)}"><p class="n">${n.n}<b>${n.s}</b></p><div class="c"><h2>${n.h}</h2><p>${n.p}</p><ul class="o">${n.o.map(([e,t])=>`<li>${e}<span>${t}</span></li>`).join("")}</ul></div></section>`),n.t==="rev"){As.insertAdjacentHTML("beforeend",`<section class="rv" id="${n.id}"><div class="st"><img class="pz" alt=""><div class="fa" id="p-${n.id}"></div><p class="le">${n.leg[0]}<span>${n.leg[1]}</span></p><p class="di"></p>${n.nota?`<div class="no"><p>${n.nota[0]}</p><p class="mi">${n.nota[1]}</p></div><div class="mg">${Ic({n:"GRIDX Magazine, numéro 06"},"mag")}</div><div class="mot">${LM.map(i=>`<p>${i.split(" ").map(s=>s==="|"?"<br>":`<span>${s}</span>`).join(" ")}</p>`).join("")}</div>`:""}</div></section>`);let e=ot("#"+n.id),t={...n,e,st:e.firstElementChild,fa:e.querySelector(".fa"),S:qa(Xa[n.sitio]),s:0,ent:0,P:0,pz:e.querySelector(".pz"),no:e.querySelector(".no"),le:e.querySelector(".le"),di:e.querySelector(".di"),mg:e.querySelector(".mg")};t.fa.append(t.S.el),t.fa.insertAdjacentHTML("beforeend",Ic(un[n.k||"g-fa"],n.k||"g-fa")),Zt.push(t)}if(n.t==="arena"&&As.insertAdjacentHTML("beforeend",'<section class="rv" id="c-arena"><div class="st">  <canvas id="mac" aria-hidden="true"></canvas>  <div id="gx"><div class="pag">    <div class="he"><div class="fo"></div><i class="so"></i><div class="hx"><b>NOSI, Sunset Sessions</b><span>12 juin 2027, GRIDX Arena [CONCEPT]</span><em>Réserver mon billet</em></div></div>    <div class="ic"><img src="img/gxi.webp" alt=""><p><span>Mobilité</span><span>Shopping</span><span>Événements</span><span>Gastronomie</span><span>Musées</span><span>Hôtel</span></p></div>    <div class="di"><img src="img/gxa.webp" alt=""><p>GRIDX est la première destination multi-expériences d’Europe, au Luxembourg. Art digital, gastronomie, artisanat, shopping, mobilité et événements, réunis en un seul lieu.</p><img src="img/gxb.webp" alt=""></div>    <h3>Événements</h3>    <div class="ev"><article class="n1"><canvas width="900" height="900"></canvas><header><span>12 juin 2027</span><b>NOSI, Sunset Sessions</b><span>GRIDX Arena [CONCEPT]</span></header><em>Réserver mon billet</em></article>      <article><img src="img/gx1.webp" alt=""><header><span>4 – 17 janvier 2027</span><b>Reset Yourself</b></header></article><article><img src="img/gx2.webp" alt=""><header><span>28 novembre 2026 – 3 janvier 2027</span><b>The Lost Package</b></header></article>      <article><img src="img/gx3.webp" alt=""><header><b>Carte cadeau</b></header></article><article><img src="img/gx4.webp" alt=""><header><span>12 décembre 2026 – 31 mars 2027</span><b>Automotive Legends</b></header></article></div>  </div><nav><span class="me">Menu</span><svg viewBox="448.481 106.564 183.038 45.853" aria-hidden="true"></svg><span>[CONCEPT] FR</span></nav></div>  <div id="ar3"></div>  <div id="tel1" aria-hidden="true"><img src="img/ticket.webp" alt=""></div><p id="tfi">Votre billet est prêt.<span>Billet fictif, réservation simulée</span></p>  <ol id="pas"><li>1&ensp;Choisir sa place</li><li>2&ensp;Confirmer</li><li>3&ensp;Votre billet</li></ol>  <button type="button" id="hs"><i></i><svg viewBox="0 0 24 28" aria-hidden="true"><path d="M8.300 14.500V4.200a2 2 0 0 1 4 0v7.600l6.400 1.300c1.500.3 2.500 1.700 2.300 3.200l-.9 6.200c-.3 2-2 3.500-4 3.500h-3.300c-1.400 0-2.700-.6-3.600-1.700L3.700 17.900c-.7-.9-.6-2.200.3-2.900.8-.7 2-.6 2.700.1Z" fill="#fff" stroke="#111" stroke-width="1.300" stroke-linejoin="round"/></svg><span></span></button>  <div id="fb"><button class="bt" id="entra" type="button">Explorer librement l’Arena</button><button type="button" id="segue">Continuer</button></div></div></section>'.replaceAll('src="img/',`src="${Ys}`)),n.t==="proj"&&n.L.length&&As.insertAdjacentHTML("beforeend",`<section id="projets"><p class="n">(05)<b>Portfolio</b></p>${n.L.map(e=>`<article class="pjt${e.l?" lg":""}"><div class="pt"><h2>${e.n}</h2><p class="sb">${e.s}</p>${e.p.map(t=>`<p>${t}</p>`).join("")}<ul class="o">${e.o.map(([t,i])=>`<li>${t}<span>${i}</span></li>`).join("")}</ul></div><div class="des" role="group" aria-label="Images du projet ${e.n}"><div class="fio">${[0,1].map(t=>e.im.map(([i,s,r,a])=>`<button type="button"${r?` style="aspect-ratio:${r}"`:""}${a?` data-h="${a}" data-k="${t}"`:""}${t?' tabindex="-1" aria-hidden="true"':""} aria-label="Agrandir : ${s}"><img data-s="${i}" alt="${s}" draggable="false"></button>`).join("")).join("")}</div><button type="button" class="pa" aria-pressed="false">Pause</button></div></article>`).join("")}<p class="pl"><a href="https://davidcruz.studio" target="_blank" rel="noopener">Voir tout le portfolio sur davidcruz.studio</a></p></section>`),n.t==="dos"&&As.insertAdjacentHTML("beforeend",sm(n.i)),n.t==="fim"&&As.insertAdjacentHTML("beforeend",DM),n.t==="pcs"){let e=document.createElement("section");e.className="pcs",As.append(e);for(let[t,i,s]of n.L){let r=un[t];e.insertAdjacentHTML("beforeend",`<figure class="pc ${i}${r.tipo==="foto"?" foto":""}" id="p-${t}" data-f="${s||""}"><div class="q" role="img" aria-label="${r.alt}"></div><div class="mz">${Ic(r,t)}</div><figcaption>${r.n}<span>${r.m}</span></figcaption></figure>`);let a=ot("#p-"+t),o={p:r,el:a,q:a.querySelector(".q"),t:0,on:false,zi:0};if(ei.push(o),r.tipo==="sitio")o.S=qa(Xa[r.de]),o.q.append(o.S.el);else if(r.tipo==="foto"){o.q.style.setProperty("--ar",IM[r.im]),o.q.innerHTML=`<picture><source media="(min-width:801px)" srcset="img/${r.im}.webp"><img loading="lazy" src="img/${r.im}_m.webp" alt=""></picture>`;let l=o.im=o.q.querySelector("img")}else if(r.tipo==="plano"){o.q.innerHTML=r.im.map(l=>`<img src="${Ys}${l}.webp" alt="" decoding="async">`).join("");for(let l of o.q.children)l.onload=()=>Ks()}}}}is(".tt").at(-1).insertAdjacentHTML("beforeend",'<div class="re"><img src="'+Ys+'portrait.webp" alt="David Cruz"></div>');is(".tt").at(-1).id="profil";var js=[],lm=n=>Xe||xt&&/station|site|boutique|paiement|carte/.test(n),Uh=(n,e)=>{if(/mp4$/.test(n)){let s=document.createElement("video"),r={f:s,ok:false,on:false,pz:a=>{r.on=a,r.ok&&(a?s.play().catch(()=>0):s.pause())}};return s.muted=s.loop=s.playsInline=true,s.preload="auto",s.setAttribute("muted",""),s.setAttribute("aria-hidden","true"),s.oncanplay=()=>{r.ok||(r.ok=true,s.classList.add("ok"),r.pz(r.on))},s.src=`projets/${n}`,js.push(r),r}let t=document.createElement("iframe"),i={f:t,ok:false,on:false,pz:s=>{i.on=s,i.ok&&t.contentWindow?.postMessage(s?"ax:va":"ax:para","*")}};return t.tabIndex=-1,t.setAttribute("aria-hidden","true"),t.title="",t.src=`projets/${n}.html${e?"#c":""}`,js.push(i),i};addEventListener("message",n=>{if(n.data!=="ax:pronto")return;let e=js.find(t=>t.f.contentWindow===n.source);e&&(e.ok=true,e.f.classList.add("ok"),e.pz(e.on))});var NM=n=>{let e=vt.el,t=e.firstElementChild;setTimeout(()=>{if(!vt.on||e.firstElementChild!==t)return;let i=Uh(n,true);i.f.className="gi",i.f.style.width=t.offsetWidth+"px",i.f.style.height=t.offsetHeight+"px",vt.ax=i,i.on=true,e.append(i.f)},900)},bm=is(".des").map(n=>{let e=n.querySelector(".fio"),t=n.querySelector(".pa"),i={e:n,fio:e,x:0,v:0,on:false,sobre:false,foco:false,pausa:Xe,ag:null},s=()=>{let l=e.scrollWidth/2||1;i.x=(i.x%l+l)%l,e.style.transform=`translate3d(${-i.x}px,0,0)`};i.larga=[],new IntersectionObserver(l=>{let c=l.at(-1).isIntersecting;e.style.visibility=c?"":"hidden",c||i.larga.forEach(u=>u())},{rootMargin:"60% 0px"}).observe(n),i.passo=l=>{if(!(!i.on||vt.on)){if(!i.ag){let c=i.pausa||i.sobre||i.foco?0:Tt?34:46;if(i.v+=(c-i.v)*(1-Math.exp(-l*1.9)),Math.abs(i.v)<.05)return;i.x+=i.v*l}s()}},new IntersectionObserver(([l],c)=>{l.isIntersecting&&(c.disconnect(),e.querySelectorAll("img").forEach(u=>{u.decoding="async",u.src=`img/${u.dataset.s}${Tt?"_m":""}.webp`}))},{rootMargin:"150% 0px"}).observe(n),new IntersectionObserver(([l])=>{i.on=l.isIntersecting}).observe(n),e.querySelectorAll("[data-h]").forEach(l=>{let c=l.dataset.h;if(lm(c))return;let u=null,d=l!==e.firstElementChild;d||l.classList.add("es"),i.larga.push(()=>{if(!u)return;let h=js.indexOf(u);h>=0&&js.splice(h,1),u.f.pause&&(u.f.pause(),u.f.removeAttribute("src"),u.f.load()),u.f.remove(),u=null}),new IntersectionObserver(([h])=>{h.isIntersecting&&!u&&(u=Uh(c,d),l.append(u.f),d||setTimeout(()=>u?.ok||l.classList.remove("es"),5e3))},{rootMargin:"60% 30%"}).observe(l),new IntersectionObserver(([h])=>{l._v=h.isIntersecting,u?u.pz(l._v):l._v&&(u=Uh(c,d),l.append(u.f),u.on=true)},{threshold:.12}).observe(l)});let r=()=>{t.textContent=i.pausa?"Lecture":"Pause",t.setAttribute("aria-pressed",i.pausa)};r(),t.onclick=()=>{i.pausa=!i.pausa,r()},n.addEventListener("pointerenter",l=>{l.pointerType==="mouse"&&(i.sobre=true)}),n.addEventListener("pointerleave",()=>{i.sobre=false}),e.addEventListener("focusin",l=>{if(!l.target.matches(":focus-visible"))return;i.foco=true;let c=l.target;i.x=c.offsetLeft,i.v=0,n.scrollLeft=0,s()}),e.addEventListener("focusout",()=>{i.foco=false});let a=0;e.addEventListener("pointerdown",l=>{l.button||(i.ag={x:l.clientX,t:performance.now(),v:0},a=0)}),addEventListener("pointermove",l=>{if(!i.ag)return;let c=l.clientX-i.ag.x,u=performance.now();c&&(a+=Math.abs(c),i.x-=c,i.ag.v=yn(i.ag.v,-c/Math.max(8,u-i.ag.t)*1e3,.5),i.ag.x=l.clientX,i.ag.t=u,s())});let o=()=>{i.ag&&(i.v=performance.now()-i.ag.t<90?Wt(i.ag.v,-1600,1600):0,i.ag=null)};return addEventListener("pointerup",o),addEventListener("pointercancel",o),n.addEventListener("wheel",l=>{Math.abs(l.deltaX)<=Math.abs(l.deltaY)||(l.preventDefault(),i.x+=l.deltaX,s())},{passive:false}),e.onclick=l=>{let c=l.target.closest("button");if(!c||a>6)return;let u=c.firstElementChild;vt.abre(u.currentSrc||u.src,u.alt,u.getBoundingClientRect()),c.dataset.h&&!lm(c.dataset.h)&&NM(c.dataset.h)},i.pinta=s,i}),UM=is(".dz").map((n,e)=>{let t=rm(n);t.i=e,t.sec=n,new IntersectionObserver(([s],r)=>{s.isIntersecting&&(r.disconnect(),Xe?(t.sobe=1,Hr(t,e)):(gsap.to(t,{sobe:1,duration:1.7,ease:ns,onUpdate:()=>Hr(t,e)}),gsap.fromTo(n.querySelectorAll(".ics li"),{opacity:0,y:14},{opacity:1,y:0,duration:.9,ease:ns,stagger:.05,delay:.35})))},{threshold:.35}).observe(n.querySelector(".pasta"));let i=s=>{!Xe&&t.sobe>.9&&gsap.to(t,{hov:s,duration:.8,ease:ns,onUpdate:()=>Hr(t,e)})};return t.e.onpointerenter=s=>s.pointerType==="mouse"&&i(.1),t.e.onpointerleave=()=>i(0),t.e.onclick=()=>Mn.abre(e,t.e),t}),Mn={on:false,abre(n,e){let t=ot("#dos"),i=Tt?0:Math.min(300,ht*.24),s=t.clientWidth-(Tt?40:96+i);if(Mn.on=true,Mn.de=e,t.className="d"+n,t.style.setProperty("--ld",i+"px"),t.innerHTML=om(n,s,Tt?210:Math.min(Ne*.42,460),Tt?10:14),t.scrollTop=0,t.inert=false,kt.classList.add("preso"),t.style.visibility="visible",Xe)gsap.set(t,{clipPath:"none"});else{let a=e.getBoundingClientRect();gsap.fromTo(t,{clipPath:`inset(${Math.max(0,a.top)}px ${Math.max(0,ht-a.right)}px ${Math.max(0,Ne-a.bottom)}px ${Math.max(0,a.left)}px)`},{clipPath:"inset(0px 0px 0px 0px)",duration:1,ease:ns}),gsap.fromTo([...t.querySelectorAll("figure")].slice(0,14),{opacity:0,y:30},{opacity:1,y:0,duration:.9,ease:ns,stagger:.04,delay:.45})}Xt.arma(t),t.querySelector("#dfecha").onclick=()=>Mn.fecha(),t.querySelector("#dfecha").focus({preventScroll:true});let r=t.querySelector("#dar");r&&(r.onclick=()=>{Mn.fecha(),st.abre()})},fecha(){if(!Mn.on)return;Mn.on=false;let n=ot("#dos");n.inert=true,kt.classList.remove("preso"),gsap.to(n,{opacity:0,duration:Xe?0:.45,onComplete:()=>{n.style.visibility="hidden",n.style.opacity="",n.innerHTML="",Xt.L=[]}}),Mn.de?.focus({preventScroll:true})}},cm=(n,e,t)=>{let[i,s]=e.split(":"),[r]=kr(e),a=n.getContext("2d"),o=n.width/r;if(a.setTransform(o,0,0,o,0,0),i==="9"){let l=window.M9(s);l.pinta(a,t%l.T)}else i==="n"?NOSI.pinta(a,s,t%NOSI.T):i==="m"?MUPIS.pinta(a,+s,t%MUPIS.T):VIVO.pinta(a,s,t%VIVO.T,Xe)},Xt={L:[],g:null,arma(n){Xt.io?.disconnect(),Xt.L=[...n.querySelectorAll("canvas[data-m]")].map(e=>{let[t,i]=kr(e.dataset.m),s=Math.min(devicePixelRatio,2),r=Math.min(t,e.parentNode.clientWidth*s);return e.width=Math.round(r),e.height=Math.round(r*i/t),{cv:e,k:e.dataset.m,t:0,on:false}}),Xt.io=new IntersectionObserver(e=>e.forEach(t=>{let i=Xt.L.find(s=>s.cv===t.target);i&&(i.on=t.isIntersecting)}),{root:n,rootMargin:"60px"}),Xt.L.forEach(e=>Xt.io.observe(e.cv))},passo(n,e){if(!so)return;if(Xt.g){Xt.g.t+=n,cm(Xt.g.cv,Xt.g.k,Xe?7:Xt.g.t);return}if(!Mn.on)return;let t=Xt.L.filter(i=>i.on);t.forEach((i,s)=>{Xe&&i.f||(i.t+=n,!(i.f&&t.length>1&&(s+e)%Math.min(3,t.length))&&(i.f=1,cm(i.cv,i.k,Xe?7:i.t+1)))})}};ot("#dos").addEventListener("click",n=>{let e=n.target.closest(".gx figure")?.querySelector("canvas");if(e){let i=Xt.L.find(s=>s.cv===e);vt.abre("",e.getAttribute("aria-label"),e.getBoundingClientRect(),i);return}let t=n.target.closest(".gx figure")?.querySelector("img");t&&vt.abre(t.currentSrc||t.src,t.alt,t.getBoundingClientRect())});addEventListener("keydown",n=>n.key==="Escape"&&!vt.on&&Mn.fecha());var so=false,dt=null,ts=document.createElement("canvas"),Fh={e:0,s:0},Tm={r:0},Oh={e:0,s:0,ch:2.7,nomes:["g1","g2","g3"],verso:"gv",fita:"gl",co:[1.5,2.35,.6],ca:[-1.1,2.4,.7],rt:.72},zt=Xp(),Bh={e:0},FM={};window.M9=n=>FM[n]||=A911(M911[n]);var ws=ot("#c-arena"),zh=()=>{let n=Math.min(ht*(Tt?.94:.6),Ne*.58*1.5),e=n/1.5;return{x:(ht-n)/2,y:(Ne-e)/2,w:n,h:e}},Gn={v0:.028,vl:.46,g0:.5,gl:.116,pl:.64,q0:.672,q1:.93},OM={q0:.1,q1:.86},ro=(n,e)=>n.e.offsetTop+n.P+e*(n.e.offsetHeight-Ne-n.P),BM=n=>Wt((scrollY-n.e.offsetTop-n.P)/(n.e.offsetHeight-Ne-n.P));function Am(){dt?.mede(ht,Ne,zh());let n=Zt[0].no;if(dt&&!Tt){let e={...dt.v};Object.assign(dt.v,{zi:0,f:0,s:0,dy:0,e:1}),dt.pinta();let t=ht/2-dt.rect().w/2,i=Math.min(290,t-72);n.style.width=i+"px",n.style.left=(t-i)/2+"px",Object.assign(dt.v,e),n.style.top="";let s=dt.larg()*.54,r=Math.min(ht/2-24,s+72);oo.forEach((a,o)=>{a.style.left=ht/2+(o?r-44:-r)+"px",a.style.top=Ne/2-22+"px",a.style.setProperty("--so","0px")}),zc={c0:0,c1:0}}else if(Tt){n.style.left=n.style.width="";let e=52,t=62,i=44,s=n.offsetHeight,r=Ne-e-t-s-i,a=Math.min(r-72,ht*.7*4/3),o=(r-a)/4;n.style.top=e+o+"px";let l=e+s+2*o,c=Ne-t-o-i;dt&&(dt.v.hc=a),zc={c0:l+a/2-Ne/2,c1:(e+c)/2-Ne/2},oo.forEach((u,d)=>{u.style.left=ht/2+(d?10:-54)+"px",u.style.top=c+"px",u.style.setProperty("--so",(d?-32:32)+"px")})}}function Ks(){ht=kt.clientWidth,Ne=innerHeight,Tt=ht<=800;for(let n of Zt)n.P=n.grelha?0:Ne*2.7,n.e.style.height=Ne*(n.grelha?3.8:Tt?9.4:11)+n.P+"px";Am(),UM.forEach(n=>am(n,Tt?Math.min(ht-60,420):Math.min(ht*.355,Ne*.74))),ws.style.height=Ne*(xt?1.3:1.7)+"px",zt.mede(ht,Ne,Tt),pt.i>=0&&uo();for(let n of ei){let e=n.q.clientWidth,t=n.p.q,i=0;if(n.n=1,Tt&&n.p.tipo==="plano"){let r=34;n.P=[...n.q.children].map(a=>{let o=(a.naturalWidth||5)/(a.naturalHeight||7),l=e*(o>1?.88:.74),c={l,h:l/o,y:r};return r+=l/o+34,c}),i=r}else Tt&&(t==="cr"||t==="cr9")?i=e*1.36:Tt&&t==="tel"?i=e*1.06:Tt&&t==="bi9"?i=e*.86:Tt&&t==="pul"&&(i=e*.92);n.q.style.height=i?i+"px":"",n.q.style.background=n.n>1?"none":"",n.E||=[0,0,0]}for(let n of ei)n.w=n.q.clientWidth,n.h=n.q.clientHeight,n.g&&wm(n)}var wm=n=>{n.g.mede(n.w,n.h,1.25,n.n),n.g.janela?.(n.w,n.h)},ao={revista:false,pecas:false},Em={bi9:n=>Mp(n,CARTOES),cr9:n=>_h(n,CARTOES,Oh),pul:n=>_p(n,CARTOES,Tm),cr:n=>_h(n,CARTOES,Fh),tel:n=>Tp(n,TELEFONE,Bh)},Hi=n=>{let e=n.getBoundingClientRect();return Math.max(0,e.top-Ne,-e.bottom)/Ne},um=n=>{let e=n.g;n.g=null,e.larga()};function zM(n){if(n.falhas>2)return;let e=document.createElement("canvas");n.q.append(e),e.addEventListener("webglcontextlost",()=>{!n.g||!e.width||(n.falhas=(n.falhas||0)+1,n.g=null,e.remove())});try{n.g=Em[n.p.q](e),wm(n)}catch{n.falhas=9,e.remove()}}var kM=()=>{let n=dt;dt=null,n.larga()};async function Cm(){if(dt||!Zt.some(t=>Hi(t.e)<(xt?1.2:2))){io();return}ts=document.createElement("canvas");let n=ts;n.addEventListener("webglcontextlost",()=>{dt===e&&n.width&&(dt=null,n.remove())});let e;try{e=dt=ap(ts,Bc,_m,xt?640:1300)}catch{ao.revista=false,io();return}Am();for(let t of[0,1,2,3,8,9,10,11,4,5,6,7,18,19,12,13,14,15,16,17]){if(dt!==e)break;await e.enche(t),await Sm(),t===11&&io()}io()}var hm=0;function HM(){let n=Math.abs(scrollY-hm)>Ne*.9;hm=scrollY;let e=xt?.7:2,t=xt?.35:1.2;xt&&dt&&!Yt.on&&!Zt.some(a=>Hi(a.e)<1.6)&&kM();for(let a of ei)a.g&&Hi(a.el)>e&&um(a);let i=Hi(ws),s=pt.i<1&&Wn<5.3;if((i>(xt?.9:2)||!s)&&zt.tiraMac(),n)return;if(ao.revista&&!dt&&Zt.some(a=>Hi(a.e)<(xt?1.2:2))){Cm();return}if(!ao.pecas)return;if(s&&i<(xt?.6:1.5)){if(xt&&ei.forEach(a=>a.g&&um(a)),!zt.pronto){zt.poeMac();return}if(xt)return}let r=ei.filter(a=>Em[a.p.q]&&!a.g&&Hi(a.el)<t).sort((a,o)=>Hi(a.el)-Hi(o.el))[0];r&&(xt&&ei.filter(o=>o.g).some(o=>Hi(o.el)===0)&&Hi(r.el)>0||zM(r))}var VM=new IntersectionObserver(n=>n.forEach(e=>{let t=ei.find(i=>i.el===e.target);t.on=e.isIntersecting,t.on?t.vi||(t.vi=1,t.el.classList.add("vi")):(t.t=0,t.E=[0,0,0])}),{rootMargin:"0px",threshold:0});ei.forEach(n=>VM.observe(n.el));function GM(n,e,t){let{p:i,w:s,h:r}=n,a=n.q.getBoundingClientRect();(Wt((Ne-a.top)/Math.min(Ne,a.height))>.18||n.t)&&(n.t+=e);let l=Xe?6:n.t,c=In(l/2.2),u=Wt((Ne-a.top)/(Ne+a.height))-.5;if(n.n>1||n.P&&Tt){let d=n.P&&Tt?n.P.length:n.n;for(let h=0;h<d;h++){let f=n.P&&Tt?n.P[h]:{y:h*r/d,h:r/d};a.top+f.y+Math.min(f.h,Ne)*.2<Ne&&(n.E[h]=Xe?1:Wt((n.E[h]||0)+e/1.5))}}if(n.S){let d=s/r<1&&i.pan?yn(i.pan[0],i.pan[1],.5-.5*Math.cos(l*Math.PI/9)):null;n.S.enq(s,r,1,yn(1.09,1.02,c),d),so&&(n.S.n>1||t%2===0)&&n.S.pinta(Xe?8:l+1.2,n.S.n>1&&!Xe?t%2:-1)}else if(i.tipo==="foto"){let d=n.im;if(!d.naturalWidth||n.fw===s&&n.fh===r&&n.fs===d.currentSrc)return;n.fw=s,n.fh=r,n.fs=d.currentSrc;let h=d.naturalWidth/d.naturalHeight,f=Math.max(s/h,r),g=f*h,v=i.cx||[.2,.8],p=Wt(r/2-(v[0]+v[1])/2*f,r-f,0);d.style.width=g+"px",d.style.transform=`translate3d(${(s-g)/2}px,${p}px,0)`}else if(i.tipo==="plano"&&Tt)[...n.q.children].forEach((d,h)=>{let f=n.P?.[h];if(!f)return;let g=In(n.E[h]||0);d.style.height=f.h+"px",d.style.boxShadow="0 18px 40px -18px #0007",d.style.transform=`translate3d(${(s-f.l)/2}px,${f.y+(1-g)*26}px,0) rotate(${(1-g)*(h%2?2:-2)}deg)`});else if(i.tipo==="plano"&&n.el.classList.contains("al")){let d=[...n.q.children],h=d.map(_=>(_.naturalWidth||5)/(_.naturalHeight||7)),f=d.length>1,g=r*.035,v=f?Math.min((r*.88-g)/h.reduce((_,T)=>_+(T>1?5:7),0),s*.8/7):0,p=Math.min(r*.88,s*.8/h[0]),m=f?(r-g-h.reduce((_,T)=>_+(T>1?5:7),0)*v)/2:(r-p)/2;d.forEach((_,T)=>{let y=f?(h[T]>1?5:7)*v:p,w=Xe?1:In((l+.15)/(1.7-T*.2)-T*.08),M=Xe?0:Math.sin(l*.6+T*1.7)*r*.004*w;_.style.height=y+"px",_.style.boxShadow="0 18px 40px -18px #0007",_.style.transform=`translate3d(${(s-y*h[T])/2}px,${m+(1-w)*r*.12+M}px,0) rotate(${(1-w)*(T%2?3:-3)}deg)`,m+=y+g})}else if(i.tipo==="plano"){let d=[...n.q.children],h=d.map(_=>(_.naturalWidth||5)/(_.naturalHeight||7)),f=s*.05,g=h.map(_=>_>1?.7:1),v=h.reduce((_,T,y)=>_+T*g[y],0),p=Math.min(r*.68,(s*.8-f*(d.length-1))/v),m=(s-p*v-f*(d.length-1))/2;d.forEach((_,T)=>{let y=p*g[T],w=Xe?1:In((l+.15)/(1.7-T*.25)-T*.08),M=Xe?0:Math.sin(l*.6+T*1.7)*r*.006*w;_.style.height=y+"px",_.style.boxShadow="0 18px 40px -18px #0007",_.style.transform=`translate3d(${m}px,${r/2-y/2+(1-w)*r*.2+M}px,0) rotate(${(1-w)*(T%2?4:-4)}deg)`,m+=y*h[T]+f})}else if(i.q==="bi9"&&n.g)n.g.pinta(l+.8,Xe);else if(i.q==="cr"&&n.g)Fh.e=Xe?1:Wt(l/1.5),Fh.E=n.E,n.g.passo(e,l,Xe);else if(i.q==="cr9"&&n.g)Oh.e=Xe?1:Wt(l/1.8),Oh.E=n.E,n.g.passo(e,l,Xe);else if(i.q==="pul"&&n.g)Tm.r=Xe?1:Wt((l-.3)/3.8),n.g.pinta(l,Xe);else if(i.q==="tel"&&n.g&&so){Bh.e=Xe?1:Wt(l/1.2),Bh.E=n.E;let d=t%2,h=n.g.fones[d];(!Xe||h.uma!==i.c)&&((d?xp:gp)(h.c,Xe?1:l,i.c==="nosi"),h.t.needsUpdate=true,h.uma=i.c),n.g.pinta(l,Xe)}}var Ln={i:-1,P:is(".mot p")};function Rm(n,e,t){let i=wn?e<Ne*.72?0:e<Ne*1.5?1:e<Ne*2.22?2:3:-1;if(i===Ln.i&&!t)return;let s=Ln.P[Ln.i],r=Ln.P[i];Ln.i=i;let a=Xe||t?0:1;if(gsap.killTweensOf([...Ln.P,...Ln.P.flatMap(o=>[...o.children]),n]),Ln.P.forEach(o=>{o!==s&&o!==r&&gsap.set(o,{autoAlpha:0})}),s&&gsap.to(s,{autoAlpha:0,duration:.5*a,ease:"sine.inOut"}),r){let o=r.querySelectorAll("span");gsap.set(r,{autoAlpha:1,delay:s?.42*a:0}),gsap.fromTo(o,{opacity:0},{opacity:1,duration:.9*a,ease:"sine.inOut",stagger:{amount:Math.min(1.1,o.length*.09)*a},delay:(s?.45:.15)*a})}gsap.to(n,{ent:i===3?1:0,duration:(i===3?1.6:.9)*a,ease:ns})}function Pm(n,e){let t=n.e.getBoundingClientRect(),i=Wt((-t.top-n.P)/(t.height-Ne-n.P));if(!n.grelha&&(t.bottom>-Ne&&Rm(n,-t.top),i<.6&&!Yt.on&&(Yt.feito=Xe),!Yt.feito&&wn&&dt&&t.bottom>-Ne*1.5&&i>=Gn.pl&&(n.s>.616||t.bottom<Ne))){n.s=Gn.pl,scrollTo(0,ro(n,Gn.pl)),Object.assign(dt.v,{e:1,f:10,s:1,j:0,op:1,zo:0,zi:n.zi,zy:.42,oc:-1,dy:0}),ts.parentNode!==n.st&&(n.st.prepend(ts),dt.suja()),ts.style.visibility="inherit",dt.pinta(),n.fa.style.visibility=n.pz.style.visibility="hidden",Yt.corre(n);return}if(t.top>Ne||t.bottom<0)return;n.s+=(i-n.s)*(Xe?1:1-Math.exp(-e*13)),Math.abs(i-n.s)<2e-4&&(n.s=i);let s=n.s;if(dt&&ts.parentNode!==n.st){if(t.top>Ne*.6&&t.top>0)return;n.st.prepend(ts),dt.suja()}if(!dt)return;let r=dt.v,a=n.grelha?OM:Gn,o=Wt((s-Gn.v0)/Gn.vl)*10,l=Math.min(9,Math.floor(o)),c=o-l,u=l+yn(c,c*c*(3-2*c),.25),d=n.grelha?1:Wt((s-Gn.g0)/Gn.gl),h=Wt((s-a.q0)/(a.q1-a.q0)),f=In(h/.42),g=In((h-.42)/.2),v=In((h-.64)/.36);n.gr=d>=1&&h<=0,n.q=v,Object.assign(r,{e:n.grelha?1:n.ent,f:n.grelha?10:u,s:d,j:0,op:1-In(h/.34),zo:0,zi:n.zi,zy:.42,oc:h>0?n.zi:-1,dy:n.grelha?0:yn(zc.c0,zc.c1,In(u)*(1-In(u-9)))}),ts.style.visibility=r.op>.003&&r.e>.001?"inherit":"hidden",r.op>.003&&dt.pinta();{let S=Math.round(r.f),P=O=>String(O).padStart(2,"0"),E=S===0?"01":S>=10?"20":`${P(S*2)}–${P(S*2+1)}`;n.di.textContent!==E&&(n.di.textContent=E);let L=(1-Wt(d*6))*(n.grelha?0:In((n.ent-.5)/.5));n.le.style.opacity=n.di.style.opacity=L,n.mg&&(n.mg.style.opacity=L,n.mg.style.visibility=L>.02?"inherit":"hidden")}if(n.no){let S=In((n.ent-.55)/.45)*(1-In((s-.004)/.03));n.no.style.opacity=S,n.no.style.visibility=S>.01?"inherit":"hidden"}n.grelha||WM(n);let p=dt.px(n.zi),m=Math.min(Ne*.76,ht*.8*4/3),_=m*.75,T=yn(p.w,_,f),y=yn(p.x,ht/2,f),w=yn(p.y,Ne/2,f),M=n.pz.style;n.pz.style.visibility=h>0&&g<1?"inherit":"hidden",h>0&&(n.pz.src||(n.pz.src=PAGINAS[Bc[n.zi]]),M.width=_+"px",M.height=m+"px",M.transform=`translate(${y-T/2}px,${w-T*2/3}px) scale(${T/_})`,M.boxShadow=`0 ${24*f}px ${60*f}px -${20*f}px #0006`),n.fa.style.visibility=g>0?"inherit":"hidden";let x=v>=1;if(n.fa.classList.toggle("cheia",x),g>0){n.t=(n.t||0)+e,n.S.enq(ht,Ne,1,1,Tt?.66:null);let S=new DOMMatrix(n.S.el.style.transform),P=(715*S.a+S.e)/ht,E=yn(Math.max(_/ht,m/Ne),1,v),L=yn(_,ht,v),O=yn(m,Ne,v),I=(ht-L)/2,F=(Ne-O)/2,B=Math.max(I+L-E*ht,Math.min(I,ht/2-E*ht*yn(P,.5,v))),W=(Ne-E*Ne)/2;n.fa.style.opacity=g,n.fa.style.transform=x?"none":`translate(${B}px,${W}px) scale(${E})`,n.fa.style.clipPath=x?"none":`inset(${(F-W)/E}px ${(B+E*ht-I-L)/E}px ${(W+E*Ne-F-O)/E}px ${(I-B)/E}px)`,so&&n.S.pinta(Xe?8:n.t+1.2,Xe||n.t<.1?-1:Js%2)}else n.t=0}var ln=n=>{let e=Zt[0],t=r=>ro(e,Gn.v0+.046*r),i=Wt((ln.on?ln.n:Math.round(e.f0||0))+n,0,10);if(!wn||Yt.on||ln.on&&i===ln.n)return;ln.n=i,ln.tw?.kill(),ln.on=true;let s={y:scrollY};ln.tw=gsap.to(s,{y:i?t(i):ro(e,0),duration:Xe?0:1.4,ease:"sine.inOut",onUpdate:()=>scrollTo(0,s.y),onComplete:()=>{ln.on=false},onInterrupt:()=>{ln.on=false}})};ot("#r1 .st").insertAdjacentHTML("beforeend",["Page précédente","Page suivante"].map((n,e)=>`<button type="button" class="se" aria-label="${n}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${e?"M3 10h13M11 5l5 5-5 5":"M17 10H4M9 5l-5 5 5 5"}"/></svg></button>`).join(""));var oo=is(".se");oo.forEach((n,e)=>{n.onclick=()=>ln(e?1:-1)});for(let n of["wheel","touchmove"])addEventListener(n,()=>ln.on&&ln.tw.kill(),{passive:true});addEventListener("keydown",n=>{n.metaKey||n.ctrlKey||n.altKey||!/^Arrow(Left|Right)$/.test(n.key)||Zt[0].ent<.9||Zt[0].s>Gn.g0||scrollY>Zt[0].e.offsetHeight||(n.preventDefault(),ln(n.key==="ArrowRight"?1:-1))});var WM=n=>{let e=n.ent>.9&&n.s<Gn.g0-.002;n.f0=Wt((n.s-Gn.v0)/Gn.vl)*10;let t=[n.f0>.5,n.f0<9.5];t.forEach((i,s)=>{oo[s].classList.toggle("on",e&&i),oo[s].classList.toggle("so",i&&!t[1-s])})},vt={on:false,el:null,abre(n,e,t,i){let s=vt.el,r=vt.im;if(Xt.g=null,i){let[o,l]=kr(i.k),c=Math.min(1,1600/Math.max(o,l));r=document.createElement("canvas"),r.width=o*c,r.height=l*c,r.naturalWidth=o*2,r.naturalHeight=l*2,r.complete=true,r.setAttribute("role","img"),r.setAttribute("aria-label",e),Xt.g={cv:r,k:i.k,t:i.t+1}}s.firstElementChild.replaceWith(r),vt.on=true,vt.de=document.activeElement,vt.y=scrollY,r.src=n,r.alt=e,s.inert=false,kt.classList.add("preso"),gsap.killTweensOf([s,r]),gsap.to(s,{autoAlpha:1,duration:Xe?0:.5}),s.querySelector("button").focus({preventScroll:true});let a=()=>{let o=r.naturalWidth/r.naturalHeight||.75,l=Math.min(Ne*(Tt?.8:.92),(ht-(Tt?24:160))/o,r.naturalHeight*(Tt?.7:.8)),c=l*o;r.style.width=c+"px",!Xe&&t&&gsap.fromTo(r,{x:t.left+t.width/2-ht/2,y:t.top+t.height/2-Ne/2,scale:t.width/c},{x:0,y:0,scale:1,duration:.85,ease:ns})};r.complete&&r.naturalWidth?a():r.onload=a,vt.c=t},fecha(){if(!vt.on)return;if(vt.on=false,vt.ax){let i=vt.ax;vt.ax=null,i.f.remove(),js.splice(js.indexOf(i),1)}let n=vt.el,e=n.firstElementChild,t=vt.c;n.inert=true,setTimeout(()=>{vt.on||(Xt.g=null)},700),!Xe&&t&&gsap.to(e,{x:t.left+t.width/2-ht/2,y:t.top+t.height/2-Ne/2,scale:t.width/e.offsetWidth,duration:.6,ease:ns}),gsap.to(n,{autoAlpha:0,duration:Xe?0:.5,delay:Xe?0:.15}),!Mn.on&&!Yt.on&&kt.classList.remove("preso"),scrollTo(0,vt.y),vt.de?.focus?.({preventScroll:true})}};{let n=vt.el=document.createElement("div");n.id="pg",n.inert=true,n.setAttribute("role","dialog"),n.setAttribute("aria-label","Page en grand"),n.innerHTML='<img alt=""><button type="button" class="xx" aria-label="Fermer"></button>',vt.im=n.firstElementChild,document.body.append(n),n.onclick=t=>{t.target!==n.firstElementChild&&vt.fecha()},addEventListener("keydown",t=>{t.key==="Escape"&&vt.on&&(t.stopImmediatePropagation(),vt.fecha())},true);let e=(t,i)=>{if(!t.gr||Yt.on)return-1;let s=t.st.getBoundingClientRect();return Bc.findIndex((r,a)=>{let o=dt.px(a);return Math.abs(i.clientX-s.left-o.x)<o.w/2&&Math.abs(i.clientY-s.top-o.y)<o.w*2/3})};for(let t of Zt)t.st.addEventListener("pointermove",i=>{t.st.style.cursor=e(t,i)>=0?"zoom-in":""}),t.st.addEventListener("click",i=>{let s=e(t,i);if(s<0)return;ot("#ng").classList.add("visto");let r=dt.px(s),a=t.st.getBoundingClientRect().top;vt.abre(PAGINAS[Bc[s]],`Page ${s+1} du magazine`,{left:r.x-r.w/2,top:a+r.y-r.w*2/3,width:r.w,height:r.w*4/3})})}var wn=false,lo=(()=>{let n=performance.getEntriesByType?.("navigation")[0]?.type,e=0,t=history.state?.sitio;try{e=sessionStorage.getItem("intro"),t||=JSON.parse(sessionStorage.getItem("sitio"))}catch{}let i=false;try{let s=JSON.parse(localStorage.getItem("sitio"));s&&Date.now()-s.q<3e5&&(xt||e||n==="reload")&&(i=true,t=s)}catch{}return{viu:!!e||i||n==="reload",p:t,caiu:i}})(),Hh=()=>is("#corpo>section:not(.pcs),#corpo .pc").filter(n=>n.offsetHeight),dm=0,kc=()=>{if(!wn||Yt.on)return;let n=Hh(),e=0;n.forEach((s,r)=>{s.getBoundingClientRect().top<=Ne*.4&&(e=r)});let t=n[e].getBoundingClientRect(),i={k:e,o:-t.top/t.height};try{history.replaceState({sitio:i},"")}catch{}try{sessionStorage.setItem("sitio",JSON.stringify(i)),localStorage.setItem("sitio",JSON.stringify({...i,q:Date.now()}))}catch{}},fm=0;addEventListener("scroll",()=>{clearTimeout(dm),dm=setTimeout(kc,180),performance.now()-fm>500&&(fm=performance.now(),kc())},{passive:true});addEventListener("pagehide",()=>{kc();try{localStorage.removeItem("sitio")}catch{}});addEventListener("pageshow",n=>n.persisted&&kc());function Vh(n){if(!wn)return;ln.tw?.kill(),Yt.feito=true,scrollTo(0,n),Zt.forEach(t=>{t.s=BM(t)});let e=Zt[0];Rm(e,scrollY-e.e.offsetTop,1),e.ent=Ln.i===3?1:0}var Im=()=>{let n=lo.p,e=n&&Hh()[n.k];if(e){let t=e.getBoundingClientRect();Vh(Math.max(0,scrollY+t.top+n.o*t.height))}};function co(){wn=true,co.fim?.(),co.fim=null,kt.classList.remove("preso");try{sessionStorage.setItem("intro",1)}catch{}}var io,qM=new Promise(n=>{io=n});async function XM(){await Promise.race([qM,new Promise(n=>setTimeout(n,3500))]),gsap.timeline().fromTo("#intro",{clipPath:"inset(0% 0 0% 0)"},{clipPath:"inset(0% 0 100% 0)",duration:1.2,ease:ns},0).add(co,1).add(()=>{let n=ot("#intro");n.style.display="none",n.style.clipPath="",ot("#ab").src="about:blank"},1.3)}var Gr=(n=()=>{},e=0)=>new Promise(t=>{let i=0,s=async()=>{i||(i=1,removeEventListener("message",r),n(),e&&(await Promise.race([e,new Promise(a=>setTimeout(a,3500))]),kt.classList.remove("preso"),wn=true,Im(),wn=false,kt.classList.add("preso")),XM().then(t))},r=a=>{a.source===ot("#ab").contentWindow&&(a.data==="abertura:frase"&&n(),a.data==="abertura:fim"&&s())};addEventListener("message",r),Gr.salta=s,ot("#ab").src="abertura.html"+(e?"?curta":""),setTimeout(s,4e4)}),Yt={feito:Xe,on:false,corre(n){Yt.feito=Yt.on=true,kt.classList.add("preso");let e=ot("#c-planta"),t=Pp(zh(),Ne,ht),i=dt.px(7),s=dt.px(8),r=zh(),a=ot("#plan"),o=i.x-i.w/2,l=i.y-i.w*2/3,c=(s.x+s.w/2-o)/r.w;e.style.visibility="visible";let u={p:0},d=()=>{let v=In(u.p);e.style.setProperty("--v",Wt(v*1.6)),a.style.transform=`translate(${yn(o,r.x,v)}px,${yn(l,r.y,v)}px) scale(${yn(c,1,v)/1.5})`};t.tl.pause(0),d();let h=()=>{t.tl.kill(),gsap.killTweensOf(u),e.style.visibility="hidden",Yt.on=false,kt.classList.remove("preso"),removeEventListener("keydown",f),ot("#passa").onclick=null,g.kill(),gsap.set("#lado,#fios",{opacity:""}),Yt.feito=true},f=v=>v.key==="Escape"&&h();addEventListener("keydown",f),ot("#passa").onclick=h,Yt.P=t,Yt.linha=null;let g=gsap.timeline().to(u,{p:1,duration:1,ease:"none",onUpdate:d}).add(()=>t.tl.play()).to({},{duration:t.fim+.3}).add(()=>{gsap.to("#lado",{opacity:0,duration:.4}),gsap.to("#fios",{opacity:0,duration:.5}),t.volta(r)}).to(u,{p:0,duration:.95,ease:"none",onUpdate:d},"+=.9").add(h)}};As.querySelector("#r1 .st").insertAdjacentHTML("beforeend",`<div id="c-planta"><div id="plan"><div id="pagina" role="img" aria-label="Double page Porsche 911, pages 08 et 09 du magazine"><img src="${Ys}dupla_g.webp" alt="" decoding="async"></div><svg id="fios" aria-hidden="true"></svg></div><div id="lado"><p class="leg"><span>Anatomie d’une double page</span><span>08–09</span></p><div id="ns"></div></div><button type="button" id="passa">Passer</button></div>`);var Lh=false;function Lm(){if(!wn||Lh||Yt.on||pt.on)return;if(Xe){scrollTo(0,0);return}Lh=true,wn=false,Yt.feito=false,ln.tw?.kill(),kt.classList.add("preso");let n=ot("#intro");n.style.display="",n.style.background="#000",gsap.fromTo(n,{autoAlpha:0},{autoAlpha:1,duration:.6,onComplete:()=>{scrollTo(0,0),Zt[0].s=Zt[0].ent=0,Ln.i=-1,gsap.set(Ln.P,{autoAlpha:0}),Gh(),Gr();let e=t=>{t.type==="wheel"&&t.deltaY<12||t.type==="keydown"&&!["ArrowDown","PageDown"," ","Escape","Enter"].includes(t.key)||Gr.salta()};for(let t of["wheel","touchmove","keydown"])addEventListener(t,e,{passive:true});co.fim=()=>{for(let t of["wheel","touchmove","keydown"])removeEventListener(t,e);Lh=false}}})}ot("#top a").onclick=n=>{n.preventDefault(),Wr(),Lm()};var pm=0,Js=0,Wn=0,mm=0,pt={i:-1,on:false,tw:null},cn=ot("#hs"),uo=()=>{let n=zt.pontos[pt.i];if(cn.classList.toggle("on",!!n&&!pt.on),!n)return;cn.lastElementChild.textContent=n.x,cn.setAttribute("aria-label",n.x);let[e,t,i,s]=n.p(ht,Ne,Tt);cn.classList.toggle("bo",!!i),cn.classList.toggle("gd",!i),cn.style.setProperty("--w",(i||0)+"px"),cn.style.setProperty("--h",(s||0)+"px"),cn.style.transform=`translate(${e}px,${t}px)`,cn.classList.toggle("esq",e>ht*.62)},Gh=()=>{pt.tw?.kill(),pt.i=-1,pt.on=false,Wn=0,cn.classList.remove("on"),ot("#segue").classList.remove("on")},Es=false,gm=0,kh=0,ho=()=>{if(!Es){Es=true,kt.classList.remove("fechada");try{sessionStorage.setItem("arena",1)}catch{}}};try{Es=!!sessionStorage.getItem("arena")}catch{}lo.caiu&&xt&&Math.abs(Hh().indexOf(ws)-lo.p.k)<2&&(zt.semMac=Es=true);kt.classList.toggle("fechada",!Es);var Oc=n=>{if(n>0&&pt.on&&pt.i===2&&ws.getBoundingClientRect().top<Ne*.3){(xt||++kh>1)&&YM();return}n>0&&!Es&&!pt.on&&pt.i>=0&&cn.classList.contains("on")&&ws.getBoundingClientRect().top<Ne*.3&&(cn.classList.remove("ola"),cn.offsetWidth,cn.classList.add("ola"),xt&&++kh>2&&cn.onclick())},Dm=0;addEventListener("wheel",n=>{performance.now()-(Oc.t||0)>900&&(Oc.t=performance.now(),Oc(n.deltaY))},{passive:true});addEventListener("touchstart",n=>{Dm=n.touches[0].clientY},{passive:true});addEventListener("touchend",n=>Oc(Dm-n.changedTouches[0].clientY-30),{passive:true});function YM(){if(pt.saltou)return;pt.saltou=true,pt.tw?.kill();let n={l:zt.salta()},e=zt.cap.dur;Wn=n.l,ho(),pt.tw=gsap.to(n,{l:e,duration:Xe?0:1.3,ease:"power1.out",onUpdate:()=>{Wn=n.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),pt.on=false,Wn=e,uo()}})}function Wh(n){kh=0,pt.saltou=false,zt.solta();let e=zt.pontos[n],t=e?e.l:zt.cap.dur;pt.i=n,pt.on=true,cn.classList.remove("on"),pt.tw?.kill(),gsap.ticker.lagSmoothing(0);let i={l:Wn};pt.tw=gsap.to(i,{l:t,duration:Xe?0:zt.tempo(Wn,t),ease:"none",onUpdate:()=>{Wn=i.l},onComplete:()=>{gsap.ticker.lagSmoothing(500,33),pt.on=false,Wn=t,n||kt.classList.remove("preso"),e||ho(),uo()}})}cn.onclick=()=>{pt.on||Wh(pt.i+1)};var ZM=()=>{kt.classList.remove("preso"),pt.i===0&&pt.on&&(pt.tw.kill(),gsap.ticker.lagSmoothing(500,33),pt.on=false,Wn=zt.pontos[0].l,uo());let n={y:scrollY};gsap.to(n,{y:ot("#profil").getBoundingClientRect().top+scrollY,duration:Xe?0:1.3,ease:"power2.inOut",onUpdate:()=>scrollTo(0,n.y)})};ot("#segue").onclick=ZM;function JM(n){mm+=n;let e=ws.getBoundingClientRect(),t=e.top>Ne*(xt?3:4)||e.bottom<-Ne*(xt?.6:1.5);Js%6===0&&HM(),!t&&e.bottom>0&&zt.pede(),e.top>Ne*.6&&pt.i>=0&&Gh(),e.top<Ne&&e.bottom>0?(pt.i<0&&e.top<=2&&e.bottom>Ne*.7&&zt.pronto&&!Yt.on&&(zt.semMac&&(Wn=zt.pontos[0].l-.05),scrollTo(0,ws.offsetTop),Xe||kt.classList.add("preso"),Wh(0)),!Es&&pt.i<0&&!zt.pronto&&wn&&(gm+=n,gm>14&&ho()),ot("#segue").classList.toggle("on",Es&&!pt.on),st.on||zt.pinta(Math.max(Wn,zt.semMac?zt.pontos[0].l-.05:.35),mm,n,Js),e.bottom<48&&ot("#top").classList.remove("some")):zt.dorme(t)}var st={on:false,el:ot("#livre"),abre(){if(st.on)return;if(st.on=true,st.ant=document.activeElement,zt.larga(),kt.classList.add("preso"),st.el.className="on",st.el.inert=false,xt){st.dedo();return}let n=document.createElement("iframe");n.title="GRIDX Arena en 3D",n.src="arena/index.html?libre"+(Tt||matchMedia("(pointer:coarse)").matches?"&leve":""),st.el.prepend(st.f=n),clearTimeout(st.t),st.t=setTimeout(()=>st.el.classList.contains("ok")||st.el.classList.add("falha"),45e3),ot("#fecha3").focus()},fecha(){st.on&&(st.on=false,clearTimeout(st.t),st.el.className="",st.el.inert=true,kt.classList.remove("preso"),st.f?.remove(),st.f=null,st.larga?.(),st.ant?.focus?.({preventScroll:true}))},dedo(){let n=document.createElement("div"),e=Rc(n,{movel:true}),t=[5.8,27.6];n.className="dedo",st.el.prepend(n),st.el.classList.add("ok","mao"),e.mede(ht,Ne),e.sequencia();let i=t[0],s=2.4,r=null,a=true,o=performance.now();ot("#fecha3").focus();let l=c=>{if(!a)return;requestAnimationFrame(l);let u=Math.min(.05,(c-o)/1e3);o=c,r===null&&(i+=s*u,s*=Math.exp(-u*1.6),Math.abs(s)<.35&&(i+=(Math.round(i/.3)*.3-i)*(1-Math.exp(-u*5)))),i=Wt(i,...t),e.pinta(i)};requestAnimationFrame(l),n.onpointerdown=c=>{r=c.clientY,n.setPointerCapture(c.pointerId),st.el.classList.add("tocou")},n.onpointermove=c=>{if(r===null)return;let u=(r-c.clientY)/Ne*14;r=c.clientY,i=Wt(i+u,...t),s=yn(s,u*60,.4)},n.onpointerup=n.onpointercancel=()=>{r=null,s=Wt(s,-9,9)},st.larga=()=>{a=false,e.dorme(),n.remove(),st.larga=null}}};addEventListener("message",n=>{!st.f||n.source!==st.f.contentWindow||(n.data==="arena:livre"&&(st.el.classList.remove("falha"),st.el.classList.add("ok"),st.f.focus()),n.data==="arena:semgl"&&(st.el.classList.remove("ok"),st.el.classList.add("falha")),n.data==="arena:fecha"&&st.fecha())});ot("#entra").onclick=st.abre;ot("#fecha3").onclick=st.fecha;addEventListener("keydown",n=>n.key==="Escape"&&st.fecha());var Vi=ot("#menu"),Vr=ot("#bmenu"),Wr=()=>{Vi.classList.remove("on"),Vi.inert=true,Vr.setAttribute("aria-expanded",false),Vr.textContent="Menu",Hc.classList.remove("men")};Vr.onclick=()=>{if(Vi.classList.contains("on")){Wr();return}wn&&(Vi.classList.add("on"),Vi.inert=false,Vr.setAttribute("aria-expanded",true),Vr.textContent="Fermer",Hc.classList.add("men"))};Vi.onclick=n=>{let e=n.target.closest("[data-v]");if(e){let t=e.dataset.v;(t==="profil"||t==="projets"||t==="contact")&&ho();let i=t==="r1"?ro(Zt[0],0):ot("#"+t).getBoundingClientRect().top+scrollY;Wr(),Vh(i),t!=="c-arena"&&Gh()}else n.target===Vi&&Wr()};addEventListener("keydown",n=>{n.key==="Escape"&&Vi.classList.contains("on")&&(Wr(),Vr.focus())});addEventListener("wheel",()=>Vi.classList.contains("on")&&Wr(),{passive:true});var Hc=ot("#top"),xm=null,vm=false;function KM(){let n=i=>{let s=i.getBoundingClientRect();return s.top<=27&&s.bottom>=27},e=n(ws)||Zt.some(i=>i.q>.93&&n(i.st))||ei.some(i=>i.on&&!i.el.dataset.f&&i.w>ht*.85&&n(i.q));e!==xm&&(xm=e,Hc.classList.toggle("esc",e));let t=!e&&!Zt.some(i=>n(i.st));t!==vm&&(vm=t,Hc.classList.toggle("liso",t))}function Nm(n){requestAnimationFrame(Nm);let e=Math.min(.05,(n-pm)/1e3||0);if(pm=n,Js++,Js%4===0&&KM(),Zt.forEach(t=>Pm(t,e)),wn){JM(e);for(let t of ei)t.on&&!Mn.on&&GM(t,e,Js)}(Mn.on||Xt.g)&&Xt.passo(e,Js),wn&&!Mn.on&&bm.forEach(t=>t.passo(e)),Zs()}var Dh=ot("#desce"),jM=ot("#ng");function Zs(){let n=Vi.classList.contains("on")||vt.on||Yt.on||Mn.on||!wn,e=!n&&dt?Zt.find(s=>{let r=s.e.getBoundingClientRect();return s.gr&&r.top<=4&&r.bottom>=Ne-4}):null,t=!n&&Ln.i>=0&&Ln.i<3,i=t?1:e?2:0;if(t&&Zs.h!==Ne+ht){Zs.h=Ne+ht;let s=Math.max(...Ln.P.map(r=>r.offsetTop+r.offsetHeight));kt.style.setProperty("--mt",Math.round((s+Ne)/2)+"px")}if(e){let s=0;for(let a=0;a<20;a++){let o=dt.px(a);s=Math.max(s,o.y+o.w*2/3)}let r=Math.round((s+Ne)/2)+"px";r!==Zs.y&&(Zs.y=r,kt.style.setProperty("--dy",r))}i!==Zs.k&&(Zs.k=i,Dh.classList.toggle("on",i>0),Dh.classList.toggle("gr",i===2),i&&Dh.classList.toggle("mt",i===1),jM.classList.toggle("on",i===2))}history.scrollRestoration="manual";(async()=>{kt.classList.add("preso"),Ks(),await Ap(),Xe&&(ot("#intro").style.display="none",co()),requestAnimationFrame(Nm);let n=null,e,t=new Promise(i=>{e=i});!Xe&&lo.viu?n=Gr(void 0,t):Xe||await new Promise(i=>{n=Gr(i)}),await Ts("paginas"),ao.revista=true,Ks(),Xe&&Im(),await Cm(),lo.viu||await n,await Promise.all([Ts("nosi"),Ts("expo911"),Ts("mupis"),Ts("vivo")]),await Promise.all([A911.carrega(FOTOS911),NOSI.carrega(),MUPIS.carrega(),VIVO.carrega()]),so=window.MOTOR=true,await Sm(),await Promise.all([Ts("cartoes"),Ts("telefone")]),await Ts("cartoes911");{let i=document.createElement("canvas");i.width=2400,i.height=53;let s=i.getContext("2d");s.fillStyle="#0c0c0c",s.fillRect(0,0,2400,53),s.fillStyle="#fff",s.textBaseline="middle";for(let r=0;r<4;r++)s.font="30px Titulo,TituloA,serif",s.fillText("GALLERIA 610",r*600+30,28),s.font="17px Texto",s.fillText("THE SHAPE OF SPEED",r*600+290,28);CARTOES.gl=i.toDataURL(),CARTOES.gv=Yp(ot)}ao.pecas=true,Ks(),window.site3.tudo=1,e()})();var ym,Mm=0;addEventListener("resize",()=>{clearTimeout(ym),ym=setTimeout(()=>{(kt.clientWidth!==Mm||!Tt)&&(Mm=kt.clientWidth,Ks())},120)});addEventListener("load",Ks);window.site3={DES:bm,MO:Xt,abreFim:ho,arS:n=>{Wn=n},marca:uo,PG:vt,DO:Mn,filme:Gr,vira:ln,recomeca:Lm,revs:Zt,vivos:ei,anda:Pm,mede:Ks,desenha:_m,PL:Yt,AF:pt,L3:st,yde:ro,salto:Vh,arVai:Wh,rev:()=>dt}})();
