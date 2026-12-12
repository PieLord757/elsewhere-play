(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var lf=0,bh=1,cf=2;var Mh=1,_l=2,Zi=3,cs=0,zn=1,In=2,fs=0,Ks=1,Ls=2,Sh=3,wh=4,hf=5,As=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,xf=202,yf=203,Za=204,Ja=205,vf=206,_f=207,bf=208,Mf=209,Sf=210,wf=211,Tf=212,Ef=213,Af=214,bl=0,Ml=1,Sl=2,$s=3,wl=4,Tl=5,El=6,Al=7,na=0,Cf=1,Rf=2,ds=0,If=1,Pf=2,Lf=3,Df=4,Uf=5,Ff=6,Nf=7;var Th=300,cr=301,hr=302,Cl=303,Rl=304,ia=306,Wr=1e3,Es=1001,Ka=1002,ai=1003,kf=1004;var sa=1005;var pi=1006,Il=1007;var Ji=1008;var yi=1009,Eh=1010,Ah=1011,lo=1012,Pl=1013,Ds=1014,zi=1015,Us=1016,Ll=1017,Dl=1018,co=1020,Ch=35902,Rh=35899,Ih=1021,Ph=1022,Ei=1023,Xr=1026,ho=1027,Ul=1028,Fl=1029,Lh=1030,Nl=1031;var kl=1033,ra=33776,oa=33777,aa=33778,la=33779,Ol=35840,Bl=35841,zl=35842,Vl=35843,Hl=36196,Gl=37492,Wl=37496,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,Kl=37813,$l=37814,jl=37815,Ql=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,lc=36283,cc=36284,hc=36285,uc=36286;var zo=2300,$a=2301,qa=2302,uh=2400,fh=2401,dh=2402;var Of=3200,Bf=3201;var ca=0,zf=1,ps="",jn="srgb",js="srgb-linear",Vo="linear",rn="srgb";var Js=7680;var ph=519,Vf=512,Hf=513,Gf=514,Dh=515,Wf=516,Xf=517,qf=518,Yf=519,mh=35044;var Uh="300 es",ki=2e3,Ho=2001;var hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,ja=180/Math.PI;function ha(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function kc(i,e,t){return(1-t)*i+t*e}function Po(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,d*y);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let v=a*y;if(c=c*m+f*v,l=l*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*p-l*f,e[t+1]=c*g+h*f+l*u-a*p,e[t+2]=l*g+h*p+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new G,Pu=new mi,Ut=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],_=s[4],v=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*m+a*_+c*S,r[6]=o*d+a*v+c*E,r[1]=l*x+h*y+u*b,r[4]=l*m+h*_+u*S,r[7]=l*d+h*v+u*E,r[2]=f*x+p*y+g*b,r[5]=f*m+p*_+g*S,r[8]=f*d+p*v+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new Ut;function Fh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=qr("canvas");return i.style.display="block",i}var Lu={};function Yr(i){i in Lu||(Lu[i]=!0,console.warn(i))}function Jf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Du=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:e,whitePoint:n,transfer:Vo,toXYZ:Du,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:Du,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),i}var qt=Qd();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=qr("canvas")),Rr.width=e.width,Rr.height=e.height;let s=Rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ha(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,Vc=new G,Qn=class i extends hs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Es,s=Es,r=pi,o=Ji,a=Ei,c=yi,l=i.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ha(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Th;Qn.DEFAULT_ANISOTROPY=1;var sn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(p+1)/2,b=(d+1)/2,S=(h+f)/4,E=(u+x)/4,C=(g+m)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends hs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Qn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Qn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),Sa.subVectors(this.max,Lo),Ir.subVectors(e.a,Lo),Pr.subVectors(e.b,Lo),Lr.subVectors(e.c,Lo),vs.subVectors(Pr,Ir),_s.subVectors(Lr,Pr),Xs.subVectors(Ir,Lr);let t=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Xs.z,Xs.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Xs.z,0,-Xs.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Xs.y,Xs.x,0];return!Hc(t,Ir,Pr,Lr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Hc(t,Ir,Pr,Lr,Sa))?!1:(wa.crossVectors(vs,_s),t=[wa.x,wa.y,wa.z],Hc(t,Ir,Pr,Lr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new G,new G,new G,new G,new G,new G,new G,new G],Ui=new G,Ma=new Si,Ir=new G,Pr=new G,Lr=new G,vs=new G,_s=new G,Xs=new G,Lo=new G,Sa=new G,wa=new G,qs=new G;function Hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),l=t.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var np=new Si,Do=new G,Gc=new G,wi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):np.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Gc)),this.expandByPoint(Do.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},is=new G,Wc=new G,Ta=new G,bs=new G,Xc=new G,Ea=new G,qc=new G,Qs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=bs.dot(this.direction),c=-bs.dot(Ta),l=bs.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(Ta,f),p}intersectSphere(e,t){is.subVectors(e.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,n,s,r){Xc.subVectors(t,e),Ea.subVectors(n,e),qc.crossVectors(Xc,Ea);let o=this.direction.dot(qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let c=a*this.direction.dot(Ea.crossVectors(bs,Ea));if(c<0)return null;let l=a*this.direction.dot(Xc.cross(bs));if(l<0||c+l>o)return null;let h=-a*bs.dot(qc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-p,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,n){let s=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Ms.crossVectors(n,fi),Ms.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Ms.crossVectors(n,fi)),Ms.normalize(),Aa.crossVectors(fi,Ms),s[0]=Ms.x,s[4]=Aa.x,s[8]=fi.x,s[1]=Ms.y,s[5]=Aa.y,s[9]=fi.y,s[2]=Ms.z,s[6]=Aa.z,s[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],_=n[7],v=n[11],b=n[15],S=s[0],E=s[4],C=s[8],w=s[12],M=s[1],T=s[5],R=s[9],D=s[13],U=s[2],B=s[6],z=s[10],q=s[14],O=s[3],X=s[7],ie=s[11],ce=s[15];return r[0]=o*S+a*M+c*U+l*O,r[4]=o*E+a*T+c*B+l*X,r[8]=o*C+a*R+c*z+l*ie,r[12]=o*w+a*D+c*q+l*ce,r[1]=h*S+u*M+f*U+p*O,r[5]=h*E+u*T+f*B+p*X,r[9]=h*C+u*R+f*z+p*ie,r[13]=h*w+u*D+f*q+p*ce,r[2]=g*S+x*M+m*U+d*O,r[6]=g*E+x*T+m*B+d*X,r[10]=g*C+x*R+m*z+d*ie,r[14]=g*w+x*D+m*q+d*ce,r[3]=y*S+_*M+v*U+b*O,r[7]=y*E+_*T+v*B+b*X,r[11]=y*C+_*R+v*z+b*ie,r[15]=y*w+_*D+v*q+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+x*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=u*m*l-x*f*l+x*c*p-a*m*p-u*c*d+a*f*d,_=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,v=h*x*l-g*u*l+g*a*p-o*x*p-h*a*d+o*u*d,b=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,S=t*y+n*_+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=y*E,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*E,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*E,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*E,e[4]=_*E,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*E,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*E,e[8]=v*E,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*E,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*d+t*a*d)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*E,e[12]=b*E,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*E,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*E,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,y=c*l,_=c*h,v=c*u,b=n.x,S=n.y,E=n.z;return s[0]=(1-(x+d))*b,s[1]=(p+v)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(f+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*E,s[9]=(m-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);let l=1/r,h=1/o,u=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,t.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ki,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ki)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ho)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ki,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ki)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ho)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new G,Fi=new jt,ip=new G(0,0,0),sp=new G(1,1,1),Ms=new G,Aa=new G,fi=new G,Fu=new jt,Nu=new mi,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,ku=new G,Ur=new mi,ss=new jt,Ca=new G,Uo=new G,op=new G,ap=new mi,Ou=new G(1,0,0),Bu=new G(0,1,0),zu=new G(0,0,1),Vu={type:"added"},lp={type:"removed"},Fr={type:"childadded",child:null},Yc={type:"childremoved",child:null},wn=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Fn,n=new mi,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ut}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Uo,Ca,this.up):ss.lookAt(Ca,Uo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(ss),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,op),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wn.DEFAULT_UP=new G(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new G,rs=new G,Zc=new G,os=new G,Nr=new G,kr=new G,Hu=new G,Jc=new G,Kc=new G,$c=new G,jc=new sn,Qc=new sn,eh=new sn,Ts=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ni.subVectors(s,t),rs.subVectors(n,t),Zc.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(rs),c=Ni.dot(Zc),l=rs.dot(rs),h=rs.dot(Zc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return jc.setScalar(0),Qc.setScalar(0),eh.setScalar(0),jc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(eh,r.z),o}static isFrontFacing(e,t,n,s){return Ni.subVectors(n,t),rs.subVectors(e,t),Ni.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ni.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Nr.subVectors(s,n),kr.subVectors(r,n),Jc.subVectors(e,n);let c=Nr.dot(Jc),l=kr.dot(Jc);if(c<=0&&l<=0)return t.copy(n);Kc.subVectors(e,s);let h=Nr.dot(Kc),u=kr.dot(Kc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Nr,o);$c.subVectors(e,r);let p=Nr.dot($c),g=kr.dot($c);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(kr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Hu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Hu,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(Nr,o).addScaledVector(kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qt.workingColorSpace){if(e=jd(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=th(o,r,e+1/3),this.g=th(o,r,e),this.b=th(o,r,e-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(e,t=jn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return qt.workingToColorSpace(Xn.copy(this),e),Math.round(Bt(Xn.r*255,0,255))*65536+Math.round(Bt(Xn.g*255,0,255))*256+Math.round(Bt(Xn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=jn){qt.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Ra);let n=kc(Ss.h,Ra.h,t),s=kc(Ss.s,Ra.s,t),r=kc(Ss.l,Ra.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Tt;Tt.NAMES=Kf;var cp=0,ei=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ha(),this.name="",this.type="Material",this.blending=Ks,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=Ja,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==As&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var En=new G,Ia=new Rt,hp=0,Bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Po(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=oi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Po(t,this.array)),t}setX(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Po(t,this.array)),t}setY(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Po(t,this.array)),t}setW(e,t){return this.normalized&&(t=oi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),n=oi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),n=oi(n,this.array),s=oi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=oi(t,this.array),n=oi(n,this.array),s=oi(s,this.array),r=oi(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mh&&(e.usage=this.usage),e}};var Wo=class extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qt=class extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},up=0,Mi=new jt,nh=new wn,Or=new G,di=new Si,Fo=new Si,Un=new G,yn=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(di.min,Fo.min),di.expandByPoint(Un),Un.addVectors(di.max,Fo.max),di.expandByPoint(Un)):(di.expandByPoint(Fo.min),di.expandByPoint(Fo.max))}di.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Un.fromBufferAttribute(a,l),c&&(Or.fromBufferAttribute(e,l),Un.add(Or)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new G,c[C]=new G;let l=new G,h=new G,u=new G,f=new Rt,p=new Rt,g=new Rt,x=new G,m=new G;function d(C,w,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(T),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),a[C].add(x),a[w].add(x),a[M].add(x),c[C].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,w=y.length;C<w;++C){let M=y[C],T=M.start,R=M.count;for(let D=T,U=T+R;D<U;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new G,v=new G,b=new G,S=new G;function E(C){b.fromBufferAttribute(s,C),S.copy(b);let w=a[C];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(S,w);let T=v.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,w=y.length;C<w;++C){let M=y[C],T=M.start,R=M.count;for(let D=T,U=T+R;D<U;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Bn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gu=new jt,Ys=new Qs,Pa=new wi,Wu=new G,La=new G,Da=new G,Ua=new G,ih=new G,Fa=new G,Xu=new G,Na=new G,Rn=class extends wn{constructor(e=new yn,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(ih.fromBufferAttribute(u,e),o?Fa.addScaledVector(ih,h):Fa.addScaledVector(ih.sub(t),h))}t.add(Fa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Pa.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Pa,Wu)===null||Ys.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=_;v<b;v+=3){let S=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);s=ka(this,d,e,n,l,h,u,S,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=ka(this,o,e,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=_;v<b;v+=3){let S=v,E=v+1,C=v+2;s=ka(this,d,e,n,l,h,u,S,E,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,_=m+1,v=m+2;s=ka(this,o,e,n,l,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fp(i,e,t,n,s,r,o,a){let c;if(e.side===zn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===cs,a),c===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Na);return l<t.near||l>t.far?null:{distance:l,point:Na.clone(),object:i}}function ka(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,La),i.getVertexPosition(c,Da),i.getVertexPosition(l,Ua);let h=fp(i,e,t,n,La,Da,Ua,Xu);if(h){let u=new G;Ts.getBarycoord(Xu,La,Da,Ua,u),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,c,l,u,new Rt)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,c,l,u,new Rt)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new G,materialIndex:0};Ts.getNormal(La,Da,Ua,f.normal),h.face=f,h.barycoord=u}return h}var Cs=class i extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(x,m,d,y,_,v,b,S,E,C,w){let M=v/E,T=b/C,R=v/2,D=b/2,U=S/2,B=E+1,z=C+1,q=0,O=0,X=new G;for(let ie=0;ie<z;ie++){let ce=ie*T-D;for(let le=0;le<B;le++){let pe=le*M-R;X[x]=pe*y,X[m]=ce*_,X[d]=U,l.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[d]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(le/E),u.push(1-ie/C),q+=1}}for(let ie=0;ie<C;ie++)for(let ce=0;ce<E;ce++){let le=f+ce+B*ie,pe=f+ce+B*(ie+1),Ne=f+(ce+1)+B*(ie+1),Fe=f+(ce+1)+B*ie;c.push(le,pe,Fe),c.push(pe,Ne,Fe),O+=6}a.addGroup(p,O,w),p+=O,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function dp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}var $f={clone:ur,merge:qn},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qo=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new G,qu=new Rt,Yu=new Rt,On=class extends qo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,qu,Yu),t.subVectors(Yu,qu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,zr=1,nl=class extends wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Br,zr,e,t);s.layers=this.layers,this.add(s);let r=new On(Br,zr,e,t);r.layers=this.layers,this.add(r);let o=new On(Br,zr,e,t);o.layers=this.layers,this.add(o);let a=new On(Br,zr,e,t);a.layers=this.layers,this.add(a);let c=new On(Br,zr,e,t);c.layers=this.layers,this.add(c);let l=new On(Br,zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Qn{constructor(e=[],t=cr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},il=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:fs});r.uniforms.tEquirect.value=t;let o=new Rn(s,r),a=t.minFilter;return t.minFilter===Ji&&(t.minFilter=pi),new nl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},as=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new as,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new as,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new as,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new as;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},us=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $r=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var jr=class extends Qn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=ai,h=ai,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends Bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new jt,Zu=new jt,Oa=[],Ju=new Si,xp=new jt,No=new Rn,ko=new wi,Qr=class extends Rn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Ju.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),ko.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Zu.multiplyMatrices(n,Vr),No.matrixWorld=Zu,No.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,t.push(c)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,Ul,zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sh=new G,yp=new G,vp=new Ut,qi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sh.subVectors(n,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vp.getNormalMatrix(e),s=this.coplanarPoint(sh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new wi,_p=new Rt(.5,.5),Ba=new G,eo=class{constructor(e=new qi,t=new qi,n=new qi,s=new qi,r=new qi,o=new qi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],y=r[12],_=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-o,p-h,d-g,b-y).normalize(),s[1].setComponents(l+o,p+h,d+g,b+y).normalize(),s[2].setComponents(l+a,p+u,d+x,b+_).normalize(),s[3].setComponents(l-a,p-u,d-x,b-_).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,p-f,d-m,b-v).normalize();else if(s[4].setComponents(l-c,p-f,d-m,b-v).normalize(),t===ki)s[5].setComponents(l+c,p+f,d+m,b+v).normalize();else if(t===Ho)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=_p.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var er=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new G,rl=new G,Ku=new jt,Oo=new Qs,za=new wi,rh=new G,$u=new G,to=class extends wn{constructor(e=new yn,t=new er){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)sl.fromBufferAttribute(t,s-1),rl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Ku.copy(s).invert(),Oo.copy(e.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=h.getX(x),y=h.getX(x+1),_=Va(this,e,Oo,c,d,y,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=Va(this,e,Oo,c,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=Va(this,e,Oo,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Va(this,e,Oo,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(sl.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,r),t.distanceSqToSegment(sl,rl,rh,$u)>n)return;rh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rh);if(!(l<e.near||l>e.far))return{distance:l,point:$u.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ju=new G,Qu=new G,Jo=class extends to{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ju.fromBufferAttribute(t,s),Qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ju.distanceTo(Qu);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rs=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ef=new jt,gh=new Qs,Ha=new wi,Ga=new G,tr=class extends wn{constructor(e=new yn,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;ef.copy(s).invert(),gh.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=l.getX(g);Ga.fromBufferAttribute(u,m),tf(Ga,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Ga.fromBufferAttribute(u,g),tf(Ga,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tf(i,e,t,n,s,r,o){let a=gh.distanceSqToPoint(i);if(a<t){let c=new G;gh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var nr=class extends Qn{constructor(e,t,n=Ds,s,r,o,a=ai,c=ai,l,h=Xr,u=1){if(h!==Xr&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ko=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ti=class i extends yn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(p,2));function y(){let v=new G,b=new G,S=0,E=(t-e)/n;for(let C=0;C<=r;C++){let w=[],M=C/r,T=M*(t-e)+e;for(let R=0;R<=s;R++){let D=R/s,U=D*c+a,B=Math.sin(U),z=Math.cos(U);b.x=T*B,b.y=-M*n+m,b.z=T*z,u.push(b.x,b.y,b.z),v.set(B,E,z).normalize(),f.push(v.x,v.y,v.z),p.push(D,1-M),w.push(g++)}x.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let M=x[w][C],T=x[w+1][C],R=x[w+1][C+1],D=x[w][C+1];(e>0||w!==0)&&(h.push(M,T,D),S+=3),(t>0||w!==r-1)&&(h.push(T,R,D),S+=3)}l.addGroup(d,S,0),d+=S}function _(v){let b=g,S=new Rt,E=new G,C=0,w=v===!0?e:t,M=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let T=g;for(let R=0;R<=s;R++){let U=R/s*c+a,B=Math.cos(U),z=Math.sin(U);E.x=w*z,E.y=m*M,E.z=w*B,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=B*.5+.5,S.y=z*.5*M+.5,p.push(S.x,S.y),g++}for(let R=0;R<s;R++){let D=b+R,U=T+R;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),C+=3}l.addGroup(d,C,v===!0?1:2),d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class i extends Ti{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$o=class i extends yn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new G,v=new G,b=new G;for(let S=0;S<t.length;S+=3)p(t[S+0],_),p(t[S+1],v),p(t[S+2],b),c(_,v,b,y)}function c(y,_,v,b){let S=b+1,E=[];for(let C=0;C<=S;C++){E[C]=[];let w=y.clone().lerp(v,C/S),M=_.clone().lerp(v,C/S),T=S-C;for(let R=0;R<=T;R++)R===0&&C===S?E[C][R]=w:E[C][R]=w.clone().lerp(M,R/T)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let M=Math.floor(w/2);w%2===0?(f(E[C][M+1]),f(E[C+1][M]),f(E[C][M])):(f(E[C][M+1]),f(E[C+1][M+1]),f(E[C+1][M]))}}function l(y){let _=new G;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new G;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;o.push(v,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],b=o[y+4],S=Math.max(_,v,b),E=Math.min(_,v,b);S>.9&&E<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new G,_=new G,v=new G,b=new G,S=new Rt,E=new Rt,C=new Rt;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),b.copy(y).add(_).add(v).divideScalar(3);let T=m(b);x(S,M+0,y,T),x(E,M+2,_,T),x(C,M+4,v,T)}}function x(y,_,v,b){b<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ol=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Rt:new G);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,c=new jt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Bt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Bt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Wa=new G,oh=new kh,ah=new kh,lh=new kh,no=class extends ol{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),ah.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),lh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),lh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(oh.calc(c),ah.calc(c),lh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var sr=class i extends $o{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var rr=class i extends $o{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ni=class i extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let _=0;_<l;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let _=y+l*d,v=y+l*(d+1),b=y+1+l*(d+1),S=y+1+l*d;p.push(_,v,S),p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yi=class i extends yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new G,f=new G,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,v=0;d===0&&o===0?v=.5/t:d===n&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+v,1-_),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let _=h[d][y+1],v=h[d][y],b=h[d+1][y],S=h[d+1][y+1];(d!==0||o>0)&&p.push(_,v,S),(d!==n-1||c<Math.PI)&&p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var or=class i extends yn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new G,u=new G,f=new G;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Nn=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends Nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Tt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Tt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Tt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},io=class extends ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Tt(16777215),this.specular=new Tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Oi=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},al=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends ar{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=e,a=2*t-n;break;case dh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,c=2*n-t;break;case dh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+y*o[l+b]+_*o[c+b]+v*o[u+b];return r}},hl=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ul=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&bp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=$a;var Is=class extends xi{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=zo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="color";var dl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="number";var pl=class extends ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)mi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qo=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends xi{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=zo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}};ml.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jf=new gl,so=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=new WeakMap,xl=class extends so{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ya.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Hr.get(o);u===void 0&&(u=[],Hr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=qr("img");function c(){h(),t&&t(this);let u=Hr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Hr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Ya.remove(`image:${e}`);let f=Hr.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}Hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ya.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ea=class extends so{constructor(e){super(e)}load(e,t,n,s){let r=new Qn,o=new xl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ro=class extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oo=class extends ro{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ch=new jt,nf=new G,sf=new G,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sf),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var rf=new jt,Bo=new G,hh=new G,xh=class extends yl{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new sn(2,1,1,1),new sn(0,1,1,1),new sn(3,1,1,1),new sn(1,1,1,1),new sn(3,0,1,1),new sn(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Bo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Bo),hh.copy(n.position),hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hh),n.updateMatrixWorld(),s.makeTranslation(-Bo.x,-Bo.y,-Bo.z),rf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf,n.coordinateSystem,n.reversedDepth)}},Bi=class extends ro{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},lr=class extends qo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends yl{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vl=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oh="\\[\\]\\.:\\/",Mp=new RegExp("["+Oh+"]","g"),Bh="[^"+Oh+"]",Sp="[^"+Oh.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Tp=/(WCOD+)?/.source.replace("WCOD",Sp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),Cp=new RegExp("^"+wp+Tp+Ep+Ap+"$"),Rp=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=vh;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);var of=new jt,ta=class{constructor(e,t,n=0,s=1/0){this.ray=new Qs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(of),this}intersectObject(e,t=!0,n=[]){return _h(e,this,n,t),n.sort(af),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_h(e[s],this,n,t);return n.sort(af),n}};function af(i,e){return i.distance-e.distance}function _h(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_h(r[o],e,t,!0)}}function zh(i,e,t,n){let s=Ip(n);switch(t){case Ih:return i*e;case Ul:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case Lh:return i*e*2/s.components*s.byteLength;case Nl:return i*e*2/s.components*s.byteLength;case Ph:return i*e*3/s.components*s.byteLength;case Ei:return i*e*4/s.components*s.byteLength;case kl:return i*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:case Vl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Hl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(i){switch(i){case yi:case Eh:return{byteLength:1,components:1};case lo:case Ah:case Us:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Ds:case Pl:case zi:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Md(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lp(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,P0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Dp,alphahash_pars_fragment:Up,alphamap_fragment:Fp,alphamap_pars_fragment:Np,alphatest_fragment:kp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:zp,batching_pars_vertex:Vp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:$p,color_fragment:jp,color_pars_fragment:Qp,color_pars_vertex:e0,color_vertex:t0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:l0,colorspace_fragment:c0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:T0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:v0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:b0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:w0,lights_toon_fragment:E0,lights_toon_pars_fragment:A0,lights_phong_fragment:C0,lights_phong_pars_fragment:R0,lights_physical_fragment:I0,lights_physical_pars_fragment:P0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:O0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:V0,map_particle_pars_fragment:H0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:Z0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:$0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:em,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:om,packing:am,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:hm,dithering_pars_fragment:um,roughnessmap_fragment:fm,roughnessmap_pars_fragment:dm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:ym,skinning_pars_vertex:vm,skinning_vertex:_m,skinnormal_vertex:bm,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Cm,uv_pars_vertex:Rm,uv_vertex:Im,worldpos_vertex:Pm,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Um,backgroundCube_frag:Fm,cube_vert:Nm,cube_frag:km,depth_vert:Om,depth_frag:Bm,distanceRGBA_vert:zm,distanceRGBA_frag:Vm,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:Ym,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:Km,meshmatcap_frag:$m,meshnormal_vert:jm,meshnormal_frag:Qm,meshphong_vert:eg,meshphong_frag:tg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug},He={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Ki={basic:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:qn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:qn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:qn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:qn([He.points,He.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:qn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:qn([He.common,He.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:qn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:qn([He.sprite,He.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:qn([He.common,He.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:qn([He.lights,He.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ki.physical={uniforms:qn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var fc={r:0,b:0,g:0},fr=new Fn,fg=new jt;function dg(i,e,t,n,s,r,o){let a=new Tt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=g(_);b===null?d(a,c):b&&b.isColor&&(d(b,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ia)?(h===void 0&&(h=new Rn(new Cs(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ur(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fr.copy(v.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fg.makeRotationFromEuler(fr)),h.material.toneMapped=qt.getTransfer(b.colorSpace)!==rn,(u!==b||f!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Rn(new ni(2,2),new ti({name:"BackgroundMaterial",uniforms:ur(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qt.getTransfer(b.colorSpace)!==rn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,v){_.getRGB(fc,Nh(i)),n.buffers.color.setClear(fc.r,fc.g,fc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:x,addToRenderList:m,dispose:y}}function pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,T,R,D,U){let B=!1,z=u(D,R,T);r!==z&&(r=z,l(r.object)),B=p(M,D,R,U),B&&g(M,D,R,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(M,T,R,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,T,R){let D=R.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let B=U[T.id];B===void 0&&(B={},U[T.id]=B);let z=B[D];return z===void 0&&(z=f(c()),B[D]=z),z}function f(M){let T=[],R=[],D=[];for(let U=0;U<t;U++)T[U]=0,R[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:D,object:M,attributes:{},index:null}}function p(M,T,R,D){let U=r.attributes,B=T.attributes,z=0,q=R.getAttributes();for(let O in q)if(q[O].location>=0){let ie=U[O],ce=B[O];if(ce===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ie===void 0||ie.attribute!==ce||ce&&ie.data!==ce.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(M,T,R,D){let U={},B=T.attributes,z=0,q=R.getAttributes();for(let O in q)if(q[O].location>=0){let ie=B[O];ie===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor));let ce={};ce.attribute=ie,ie&&ie.data&&(ce.data=ie.data),U[O]=ce,z++}r.attributes=U,r.attributesNum=z,r.index=D}function x(){let M=r.newAttributes;for(let T=0,R=M.length;T<R;T++)M[T]=0}function m(M){d(M,0)}function d(M,T){let R=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;R[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==T&&(i.vertexAttribDivisor(M,T),U[M]=T)}function y(){let M=r.newAttributes,T=r.enabledAttributes;for(let R=0,D=T.length;R<D;R++)T[R]!==M[R]&&(i.disableVertexAttribArray(R),T[R]=0)}function _(M,T,R,D,U,B,z){z===!0?i.vertexAttribIPointer(M,T,R,U,B):i.vertexAttribPointer(M,T,R,D,U,B)}function v(M,T,R,D){x();let U=D.attributes,B=R.getAttributes(),z=T.defaultAttributeValues;for(let q in B){let O=B[q];if(O.location>=0){let X=U[q];if(X===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),X!==void 0){let ie=X.normalized,ce=X.itemSize,le=e.get(X);if(le===void 0)continue;let pe=le.buffer,Ne=le.type,Fe=le.bytesPerElement,H=Ne===i.INT||Ne===i.UNSIGNED_INT||X.gpuType===Pl;if(X.isInterleavedBufferAttribute){let Q=X.data,be=Q.stride,Ie=X.offset;if(Q.isInstancedInterleavedBuffer){for(let de=0;de<O.locationSize;de++)d(O.location+de,Q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let de=0;de<O.locationSize;de++)m(O.location+de);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let de=0;de<O.locationSize;de++)_(O.location+de,ce/O.locationSize,Ne,ie,be*Fe,(Ie+ce/O.locationSize*de)*Fe,H)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)d(O.location+Q,X.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Q=0;Q<O.locationSize;Q++)_(O.location+Q,ce/O.locationSize,Ne,ie,ce*Fe,ce/O.locationSize*Q*Fe,H)}}else if(z!==void 0){let ie=z[q];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(O.location,ie);break;case 3:i.vertexAttrib3fv(O.location,ie);break;case 4:i.vertexAttrib4fv(O.location,ie);break;default:i.vertexAttrib1fv(O.location,ie)}}}}y()}function b(){C();for(let M in n){let T=n[M];for(let R in T){let D=T[R];for(let U in D)h(D[U].object),delete D[U];delete T[R]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let R in T){let D=T[R];for(let U in D)h(D[U].object),delete D[U];delete T[R]}delete n[M.id]}function E(M){for(let T in n){let R=n[T];if(R[M.id]===void 0)continue;let D=R[M.id];for(let U in D)h(D[U].object),delete D[U];delete R[M.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function mg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ei&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==yi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==zi&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function xg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qi,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,_=y*4,v=d.clippingState||null;c.value=v,v=h(g,f,_,p);for(let b=0;b!==_;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function yg(i){let e=new WeakMap;function t(o,a){return a===Cl?o.mapping=cr:a===Rl&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cl||a===Rl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fo=4,Qf=[.125,.215,.35,.446,.526,.582],mr=20,Vh=new lr,ed=new Tt,Hh=null,Gh=0,Wh=0,Xh=!1,pr=(1+Math.sqrt(5))/2,uo=1/pr,td=[new G(-pr,uo,0),new G(pr,uo,0),new G(-uo,0,pr),new G(uo,0,pr),new G(0,pr,-uo),new G(0,pr,uo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],vg=new G,mc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=vg}=r;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hh,Gh,Wh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:Us,format:Ei,colorSpace:js,depthBuffer:!1},s=nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(r)),this._blurMaterial=bg(r,e,t)}return s}_compileMaterial(e){let t=new Rn(this._lodPlanes[0],e);this._renderer.compile(t,Vh)}_sceneToCubeUV(e,t,n,s,r){let c=new On(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(ed),u.toneMapping=ds,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Lt({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),m=new Rn(new Cs,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(ed),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;dc(s,v*b,_>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===cr||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;dc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=td[(s-r-1)%td.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rn(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*mr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);let d=[],y=0;for(let E=0;E<mr;++E){let C=E/x,w=Math.exp(-C*C/2);d.push(w),E===0?y+=w:E<m&&(y+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],b=3*v*(s>_-fo?s-_+fo:0),S=4*(this._cubeSize-v);dc(t,b,S,3*v,2*v),c.setRenderTarget(t),c.render(u,Vh)}};function _g(i){let e=[],t=[],n=[],s=i,r=i-fo+1+Qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-fo?c=Qf[o-i+fo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,C=S>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(w,x*g*S),_.set(f,m*g*S);let M=[S,S,S,S,S,S];v.set(M,d*g*S)}let b=new yn;b.setAttribute("position",new Bn(y,x)),b.setAttribute("uv",new Bn(_,m)),b.setAttribute("faceIndex",new Bn(v,d)),e.push(b),s>fo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nd(i,e,t){let n=new gi(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bg(i,e,t){let n=new Float32Array(mr),s=new G(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function id(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function sd(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}function Mg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cl||c===Rl,h=c===cr||c===hr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new mc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new mc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],S=y[_+1],E=y[_+2];f.push(b,S,S,E,E,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,S=_+1,E=_+2;f.push(b,S,S,E,E,b)}}else return;let m=new(Fh(f)?Xo:Wo)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Tg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Eg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){let n=new WeakMap,s=new sn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*u),E=new Go(S,v,b,u);E.type=zi,E.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let T=m[M],R=d[M],D=y[M],U=v*b*4*M;for(let B=0;B<T.count;B++){let z=B*C;p===!0&&(s.fromBufferAttribute(T,B),S[U+z+0]=s.x,S[U+z+1]=s.y,S[U+z+2]=s.z,S[U+z+3]=0),g===!0&&(s.fromBufferAttribute(R,B),S[U+z+4]=s.x,S[U+z+5]=s.y,S[U+z+6]=s.z,S[U+z+7]=0),x===!0&&(s.fromBufferAttribute(D,B),S[U+z+8]=s.x,S[U+z+9]=s.y,S[U+z+10]=s.z,S[U+z+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Rt(v,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Sd=new Qn,rd=new nr(1,1),wd=new Go,Td=new tl,Ed=new Yo,od=[],ad=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function mo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),Ln(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),Ln(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),Ln(t,e)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Ln(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),Ln(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),Ln(t,n)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),Ln(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),Ln(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),Ln(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),Ln(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),Ln(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),Ln(t,e)}}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rd.compareFunction=Dh,r=rd):r=Sd,t.setTexture2D(e||r,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Td,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ed,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wd,s)}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return kg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Jg(i,e){i.uniform1fv(this.addr,e)}function Kg(i,e){let t=mo(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=mo(e,this.size,3);i.uniform3fv(this.addr,t)}function jg(i,e){let t=mo(e,this.size,4);i.uniform4fv(this.addr,t)}function Qg(i,e){let t=mo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ex(i,e){let t=mo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tx(i,e){let t=mo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nx(i,e){i.uniform1iv(this.addr,e)}function ix(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function rx(i,e){i.uniform4iv(this.addr,e)}function ox(i,e){i.uniform1uiv(this.addr,e)}function ax(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function cx(i,e){i.uniform4uiv(this.addr,e)}function hx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sd,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Td,r[o])}function fx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ed,r[o])}function dx(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wd,r[o])}function px(i){switch(i){case 5126:return Jg;case 35664:return Kg;case 35665:return $g;case 35666:return jg;case 35674:return Qg;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}},Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function ud(i,e){i.seq.push(e),i.map[e.id]=e}function mx(i,e,t){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ud(t,l===void 0?new Yh(a,i,e):new Zh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Jh(a),ud(t,u)),t=u}}}var po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gx=37297,xx=0;function yx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dd=new Ut;function vx(i){qt._getMatrix(dd,qt.workingColorSpace,i);let e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(qt.getTransfer(i)){case Vo:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+yx(i.getShaderSource(e),a)}else return r}function _x(i,e){let t=vx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(i,e){let t;switch(e){case If:t="Linear";break;case Pf:t="Reinhard";break;case Lf:t="Cineon";break;case Df:t="ACESFilmic";break;case Ff:t="AgX";break;case Nf:t="Neutral";break;case Uf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new G;function Mx(){qt.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function wx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ua(i){return i!==""}function md(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(Ex,Cx)}var Ax=new Map;function Cx(i,e){let t=Ot[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kh(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Rx,Ix)}function Ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Px(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case hr:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hr&&(e="ENVMAP_MODE_REFRACTION"),e}function Ux(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case na:e="ENVMAP_BLENDING_MULTIPLY";break;case Cf:e="ENVMAP_BLENDING_MIX";break;case Rf:e="ENVMAP_BLENDING_ADD";break}return e}function Fx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Px(t),l=Lx(t),h=Dx(t),u=Ux(t),f=Fx(t),p=Sx(t),g=wx(r),x=s.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ua).join(`
`),d.length>0&&(d+=`
`)):(m=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),d=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?Ot.tonemapping_pars_fragment:"",t.toneMapping!==ds?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),o=Kh(o),o=md(o,t),o=gd(o,t),a=Kh(a),a=md(a,t),a=gd(a,t),o=xd(o),a=xd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,v=y+d+a,b=fd(s,s.VERTEX_SHADER,_),S=fd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(T){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",B=R.trim(),z=D.trim(),q=U.trim(),O=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,S);else{let ie=pd(s,b,"vertex"),ce=pd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+ie+`
`+ce)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||q==="")&&(X=!1);X&&(T.diagnostics={runnable:O,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:d}})}s.deleteShader(b),s.deleteShader(S),C=new po(s,x),w=Tx(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,gx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var kx=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jh(e),t.set(e,n)),n}},jh=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Ox(i,e,t,n,s,r,o){let a=new Jr,c=new $h,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,T,R,D){let U=R.fog,B=D.geometry,z=w.isMeshStandardMaterial?R.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),O=q&&q.mapping===ia?q.image.height:null,X=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=ie!==void 0?ie.length:0,le=0;B.morphAttributes.position!==void 0&&(le=1),B.morphAttributes.normal!==void 0&&(le=2),B.morphAttributes.color!==void 0&&(le=3);let pe,Ne,Fe,H;if(X){let Wt=Ki[X];pe=Wt.vertexShader,Ne=Wt.fragmentShader}else pe=w.vertexShader,Ne=w.fragmentShader,c.update(w),Fe=c.getVertexShaderID(w),H=c.getFragmentShaderID(w);let Q=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,Me=!!w.map,ht=!!w.matcap,k=!!q,ut=!!w.aoMap,Te=!!w.lightMap,ae=!!w.bumpMap,ue=!!w.normalMap,me=!!w.displacementMap,Ee=!!w.emissiveMap,Be=!!w.metalnessMap,ot=!!w.roughnessMap,et=w.anisotropy>0,I=w.clearcoat>0,A=w.dispersion>0,Y=w.iridescence>0,ee=w.sheen>0,ge=w.transmission>0,he=et&&!!w.anisotropyMap,tt=I&&!!w.clearcoatMap,De=I&&!!w.clearcoatNormalMap,Ze=I&&!!w.clearcoatRoughnessMap,at=Y&&!!w.iridescenceMap,Ce=Y&&!!w.iridescenceThicknessMap,Oe=ee&&!!w.sheenColorMap,lt=ee&&!!w.sheenRoughnessMap,je=!!w.specularMap,Ve=!!w.specularColorMap,Ct=!!w.specularIntensityMap,V=ge&&!!w.transmissionMap,Re=ge&&!!w.thicknessMap,ke=!!w.gradientMap,Je=!!w.alphaMap,Se=w.alphaTest>0,ve=!!w.alphaHash,nt=!!w.extensions,wt=ds;w.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(wt=i.toneMapping);let an={shaderID:X,shaderType:w.type,shaderName:w.name,vertexShader:pe,fragmentShader:Ne,defines:w.defines,customVertexShaderID:Fe,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:de,batchingColor:de&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:js,alphaToCoverage:!!w.alphaToCoverage,map:Me,matcap:ht,envMap:k,envMapMode:k&&q.mapping,envMapCubeUVHeight:O,aoMap:ut,lightMap:Te,bumpMap:ae,normalMap:ue,displacementMap:f&&me,emissiveMap:Ee,normalMapObjectSpace:ue&&w.normalMapType===zf,normalMapTangentSpace:ue&&w.normalMapType===ca,metalnessMap:Be,roughnessMap:ot,anisotropy:et,anisotropyMap:he,clearcoat:I,clearcoatMap:tt,clearcoatNormalMap:De,clearcoatRoughnessMap:Ze,dispersion:A,iridescence:Y,iridescenceMap:at,iridescenceThicknessMap:Ce,sheen:ee,sheenColorMap:Oe,sheenRoughnessMap:lt,specularMap:je,specularColorMap:Ve,specularIntensityMap:Ct,transmission:ge,transmissionMap:V,thicknessMap:Re,gradientMap:ke,opaque:w.transparent===!1&&w.blending===Ks&&w.alphaToCoverage===!1,alphaMap:Je,alphaTest:Se,alphaHash:ve,combine:w.combine,mapUv:Me&&x(w.map.channel),aoMapUv:ut&&x(w.aoMap.channel),lightMapUv:Te&&x(w.lightMap.channel),bumpMapUv:ae&&x(w.bumpMap.channel),normalMapUv:ue&&x(w.normalMap.channel),displacementMapUv:me&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:Be&&x(w.metalnessMap.channel),roughnessMapUv:ot&&x(w.roughnessMap.channel),anisotropyMapUv:he&&x(w.anisotropyMap.channel),clearcoatMapUv:tt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:De&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:lt&&x(w.sheenRoughnessMap.channel),specularMapUv:je&&x(w.specularMap.channel),specularColorMapUv:Ve&&x(w.specularColorMap.channel),specularIntensityMapUv:Ct&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:Re&&x(w.thicknessMap.channel),alphaMapUv:Je&&x(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||et),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Me||Je),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Me&&w.map.isVideoTexture===!0&&qt.getTransfer(w.map.colorSpace)===rn,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&qt.getTransfer(w.emissiveMap.colorSpace)===rn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===In,flipSided:w.side===zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:nt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&w.extensions.multiDraw===!0||de)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],T;if(M){let R=Ki[M];T=$f.clone(R.uniforms)}else T=w.uniforms;return T}function b(w,M){let T;for(let R=0,D=h.length;R<D;R++){let U=h[R];if(U.cacheKey===M){T=U,++T.usedTimes;break}}return T===void 0&&(T=new Nx(i,M,w,r),h.push(T)),T}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:C}}function Bx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||zx),n.length>1&&n.sort(f||vd),s.length>1&&s.sort(f||vd)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _d,i.set(n,[o])):s>=r.length?(o=new _d,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Tt};break;case"SpotLight":t={position:new G,direction:new G,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Gx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wx=0;function Xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qx(i){let e=new Hx,t=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new jt,o=new jt;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,_=0,v=0,b=0,S=0,E=0;l.sort(Xx);for(let w=0,M=l.length;w<M;w++){let T=l[w],R=T.color,D=T.intensity,U=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*D,u+=R.g*D,f+=R.b*D;else if(T.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(T.sh.coefficients[z],D);E++}else if(T.isDirectionalLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,O=t.get(T);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=T.shadow.matrix,y++}n.directional[p]=z,p++}else if(T.isSpotLight){let z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(R).multiplyScalar(D),z.distance=U,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,n.spot[x]=z;let q=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,q.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[x]=q.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,v++}x++}else if(T.isRectAreaLight){let z=e.get(T);z.color.copy(R).multiplyScalar(D),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=z,m++}else if(T.isPointLight){let z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){let q=T.shadow,O=t.get(T);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=T.shadow.matrix,_++}n.point[g]=z,g++}else if(T.isHemisphereLight){let z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(D),z.groundColor.copy(T.groundColor).multiplyScalar(D),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=E,n.version=Wx++)}function c(l,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let _=l[d];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function bd(i){let e=new qx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bd(i),e.set(s,[a])):r>=o.length?(a=new bd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`;function Kx(i,e,t){let n=new eo,s=new Rt,r=new Rt,o=new sn,a=new al({depthPacking:Bf}),c=new ll,l={},h=t.maxTextureSize,u={[cs]:zn,[zn]:cs,[In]:In},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new yn;g.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mh;let d=this.type;this.render=function(S,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(fs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=d!==Zi&&this.type===Zi,U=d===Zi&&this.type!==Zi;for(let B=0,z=S.length;B<z;B++){let q=S[B],O=q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||D===!0||U===!0){let ce=this.type!==Zi?{minFilter:ai,magFilter:ai}:{};O.map!==null&&O.map.dispose(),O.map=new gi(s.x,s.y,ce),O.map.texture.name=q.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let ie=O.getViewportCount();for(let ce=0;ce<ie;ce++){let le=O.getViewport(ce);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),R.viewport(o),O.updateMatrices(q,ce),n=O.getFrustum(),v(E,C,O.camera,q,this.type)}O.isPointLightShadow!==!0&&this.type===Zi&&y(O,C),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,T)};function y(S,E){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,C,p,x,null)}function _(S,E,C,w){let M=null,T=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=M.uuid,D=E.uuid,U=l[R];U===void 0&&(U={},l[R]=U);let B=U[D];B===void 0&&(B=M.clone(),U[D]=B,E.addEventListener("dispose",b)),M=B}if(M.visible=E.visible,M.wireframe=E.wireframe,w===Zi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=C}return M}function v(S,E,C,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Zi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let D=e.update(S),U=S.material;if(Array.isArray(U)){let B=D.groups;for(let z=0,q=B.length;z<q;z++){let O=B[z],X=U[O.materialIndex];if(X&&X.visible){let ie=_(S,X,w,M);S.onBeforeShadow(i,S,E,C,D,ie,O),i.renderBufferDirect(C,null,D,ie,S,O),S.onAfterShadow(i,S,E,C,D,ie,O)}}}else if(U.visible){let B=_(S,U,w,M);S.onBeforeShadow(i,S,E,C,D,B,null),i.renderBufferDirect(C,null,D,B,S,null),S.onAfterShadow(i,S,E,C,D,B,null)}}let R=S.children;for(let D=0,U=R.length;D<U;D++)v(R[D],E,C,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(let C in l){let w=l[C],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var $x={[bl]:Ml,[Sl]:El,[wl]:Al,[$s]:Tl,[Ml]:bl,[El]:Sl,[Al]:wl,[Tl]:$s};function jx(i,e){function t(){let V=!1,Re=new sn,ke=null,Je=new sn(0,0,0,0);return{setMask:function(Se){ke!==Se&&!V&&(i.colorMask(Se,Se,Se,Se),ke=Se)},setLocked:function(Se){V=Se},setClear:function(Se,ve,nt,wt,an){an===!0&&(Se*=wt,ve*=wt,nt*=wt),Re.set(Se,ve,nt,wt),Je.equals(Re)===!1&&(i.clearColor(Se,ve,nt,wt),Je.copy(Re))},reset:function(){V=!1,ke=null,Je.set(-1,0,0,0)}}}function n(){let V=!1,Re=!1,ke=null,Je=null,Se=null;return{setReversed:function(ve){if(Re!==ve){let nt=e.get("EXT_clip_control");ve?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),Re=ve;let wt=Se;Se=null,this.setClear(wt)}},getReversed:function(){return Re},setTest:function(ve){ve?Q(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ve){ke!==ve&&!V&&(i.depthMask(ve),ke=ve)},setFunc:function(ve){if(Re&&(ve=$x[ve]),Je!==ve){switch(ve){case bl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Je=ve}},setLocked:function(ve){V=ve},setClear:function(ve){Se!==ve&&(Re&&(ve=1-ve),i.clearDepth(ve),Se=ve)},reset:function(){V=!1,ke=null,Je=null,Se=null,Re=!1}}}function s(){let V=!1,Re=null,ke=null,Je=null,Se=null,ve=null,nt=null,wt=null,an=null;return{setTest:function(Wt){V||(Wt?Q(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Wt){Re!==Wt&&!V&&(i.stencilMask(Wt),Re=Wt)},setFunc:function(Wt,Di,W){(ke!==Wt||Je!==Di||Se!==W)&&(i.stencilFunc(Wt,Di,W),ke=Wt,Je=Di,Se=W)},setOp:function(Wt,Di,W){(ve!==Wt||nt!==Di||wt!==W)&&(i.stencilOp(Wt,Di,W),ve=Wt,nt=Di,wt=W)},setLocked:function(Wt){V=Wt},setClear:function(Wt){an!==Wt&&(i.clearStencil(Wt),an=Wt)},reset:function(){V=!1,Re=null,ke=null,Je=null,Se=null,ve=null,nt=null,wt=null,an=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,b=null,S=null,E=new Tt(0,0,0),C=0,w=!1,M=null,T=null,R=null,D=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=q>=2);let X=null,ie={},ce=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),pe=new sn().fromArray(ce),Ne=new sn().fromArray(le);function Fe(V,Re,ke,Je){let Se=new Uint8Array(4),ve=i.createTexture();i.bindTexture(V,ve),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ke;nt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,Je,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(Re+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return ve}let H={};H[i.TEXTURE_2D]=Fe(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc($s),ae(!1),ue(bh),Q(i.CULL_FACE),ut(fs);function Q(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function be(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ie(V,Re){return u[V]!==Re?(i.bindFramebuffer(V,Re),u[V]=Re,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Re),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function de(V,Re){let ke=p,Je=!1;if(V){ke=f.get(Re),ke===void 0&&(ke=[],f.set(Re,ke));let Se=V.textures;if(ke.length!==Se.length||ke[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,nt=Se.length;ve<nt;ve++)ke[ve]=i.COLOR_ATTACHMENT0+ve;ke.length=Se.length,Je=!0}}else ke[0]!==i.BACK&&(ke[0]=i.BACK,Je=!0);Je&&i.drawBuffers(ke)}function Me(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let ht={[As]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};ht[df]=i.MIN,ht[pf]=i.MAX;let k={[mf]:i.ZERO,[gf]:i.ONE,[xf]:i.SRC_COLOR,[Za]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[vf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(V,Re,ke,Je,Se,ve,nt,wt,an,Wt){if(V===fs){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(Q(i.BLEND),x=!0),V!==hf){if(V!==m||Wt!==w){if((d!==As||v!==As)&&(i.blendEquation(i.FUNC_ADD),d=As,v=As),Wt)switch(V){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,_=null,b=null,S=null,E.set(0,0,0),C=0,m=V,w=Wt}return}Se=Se||Re,ve=ve||ke,nt=nt||Je,(Re!==d||Se!==v)&&(i.blendEquationSeparate(ht[Re],ht[Se]),d=Re,v=Se),(ke!==y||Je!==_||ve!==b||nt!==S)&&(i.blendFuncSeparate(k[ke],k[Je],k[ve],k[nt]),y=ke,_=Je,b=ve,S=nt),(wt.equals(E)===!1||an!==C)&&(i.blendColor(wt.r,wt.g,wt.b,an),E.copy(wt),C=an),m=V,w=!1}function Te(V,Re){V.side===In?be(i.CULL_FACE):Q(i.CULL_FACE);let ke=V.side===zn;Re&&(ke=!ke),ae(ke),V.blending===Ks&&V.transparent===!1?ut(fs):ut(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Je=V.stencilWrite;a.setTest(Je),Je&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function ue(V){V!==lf?(Q(i.CULL_FACE),V!==T&&(V===bh?i.cullFace(i.BACK):V===cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),T=V}function me(V){V!==R&&(z&&i.lineWidth(V),R=V)}function Ee(V,Re,ke){V?(Q(i.POLYGON_OFFSET_FILL),(D!==Re||U!==ke)&&(i.polygonOffset(Re,ke),D=Re,U=ke)):be(i.POLYGON_OFFSET_FILL)}function Be(V){V?Q(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function ot(V){V===void 0&&(V=i.TEXTURE0+B-1),X!==V&&(i.activeTexture(V),X=V)}function et(V,Re,ke){ke===void 0&&(X===null?ke=i.TEXTURE0+B-1:ke=X);let Je=ie[ke];Je===void 0&&(Je={type:void 0,texture:void 0},ie[ke]=Je),(Je.type!==V||Je.texture!==Re)&&(X!==ke&&(i.activeTexture(ke),X=ke),i.bindTexture(V,Re||H[V]),Je.type=V,Je.texture=Re)}function I(){let V=ie[X];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ze(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Oe(V){pe.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),pe.copy(V))}function lt(V){Ne.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Ne.copy(V))}function je(V,Re){let ke=l.get(Re);ke===void 0&&(ke=new WeakMap,l.set(Re,ke));let Je=ke.get(V);Je===void 0&&(Je=i.getUniformBlockIndex(Re,V.name),ke.set(V,Je))}function Ve(V,Re){let Je=l.get(Re).get(V);c.get(Re)!==Je&&(i.uniformBlockBinding(Re,Je,V.__bindingPointIndex),c.set(Re,Je))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,ie={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,b=null,S=null,E=new Tt(0,0,0),C=0,w=!1,M=null,T=null,R=null,D=null,U=null,pe.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:be,bindFramebuffer:Ie,drawBuffers:de,useProgram:Me,setBlending:ut,setMaterial:Te,setFlipSided:ae,setCullFace:ue,setLineWidth:me,setPolygonOffset:Ee,setScissorTest:Be,activeTexture:ot,bindTexture:et,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:Y,texImage2D:at,texImage3D:Ce,updateUBOMapping:je,uniformBlockBinding:Ve,texStorage2D:De,texStorage3D:Ze,texSubImage2D:ee,texSubImage3D:ge,compressedTexSubImage2D:he,compressedTexSubImage3D:tt,scissor:Oe,viewport:lt,reset:Ct}}function Qx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return p?new OffscreenCanvas(I,A):qr("canvas")}function x(I,A,Y){let ee=1,ge=et(I);if((ge.width>Y||ge.height>Y)&&(ee=Y/Math.max(ge.width,ge.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let he=Math.floor(ee*ge.width),tt=Math.floor(ee*ge.height);u===void 0&&(u=g(he,tt));let De=A?g(he,tt):u;return De.width=he,De.height=tt,De.getContext("2d").drawImage(I,0,0,he,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+he+"x"+tt+")."),De}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,A,Y,ee,ge=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he=A;if(A===i.RED&&(Y===i.FLOAT&&(he=i.R32F),Y===i.HALF_FLOAT&&(he=i.R16F),Y===i.UNSIGNED_BYTE&&(he=i.R8)),A===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.R8UI),Y===i.UNSIGNED_SHORT&&(he=i.R16UI),Y===i.UNSIGNED_INT&&(he=i.R32UI),Y===i.BYTE&&(he=i.R8I),Y===i.SHORT&&(he=i.R16I),Y===i.INT&&(he=i.R32I)),A===i.RG&&(Y===i.FLOAT&&(he=i.RG32F),Y===i.HALF_FLOAT&&(he=i.RG16F),Y===i.UNSIGNED_BYTE&&(he=i.RG8)),A===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RG8UI),Y===i.UNSIGNED_SHORT&&(he=i.RG16UI),Y===i.UNSIGNED_INT&&(he=i.RG32UI),Y===i.BYTE&&(he=i.RG8I),Y===i.SHORT&&(he=i.RG16I),Y===i.INT&&(he=i.RG32I)),A===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Y===i.UNSIGNED_INT&&(he=i.RGB32UI),Y===i.BYTE&&(he=i.RGB8I),Y===i.SHORT&&(he=i.RGB16I),Y===i.INT&&(he=i.RGB32I)),A===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Y===i.UNSIGNED_INT&&(he=i.RGBA32UI),Y===i.BYTE&&(he=i.RGBA8I),Y===i.SHORT&&(he=i.RGBA16I),Y===i.INT&&(he=i.RGBA32I)),A===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),A===i.RGBA){let tt=ge?Vo:qt.getTransfer(ee);Y===i.FLOAT&&(he=i.RGBA32F),Y===i.HALF_FLOAT&&(he=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(he=tt===rn?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(I,A){let Y;return I?A===null||A===Ds||A===co?Y=i.DEPTH24_STENCIL8:A===zi?Y=i.DEPTH32F_STENCIL8:A===lo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ds||A===co?Y=i.DEPTH_COMPONENT24:A===zi?Y=i.DEPTH_COMPONENT32F:A===lo&&(Y=i.DEPTH_COMPONENT16),Y}function b(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ai&&I.minFilter!==pi?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),C(A),A.isVideoTexture&&h.delete(A)}function E(I){let A=I.target;A.removeEventListener("dispose",E),M(A)}function C(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Y=I.source,ee=f.get(Y);if(ee){let ge=ee[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(I),Object.keys(ee).length===0&&f.delete(Y)}n.remove(I)}function w(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Y=I.source,ee=f.get(Y);delete ee[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let ge=0;ge<A.__webglFramebuffer[ee].length;ge++)i.deleteFramebuffer(A.__webglFramebuffer[ee][ge]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Y=I.textures;for(let ee=0,ge=Y.length;ee<ge;ee++){let he=n.get(Y[ee]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(Y[ee])}n.remove(I)}let T=0;function R(){T=0}function D(){let I=T;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),T+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function B(I,A){let Y=n.get(I);if(I.isVideoTexture&&Be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Y,I,A);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+A)}function z(I,A){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){H(Y,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+A)}function q(I,A){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){H(Y,I,A);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+A)}function O(I,A){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Q(Y,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+A)}let X={[Wr]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},ie={[ai]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[pi]:i.LINEAR,[Il]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},ce={[Vf]:i.NEVER,[Yf]:i.ALWAYS,[Hf]:i.LESS,[Dh]:i.LEQUAL,[Gf]:i.EQUAL,[qf]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function le(I,A){if(A.type===zi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===pi||A.magFilter===Il||A.magFilter===sa||A.magFilter===Ji||A.minFilter===pi||A.minFilter===Il||A.minFilter===sa||A.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ie[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ce[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ai||A.minFilter!==sa&&A.minFilter!==Ji||A.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function pe(I,A){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let ee=A.source,ge=f.get(ee);ge===void 0&&(ge={},f.set(ee,ge));let he=U(A);if(he!==I.__cacheKey){ge[he]===void 0&&(ge[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ge[he].usedTimes++;let tt=ge[I.__cacheKey];tt!==void 0&&(ge[I.__cacheKey].usedTimes--,tt.usedTimes===0&&w(A)),I.__cacheKey=he,I.__webglTexture=ge[he].texture}return Y}function Ne(I,A,Y){return Math.floor(Math.floor(I/Y)/A)}function Fe(I,A,Y,ee){let he=I.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Y,ee,A.data);else{he.sort((Ce,Oe)=>Ce.start-Oe.start);let tt=0;for(let Ce=1;Ce<he.length;Ce++){let Oe=he[tt],lt=he[Ce],je=Oe.start+Oe.count,Ve=Ne(lt.start,A.width,4),Ct=Ne(Oe.start,A.width,4);lt.start<=je+1&&Ve===Ct&&Ne(lt.start+lt.count-1,A.width,4)===Ve?Oe.count=Math.max(Oe.count,lt.start+lt.count-Oe.start):(++tt,he[tt]=lt)}he.length=tt+1;let De=i.getParameter(i.UNPACK_ROW_LENGTH),Ze=i.getParameter(i.UNPACK_SKIP_PIXELS),at=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ce=0,Oe=he.length;Ce<Oe;Ce++){let lt=he[Ce],je=Math.floor(lt.start/4),Ve=Math.ceil(lt.count/4),Ct=je%A.width,V=Math.floor(je/A.width),Re=Ve,ke=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ct,V,Re,ke,Y,ee,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,De),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function H(I,A,Y){let ee=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=i.TEXTURE_3D);let ge=pe(I,A),he=A.source;t.bindTexture(ee,I.__webglTexture,i.TEXTURE0+Y);let tt=n.get(he);if(he.version!==tt.__version||ge===!0){t.activeTexture(i.TEXTURE0+Y);let De=qt.getPrimaries(qt.workingColorSpace),Ze=A.colorSpace===ps?null:qt.getPrimaries(A.colorSpace),at=A.colorSpace===ps||De===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Ce=x(A.image,!1,s.maxTextureSize);Ce=ot(A,Ce);let Oe=r.convert(A.format,A.colorSpace),lt=r.convert(A.type),je=_(A.internalFormat,Oe,lt,A.colorSpace,A.isVideoTexture);le(ee,A);let Ve,Ct=A.mipmaps,V=A.isVideoTexture!==!0,Re=tt.__version===void 0||ge===!0,ke=he.dataReady,Je=b(A,Ce);if(A.isDepthTexture)je=v(A.format===ho,A.type),Re&&(V?t.texStorage2D(i.TEXTURE_2D,1,je,Ce.width,Ce.height):t.texImage2D(i.TEXTURE_2D,0,je,Ce.width,Ce.height,0,Oe,lt,null));else if(A.isDataTexture)if(Ct.length>0){V&&Re&&t.texStorage2D(i.TEXTURE_2D,Je,je,Ct[0].width,Ct[0].height);for(let Se=0,ve=Ct.length;Se<ve;Se++)Ve=Ct[Se],V?ke&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ve.width,Ve.height,Oe,lt,Ve.data):t.texImage2D(i.TEXTURE_2D,Se,je,Ve.width,Ve.height,0,Oe,lt,Ve.data);A.generateMipmaps=!1}else V?(Re&&t.texStorage2D(i.TEXTURE_2D,Je,je,Ce.width,Ce.height),ke&&Fe(A,Ce,Oe,lt)):t.texImage2D(i.TEXTURE_2D,0,je,Ce.width,Ce.height,0,Oe,lt,Ce.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,je,Ct[0].width,Ct[0].height,Ce.depth);for(let Se=0,ve=Ct.length;Se<ve;Se++)if(Ve=Ct[Se],A.format!==Ei)if(Oe!==null)if(V){if(ke)if(A.layerUpdates.size>0){let nt=zh(Ve.width,Ve.height,A.format,A.type);for(let wt of A.layerUpdates){let an=Ve.data.subarray(wt*nt/Ve.data.BYTES_PER_ELEMENT,(wt+1)*nt/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,wt,Ve.width,Ve.height,1,Oe,an)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ve.width,Ve.height,Ce.depth,Oe,Ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,je,Ve.width,Ve.height,Ce.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Ve.width,Ve.height,Ce.depth,Oe,lt,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,je,Ve.width,Ve.height,Ce.depth,0,Oe,lt,Ve.data)}else{V&&Re&&t.texStorage2D(i.TEXTURE_2D,Je,je,Ct[0].width,Ct[0].height);for(let Se=0,ve=Ct.length;Se<ve;Se++)Ve=Ct[Se],A.format!==Ei?Oe!==null?V?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Ve.width,Ve.height,Oe,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,je,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ke&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ve.width,Ve.height,Oe,lt,Ve.data):t.texImage2D(i.TEXTURE_2D,Se,je,Ve.width,Ve.height,0,Oe,lt,Ve.data)}else if(A.isDataArrayTexture)if(V){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,je,Ce.width,Ce.height,Ce.depth),ke)if(A.layerUpdates.size>0){let Se=zh(Ce.width,Ce.height,A.format,A.type);for(let ve of A.layerUpdates){let nt=Ce.data.subarray(ve*Se/Ce.data.BYTES_PER_ELEMENT,(ve+1)*Se/Ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,Ce.width,Ce.height,1,Oe,lt,nt)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ce.width,Ce.height,Ce.depth,Oe,lt,Ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,je,Ce.width,Ce.height,Ce.depth,0,Oe,lt,Ce.data);else if(A.isData3DTexture)V?(Re&&t.texStorage3D(i.TEXTURE_3D,Je,je,Ce.width,Ce.height,Ce.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ce.width,Ce.height,Ce.depth,Oe,lt,Ce.data)):t.texImage3D(i.TEXTURE_3D,0,je,Ce.width,Ce.height,Ce.depth,0,Oe,lt,Ce.data);else if(A.isFramebufferTexture){if(Re)if(V)t.texStorage2D(i.TEXTURE_2D,Je,je,Ce.width,Ce.height);else{let Se=Ce.width,ve=Ce.height;for(let nt=0;nt<Je;nt++)t.texImage2D(i.TEXTURE_2D,nt,je,Se,ve,0,Oe,lt,null),Se>>=1,ve>>=1}}else if(Ct.length>0){if(V&&Re){let Se=et(Ct[0]);t.texStorage2D(i.TEXTURE_2D,Je,je,Se.width,Se.height)}for(let Se=0,ve=Ct.length;Se<ve;Se++)Ve=Ct[Se],V?ke&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Oe,lt,Ve):t.texImage2D(i.TEXTURE_2D,Se,je,Oe,lt,Ve);A.generateMipmaps=!1}else if(V){if(Re){let Se=et(Ce);t.texStorage2D(i.TEXTURE_2D,Je,je,Se.width,Se.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,lt,Ce)}else t.texImage2D(i.TEXTURE_2D,0,je,Oe,lt,Ce);m(A)&&d(ee),tt.__version=he.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Q(I,A,Y){if(A.image.length!==6)return;let ee=pe(I,A),ge=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let he=n.get(ge);if(ge.version!==he.__version||ee===!0){t.activeTexture(i.TEXTURE0+Y);let tt=qt.getPrimaries(qt.workingColorSpace),De=A.colorSpace===ps?null:qt.getPrimaries(A.colorSpace),Ze=A.colorSpace===ps||tt===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let at=A.isCompressedTexture||A.image[0].isCompressedTexture,Ce=A.image[0]&&A.image[0].isDataTexture,Oe=[];for(let ve=0;ve<6;ve++)!at&&!Ce?Oe[ve]=x(A.image[ve],!0,s.maxCubemapSize):Oe[ve]=Ce?A.image[ve].image:A.image[ve],Oe[ve]=ot(A,Oe[ve]);let lt=Oe[0],je=r.convert(A.format,A.colorSpace),Ve=r.convert(A.type),Ct=_(A.internalFormat,je,Ve,A.colorSpace),V=A.isVideoTexture!==!0,Re=he.__version===void 0||ee===!0,ke=ge.dataReady,Je=b(A,lt);le(i.TEXTURE_CUBE_MAP,A);let Se;if(at){V&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ct,lt.width,lt.height);for(let ve=0;ve<6;ve++){Se=Oe[ve].mipmaps;for(let nt=0;nt<Se.length;nt++){let wt=Se[nt];A.format!==Ei?je!==null?V?ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,0,0,wt.width,wt.height,je,wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,Ct,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,0,0,wt.width,wt.height,je,Ve,wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,Ct,wt.width,wt.height,0,je,Ve,wt.data)}}}else{if(Se=A.mipmaps,V&&Re){Se.length>0&&Je++;let ve=et(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ct,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ce){V?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Oe[ve].width,Oe[ve].height,je,Ve,Oe[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ct,Oe[ve].width,Oe[ve].height,0,je,Ve,Oe[ve].data);for(let nt=0;nt<Se.length;nt++){let an=Se[nt].image[ve].image;V?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,0,0,an.width,an.height,je,Ve,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,Ct,an.width,an.height,0,je,Ve,an.data)}}else{V?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,je,Ve,Oe[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ct,je,Ve,Oe[ve]);for(let nt=0;nt<Se.length;nt++){let wt=Se[nt];V?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,0,0,je,Ve,wt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,Ct,je,Ve,wt.image[ve])}}}m(A)&&d(i.TEXTURE_CUBE_MAP),he.__version=ge.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function be(I,A,Y,ee,ge,he){let tt=r.convert(Y.format,Y.colorSpace),De=r.convert(Y.type),Ze=_(Y.internalFormat,tt,De,Y.colorSpace),at=n.get(A),Ce=n.get(Y);if(Ce.__renderTarget=A,!at.__hasExternalTextures){let Oe=Math.max(1,A.width>>he),lt=Math.max(1,A.height>>he);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,he,Ze,Oe,lt,A.depth,0,tt,De,null):t.texImage2D(ge,he,Ze,Oe,lt,0,tt,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ee(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ge,Ce.__webglTexture,0,me(A)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ge,Ce.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,A,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let ee=A.depthTexture,ge=ee&&ee.isDepthTexture?ee.type:null,he=v(A.stencilBuffer,ge),tt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=me(A);Ee(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,he,A.width,A.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,I)}else{let ee=A.textures;for(let ge=0;ge<ee.length;ge++){let he=ee[ge],tt=r.convert(he.format,he.colorSpace),De=r.convert(he.type),Ze=_(he.internalFormat,tt,De,he.colorSpace),at=me(A);Y&&Ee(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Ze,A.width,A.height):Ee(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Ze,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ze,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let ge=ee.__webglTexture,he=me(A);if(A.depthTexture.format===Xr)Ee(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(A.depthTexture.format===ho)Ee(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Me(I){let A=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",ge)};ee.addEventListener("dispose",ge),A.__depthDisposeCallback=ge}A.__boundDepthTexture=ee}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ee=I.texture.mipmaps;ee&&ee.length>0?de(A.__webglFramebuffer[0],I):de(A.__webglFramebuffer,I)}else if(Y){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=i.createRenderbuffer(),Ie(A.__webglDepthbuffer[ee],I,!1);else{let ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,he)}}else{let ee=I.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ie(A.__webglDepthbuffer,I,!1);else{let ge=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,A,Y){let ee=n.get(I);A!==void 0&&be(ee.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Me(I)}function k(I){let A=I.texture,Y=n.get(I),ee=n.get(A);I.addEventListener("dispose",E);let ge=I.textures,he=I.isWebGLCubeRenderTarget===!0,tt=ge.length>1;if(tt||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=A.version,o.memory.textures++),he){Y.__webglFramebuffer=[];for(let De=0;De<6;De++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[De]=[];for(let Ze=0;Ze<A.mipmaps.length;Ze++)Y.__webglFramebuffer[De][Ze]=i.createFramebuffer()}else Y.__webglFramebuffer[De]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let De=0;De<A.mipmaps.length;De++)Y.__webglFramebuffer[De]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(tt)for(let De=0,Ze=ge.length;De<Ze;De++){let at=n.get(ge[De]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ee(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let De=0;De<ge.length;De++){let Ze=ge[De];Y.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[De]);let at=r.convert(Ze.format,Ze.colorSpace),Ce=r.convert(Ze.type),Oe=_(Ze.internalFormat,at,Ce,Ze.colorSpace,I.isXRRenderTarget===!0),lt=me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Oe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Y.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),le(i.TEXTURE_CUBE_MAP,A);for(let De=0;De<6;De++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ze=0;Ze<A.mipmaps.length;Ze++)be(Y.__webglFramebuffer[De][Ze],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ze);else be(Y.__webglFramebuffer[De],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);m(A)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(tt){for(let De=0,Ze=ge.length;De<Ze;De++){let at=ge[De],Ce=n.get(at),Oe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Oe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Ce.__webglTexture),le(Oe,at),be(Y.__webglFramebuffer,I,at,i.COLOR_ATTACHMENT0+De,Oe,0),m(at)&&d(Oe)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(De=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,ee.__webglTexture),le(De,A),A.mipmaps&&A.mipmaps.length>0)for(let Ze=0;Ze<A.mipmaps.length;Ze++)be(Y.__webglFramebuffer[Ze],I,A,i.COLOR_ATTACHMENT0,De,Ze);else be(Y.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,De,0);m(A)&&d(De),t.unbindTexture()}I.depthBuffer&&Me(I)}function ut(I){let A=I.textures;for(let Y=0,ee=A.length;Y<ee;Y++){let ge=A[Y];if(m(ge)){let he=y(I),tt=n.get(ge).__webglTexture;t.bindTexture(he,tt),d(he),t.unbindTexture()}}}let Te=[],ae=[];function ue(I){if(I.samples>0){if(Ee(I)===!1){let A=I.textures,Y=I.width,ee=I.height,ge=i.COLOR_BUFFER_BIT,he=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(I),De=A.length>1;if(De)for(let at=0;at<A.length;at++)t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer);let Ze=I.texture.mipmaps;Ze&&Ze.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let at=0;at<A.length;at++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[at]);let Ce=n.get(A[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,Y,ee,0,0,Y,ee,ge,i.NEAREST),c===!0&&(Te.length=0,ae.length=0,Te.push(i.COLOR_ATTACHMENT0+at),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Te.push(he),ae.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let at=0;at<A.length;at++){t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,tt.__webglColorRenderbuffer[at]);let Ce=n.get(A[at]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function me(I){return Math.min(s.maxSamples,I.samples)}function Ee(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Be(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ot(I,A){let Y=I.colorSpace,ee=I.format,ge=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==js&&Y!==ps&&(qt.getTransfer(Y)===rn?(ee!==Ei||ge!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=O,this.rebindTextures=ht,this.setupRenderTarget=k,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee}function e1(i,e){function t(n,s=ps){let r,o=qt.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===Ah)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===Ei)return i.RGBA;if(n===Xr)return i.DEPTH_COMPONENT;if(n===ho)return i.DEPTH_STENCIL;if(n===Ul)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Lh)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===la)if(o===rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===Vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Gl||n===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Gl)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$l)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ql)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ti({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rn(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends hs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Qh,d={},y=t.getContextAttributes(),_=null,v=null,b=[],S=[],E=new Rt,C=null,w=new On;w.viewport=new sn;let M=new On;M.viewport=new sn;let T=[w,M],R=new vl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Q=b[H];return Q===void 0&&(Q=new Kr,b[H]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(H){let Q=b[H];return Q===void 0&&(Q=new Kr,b[H]=Q),Q.getGripSpace()},this.getHand=function(H){let Q=b[H];return Q===void 0&&(Q=new Kr,b[H]=Q),Q.getHandSpace()};function B(H){let Q=S.indexOf(H.inputSource);if(Q===-1)return;let be=b[Q];be!==void 0&&(be.update(H.inputSource,H.frame,l||o),be.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let H=0;H<b.length;H++){let Q=S[H];Q!==null&&(S[H]=null,b[H].disconnect(Q))}D=null,U=null,m.reset();for(let H in d)delete d[H];e.setRenderTarget(_),p=null,f=null,u=null,s=null,v=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ie=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?ho:Xr,Ie=y.stencil?co:Ds);let Me={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new gi(f.textureWidth,f.textureHeight,{format:Ei,type:yi,depthTexture:new nr(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new gi(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(H){for(let Q=0;Q<H.removed.length;Q++){let be=H.removed[Q],Ie=S.indexOf(be);Ie>=0&&(S[Ie]=null,b[Ie].disconnect(be))}for(let Q=0;Q<H.added.length;Q++){let be=H.added[Q],Ie=S.indexOf(be);if(Ie===-1){for(let Me=0;Me<b.length;Me++)if(Me>=S.length){S.push(be),Ie=Me;break}else if(S[Me]===null){S[Me]=be,Ie=Me;break}if(Ie===-1)break}let de=b[Ie];de&&de.connect(be)}}let O=new G,X=new G;function ie(H,Q,be){O.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(be.matrixWorld);let Ie=O.distanceTo(X),de=Q.projectionMatrix.elements,Me=be.projectionMatrix.elements,ht=de[14]/(de[10]-1),k=de[14]/(de[10]+1),ut=(de[9]+1)/de[5],Te=(de[9]-1)/de[5],ae=(de[8]-1)/de[0],ue=(Me[8]+1)/Me[0],me=ht*ae,Ee=ht*ue,Be=Ie/(-ae+ue),ot=Be*-ae;if(Q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ot),H.translateZ(Be),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),de[10]===-1)H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let et=ht+Be,I=k+Be,A=me-ot,Y=Ee+(Ie-ot),ee=ut*k/I*et,ge=Te*k/I*et;H.projectionMatrix.makePerspective(A,Y,ee,ge,et,I),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ce(H,Q){Q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Q=H.near,be=H.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(be=m.depthFar)),R.near=M.near=w.near=Q,R.far=M.far=w.far=be,(D!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,U=R.far),R.layers.mask=H.layers.mask|6,w.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let Ie=H.parent,de=R.cameras;ce(R,Ie);for(let Me=0;Me<de.length;Me++)ce(de[Me],Ie);de.length===2?ie(R,w,M):R.projectionMatrix.copy(w.projectionMatrix),le(H,R,Ie)};function le(H,Q,be){be===null?H.matrix.copy(Q.matrixWorld):(H.matrix.copy(be.matrixWorld),H.matrix.invert(),H.matrix.multiply(Q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Q.projectionMatrix),H.projectionMatrixInverse.copy(Q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ja*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(H){return d[H]};let pe=null;function Ne(H,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ie=!1;be.length!==R.cameras.length&&(R.cameras.length=0,Ie=!0);for(let k=0;k<be.length;k++){let ut=be[k],Te=null;if(p!==null)Te=p.getViewport(ut);else{let ue=u.getViewSubImage(f,ut);Te=ue.viewport,k===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let ae=T[k];ae===void 0&&(ae=new On,ae.layers.enable(k),ae.viewport=new sn,T[k]=ae),ae.matrix.fromArray(ut.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ut.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Te.x,Te.y,Te.width,Te.height),k===0&&(R.matrix.copy(ae.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ie===!0&&R.cameras.push(ae)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let k=u.getDepthInformation(be[0]);k&&k.isValid&&k.texture&&m.init(k,s.renderState)}if(de&&de.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let k=0;k<be.length;k++){let ut=be[k].camera;if(ut){let Te=d[ut];Te||(Te=new Ko,d[ut]=Te);let ae=u.getCameraImage(ut);Te.sourceTexture=ae}}}}for(let be=0;be<b.length;be++){let Ie=S[be],de=b[be];Ie!==null&&de!==void 0&&de.update(Ie,Q,l||o)}pe&&pe(H,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Fe=new Md;Fe.setAnimationLoop(Ne),this.setAnimationLoop=function(H){pe=H},this.dispose=function(){}}},dr=new Fn,i1=new jt;function s1(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Nh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,dr.copy(v),dr.x*=-1,dr.y*=-1,dr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(dr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(y,b);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),b=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=v.length;S<E;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,M=C.length;w<M;w++){let T=C[w];if(p(T,S,w,b)===!0){let R=T.__offset,D=Array.isArray(T.value)?T.value:[T.value],U=0;for(let B=0;B<D.length;B++){let z=D[B],q=x(z);typeof z=="number"||typeof z=="boolean"?(T.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,R+U,T.__data)):z.isMatrix3?(T.__data[0]=z.elements[0],T.__data[1]=z.elements[1],T.__data[2]=z.elements[2],T.__data[3]=0,T.__data[4]=z.elements[3],T.__data[5]=z.elements[4],T.__data[6]=z.elements[5],T.__data[7]=0,T.__data[8]=z.elements[6],T.__data[9]=z.elements[7],T.__data[10]=z.elements[8],T.__data[11]=0):(z.toArray(T.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,v,b){let S=y.value,E=_+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let C=b[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,b=16;for(let E=0,C=_.length;E<C;E++){let w=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,T=w.length;M<T;M++){let R=w[M],D=Array.isArray(R.value)?R.value:[R.value];for(let U=0,B=D.length;U<B;U++){let z=D[U],q=x(z),O=v%b,X=O%q.boundary,ie=O+X;v+=X,ie!==0&&b-ie<q.storage&&(v+=b-ie),R.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=q.storage}}}let S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var gc=class{constructor(e={}){let{canvas:t=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=jn;let S=0,E=0,C=null,w=-1,M=null,T=new sn,R=new sn,D=null,U=new Tt(0),B=0,z=t.width,q=t.height,O=1,X=null,ie=null,ce=new sn(0,0,z,q),le=new sn(0,0,z,q),pe=!1,Ne=new eo,Fe=!1,H=!1,Q=new jt,be=new G,Ie=new sn,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ht(){return C===null?O:1}let k=n;function ut(P,Z){return t.getContext(P,Z)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Se,!1),k===null){let Z="webgl2";if(k=ut(Z,P),k===null)throw ut(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Te,ae,ue,me,Ee,Be,ot,et,I,A,Y,ee,ge,he,tt,De,Ze,at,Ce,Oe,lt,je,Ve,Ct;function V(){Te=new Sg(k),Te.init(),je=new e1(k,Te),ae=new gg(k,Te,e,je),ue=new jx(k,Te),ae.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),me=new Eg(k),Ee=new Bx,Be=new Qx(k,Te,ue,Ee,ae,je,me),ot=new yg(v),et=new Mg(v),I=new Lp(k),Ve=new pg(k,I),A=new wg(k,I,me,Ve),Y=new Cg(k,A,I,me),Ce=new Ag(k,ae,Be),De=new xg(Ee),ee=new Ox(v,ot,et,Te,ae,Ve,De),ge=new s1(v,Ee),he=new Vx,tt=new Yx(Te),at=new dg(v,ot,et,ue,Y,p,c),Ze=new Kx(v,Y,ae),Ct=new r1(k,me,ae,ue),Oe=new mg(k,Te,me),lt=new Tg(k,Te,me),me.programs=ee.programs,v.capabilities=ae,v.extensions=Te,v.properties=Ee,v.renderLists=he,v.shadowMap=Ze,v.state=ue,v.info=me}V();let Re=new eu(v,k);this.xr=Re,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let P=Te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(z,q,!1))},this.getSize=function(P){return P.set(z,q)},this.setSize=function(P,Z,se=!0){if(Re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,q=Z,t.width=Math.floor(P*O),t.height=Math.floor(Z*O),se===!0&&(t.style.width=P+"px",t.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(z*O,q*O).floor()},this.setDrawingBufferSize=function(P,Z,se){z=P,q=Z,O=se,t.width=Math.floor(P*se),t.height=Math.floor(Z*se),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(ce)},this.setViewport=function(P,Z,se,re){P.isVector4?ce.set(P.x,P.y,P.z,P.w):ce.set(P,Z,se,re),ue.viewport(T.copy(ce).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(le)},this.setScissor=function(P,Z,se,re){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,Z,se,re),ue.scissor(R.copy(le).multiplyScalar(O).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(P){ue.setScissorTest(pe=P)},this.setOpaqueSort=function(P){X=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,se=!0){let re=0;if(P){let J=!1;if(C!==null){let Le=C.texture.format;J=Le===kl||Le===Nl||Le===Fl}if(J){let Le=C.texture.type,We=Le===yi||Le===Ds||Le===lo||Le===co||Le===Ll||Le===Dl,it=at.getClearColor(),$e=at.getClearAlpha(),Mt=it.r,At=it.g,mt=it.b;We?(g[0]=Mt,g[1]=At,g[2]=mt,g[3]=$e,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Mt,x[1]=At,x[2]=mt,x[3]=$e,k.clearBufferiv(k.COLOR,0,x))}else re|=k.COLOR_BUFFER_BIT}Z&&(re|=k.DEPTH_BUFFER_BIT),se&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),at.dispose(),he.dispose(),tt.dispose(),Ee.dispose(),ot.dispose(),et.dispose(),Y.dispose(),Ve.dispose(),Ct.dispose(),ee.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",W),Re.removeEventListener("sessionend",ye),ze.stop()};function ke(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Je(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=me.autoReset,Z=Ze.enabled,se=Ze.autoUpdate,re=Ze.needsUpdate,J=Ze.type;V(),me.autoReset=P,Ze.enabled=Z,Ze.autoUpdate=se,Ze.needsUpdate=re,Ze.type=J}function Se(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ve(P){let Z=P.target;Z.removeEventListener("dispose",ve),nt(Z)}function nt(P){wt(P),Ee.remove(P)}function wt(P){let Z=Ee.get(P).programs;Z!==void 0&&(Z.forEach(function(se){ee.releaseProgram(se)}),P.isShaderMaterial&&ee.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,se,re,J,Le){Z===null&&(Z=de);let We=J.isMesh&&J.matrixWorld.determinant()<0,it=ct(P,Z,se,re,J);ue.setMaterial(re,We);let $e=se.index,Mt=1;if(re.wireframe===!0){if($e=A.getWireframeAttribute(se),$e===void 0)return;Mt=2}let At=se.drawRange,mt=se.attributes.position,Gt=At.start*Mt,ln=(At.start+At.count)*Mt;Le!==null&&(Gt=Math.max(Gt,Le.start*Mt),ln=Math.min(ln,(Le.start+Le.count)*Mt)),$e!==null?(Gt=Math.max(Gt,0),ln=Math.min(ln,$e.count)):mt!=null&&(Gt=Math.max(Gt,0),ln=Math.min(ln,mt.count));let _n=ln-Gt;if(_n<0||_n===1/0)return;Ve.setup(J,re,it,se,$e);let dn,cn=Oe;if($e!==null&&(dn=I.get($e),cn=lt,cn.setIndex(dn)),J.isMesh)re.wireframe===!0?(ue.setLineWidth(re.wireframeLinewidth*ht()),cn.setMode(k.LINES)):cn.setMode(k.TRIANGLES);else if(J.isLine){let vt=re.linewidth;vt===void 0&&(vt=1),ue.setLineWidth(vt*ht()),J.isLineSegments?cn.setMode(k.LINES):J.isLineLoop?cn.setMode(k.LINE_LOOP):cn.setMode(k.LINE_STRIP)}else J.isPoints?cn.setMode(k.POINTS):J.isSprite&&cn.setMode(k.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),cn.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))cn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let vt=J._multiDrawStarts,gn=J._multiDrawCounts,Jt=J._multiDrawCount,hi=$e?I.get($e).bytesPerElement:1,Cr=Ee.get(re).currentProgram.getUniforms();for(let ui=0;ui<Jt;ui++)Cr.setValue(k,"_gl_DrawID",ui),cn.render(vt[ui]/hi,gn[ui])}else if(J.isInstancedMesh)cn.renderInstances(Gt,_n,J.count);else if(se.isInstancedBufferGeometry){let vt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,gn=Math.min(se.instanceCount,vt);cn.renderInstances(Gt,_n,gn)}else cn.render(Gt,_n)};function an(P,Z,se){P.transparent===!0&&P.side===In&&P.forceSinglePass===!1?(P.side=zn,P.needsUpdate=!0,fn(P,Z,se),P.side=cs,P.needsUpdate=!0,fn(P,Z,se),P.side=In):fn(P,Z,se)}this.compile=function(P,Z,se=null){se===null&&(se=P),d=tt.get(se),d.init(Z),_.push(d),se.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),P!==se&&P.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let re=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let We=0;We<Le.length;We++){let it=Le[We];an(it,se,J),re.add(it)}else an(Le,se,J),re.add(Le)}),d=_.pop(),re},this.compileAsync=function(P,Z,se=null){let re=this.compile(P,Z,se);return new Promise(J=>{function Le(){if(re.forEach(function(We){Ee.get(We).currentProgram.isReady()&&re.delete(We)}),re.size===0){J(P);return}setTimeout(Le,10)}Te.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Wt=null;function Di(P){Wt&&Wt(P)}function W(){ze.stop()}function ye(){ze.start()}let ze=new Md;ze.setAnimationLoop(Di),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(P){Wt=P,Re.setAnimationLoop(P),P===null?ze.stop():ze.start()},Re.addEventListener("sessionstart",W),Re.addEventListener("sessionend",ye),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(Z),Z=Re.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,Z,C),d=tt.get(P,_.length),d.init(Z),_.push(d),Q.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ne.setFromProjectionMatrix(Q,ki,Z.reversedDepth),H=this.localClippingEnabled,Fe=De.init(this.clippingPlanes,H),m=he.get(P,y.length),m.init(),y.push(m),Re.enabled===!0&&Re.isPresenting===!0){let Le=v.xr.getDepthSensingMesh();Le!==null&&kt(Le,Z,-1/0,v.sortObjects)}kt(P,Z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(X,ie),Me=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,Me&&at.addToRenderList(m,P),this.info.render.frame++,Fe===!0&&De.beginShadows();let se=d.state.shadowsArray;Ze.render(se,P,Z),Fe===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,J=m.transmissive;if(d.setupLights(),Z.isArrayCamera){let Le=Z.cameras;if(J.length>0)for(let We=0,it=Le.length;We<it;We++){let $e=Le[We];vn(re,J,P,$e)}Me&&at.render(P);for(let We=0,it=Le.length;We<it;We++){let $e=Le[We];pt(m,P,$e,$e.viewport)}}else J.length>0&&vn(re,J,P,Z),Me&&at.render(P),pt(m,P,Z);C!==null&&E===0&&(Be.updateMultisampleRenderTarget(C),Be.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(v,P,Z),Ve.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],Fe===!0&&De.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function kt(P,Z,se,re){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Ne.intersectsSprite(P)){re&&Ie.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);let We=Y.update(P),it=P.material;it.visible&&m.push(P,We,it,se,Ie.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Ne.intersectsObject(P))){let We=Y.update(P),it=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ie.copy(P.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Ie.copy(We.boundingSphere.center)),Ie.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(it)){let $e=We.groups;for(let Mt=0,At=$e.length;Mt<At;Mt++){let mt=$e[Mt],Gt=it[mt.materialIndex];Gt&&Gt.visible&&m.push(P,We,Gt,se,Ie.z,mt)}}else it.visible&&m.push(P,We,it,se,Ie.z,null)}}let Le=P.children;for(let We=0,it=Le.length;We<it;We++)kt(Le[We],Z,se,re)}function pt(P,Z,se,re){let J=P.opaque,Le=P.transmissive,We=P.transparent;d.setupLightsView(se),Fe===!0&&De.setGlobalState(v.clippingPlanes,se),re&&ue.viewport(T.copy(re)),J.length>0&&Sn(J,Z,se),Le.length>0&&Sn(Le,Z,se),We.length>0&&Sn(We,Z,se),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function vn(P,Z,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[re.id]===void 0&&(d.state.transmissionRenderTarget[re.id]=new gi(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Us:yi,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Le=d.state.transmissionRenderTarget[re.id],We=re.viewport||T;Le.setSize(We.z*v.transmissionResolutionScale,We.w*v.transmissionResolutionScale);let it=v.getRenderTarget(),$e=v.getActiveCubeFace(),Mt=v.getActiveMipmapLevel();v.setRenderTarget(Le),v.getClearColor(U),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Me&&at.render(se);let At=v.toneMapping;v.toneMapping=ds;let mt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),d.setupLightsView(re),Fe===!0&&De.setGlobalState(v.clippingPlanes,re),Sn(P,se,re),Be.updateMultisampleRenderTarget(Le),Be.updateRenderTargetMipmap(Le),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ln=0,_n=Z.length;ln<_n;ln++){let dn=Z[ln],cn=dn.object,vt=dn.geometry,gn=dn.material,Jt=dn.group;if(gn.side===In&&cn.layers.test(re.layers)){let hi=gn.side;gn.side=zn,gn.needsUpdate=!0,$t(cn,se,re,vt,gn,Jt),gn.side=hi,gn.needsUpdate=!0,Gt=!0}}Gt===!0&&(Be.updateMultisampleRenderTarget(Le),Be.updateRenderTargetMipmap(Le))}v.setRenderTarget(it,$e,Mt),v.setClearColor(U,B),mt!==void 0&&(re.viewport=mt),v.toneMapping=At}function Sn(P,Z,se){let re=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,Le=P.length;J<Le;J++){let We=P[J],it=We.object,$e=We.geometry,Mt=We.group,At=We.material;At.allowOverride===!0&&re!==null&&(At=re),it.layers.test(se.layers)&&$t(it,Z,se,$e,At,Mt)}}function $t(P,Z,se,re,J,Le){P.onBeforeRender(v,Z,se,re,J,Le),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(v,Z,se,re,P,Le),J.transparent===!0&&J.side===In&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,v.renderBufferDirect(se,Z,re,J,P,Le),J.side=cs,J.needsUpdate=!0,v.renderBufferDirect(se,Z,re,J,P,Le),J.side=In):v.renderBufferDirect(se,Z,re,J,P,Le),P.onAfterRender(v,Z,se,re,J,Le)}function fn(P,Z,se){Z.isScene!==!0&&(Z=de);let re=Ee.get(P),J=d.state.lights,Le=d.state.shadowsArray,We=J.state.version,it=ee.getParameters(P,J.state,Le,Z,se),$e=ee.getProgramCacheKey(it),Mt=re.programs;re.environment=P.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(P.isMeshStandardMaterial?et:ot).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,Mt===void 0&&(P.addEventListener("dispose",ve),Mt=new Map,re.programs=Mt);let At=Mt.get($e);if(At!==void 0){if(re.currentProgram===At&&re.lightsStateVersion===We)return Gn(P,it),At}else it.uniforms=ee.getUniforms(P),P.onBeforeCompile(it,v),At=ee.acquireProgram(it,$e),Mt.set($e,At),re.uniforms=it.uniforms;let mt=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(mt.clippingPlanes=De.uniform),Gn(P,it),re.needsLights=Dn(P),re.lightsStateVersion=We,re.needsLights&&(mt.ambientLightColor.value=J.state.ambient,mt.lightProbe.value=J.state.probe,mt.directionalLights.value=J.state.directional,mt.directionalLightShadows.value=J.state.directionalShadow,mt.spotLights.value=J.state.spot,mt.spotLightShadows.value=J.state.spotShadow,mt.rectAreaLights.value=J.state.rectArea,mt.ltc_1.value=J.state.rectAreaLTC1,mt.ltc_2.value=J.state.rectAreaLTC2,mt.pointLights.value=J.state.point,mt.pointLightShadows.value=J.state.pointShadow,mt.hemisphereLights.value=J.state.hemi,mt.directionalShadowMap.value=J.state.directionalShadowMap,mt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,mt.spotShadowMap.value=J.state.spotShadowMap,mt.spotLightMatrix.value=J.state.spotLightMatrix,mt.spotLightMap.value=J.state.spotLightMap,mt.pointShadowMap.value=J.state.pointShadowMap,mt.pointShadowMatrix.value=J.state.pointShadowMatrix),re.currentProgram=At,re.uniformsList=null,At}function Kn(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=po.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function Gn(P,Z){let se=Ee.get(P);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function ct(P,Z,se,re,J){Z.isScene!==!0&&(Z=de),Be.resetTextureUnits();let Le=Z.fog,We=re.isMeshStandardMaterial?Z.environment:null,it=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:js,$e=(re.isMeshStandardMaterial?et:ot).get(re.envMap||We),Mt=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,At=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),mt=!!se.morphAttributes.position,Gt=!!se.morphAttributes.normal,ln=!!se.morphAttributes.color,_n=ds;re.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_n=v.toneMapping);let dn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,cn=dn!==void 0?dn.length:0,vt=Ee.get(re),gn=d.state.lights;if(Fe===!0&&(H===!0||P!==M)){let $n=P===M&&re.id===w;De.setState(re,P,$n)}let Jt=!1;re.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==gn.state.version||vt.outputColorSpace!==it||J.isBatchedMesh&&vt.batching===!1||!J.isBatchedMesh&&vt.batching===!0||J.isBatchedMesh&&vt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&vt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&vt.instancing===!1||!J.isInstancedMesh&&vt.instancing===!0||J.isSkinnedMesh&&vt.skinning===!1||!J.isSkinnedMesh&&vt.skinning===!0||J.isInstancedMesh&&vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&vt.instancingMorph===!1&&J.morphTexture!==null||vt.envMap!==$e||re.fog===!0&&vt.fog!==Le||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==De.numPlanes||vt.numIntersection!==De.numIntersection)||vt.vertexAlphas!==Mt||vt.vertexTangents!==At||vt.morphTargets!==mt||vt.morphNormals!==Gt||vt.morphColors!==ln||vt.toneMapping!==_n||vt.morphTargetsCount!==cn)&&(Jt=!0):(Jt=!0,vt.__version=re.version);let hi=vt.currentProgram;Jt===!0&&(hi=fn(re,Z,J));let Cr=!1,ui=!1,Io=!1,xn=hi.getUniforms(),_i=vt.uniforms;if(ue.useProgram(hi.program)&&(Cr=!0,ui=!0,Io=!0),re.id!==w&&(w=re.id,ui=!0),Cr||M!==P){ue.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xn.setValue(k,"projectionMatrix",P.projectionMatrix),xn.setValue(k,"viewMatrix",P.matrixWorldInverse);let ri=xn.map.cameraPosition;ri!==void 0&&ri.setValue(k,be.setFromMatrixPosition(P.matrixWorld)),ae.logarithmicDepthBuffer&&xn.setValue(k,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&xn.setValue(k,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,ui=!0,Io=!0)}if(J.isSkinnedMesh){xn.setOptional(k,J,"bindMatrix"),xn.setOptional(k,J,"bindMatrixInverse");let $n=J.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),xn.setValue(k,"boneTexture",$n.boneTexture,Be))}J.isBatchedMesh&&(xn.setOptional(k,J,"batchingTexture"),xn.setValue(k,"batchingTexture",J._matricesTexture,Be),xn.setOptional(k,J,"batchingIdTexture"),xn.setValue(k,"batchingIdTexture",J._indirectTexture,Be),xn.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&xn.setValue(k,"batchingColorTexture",J._colorsTexture,Be));let bi=se.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&Ce.update(J,se,hi),(ui||vt.receiveShadow!==J.receiveShadow)&&(vt.receiveShadow=J.receiveShadow,xn.setValue(k,"receiveShadow",J.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(_i.envMap.value=$e,_i.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Z.environment!==null&&(_i.envMapIntensity.value=Z.environmentIntensity),ui&&(xn.setValue(k,"toneMappingExposure",v.toneMappingExposure),vt.needsLights&&Pt(_i,Io),Le&&re.fog===!0&&ge.refreshFogUniforms(_i,Le),ge.refreshMaterialUniforms(_i,re,O,q,d.state.transmissionRenderTarget[P.id]),po.upload(k,Kn(vt),_i,Be)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(po.upload(k,Kn(vt),_i,Be),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&xn.setValue(k,"center",J.center),xn.setValue(k,"modelViewMatrix",J.modelViewMatrix),xn.setValue(k,"normalMatrix",J.normalMatrix),xn.setValue(k,"modelMatrix",J.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let $n=re.uniformsGroups;for(let ri=0,Fc=$n.length;ri<Fc;ri++){let Ws=$n[ri];Ct.update(Ws,hi),Ct.bind(Ws,hi)}}return hi}function Pt(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function Dn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,Z,se){let re=Ee.get(P);re.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ee.get(P.texture).__webglTexture=Z,Ee.get(P.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){let se=Ee.get(P);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0};let ts=k.createFramebuffer();this.setRenderTarget=function(P,Z=0,se=0){C=P,S=Z,E=se;let re=!0,J=null,Le=!1,We=!1;if(P){let $e=Ee.get(P);if($e.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(k.FRAMEBUFFER,null),re=!1;else if($e.__webglFramebuffer===void 0)Be.setupRenderTarget(P);else if($e.__hasExternalTextures)Be.rebindTextures(P,Ee.get(P.texture).__webglTexture,Ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let mt=P.depthTexture;if($e.__boundDepthTexture!==mt){if(mt!==null&&Ee.has(mt)&&(P.width!==mt.image.width||P.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(P)}}let Mt=P.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(We=!0);let At=Ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(At[Z])?J=At[Z][se]:J=At[Z],Le=!0):P.samples>0&&Be.useMultisampledRTT(P)===!1?J=Ee.get(P).__webglMultisampledFramebuffer:Array.isArray(At)?J=At[se]:J=At,T.copy(P.viewport),R.copy(P.scissor),D=P.scissorTest}else T.copy(ce).multiplyScalar(O).floor(),R.copy(le).multiplyScalar(O).floor(),D=pe;if(se!==0&&(J=ts),ue.bindFramebuffer(k.FRAMEBUFFER,J)&&re&&ue.drawBuffers(P,J),ue.viewport(T),ue.scissor(R),ue.setScissorTest(D),Le){let $e=Ee.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$e.__webglTexture,se)}else if(We){let $e=Z;for(let Mt=0;Mt<P.textures.length;Mt++){let At=Ee.get(P.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,At.__webglTexture,se,$e)}}else if(P!==null&&se!==0){let $e=Ee.get(P.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$e.__webglTexture,se)}w=-1},this.readRenderTargetPixels=function(P,Z,se,re,J,Le,We,it=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&($e=$e[We]),$e){ue.bindFramebuffer(k.FRAMEBUFFER,$e);try{let Mt=P.textures[it],At=Mt.format,mt=Mt.type;if(!ae.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-re&&se>=0&&se<=P.height-J&&(P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+it),k.readPixels(Z,se,re,J,je.convert(At),je.convert(mt),Le))}finally{let Mt=C!==null?Ee.get(C).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(P,Z,se,re,J,Le,We,it=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&($e=$e[We]),$e)if(Z>=0&&Z<=P.width-re&&se>=0&&se<=P.height-J){ue.bindFramebuffer(k.FRAMEBUFFER,$e);let Mt=P.textures[it],At=Mt.format,mt=Mt.type;if(!ae.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.bufferData(k.PIXEL_PACK_BUFFER,Le.byteLength,k.STREAM_READ),P.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+it),k.readPixels(Z,se,re,J,je.convert(At),je.convert(mt),0);let ln=C!==null?Ee.get(C).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,ln);let _n=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Jf(k,_n,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Gt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Le),k.deleteBuffer(Gt),k.deleteSync(_n),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,se=0){let re=Math.pow(2,-se),J=Math.floor(P.image.width*re),Le=Math.floor(P.image.height*re),We=Z!==null?Z.x:0,it=Z!==null?Z.y:0;Be.setTexture2D(P,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,We,it,J,Le),ue.unbindTexture()};let Hs=k.createFramebuffer(),Gs=k.createFramebuffer();this.copyTextureToTexture=function(P,Z,se=null,re=null,J=0,Le=null){Le===null&&(J!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=J,J=0):Le=0);let We,it,$e,Mt,At,mt,Gt,ln,_n,dn=P.isCompressedTexture?P.mipmaps[Le]:P.image;if(se!==null)We=se.max.x-se.min.x,it=se.max.y-se.min.y,$e=se.isBox3?se.max.z-se.min.z:1,Mt=se.min.x,At=se.min.y,mt=se.isBox3?se.min.z:0;else{let bi=Math.pow(2,-J);We=Math.floor(dn.width*bi),it=Math.floor(dn.height*bi),P.isDataArrayTexture?$e=dn.depth:P.isData3DTexture?$e=Math.floor(dn.depth*bi):$e=1,Mt=0,At=0,mt=0}re!==null?(Gt=re.x,ln=re.y,_n=re.z):(Gt=0,ln=0,_n=0);let cn=je.convert(Z.format),vt=je.convert(Z.type),gn;Z.isData3DTexture?(Be.setTexture3D(Z,0),gn=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Be.setTexture2DArray(Z,0),gn=k.TEXTURE_2D_ARRAY):(Be.setTexture2D(Z,0),gn=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let Jt=k.getParameter(k.UNPACK_ROW_LENGTH),hi=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Cr=k.getParameter(k.UNPACK_SKIP_PIXELS),ui=k.getParameter(k.UNPACK_SKIP_ROWS),Io=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,dn.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dn.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),k.pixelStorei(k.UNPACK_SKIP_ROWS,At),k.pixelStorei(k.UNPACK_SKIP_IMAGES,mt);let xn=P.isDataArrayTexture||P.isData3DTexture,_i=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){let bi=Ee.get(P),$n=Ee.get(Z),ri=Ee.get(bi.__renderTarget),Fc=Ee.get($n.__renderTarget);ue.bindFramebuffer(k.READ_FRAMEBUFFER,ri.__webglFramebuffer),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,Fc.__webglFramebuffer);for(let Ws=0;Ws<$e;Ws++)xn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,J,mt+Ws),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ee.get(Z).__webglTexture,Le,_n+Ws)),k.blitFramebuffer(Mt,At,We,it,Gt,ln,We,it,k.DEPTH_BUFFER_BIT,k.NEAREST);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Ee.has(P)){let bi=Ee.get(P),$n=Ee.get(Z);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Hs),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,Gs);for(let ri=0;ri<$e;ri++)xn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bi.__webglTexture,J,mt+ri):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bi.__webglTexture,J),_i?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$n.__webglTexture,Le,_n+ri):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$n.__webglTexture,Le),J!==0?k.blitFramebuffer(Mt,At,We,it,Gt,ln,We,it,k.COLOR_BUFFER_BIT,k.NEAREST):_i?k.copyTexSubImage3D(gn,Le,Gt,ln,_n+ri,Mt,At,We,it):k.copyTexSubImage2D(gn,Le,Gt,ln,Mt,At,We,it);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _i?P.isDataTexture||P.isData3DTexture?k.texSubImage3D(gn,Le,Gt,ln,_n,We,it,$e,cn,vt,dn.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(gn,Le,Gt,ln,_n,We,it,$e,cn,dn.data):k.texSubImage3D(gn,Le,Gt,ln,_n,We,it,$e,cn,vt,dn):P.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Le,Gt,ln,We,it,cn,vt,dn.data):P.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Le,Gt,ln,dn.width,dn.height,cn,dn.data):k.texSubImage2D(k.TEXTURE_2D,Le,Gt,ln,We,it,cn,vt,dn);k.pixelStorei(k.UNPACK_ROW_LENGTH,Jt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,hi),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Cr),k.pixelStorei(k.UNPACK_SKIP_ROWS,ui),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Io),Le===0&&Z.generateMipmaps&&k.generateMipmap(gn),ue.unbindTexture()},this.initRenderTarget=function(P){Ee.get(P).__webglFramebuffer===void 0&&Be.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Be.setTextureCube(P,0):P.isData3DTexture?Be.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Be.setTexture2DArray(P,0):Be.setTexture2D(P,0),ue.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,ue.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}};function a1(i=!1){let e=i?3:0,t=null,n=0,s=0,r=0,o=0,a=0;function c(){t=null,n=s=r=o=0}function l(h,u){if(!u)return c(),!1;let f=t===null?0:h-t;if(t=h,f<=0)return!1;if(a>0)return a-=f,!1;if(n+=Yt(f,.4),s++,n<.8||s<3)return!1;let p=s/n;if(n=s=0,r=p<[48,36,28,0][e]?r+1:0,o=p>55?o+1:0,r>=2)e=p<12?3:e+1;else if(e>(i?3:0)&&o>=10)e--;else return!1;return c(),a=1.5,!0}return{get level(){return e},sample:l,reset:c}}function l1(i){let e=i.getContext?.(),t=e?.getExtension("WEBGL_debug_renderer_info");return!!t&&/swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL))}function c1(i,e,t,n){return Yt(n,1.55,1800/e,Math.sqrt(21e5/(e*t)))*[1,.81,.62,.36][i]}function Dd(){let i=[2048,1024,512,0][Bs.level];Yn.shadowMap.enabled=i!==0,Ht.shadow.mapSize.x!==i&&(Ht.shadow.map?.dispose(),Ht.shadow.map=null,i&&Ht.shadow.mapSize.set(i,i)),Ht.castShadow=!!i}var du=[];function _o(i,e,t,n,s){if(Cn)return;let r=new Map;for(let o of t){let a=Math.floor(o[0]/16)+":"+Math.floor(o[2]/16);r.has(a)||r.set(a,[]),r.get(a).push(o)}for(let o of r.values()){let a=Pe(i,e,o,!1,n);a.computeBoundingSphere(),du.push({mesh:a,total:o.length,range:s})}}var Ad=new G,pu=[];function Ud(i,e){i.isInstancedMesh&&i.computeBoundingSphere(),pu.push({mesh:i,range:e,bounds:i.boundingSphere||i.geometry.boundingSphere})}function h1(){for(let{mesh:e,range:t,bounds:n}of pu)e.visible=n.center.distanceTo(Ae.position)<t+n.radius;let i=Bs.level;for(let{mesh:e,total:t,range:n}of du){let s=e.parent;if(!s.visible||s.scale.y<.2||i===3){e.visible=!1;continue}s.updateWorldMatrix(!0,!1),Ad.copy(e.boundingSphere.center).applyMatrix4(s.matrixWorld);let o=ft(0,Ad.distanceTo(Ae.position)-e.boundingSphere.radius)/(n*[1,.76,.52][i]);e.visible=o<1,e.visible&&(e.count=Math.ceil(t*(1-Dt(.2,1,o))*[1,.68,.32][i]))}}function u1(i,e,t){let n=i.geometry,s=16*t,r=new G;for(let o=0;o<e;o+=s)for(let a=0;a<e;a+=s){let c=new yn,l=new Si,h=[];for(let[f,p]of Object.entries(n.attributes))c.setAttribute(f,p);for(let f=o;f<=Yt(e,o+s);f+=t)for(let p=a;p<=Yt(e,a+s);p+=t){let g=f*(e+1)+p,x=g+t*(e+1);l.expandByPoint(r.fromBufferAttribute(n.attributes.position,g)),f<Yt(e,o+s)&&p<Yt(e,a+s)&&h.push(g,x,g+t,x,x+t,g+t)}c.setIndex(h),c.boundingSphere=l.getBoundingSphere(new wi);let u=new Rn(c,i.material);K.add(u),Ud(u,2/K.fog.density)}K.remove(i)}var $=i=>document.querySelector(i),Jn=$("canvas"),Vn=$("input"),mn=$("#action"),on={},Rc=["Eons","Falling Up","Soulshift","Worlds Within","Afterlife"],ne=(...i)=>new G(...i),li=i=>new Tt(i),{sin:N,cos:oe,PI:xe,abs:Xe,sqrt:mu,min:Yt,max:ft,exp:Xt}=Math,en=2*xe,_t=(i,e=0,t=1)=>ft(e,Yt(i,t)),un=(i,e,t)=>i+(e-i)*t,Dt=(i,e,t)=>(t=_t((t-i)/(e-i)),t*t*(3-2*t)),yo=13;function _e(i=0,e=1){return yo=yo*16807%2147483647,un(i,e,yo/2147483647)}var Yn=new gc({canvas:Jn,antialias:!1,powerPreference:"high-performance"}),Ae=new On(64,1,.055,850),Cd=new ta,Cn=l1(Yn),Bs=a1(Cn);Yn.shadowMap.enabled=!Cn;Yn.shadowMap.type=_l;function ma(){return _t(2*Math.atan(.86/(innerWidth/innerHeight))*180/xe,64,126)}function gu(){Ae.fov=ma(),Yn.setPixelRatio(c1(Bs.level,innerWidth,innerHeight,devicePixelRatio)),Yn.setSize(innerWidth,innerHeight),Ae.aspect=innerWidth/innerHeight,Ae.updateProjectionMatrix()}gu();onresize=gu;var K,Zt,Ht,xr,st,gt=0,dt,Zn,vo,bo=[],xa=[],L=ne(),qe,It,Ai,Ri=[0,0],An,yr,Fs=!1,wc=0,Rd=0,vc;function Ge(i,e=3){if(!Fs)return;let t=yr.createOscillator(),n=yr.createGain(),s=yr.currentTime;t.frequency.value=110*2**(i/12),n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.068,s+.09),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(vc),t.start(),t.stop(s+e)}$("#sound").onclick=()=>{yr||(yr=new AudioContext,vc=yr.createGain(),vc.connect(yr.destination)),Fs=!Fs,vc.gain.value=+Fs,$("#sound").textContent=Fs?"Sound on":"Sound off",Ge(19)};function Ke(i){$("#toast").textContent=i,wc=3,Ge(24),Ge(31)}function Ft(i){$("#mission").textContent!==i&&($("#mission").textContent=i)}function tn(i){$("#meter").textContent!==i&&($("#meter").textContent=i)}function Hn(i,e){mn.hidden=!i,mn.textContent!==i&&(mn.textContent=i),vo=e}mn.onclick=()=>vo?.();function te(i=K,e=0,t=0,n=0){let s=new as;return i.add(s),s.position.set(e,t,n),s}var Nt=new Cs,xt=new sr(1,0),fe=new sr(1,Cn?0:1),yt=new ir(1,1,Cn?5:9),Ue=new Ti(1,1,1,Cn?5:12),Er={};function F(i,e,t,n=0,s=0,r=0,o=1,a=o,c=o,l=!1){let h=t.isMaterial?t:Er[t+l]??=l?new Lt({color:t}):new Nn({color:t,flatShading:!0,roughness:.86}),u=new Rn(e,h);return i.add(u),u.position.set(n,s,r),u.scale.set(o,a,c),u.castShadow=u.receiveShadow=!l,u}function we(i,...e){return F(i,Nt,...e)}function Ye(i,e,t,n,s,r=16768392){return F(i,new or(s,s*.017,Cn?3:6,Cn?32:80),r,e,t,n,1,1,1,!0)}function Mn(i,e,t,n=1,s=150){let r=document.createElement("button");r.className="tag",r.textContent=e,$("#tags").append(r),r.onclick=t;let o={el:r,obj:i,dy:n,range:s,fn:t,enabled:!0};return bo.push(o),xa.push(o),o}function f1(i){if(Qe)return;let e=new Rt(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2);Cd.setFromCamera(e,Ae);let t=xa.filter(s=>s.enabled&&s.obj.visible&&Ae.position.distanceTo(s.obj.getWorldPosition(ne()))<s.range),n=Cd.intersectObjects(t.map(s=>s.obj),!0)[0];if(n){let s=n.object;for(;s;){let r=t.find(o=>o.obj===s);if(r){r.fn();return}s=s.parent}}}function Xi(){if(Qe)return ne();let i=+!!(on.KeyD||on.ArrowRight)-!!(on.KeyA||on.ArrowLeft)+Ri[0],e=+!!(on.KeyS||on.ArrowDown)-!!(on.KeyW||on.ArrowUp)+Ri[1];return ne(i,0,e).clampLength(0,1).applyAxisAngle(ne(0,1,0),qe)}function ga(i,e=It){Ae.position.copy(i),Ae.rotation.set(e,qe,0,"YXZ")}function d1(i,e,t=7,n=46){L.addScaledVector(Xi(),i*t*(on.ShiftLeft?1.85:1)),L.x=_t(L.x,-n,n),L.z=_t(L.z,-n,n),L.y=e(L.x,L.z)+2.25,ga(L)}function zs(i,e,t=.012){K.fog=new us(e,t),xr=new oo(16774888,12101570,1.63),K.add(xr),Ht=new ao(16769198,2.22),Ht.position.set(42,53,-38),Ht.castShadow=!0,Dd(),Object.assign(Ht.shadow.camera,{left:-52,right:52,bottom:-52,top:52,near:.5,far:180}),Ht.shadow.normalBias=.04,Ht.shadow.bias=-24e-5,K.add(Ht),Zt=F(K,new Yi(610,48,32),new ti({side:zn,depthWrite:!1,uniforms:{high:{value:li(i)},low:{value:li(e)},time:{value:0},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
varying vec3 dir;uniform vec3 high,low;uniform float time,night;
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 v=normalize(dir);float a=max(0.,v.y);vec3 c=mix(low,high,pow(smoothstep(0.,.72,a),.58));
vec2 q=v.xz/(a+.08)*2.+time*.009;
float f=n(q)*.52+n(q*2.2)*.27+n(q*4.6)*.14+n(q*9.3)*.07;
c=mix(c,mix(low,vec3(1.,.96,.83),.64)*(1.-night*.85),smoothstep(.52,.73,f)*smoothstep(0.,.14,a)*.88);
float d=length(v-normalize(vec3(.48,.34,-1.)));
c+=vec3(1.,.62,.24)*(.055/(d+.036)+1.-smoothstep(.052,.055,d))*(1.-night);
vec2 uv=vec2(atan(v.z,v.x),asin(v.y))*290.;c+=step(.997,h(floor(uv)))*smoothstep(.46,.04,length(fract(uv)-.5))*night;
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),Zt.castShadow=!1,Zt.receiveShadow=!1}function xu(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a *= 1.-smoothstep(.06,.5,length(gl_PointCoord-.5));`)},i.depthWrite=!1,i}function ks(i=1200,e=16772523,t=.082){let n=new yn,s=[];for(let o=0;o<i;o++)s.push(_e(-44,44),_e(.4,22),_e(-44,44));n.setAttribute("position",new Qt(s,3));let r=new tr(n,xu(new Rs({size:t*1.32,color:e,transparent:!0,opacity:.83})));return K.add(r),r}function Pe(i,e,t,n=!0,s=new Nn({flatShading:!0})){let r=new Qr(e,s,t.length),o=new wn;return t.forEach(([a,c,l,h,u,f,p,g=0,x=0,m=0],d)=>{o.position.set(a,c,l),o.scale.set(h,u,f),o.rotation.set(g,x,m),o.updateMatrix(),r.setMatrixAt(d,o.matrix),r.setColorAt(d,li(p))}),r.castShadow=n,r.receiveShadow=!0,i.add(r),r}function Fd(i=6913432){let e=[];for(let t=0;t<130;t++){let n=_e(0,en),s=_e(78,165),r=_e(13,50);e.push([N(n)*s,-15,oe(n)*s,r,_e(23,70),r,i,_e(-.2,.2),n,_e(-.3,.3)])}Pe(K,xt,e,!1)}function yu(i,e,t=170,n=156){let s=new ni(t,t,n,n);s.rotateX(-xe/2);let r=s.attributes.position,o=[];for(let c=0;c<r.count;c++){let l=r.getX(c),h=r.getZ(c),u=i(l,h);r.setY(c,u),o.push(...li(e(l,h,u)).multiplyScalar(_e(.79,1.02)).toArray())}if(Cn&&n%2===0&&t!==2200){let c=[];for(let l=0;l<n;l+=2)for(let h=0;h<n;h+=2){let u=l*(n+1)+h,f=u+2*(n+1);c.push(u,f,u+2,f,f+2,u+2)}s.setIndex(c)}s.setAttribute("color",new Qt(o,3)),s.computeVertexNormals();let a=F(K,s,new Nn({flatShading:!0,vertexColors:!0}));return a.castShadow=!1,Cn&&t>170&&u1(a,n,t===2200?1:2),Ar(a,0,t/6,t/6,.12),a}function es(i,e,t){let n=[],s=[];for(let[r,o,a,c]of e){n.push([r,o+1.8*c,a,.32*c,4.5*c,.31*c,5519417,0,0,.05]);for(let l=0;l<9;l++){let h=l*2.4,u=l/9*2.5*c;s.push([r+u*oe(h),o+(5-l*.17)*c,a+u*N(h),c*_e(1,2),c*_e(.85,1.5),c*_e(1,1.9),t[l%t.length],0,h,.15])}}Pe(i,Ue,n),Pe(i,fe,s),ty(i,s)}function vu(i,e,t,n=27e3){let s=[],r=[];for(let a=0;a<n;a++){let c=_e(-40,40),l=_e(-36,39);if(!t(c,l))continue;let h=e(c,l),u=_e(.12,.61);s.push([c,h+u*.35,l,.041,u,.043,[10399300,8493372,15125351,6587701][a%4],.14,0,_e(-.45,.45)]),a%9==0&&r.push([c,h+u*.73,l,.091,.067,.091,[16772283,16225863,16763305,16777215][a%4]])}let o=new Oi;o.onBeforeCompile=a=>{a.uniforms.clock=Co,a.vertexShader=`uniform float clock;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);`)},_o(i,new ir(1,1,3,1,!0),s,o,48),_o(i,xt,r,new Oi,45)}var Co={value:0};function ya(i,e){let t=F(K,new ni(380,380),Gd(i),0,e,0);return t.rotation.x=-xe/2,t.castShadow=t.receiveShadow=!1,t}function Tn(i,e,t,n,s=16771733){let r=te(i,e,t,n);return F(r,new rr(1),s,0,0,0,.36,.85,.36,!0),Ye(r,0,0,0,1.07,s),Ye(r,0,0,0,.93,s).rotation.y=1.2,r}function p1(){zs(3440574,16767667,.013),Fd();let i=(b,S)=>.45*N(.18*b+.1*S)+.34*oe(.34*S)+.21*N(.55*b)+.023*ft(0,Xe(b)-10)**1.89+ft(0,S-12)*.38-2.4*Xt(-((b-7*N(S*.13))**2)/17),e=yu(i,()=>16777215),t=ya(2006186,-1.3),n=te(),s=te(),r=ks(),o=[];for(let b=0;b<230;b++){let S=_e(-44,44),E=_e(-39,35);Xe(S)<9||i(S,E)<.3||E>9&&Xe(S)<14||o.push([S,i(S,E),E,_e(.45,1.32)])}es(K,o.filter(b=>b[2]>12),[6914122,10068548,7635780]),es(n,o,[6586934,12364611,11188286,5406279]),vu(n,i,(b,S)=>i(b,S)>-.3);let a=[],c=[],l=[];for(let b=0;b<125;b++){let S=_e(-33,33),E=_e(-37,9),C=_e(1.4,3.6),w=_e(2,12);if(!(Xe(S)<9||Xe(S)>23&&E>0)){for(let M=1;M<w-1;M+=1.6)for(let T of[-1,1])l.push([S+T*C*.21,M,E+C*.5,.31,.78,.055,6504246]),l.push([S+T*C*.5,M,E,.055,.78,.44,5847353]);a.push([S,w*.5-1,E,C,w+2,C,16767908]),c.push([S,w,E,C+.27,.42,C+.27,11557688]),b%3==0&&F(s,yt,1475464,S,w+1.3,E,C*.68,2.8,C*.68)}}Pe(s,Nt,l),Ar(Pe(s,Nt,a),1,.66,1.7,.06),Pe(s,Nt,c);for(let b of[-1,1]){for(let S=0;S<7;S++){let E=-12-S*2;F(s,Ue,16769198,b*5,4,E,.68,12,.68),we(s,16757584,b*5,10,E,1.8,.55,2)}we(s,16769965,b*5,10.65,-18,2,1,15);for(let S=0;S<5;S++)we(s,15051893,b*10,1-S*.4,-13,5+S,3,7+S)}we(s,16764289,0,10.7,-12,13,1.45,2.1),F(s,new Yi(5.3,28,12,0,en,0,xe/2),1343107,0,11,-18),F(s,yt,16760918,0,17,-18,.48,5,.48);for(let b=0;b<6;b++)we(s,16766617,0,.32-b*.24,-15+b*.53,13+b*.35,2,8);let h=Ye(s,0,5.5,-12,3,16773546),u=["Dune sea","Sun dynasty","Wildwood","Inland sea"],f=[14063701,12362586,7838271,6327672],p=[10248524,2526402,1469320,2699370],g=[16764576,16769972,12446680,16756116],x=.33;L.set(0,0,34),It=-.156,Vn.hidden=!1,Vn.value=330;let m=I1(s,i),d=sy(s,t),y=J1(i,t,s,n,u),_=T1(i,t),v=N1(i,t,s);Zn=b=>{x=un(x,+Vn.value/1e3,1-Xt(-4*b));let S=x*3,E=Yt(2,Math.floor(S)),C=Dt(0,1,S-E),w=Math.round(S),M=Dt(.82,1.9,S),T=Dt(2.04,3,S),R=D=>li(D[E]).lerp(li(D[E+1]),C);e.material.color.copy(R(f)),Zt.material.uniforms.high.value.copy(R(p)),Zt.material.uniforms.low.value.copy(R(g)),K.fog.color.copy(R(g)),Ht.position.set(42*oe(x*3.6),20+35*N(x*xe),-35),t.position.y=-3.5+2.64*Dt(0,.89,S)+6*T,s.scale.y=.001+Dt(.05,.92,S)*(1-.81*Dt(1.06,2.12,S)),s.visible=S>.09,n.scale.y=.001+M,n.visible=M>.14,h.rotation.y=gt*.28,r.rotation.y=gt*.012,v.before(S),d1(b,(D,U)=>ft(i(D,U),t.position.y-.54),8,35),d(gt),m(dt),y(S,x),_(b,S),v.after()}}function m1(){zs(2565724,16758664,.004),Zt.material.uniforms.night.value=.54,ks(2300);let i=[],e=[],t=0,n=null,s=new Set([0]),r=ne(0,1,0),o=ne(0,0,-1),a=0,c=[[0,-12,20,12,8957788,"Home"],[-21,6,-29,11,16489829,"Ember"],[20,19,-50,16,5942168,"Jade"],[48,-10,6,10,11323125,"Frost"],[-42,32,19,9,14323917,"Rose"]];function l(g){if(g===t||n)return;let x=e[g],m=L.clone().sub(x.position).normalize(),d=x.position.clone().addScaledVector(m,c[g][3]+1.7),y=m.clone().cross(r);y.length()<.1&&(y=ne(1,0,0)),n={t:0,start:L.clone(),end:d,i:g,normal:m,side:y.normalize(),rot:Ae.quaternion.clone()},Ge(7,4)}c.forEach(([g,x,m,d,y,_],v)=>{let b=te(K,g,x,m);e.push(b),Ic(b,d,y);let S=[],E=[];for(let C=0;C<74;C++){let w=new mi().setFromUnitVectors(ne(0,1,0),ne(_e(-1,1),_e(-1,1),_e(-1,1)).normalize()),M=ne(0,1,0).applyQuaternion(w);if(M.y>.66)continue;let T=M.multiplyScalar(d),R=new Fn().setFromQuaternion(w);E.push([...T.toArray(),_e(.5,2),_e(1,5),_e(.65,2),C%3?y:4608104,R.x,R.y,R.z])}if(Pe(b,yt,E),Ye(b,0,0,0,d*1.35).rotation.x=1.3,v>0){let C=Ye(b,0,d+2,0,2.7);C.rotation.y=-.4}Mn(b,_,()=>l(v),d*.45,200)});for(let g=0;g<480;g++){let x=_e(0,en),m=_e(65,150);i.push([oe(x)*m,_e(-65,55),N(x)*m,_e(.1,2.1),_e(.25,4),_e(.23,2),7431818,x,x])}Pe(K,xt,i,!1),L.set(0,1.7,20),It=.18;let h=K1(e,c,l),u=E1(e,c,l);ys("Lifeboat",()=>"Choose Pilot skiff on each planet. Steer with WASD. Brake with Space to collect a crew below 5 m per second. Dock below 4. Each crew can tune one transmitter for you. Spend two cells at the green dock with Q to improve thrust. "+(j.fleet?.jobs.length||0)+" of 15 crews. Cells "+(j.fleet?.cells||0)+".");let f=B1(e),p=rt("Pilot skiff",()=>{!n&&!nn&&k1(t,c)});Zn=g=>{if(nn)return nn.update(g);if(f(t,n),p.hidden=!!n,n){let x=n;x.t=Yt(1,x.t+g*.49);let m=Dt(0,1,x.t);L.lerpVectors(x.start,x.end,m).addScaledVector(x.side,N(xe*m)*7).addScaledVector(r,N(xe*m)*8),Ae.position.copy(L),Ae.up.copy(r.clone().lerp(x.normal,m).normalize()),Ae.lookAt(e[x.i].position),Ae.quaternion.slerp(x.rot,1-Dt(0,.45,m));let d=ne(0,1,0).projectOnPlane(x.normal);d.length()<.1&&(d=ne(0,0,-1).projectOnPlane(x.normal));let y=new mi().setFromRotationMatrix(new jt().lookAt(ne(),d.normalize().addScaledVector(x.normal,-.13),x.normal));Ae.quaternion.slerp(y,Dt(.56,1,m)),Ae.fov=ma()+N(xe*m)*Yt(28,137-ma()),Ae.updateProjectionMatrix(),x.t>=1&&(t=x.i,r.copy(x.normal),o.copy(ne(0,1,0).projectOnPlane(r)),o.length()<.1&&o.copy(ne(0,0,-1).projectOnPlane(r)),o.normalize(),It=-.13,qe=a=0,s.add(t),n=null,Ke(s.size===5?"Five skies, one orbit":c[t][5]),s.size===5&&Ft("All five worlds visited. Walk around any horizon."))}else{o.applyAxisAngle(r,qe-a),a=qe;let x=o.clone().cross(r).normalize(),m=Xi().applyAxisAngle(ne(0,1,0),-qe);L.addScaledVector(x,m.x*g*7).addScaledVector(o,-m.z*g*7);let d=L.clone().sub(e[t].position).normalize();o.applyQuaternion(new mi().setFromUnitVectors(r,d)),r.copy(d),L.copy(e[t].position).addScaledVector(r,c[t][3]+1.7),Ae.position.copy(L),Ae.up.copy(r),Ae.lookAt(L.clone().addScaledVector(o,oe(It)).addScaledVector(r,N(It)))}bo.slice(0,5).forEach((x,m)=>x.enabled=m!==t&&!n),h(g,t,r,o,n),u(g,t,n)}}function Id(i,e){let t=te(e),n=14111265,s=16771006,r=2694192,o=[];if(i===0){F(t,fe,n,0,.69,0,.39,.43,.84),F(t,fe,n,0,1.09,-.67,.51,.47,.45),F(t,xt,s,0,.97,-1,.35,.23,.32),F(t,xt,r,0,.99,-1.24,.12);for(let c of[-1,1]){F(t,yt,n,c*.32,1.55,-.63,.19,.54,.18).rotation.z=-c*.24,F(t,xt,r,c*.235,1.16,-1,.06);for(let l of[-.43,.43])o.push(F(t,Ue,r,.22*c,.32,l,.094,.66,.12))}let a=te(t,0,.72,.57);F(a,fe,n,0,0,.46,.25,.27,.72),F(a,fe,s,0,0,.99,.18,.18,.31),a.rotation.x=-.31,o.push(a)}else if(i===1){F(t,fe,4534069,0,.1,0,.28,.31,.74),F(t,fe,s,0,.27,-.53,.29,.32,.29),F(t,yt,16491826,0,.21,-.89,.16,.37,.14).rotation.x=-xe/2;for(let a of[-1,1]){let c=te(t,a*.16,.13,0);o.push(c),F(c,fe,7751740,a*.94,0,0,1.2,.13,.45);for(let l=0;l<8;l++)F(c,xt,l>4?s:3418169,a*(.4+l*.24),0,.31,.235,.087,.65).rotation.y=a*.38}}else{F(t,fe,r,0,0,0,.18,.21,.38),F(t,fe,16772983,0,0,.29,.19,.2,.23,!0);for(let c of[-1,1])o.push(F(t,fe,11534335,c*.28,.08,0,.31,.045,.18,!0));let a=new Bi(16766529,5,4);t.add(a)}return t.tick=(a,c)=>{i?o.forEach((l,h)=>l.rotation.z=(h?1:-1)*.56*N(a*(i==1?5:34))):o.forEach((l,h)=>{h<4?l.rotation.x=c?.65*N(12*a+(h==1||h==2?xe:0)):0:l.rotation.y=.31*N(5*a)})},t}function g1(i,e){let t=te(i),n=[6325875,12245503,15041358,10644430][e];F(t,fe,n,0,-.43,0,2,.53,1.82);for(let r=0;r<22;r++){let o=_e(0,en),a=_e(.15,1.57),c=a*oe(o),l=a*N(o),h=_e(.17,.46);if(e==0&&(F(t,Ue,6897974,c,.14,l,.048,.46,.048),F(t,yt,2249794,c,h+.16,l,h,2*h,h)),e==1&&(F(t,yt,r%3?13168383:5740239,c,.46,l,h,4*h,h).rotation.z=c*.18),e==2&&(we(t,16763289,c,h,l,h,h*2,h),F(t,yt,11877175,c,2*h+.17,l,h,.48,h)),e==3){let u=F(t,fe,r%2?15569604:11764986,c,h,l,h);Ye(u,0,0,0,1.43).rotation.x=1.22}}let s=F(t,new Yi(2.12,32,18),new io({color:11067391,transparent:!0,opacity:.092,depthWrite:!1,shininess:35}),0,0,0);return s.castShadow=!1,Ye(t,0,0,0,2.11,16771757),Ye(t,0,-.41,0,2.11).rotation.x=xe*.5,t}function x1(){zs(1512501,5849448,.014),Zt.material.uniforms.night.value=1;let i=ks(2400),e=[],t=[],n=[],s=null,r=0,o=0,a=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],c=[2102835,3896422,9025504,12279351,4535907],l=[11233163,16769184,16312306,16763012,14912701];for(let d=0;d<5;d++){let y=te();e.push(y),y.visible=!d,Ar(F(y,Ue,new Nn({color:c[d],roughness:.56,metalness:.24}),0,-1,0,20,1.9,20),1,4,4,.046);for(let _=0;_<5;_++)_r(y,3.92+_*2.84,.02,.032,9919801);for(let _=0;_<33;_++){let v=_*en/33,b=N(v)*17,S=oe(v)*17,E=_e(5,18);d===1?(F(y,Ue,4338745,b,E*.33,S,.6,E,.6),F(y,fe,4286530,b,E*.84,S,2.4,1.5,2.4)):d===2?F(y,yt,12315647,b,2,S,2.7,E,2.7):d!==3&&(F(y,Ue,2696256,b,E*.25,S,.45,E,.45),F(y,fe,16767895,b,E*.75,S,.53,.53,.53,!0))}if(d==4)for(let _=0;_<6;_++)Ye(y,0,3,-8,2+_*.63).rotation.x=.4*_;else for(let _ of[-1,1]){let v=d===0?_<0?1:2:d===1?_<0?2:3:d===2?_<0?3:1:_<0?1:4,b=g1(y,v-1);b.position.set(_*3,3,-4),F(y,Ue,3681868,_*3,.55,-4,1.25,1.1,1.25),Ye(y,_*3,1.14,-4,1.2).rotation.x=xe/2,t.push({a:b,from:d,to:v})}}let h=L1(e),u=$1(e,a);function f(d){if(!(s||!u.allowed(d))){if(n.length>=7){Ke("Return one level to make room");return}u.enter(d.to),s={q:d,t:0,from:Ae.position.clone()},Ge(16)}}for(let d of t)d.tag=Mn(d.a,d.to==5?"Take star":a[d.to],()=>f(d),-1.24);function p(){s||!n.length||(r=n.pop(),L.set(0,2.65,6.2),Ai=1,qe=0,It=0,Ge(7),r===0&&o&&Ke("A new sun for the observatory"))}let g=Tn(e[0],0,4,-6);Hn("Return",p);let x=w1(e),m=rt("Play",()=>{let d=t.find(y=>y.from===r&&y.to===u.next());d&&f(d)});L.set(0,2.65,6.2),Zn=d=>{if(nn){nn.update(d);return}Zt.material.uniforms.high.value.set(c[r]),Zt.material.uniforms.low.value.set(l[r]),K.fog.color.set(l[r]),Zt.material.uniforms.night.value=r===0||r===4?.95:.1,e.forEach((_,v)=>_.visible=v===r),i.rotation.y=gt*.03,g.visible=!!o,g.rotation.y=gt;for(let _ of t)_.tag.enabled=_.from===r&&!s&&!(_.to===5&&o),_.a.visible=_.tag.enabled||_===s?.q,_.a.position.y=3+.14*N(gt),_.a.rotation.y=.48*N(gt*.45),_.a.rotation.z=.06*oe(gt*.52);mn.hidden=n.length===0||!!s,mn.textContent="\u2191 Return to "+a[n.at(-1)],o=u.tick(d,r,n,s);let y=t.find(_=>_.from===r&&_.to===u.next());if(m.hidden=!!s||!y,y&&(m.textContent="Enter "+a[y.to]),h(dt),x(d,r,s))for(let _ of bo)_.enabled=!1;if(!s){L.addScaledVector(Xi(),d*(on.ShiftLeft?8:5));let _=Math.hypot(L.x,L.z);_>14&&(L.x*=14/_,L.z*=14/_),ga(L)}if(s){let _=s;_.t+=d*.86,Ae.position.lerpVectors(_.from,_.q.a.position,Dt(0,1,_.t)),Ae.lookAt(_.q.a.position),_.t>.76&&(Ai=_t((_.t-.76)*5)),_.t>=1&&(n.push(r),r=_.q.to,L.set(0,2.65,6.2),s=null,qe=It=0,Ai=1,Ge(24),u.arrived(r))}}}function y1(){let i=Yt(_c.length-1,j.step||0),e=_c[i],t=e.length-2,n=[2,4,5].includes(i),s=[20,19,18,16,15,14][i];kn=()=>(!j.promises?.[i]&&j.step!==6?"<p>Talk to Ivo before recording an echo. He can hold the first seal or lend you five seconds on every loop in that room.</p>":"")+"<p>Click a seal to walk there. Rewind while standing on it. A replay holds the last position you recorded. In a numbered room, record the seals in order. Your body must be free to exit.</p><p>Open a gate to start a spirit rescue. Collect three pink lights before time runs out. You have saved "+(j.rescued?.length||0)+" of 6 spirits.</p>"+Ci("Six chambers",_c.map((O,X)=>O[0]+(X<(j.step||0)?". "+O[1]:"")+(j.promises?.[X]==="lead"?" Ivo holds the first seal.":j.promises?.[X]==="lend"?" Ivo lends you five seconds each loop.":"")),O=>O<(j.step||0)),zs(529475,15567207,.018),Zt.material.uniforms.night.value=.89,Fd(5784421);let r=ks(1900);ya(3947623,-.32);let o=5523033,a=[];for(let O=-7;O<=7;O++)for(let X=-9;X<=8;X++)a.push([O*2,-.46,X*2,1.97,.9,1.97,X%2?5589080:5852512]);Pe(K,Nt,a);for(let O of[-1,1]){we(K,3417913,O*8,3,-7,12,6,1.2);for(let X=-5;X<=5;X++){let ie=_e(3,11);if(F(K,Ue,o,O*14,ie*.5,3*X,.68,ie,.68),F(K,Ue,16761972,O*14,ie-.33,3*X,.73,.13,.73,!0),X<0){let ce=Ye(K,O*8,3,-6.34,2.4+.24*X);ce.rotation.z=X*.2}}}for(let O of[-12,-4,-2.25,2.25,4,12])we(K,5785178,O,3,-6.21,.32,6.5,.32),we(K,16768398,O,3,-6,.044,5.8,.035,!0);for(let O=0;O<4;O++)Ye(K,0,4,-8-O*.18,5+O*.73);for(let O=0;O<2;O++)for(let X=0;X<20;X++){let ie=(O?1:-1)*(X%2?.78:1.1);we(K,16575686,ie,.019,12-X*.94,.09,.015,.09,!0).rotation.y=.76}let c=we(K,9462589,0,3,-7,4,6,.7);Ye(c,0,0,.52,.35).scale.set(1,2/3,1);let l=e.slice(2).map(([O,X])=>ne(O,0,X)),h=l.map((O,X)=>{let ie=te(K,O.x,0,O.z);F(ie,Ue,11833429,0,.09,0,2,.17,2);let ce=Ye(ie,0,.2,0,1.91);ce.rotation.x=xe/2;let le=Tn(ie,0,1.3,0);return le.scale.setScalar(.55),{a:ie,b:ce,c:le,label:Mn(ie,"Seal "+(X+1),()=>{d=O.clone()},2.5)}}),u=Tn(K,0,2,-13),f=Ye(K,0,2.2,-14,3),p=Mn(u,"Sanctum",()=>{v=!0,d=ne(0,0,-13)},1.7),g=[],x=[],m=0,d=null,y=j.step===6,_=!1,v=!1,b=Array.from({length:t},(O,X)=>{let ie=te();for(let ce=0;ce<10;ce++)F(ie,xt,7982586,0,0,0,.098,.098,.098,!0);return ie}),S=Ye(K,0,4,-6,2.9);S.material=new Lt({color:16767649});let E=rt("Next seal",()=>{let O=l.findIndex((X,ie)=>!g.some(ce=>ce.site===ie));O>=0?d=l[O].clone():_&&(v=!0,d=ne(0,0,-13))}),C=rt("Undo echo",()=>{if(g.length<=B.first)return;let O=g.pop();O&&(K.remove(O.a),g.forEach(X=>X.index=0),R())}),w=i>0?Array.from({length:i%3+1},(O,X)=>{let ie=te(K,0,.4,7-X*3.25),ce=we(ie,16741442,0,0,0,5,.13,.16,!0);return F(ie,xt,16769674,0,0,0,.29,.29,.29,!0),ie}):[];Zt.material.uniforms.high.value.set([529475,2507344,6366269,1591356,4528449,10503746][i]);function M(O=!1){let X=te(),ie=new Lt({color:8190719,transparent:!0,opacity:.7});O&&ie.color.set(16758106);let ce=bn(O);return X.add(ce),ce.traverse(le=>{le.isMesh&&(le.material=ie)}),X.pose=(le,pe)=>{ce.tick(le,pe),O&&ce.wave(le,!pe)},Ye(X,0,2.62,0,.37,O?16761991:9894655).rotation.x=xe/2,X}let T=wy(i,O=>{v=!1,d=O});function R(){T.reset(),v=!1,m=0,x=[],g.forEach(O=>O.index=0),L.set(0,1.85,13),qe=0,It=-.13,d=null}function D(){if(B.talking)return;if(y){j.step>=6&&(j.step=0,delete j.promises,bt()),Ii(4);return}if(m<.1)return;if(x.every(X=>X.p.distanceToSquared(L)<.02)){g.forEach(X=>X.index=0),R();return}let O=l.findIndex(X=>Math.hypot(L.x-X.x,L.z-X.z)<2);if(O<0){Ke("Stand on a seal to leave an echo"),g.forEach(X=>X.index=0),R();return}if(g.length===t){Ke("Walk to the gate.");return}if(n&&O!==g.length){Ke("Record seal "+(g.length+1)+" first"),g.forEach(X=>X.index=0),R();return}if(g.some(X=>X.site===O)){Ke("That seal already has an echo.");return}g.push({a:M(),trail:x,site:O}),g.forEach(X=>X.index=0),R(),Ai=.8,Ke("Echo "+g.length+" awakens")}R();let U=v1(i),B=_1(i,l,g,M,R);Hn("Rewind",D),y&&(T.tick(!1,!0),ga(L),Ft("Your brother is free."),tn("6 of 6"),mn.textContent="Play again",E.hidden=C.hidden=!0,c.position.y=10),Zn=O=>{if(r.rotation.y=gt*.018,u.rotation.y=gt,f.rotation.z=gt,y){B.tick(dt,!0);return}if(U(dt),B.tick(dt,y),B.talking){mn.hidden=!0,E.hidden=C.hidden=!0;return}mn.hidden=E.hidden=!1,m+=O;let X=Xi();X.length()&&(d=null,v=!1),v&&(d=ne(0,0,L.z>.4?0:-13)),S.rotation.z=gt*.2,w.forEach((pe,Ne)=>{pe.position.x=N(m*(1.4+i*.11)+Ne*2)*10,pe.rotation.y=.36*oe(m*3)}),_?w.forEach(pe=>pe.visible=!1):w.forEach(pe=>pe.visible=!0),b.forEach((pe,Ne)=>{pe.visible=Ne<g.length,pe.visible&&pe.children.forEach((Fe,H)=>{Fe.position.copy(g[Ne].trail[Math.floor(H*g[Ne].trail.length/10)].p),Fe.position.y=.3})}),d&&(X.copy(d).sub(L),X.y=0,X.length()<.15?(d=null,X.set(0,0,0)):X.normalize());let ie=L.clone();if(L.addScaledVector(X,O*6.7),L.x=_t(L.x,-13,13),L.z=_t(L.z,-17,15),Xe(L.z+7)<1.02&&(!_||Xe(L.x)>1.75)&&(L.z=ie.z,Xe(L.z+7)<1.02&&(L.x=ie.x)),!_&&!l.some(pe=>Math.hypot(pe.x-L.x,pe.z-L.z)<1.8)&&w.some(pe=>Xe(pe.position.x-L.x)<2.45&&Xe(L.z-pe.position.z)<.32)){g.forEach(pe=>pe.index=0),R(),Ke("The beam caught you. Your echoes remain."),Ai=.43;return}x.push({t:m,p:L.clone()}),g.forEach(pe=>{let Ne=pe.index||0;for(;Ne+1<pe.trail.length&&pe.trail[Ne+1].t<m;)Ne++;pe.index=Ne;let Fe=pe.trail[Ne],H=pe.trail[Ne+1]||Fe,Q=H.p.clone().sub(Fe.p);Q.lengthSq()>1e-5&&(pe.a.rotation.y=Math.atan2(-Q.x,-Q.z)),pe.a.pose(m,Q.lengthSq()>1e-5),pe.a.position.lerpVectors(Fe.p,H.p,_t((m-Fe.t)/ft(1e-4,H.t-Fe.t))),pe.a.visible=m>.21||pe.brother,pe.a.position.y=.12*N(4*gt)});let ce=0;h.forEach(({a:pe,b:Ne,c:Fe,label:H},Q)=>{let be=[L,...g.map(Ie=>Ie.a.position)].some(Ie=>Math.hypot(Ie.x-pe.position.x,Ie.z-pe.position.z)<2);be&&ce++,Fe.rotation.y=gt,Fe.visible=!be,Ne.material=be?z:q,H.el.textContent=be?"Held":"Seal "+(Q+1)}),ce===t&&!_&&Ge(24),_=ce===t&&g.length===t,p.enabled=_,c.position.y=un(c.position.y,_?9.5:3,1-Xt(-6*O));let le=l.findIndex(pe=>Math.hypot(L.x-pe.x,L.z-pe.z)<2);ga(L),tn(ft(0,s+B.bonus-m).toFixed(1)+" s    "+ce+" of "+t+" seals    "+g.length+(g.length===1?" echo":" echoes")),Kt("Chamber "+(i+1)+" of 6    "+e[0]),E.textContent=g.length===t?"Enter gate":"Next seal",C.hidden=g.length<=B.first,Ft(_?"Enter the sanctum.":g.length===t?"Wait for the echoes to arrive.":le>=0?"Rewind to leave an echo.":(n?"Record seal "+(g.length+1)+" next. ":"Stand on a seal and rewind. ")+(i?"Dodge the sweeping beams.":"")),T.tick(_,y),L.z<-11&&Xe(L.x)<3&&(T.tick(!1,!0),y=!0,j.step=i+1,bt(),Vt(e[0],i===5&&j.rescued?.length===6?"Seven shadows stretch across the pier. Your brother steps aboard last. No one is left behind.":B.finalLine(e[1]),u.position.clone(),5),Ft(i===5?"Your brother is free.":"Beyond the door, another bell."),tn(g.length+" echoes"),E.hidden=C.hidden=!0,mn.textContent=i===5?"Play again":"Next chamber"),m>=s+B.bonus&&!y&&(g.forEach(pe=>pe.index=0),R(),Ke("The bell turns back time."))};let z=new Lt({color:7471091}),q=new Lt({color:16768392})}var Pd=[["Ivo","I know that look. You\u2019re about to run back for me. Let me help this time."],["The crossing","The keeper takes a second each time we cross. I kept a few in my sleeve."],["The orchard","Do you remember the pear tree? You used to climb first and tell me where to put my feet."],["Low tide","I can hear the sea through these boards. Our boat must still be out there."],["The choir","Those voices belong to the people we left behind. We still have time to turn back."],["One more morning","This is the door I held for you. I want to know what it feels like to walk through it."]];function v1(i){let n=[],s=[3417147,1655896,4282433,2314342,4793673,8475214],r=[],o=[];for(let a=-8;a<=8;a++)for(let c of[-1,1])r.push([c*13.2,.018,a*1.8,1.28,.034,1.65,s[i]]),o.push([c*12.4,.034,a*1.8,.045,.03,1.78,i%2?9172716:16761971]);if(i===0){let a=te(K,0,11,-7);F(a,new Ti(1.1,2.3,3.1,32),12875826,0,-1.5,0),Ye(a,0,-3,0,2.34,16761971).rotation.x=xe/2,F(a,fe,16761971,0,-3.3,0,.48,.8,.48,!0),n.push(c=>a.rotation.z=.22*N(c*1.7));for(let c of[-1,1])for(let l=0;l<5;l++){let h=te(K,c*(5+l*2),7+l%3,4-l*2);F(h,Ue,10307120,0,0,0,.41,1.3,.41),F(h,fe,16758614,0,.03,0,.52,.57,.52,!0),n.push(u=>h.position.y=6+l%3+.53*N(u+l))}}else if(i===1)for(let a=-11;a<16;a+=5){let c=Ye(K,0,0,a,15,9172716);c.scale.y=.81;for(let l of[-1,1])for(let h=0;h<8;h++){let u=(h+.5)*xe/16;r.push([l*15*oe(u),12.4*N(u),a,1.4,3.1,1.2,3499139,0,0,u*l])}}else if(i===2){let a=[];for(let l of[-1,1])for(let h=0;h<8;h++)a.push([l*(15+h%2*3),0,13-h*3.7,1.4+h%3*.35]);es(K,a,[14106659,16751429,12000822]);let c=Pe(K,xt,St(440,()=>[_e(-14,14),_e(0,10),_e(-8,15),.09,.03,.16,16755275,_e(0,3),_e(0,6)]),!1,new Lt);n.push(l=>{c.rotation.y=l*.048,c.position.y=N(l*.5)*1.4})}else if(i===3){for(let a=0;a<18;a++){let c=te(K,(a%2?1:-1)*(16+a%3*3),0,14-a*1.65);F(c,xt,7482919,0,0,0,1.4,.74,3.6),F(c,Ue,3680054,0,2,0,.082,5,.082),F(c,yt,a%3?16502448:13521718,0,2.8,.8,.09,3.8,1.18),n.push(l=>{c.position.y=N(l+a)*.48,c.rotation.z=.17*N(l+a)})}for(let a=0;a<28;a++)r.push([0,.022,14-a,24,.03,.96,a%2?3496053:4022394])}else if(i===4)for(let a of[-1,1])for(let c=0;c<26;c++){let l=a*(3+c*.52),h=7+N(c*.53)*3+c*.29,u=te(K,l,h*.5,-8.8);F(u,Ue,12285777,0,0,0,.23,h,.23),F(u,Ue,16761971,0,h*.5,0,.25,.24,.25,!0),n.push(f=>u.position.y=h*.5+.9*N(3*f+c*.5))}else{let a=F(K,fe,16762233,0,14,-56,10,10,10,!0);n.push(c=>a.position.y=14+N(c*.16)*2);for(let c=0;c<14;c++){let l=Ye(K,0,0,-18-c*2,10+c*.35,16761971);l.scale.y=1.5}for(let c of[-1,1])for(let l=0;l<60;l++)o.push([c*(3+_e(0,11)),_e(7,15),_e(-14,15),.08,.45,.08,16761971])}return Pe(K,Nt,r),Pe(K,Nt,o,!1,new Lt),a=>n.forEach(c=>c(a))}function _1(i,e,t,n,s){let r=bn(!0);K.add(r),r.position.set(3.6,.06,6),r.rotation.y=xe;let o=Mn(r,"Talk to Ivo",x,2.8,30),a=j.promises||{},c=!1,l=a[i]||"",h=0,u=rt("Ivo takes the first seal",()=>d("lead")),f=rt("Borrow five seconds",()=>d("lend")),p=rt("Decide later",()=>{c=!1,g()});function g(){document.body.classList.toggle("conversation",c),$("h1").textContent=c?"Ivo":"Afterlife",$("#chapter").textContent=c?_c[i][0]:So[4][0],u.hidden=f.hidden=p.hidden=!c,c&&(Ft(Pd[i][1]),Kt(i>0&&a[i-1]==="lead"?"Ivo remembers leading you through the last gate.":"Ivo is waiting for your answer."),tn("Choose what Ivo does"))}function x(){!o.enabled||Qe||(c=!0,h=dt,Li(),g())}function m(){if(t.length)return;let y=e[0],_=[];for(let v=0;v<=60;v++){let b=v/60;_.push({t:b*2.7,p:ne(3.6,1.85,6).lerp(ne(y.x,1.85,y.z),b)})}t.push({a:n(!0),trail:_,site:0,brother:!0}),s()}function d(y){c&&(l=y,a[i]=y,j.promises=a,bt(),c=!1,o.enabled=!1,g(),ga(L),y==="lead"?m():s(),Vt(Pd[i][0],y==="lead"?"Follow my footsteps. I\u2019ll keep the first seal lit.":"Take five of my seconds. Spend them on someone who needs them.",r.position.clone().add(ne(0,1.3,0)),4,3))}return g(),l==="lead"&&m(),{get talking(){return c},get bonus(){return l==="lend"?5:0},get first(){return l==="lead"?1:0},tick(y,_){if(c){let v=Dt(0,.58,y-h),b=r.position.clone().add(ne(0,1.6,0));Ae.position.copy(L).lerp(b.clone().add(ne(-1.35,.28,3.15)),v),Ae.lookAt(b)}o.enabled=!_&&!l&&!c&&!t.length,r.visible=o.enabled||c||!_&&l==="lend",r.visible&&(r.tick(y,!1),r.rotation.y=Math.atan2(r.position.x-L.x,r.position.z-L.z),r.wave?.(y,o.enabled||c))},finalLine(y){let _=Object.values(a).filter(v=>v==="lead").length;return i===5&&Object.keys(a).length>=5?_>=3?"Ivo steps onto the boat first. He turns and holds out his hand. This time we leave together.":"The bell falls silent. Ivo gives me one last second. We spend it watching the sun rise.":l==="lead"?"Ivo kept his promise. "+y:l==="lend"?"The keeper crosses five seconds off his ledger. "+y:y}}}var Qi=!1,Mo=()=>st===4&&!Et&&!hn&&!Qi;$("#shore").onclick=()=>{Qi=!Qi,Ii(4)};var b1=["My brother held the gate. I ran for the boat.","I jumped overboard when I heard him calling.","The drowned gave me their wings. Now I can go back."],vr=[[0,0,64,13,"The ferry landing"],[-48,-105,47,22,"The windmill"],[106,-68,62,34,"Cinder village"],[-138,36,58,16,"The lavender grove"],[76,143,64,26,"The observatory"],[0,-236,51,28,"The gate"],[-166,-187,46,47,"West crag"],[182,32,40,14,"The shallows"]];function Vi(i,e){let t=-4;for(let[n,s,r,o]of vr){let a=(i-n)/r,c=(e-s)/r,l=a*a+c*c;l<1.4&&(t=ft(t,o*(1-Dt(.04,1.18,l))-4))}return t+(.48*N(i*.24+e*.09)+.34*oe(e*.38)+1.2*N(i*.1)*oe(e*.13))*Dt(0,10,Math.hypot(i,e))}function M1(i){zs(1589108,16762005,.0046);let e=yu(Vi,(m,d,y)=>y<1.5?15978132:y>36?13422294:y>24?7959155:m<-80?9594760:d<-175?4814455:9674825,650,352);e.material.flatShading=!1;let t=F(K,new ni(1480,1480).rotateX(-xe/2),Gd(552579));t.castShadow=t.receiveShadow=!1;let n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[];for(let m=0;m<240;m++){let d=m*2.4,y=_e(313,474),_=_e(40,174);u.push([y*N(d),-14,y*oe(d),_e(30,89),_*(.6+.4*N(5*d))*(.26+.74*Dt(.04,.5,Xe(N(d)))),_e(34,82),3950950,.08,d,_e(-.26,.26)])}for(let[m,d,y,_]of vr)for(let v=0;v<490;v++){let b=_e(0,en),S=y*mu(_e(.05,1.16)),E=m+S*N(b),C=d+S*oe(b),w=Vi(E,C),M=_e(.25,2.5);if(w<2)s.push([E,w-.64,C,M,M*.72,M*.89,5525862,b,v,.16]);else if(v%4===0&&Xe(E)>7){let T=_e(.65,1.6);if(m===-138&&v%16===0)h.push([E,w,C,T]);else{c.push([E,w+T,C,.2*T,4*T,.2*T,4796472]);for(let R=0;R<21;R++){let D=R*2.4,U=T*(1.25-R*.043);n.push([E+U*.72*oe(D),w+(1.8+R*.18)*T,C+U*.72*N(D),U*.54,T*.63,U*.86,[2050373,2973782,4421993][R%3],.54,-D+xe/2,.12])}for(let R=0;R<4;R++)a.push([E,w+(2.1+R)*T,C,(1.7-.29*R)*T,3*T,(1.7-.29*R)*T,[1326915,2512470,3699301,6456919][R]])}}else if(w>2)for(let T=0;T<7;T++)l.push([E+_e(-.8,.8),w+_e(.01,.26),C+_e(-.8,.8),.13,.17,.12,v%3?16760675:16774349])}vu(K,Vi,(m,d)=>Vi(m,d)>1,19e3),es(K,h,[15234958,15115463,10970784]);for(let m=0;m<12;m++){let d=25,y=-29-m*16,_=32+m*.68;if(!(m===5||m===8)&&(i.push({x:d,z:y,w:2.5,d:2,top:_+.75}),r.push([d,_/2-3,y,5,_+6,4,5589080],[d,_,y,6,1.5,6,11565651]),![4,7,11].includes(m))){i.push({x:d,z:y-8,w:2.5,d:8.05,top:_+1.6,low:_-.2});for(let v=0;v<18;v++){let b=xe*(v+.5)/18;r.push([d,_-9+8*N(b),y-8+8*oe(b),4.6,2.1,1.48,v%3?9857105:15121026,-b+xe/2])}r.push([d,_+1,y-8,5,1.2,16.1,4734033]),o.push([d-2.52,_+1,y-8,.12,.16,16,16761959])}}for(let m=0;m<24;m++){let d=m*2.4,y=_e(12,41),_=106+N(d)*y,v=-68+oe(d)*y,b=Vi(_,v),S=_e(4,10);i.push({x:_,z:v,w:2.5,d:2.5,top:b+S+.35}),r.push([_,b+S/2-3,v,5,S+6,5,11950915],[_,b+S,v,6,.65,6,4467269]),a.push([_,b+S+2,v,4,4,4,5321809]);for(let E=0;E<3;E++)for(let C of[-1,1])o.push([_+C*1.22,b+S-1.5-E*2,v+2.52,.68,1.1,.09,16763749])}let f=te(K,-55,Vi(-55,-105),-105);F(f,new Ti(2.3,4,16,18),15520940,0,6,0),F(f,yt,10371138,0,16,0,3.7,5,3.7);let p=te(f,0,12,3.5);for(let m=0;m<4;m++){let d=te(p);d.rotation.z=m*xe/2,we(d,4667202,0,5,0,.27,10,.3),we(d,16768430,1,6,0,1.8,7,.1);for(let y=3;y<10;y++)we(d,8538417,1,y,.1,2,.11,.1)}let g=te(K,84,Vi(84,143)+9,143);for(let m=0;m<7;m++)Ye(g,0,0,0,8+m*.2,16759651).rotation.y=m*.46;for(let m of[-1,1])for(let d=0;d<5;d++){let y=m*(13+d*4),_=60-d*9;r.push([y,_/2,-242,4,_,9,2699848]),a.push([y,_+5,-242,3,12,4,14460774])}let x=te(K,0,56,-246);F(x,fe,1445671,0,0,0,19,19,3,!0);for(let m=0;m<5;m++)Ye(x,0,0,0,19+m*.8,16759656).rotation.x=.06*m;for(let m=0;m<70;m++){let d=m*en/70;we(x,16766360,25*N(d),25*oe(d),0,.14,m%5?2:7,.2,!0).rotation.z=-d}if(Pe(K,new Ti(.13,1,2,7),u,!1),_o(K,xt,n,new Nn({flatShading:!0}),120),Cn||Pe(K,xt,s,!1),Ar(Pe(K,Nt,r),1,1.5,2,.065),Cn){let m=c.map(([d,y,_,v])=>{let b=v*5;return[d,y+2.6*b,_,1.85*b,6*b,1.85*b,2512470]});Pe(K,yt,m)}else Pe(K,yt,a);return Pe(K,Ue,c),_o(K,xt,l,new Nn({flatShading:!0}),75),Pe(K,Nt,o,!1,new Lt),m=>{p.rotation.z=m*.47,g.rotation.y=m*.34,x.rotation.z=m*.06}}function S1(){let i=[],e=M1(i),t=bn(),n=bn(!0),s=ne(),r=le=>{let[pe,Ne]=vr[le];return ne(pe,Vi(pe,Ne),Ne)},o=r(5);n.position.copy(o),n.rotation.y=xe;let a=j.rescues??=[],c=new Set(j.caught||[]),l=!1,h=0,u=null,f=!1,p=c.size;L.copy(r(0)),It=-.065,$("#chapter").textContent="The drowned coast";let g=new no([[-10,15,-13],[-68,37,-96],[-153,68,-184],[0,75,-224],[92,58,-80],[164,45,32],[70,51,141],[-125,36,48]].map(le=>ne(...le)),!0),x=Sc(K,Ao[4].colors,!0);x.scale.setScalar(3.2);let m=!1,d=0,y=!1;function _(){Qe||f||m||L.distanceTo(x.position)>46||(m=!0,l=!1,y=!1,s.set(0,0,0),Ge(26),Ke("Space to jump off and fly"))}let v=Mn(x,"Ride the sky ray",_,2.9,52),b=[-1,1].map(le=>{let pe=te(t,0,1.48,0);for(let Ne=0;Ne<16;Ne++){let Fe=Ne/15,H=F(pe,fe,Ne%3?16771770:8452095,le*(.32+Fe*3.1),.8*N(Fe*2.55),.5+.3*Fe,.163,.105,1.36-.74*Fe,!0);H.rotation.y=le*(.08+.56*Fe)}return pe}),S=[["Neri","The wind tore my letters out of my hands. Will you catch them?","One envelope has your name on it. Ivo paid for two tickets."],["Sol","The fire took our roofs. I can still hear the swifts under the tiles.","Three small hearts beat inside your coat. Ivo opened the cages before the fire."],["Ona","I planted a tree for each of my daughters. Follow the blooms to find them.","They\u2019re taller than I am now. Tell Ivo I kept his scarf."],["Tavi","My constellations drifted out to sea. Bring me the brightest three.","I watched your brother turn the ferry around. He was looking for you."]],E=S.map(([le,pe,Ne],Fe)=>{let H=r(Fe+1),Q=bn();Q.position.copy(H);let be=te(K,H.x,H.y+4,H.z);F(be,fe,16762726,0,0,0,.64,1,.64,!0),Ye(be,0,0,0,1.55,16766327);let Ie=Array.from({length:3},(Me,ht)=>{let k=te();k.name="voice";let ut=[16772012,10354175,16746685,16768084][Fe];F(k,fe,ut,0,0,0,.43,.43,.43,!0);for(let Te of[-1,1])F(k,fe,ut,Te*.72,0,0,.87,.09,.37,!0);return k}),de=Mn(Q,"Hear "+le,()=>{Qe||L.distanceTo(H)>17||(y=!1,u=Fe,p=0,c.clear(),j.caught=[],j.focus=Fe,bt(),Vt(le,pe,H.clone().add(ne(0,1.7,0)),5,4))},3,24);return{origin:H,host:Q,lamp:be,motes:Ie,mark:de,name:le,finish:Ne}});Number.isInteger(j.focus)&&!a.includes(j.focus)&&(u=j.focus);let C=Mn(n,"Talk to Ivo",()=>{Qe||L.distanceTo(o)>18||(f=!0,Vt("Ivo",a.length===4?"Every light is back. We can leave the gate open for whoever comes next.":"I stayed so the others could cross. Will you stay with me, or take me home?",o.clone().add(ne(0,1.5,0)),5,4))},3,26);function w(le){f&&(f=!1,j.fate=le,bt(),Vt("The last ferry",j.passages?.length===3?le==="stay"?j.passages.includes(0)?"Ada, Sol and Kit marked a new route between the lamps. Ivo and I take the first watch.":"All three travelers sailed. Ivo and I keep the lamps burning in the empty harbor.":j.passages.includes(1)?"Our friends kept two seats on the ferry. Ivo falls asleep before the shore disappears.":"Three households wave us off. For once Ivo lets the islanders tend the lighthouse.":le==="stay"?"We light two lanterns on the pier. In the dark, a third answers.":a.length===4?"The ferry is full of familiar voices. For the first time in years, my brother sleeps.":"Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",n.position.clone(),7,10))}let M=rt("Keep the lighthouse",()=>w("stay")),T=rt("Sail together",()=>w("sail")),R=rt("Keep exploring",()=>f=!1),D=o;function U(){y=u!==null,!m&&B()}function B(){let le=D.clone().sub(L);qe=Math.atan2(-le.x,-le.z),It=_t(Math.atan2(le.y,Math.hypot(le.x,le.z))-.065,-.7,.55)}let z=rt("Face call",U);xs=le=>{le==="KeyF"&&U()};function q(){m&&(m=!1,L.y+=3,s.set(0,0,0)),l=!l,s.y=l?9:-5,Ge(l?24:12)}kn=()=>"<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>"+S.map(([le,,pe],Ne)=>"<h3>"+vr[Ne+1][4]+"</h3><p>"+le+". "+(a.includes(Ne)?pe:"Listen for a call near the lantern.")+"</p>").join("")+(j.fate?"<p>"+(j.fate==="stay"?"You keep the lighthouse with Ivo.":"Ivo sails with you.")+"</p>":"");let O=Array.from({length:36},()=>F(K,xt,16768929,0,0,0,.08,.08,.08,!0)),X=ne(),ie=C1(),ce=O1(r);Zn=le=>{let pe=dt;if(e(pe),ie(le,m||f)){ce(le,!0),z.hidden=!0,v.enabled=!1,C.enabled=!1,M.hidden=R.hidden=T.hidden=!0;for(let ae of E)ae.mark.enabled=!1;l=!1,y=!1,s.set(0,0,0),t.position.copy(L).add(ne(0,0,-2).applyAxisAngle(ne(0,1,0),qe)),t.rotation.set(0,qe,0),t.tick(pe,!1);for(let ae of[...b,...O])ae.visible=!1;return}for(let ae of b)ae.visible=!0;(m||d>0||L.lengthSq()>245)&&(d=(d+le/82)%1),x.position.copy(g.getPointAt(d));let Ne=g.getTangentAt(d);x.rotation.y=Math.atan2(-Ne.x,-Ne.z),x.flap(pe*.55,!1,.2),x.rotation.z=.08*N(pe*.7),v.enabled=!m&&!f&&L.distanceTo(x.position)<46,y&&u!==null&&!An&&Xe(Gi)+Xe(Wi)<.005?B():(An||Xe(Gi)+Xe(Wi)>.005)&&(y=!1),m&&(qe=x.rotation.y,It=-.24);let Fe=m?ne():Xi(),H=Fe.lengthSq()>.01,Q=on.ShiftLeft||on.ShiftRight;f&&H&&(f=!1);let be=(ae,ue)=>ft(.08,Vi(ae,ue)),Ie=l?Q?41:23:be(L.x,L.z)<.2?16:Q?12:7;X.set(-N(qe),0,-oe(qe));let de=l?Fe.dot(X)*N(It+.065)*Ie:0;s.x=un(s.x,Fe.x*Ie,1-Xt(-le*8)),s.z=un(s.z,Fe.z*Ie,1-Xt(-le*8)),s.y=l?un(s.y,de,1-Xt(-le*3)):ft(-36,s.y-le*32),L.addScaledVector(s,le),L.x=_t(L.x,-277,277),L.z=_t(L.z,-277,277);let Me=be(L.x,L.z);if(!m)for(let ae of i){let ue=L.x-ae.x,me=L.z-ae.z,Ee=ae.w+.35-Xe(ue),Be=ae.d+.35-Xe(me);Ee<=0||Be<=0||L.y+2<(ae.low??-1/0)||(L.y-s.y*le>=ae.top-1.1?Me=ft(Me,ae.top):Ee<Be?(L.x+=Math.sign(ue||1)*Ee,s.x=0):(L.z+=Math.sign(me||1)*Be,s.z=0))}if(L.y<Me+(l?2.2:0)&&(L.y=Me+(l?2.2:0),s.y=ft(s.y,0)),L.y=Yt(L.y,126),m&&(L.copy(x.position),L.y+=1.32,s.set(0,0,0),t.rotation.y=qe),t.position.copy(L),t.tick(pe,H&&!l),H){let ae=Math.atan2(-Fe.x,-Fe.z)-t.rotation.y;t.rotation.y+=Math.atan2(N(ae),oe(ae))*(1-Xt(-le*12))}t.rotation.x=un(t.rotation.x,l&&H?-.62:0,1-Xt(-le*7)),t.rotation.z=un(t.rotation.z,l?.35*(Fe.z*N(qe)-Fe.x*oe(qe)):0,1-Xt(-le*6)),h=un(h,l?1:.001,1-Xt(-le*8)),b.forEach((ae,ue)=>{ae.scale.setScalar(h),ae.rotation.z=(ue?1:-1)*N(pe*5)*.28}),O.forEach((ae,ue)=>{let me=ue<2?L:O[ue-2].position;ue<2?ae.position.copy(t.localToWorld(ne((ue?1:-1)*h*3.1,1.5,.6))):ae.position.lerp(me,1-Xt(-le*22)),ae.visible=H&&(l||Me<.2),ae.scale.setScalar((1-ue/36)*.16)}),Ht.target.position.copy(L),Ht.target.updateMatrixWorld(),Ht.position.copy(L).add(ne(45,38,-65)),Zt.material.uniforms.night.value=.18+.13*N(pe*.017),j.fate==="stay"?(Zt.material.uniforms.night.value=.72,Ht.intensity=1.6):Ht.intensity=3.15,j.fate==="sail"?(n.position.lerp(L.clone().add(ne(2,0,1)),1-Xt(-le*3)),n.rotation.y=t.rotation.y):n.position.copy(o),n.tick(pe,j.fate==="sail"&&H),n.wave(pe,j.fate!=="sail"),C.enabled=!ce.active&&!m&&!f&&L.distanceTo(o)<18;let ht=C.enabled?C:null,k=1/0;D=o;for(let[ae,ue]of E.entries()){let me=L.distanceTo(ue.origin),Ee=a.includes(ae),Be=!ce.active&&u===ae;ue.host.tick(pe,!1),ue.host.wave(pe,!Ee),ue.host.rotation.y=Math.atan2(ue.origin.x-L.x,ue.origin.z-L.z),ue.lamp.rotation.y=pe,ue.lamp.position.y=ue.origin.y+4+.35*N(pe*2),ue.lamp.visible=!Ee,ue.mark.enabled=!ce.active&&!m&&!Ee&&!Be&&me<17,ue.mark.enabled&&(ht=ue.mark),!Ee&&u===null&&me<k&&(D=ue.origin,k=me),ue.motes.forEach((ot,et)=>{if(ot.visible=Be&&!c.has(et),!ot.visible)return;let I=et*2.1+pe*[.17,.38,.13,.24][ae],A=[21,31,17,46][ae]+et*3;ot.position.copy(ue.origin).add(ne(A*oe(I),[6,13,3,22][ae]+et*2+N(I*3)*2,A*N(I))),ot.rotation.y=-I,ot.rotation.z=N(pe*7)*.26,!m&&L.distanceTo(ot.position)<6&&(y=!1,ot.visible=!1,c.add(et),p=c.size,j.caught=[...c],bt(),Ge(21+p*4),p===3?(a.push(ae),u=null,delete j.focus,delete j.caught,bt(),Vt(ue.name,ue.finish,ue.origin,5,7)):Ke(p+" of 3 voices"))})}if(u!==null){let ae=E[u];D=ae.motes.find(ue=>ue.visible)?.position||ae.origin}u===null&&L.distanceTo(o)<45&&(D=o);let ut=vr.find(([ae,ue,me])=>Math.hypot(ae-L.x,ue-L.z)<me);Kt(ut?.[4]||"The open sea"),Ft(m?"Jump off above any island. Your wings open automatically.":f?"What do we do now?":ht?ht.el.textContent:u!==null?"Fly through the lights for "+E[u].name+".  "+p+" of 3":j.fate?"Explore the coast.":a.length===4?"Return to Ivo beneath the eclipse.":"Find Ivo beneath the eclipse or follow a call."),tn(f?"":si(D)+"    "+a.length+" of 4 stories"),M.hidden=T.hidden=R.hidden=!f,z.hidden=f||m||ce.active,ce.active&&(y=!1,tn("")),Hn(m?"Jump off":f?"":ht?ht.el.textContent:l?"Fold wings":"Spread wings",ht?ht.fn:q),ce(le,f||m);let Te=(m?19:l?10:6)*Tr;Ae.position.copy(L).addScaledVector(X,-Te*oe(It)),Ae.position.y+=2.3-Te*N(It),Ae.position.y=ft(Ae.position.y,be(Ae.position.x,Ae.position.z)+1.12),Ae.lookAt(L.clone().add(ne(0,1.5,0)))}}function ys(i,e){let t=kn;kn=()=>"<h3>"+i+"</h3><p>"+e()+"</p>"+(t?.()||"")}function _r(i,e,t,n,s){let r=new or(e,n,7,120),o=F(i,r,s,0,t,0);return o.rotation.x=xe/2,o}function w1(i){let s=[[0,"Read the timetable","An extra stop is pencilled in. \u2018Mara, age eight. Wait by the pump in Rain garden.\u2019"],[1,"Prime the pump","Water rushes under the table. Across the glass, a wheel starts turning in Glass winter."],[2,"Turn the heater on","A mitten thaws on the rail. The name inside it is mine. Find the engine in Ember city."],[3,"Start the engine","Grandfather drove this train every winter. I used to think the noise was thunder. Go back to the observatory."],[0,"Ring the station bell","He steps off with a paper bag. \u2018Plums,\u2019 he says. \u2018You always ate the red ones first.\u2019"]],r=j.rail||0,o=te(),a=[],c=[],l=[],h=[];for(let M=0;M<220;M++){let T=M*en/220;c.push([11*N(T),.07,11*oe(T),.21,.12,1.53,5319736,0,T])}Pe(o,Nt,c,!1);for(let M of[10.57,11.43])a.push(_r(o,M,.18,.065,14393939));let u=St(5,M=>{let T=te(o),R=te(T,0,.51,11);we(R,5319736,0,.13,0,2.57,.29,1.3);for(let D of[-1,1])for(let U of[-.83,.83])F(R,Ue,2105399,U,-.015,.51*D,.29,.11,.29).rotation.x=xe/2,F(R,Ue,14393939,U,-.015,.58*D,.16,.05,.16).rotation.x=xe/2;if(M===0)F(R,Ue,1466724,.22,.8,0,.5,1.9,.5).rotation.z=xe/2,F(R,Ue,2105399,.82,1.42,0,.17,.8,.17),F(R,Ue,14393939,.82,1.84,0,.24,.12,.24),we(R,9516586,-.78,1,0,.92,1.48,1.19),F(R,fe,16772250,1.21,.84,0,.18,.18,.18,!0);else{we(R,1264211,0,.92,0,2.38,1.4,1.18);for(let D of[-1,1])for(let U of[-.81,-.27,.27,.81])we(R,16766085,U,1.12,D*.6,.39,.56,.04,!0)}return we(R,14393939,M?0:-.78,1.76,0,M?2.54:1.22,.13,1.38),T}),f=St(14,()=>F(o,fe,new Lt({color:16772305,transparent:!0,depthWrite:!1}))),p=bn(!0);i[0].add(p),p.position.set(-1.55,0,1.4),p.rotation.y=xe;let g=te(p,.49,.69,-.25);we(g,14064981,0,0,0,.38,.47,.28);for(let M=0;M<5;M++)F(g,fe,M%2?9578308:11807533,.119*N(M*2.4),.24+.027*M,.07*oe(M*2.4),.085);F(p,fe,12760484,0,1.76,-.208,.198,.17,.126);for(let M of[-1,1]){let T=F(p,new or(.088,.012,5,16),12098912,M*.11,1.97,-.267);T.rotation.y=-M*.24}for(let M=0;M<24;M++){let T=M*en/24,R=15.6*N(T),D=15.6*oe(T);for(let U=0;U<3;U++){l.push([R,2.2+4*U,D,.41,4.1,.41,2105399,0,T],[R,4.1+4*U,D,.74,.21,.74,14393939,0,T]);for(let B=0;B<9;B++){let z=(M+B/9)*en/24;l.push([15.6*N(z),3.68+4*U+1.41*N(xe*B/9),15.6*oe(z),.54,.27,.39,5319736,0,z,Math.atan(-oe(xe*B/9))])}}h.push([R,6.9,D,.27,1.6,.27,16763506])}Pe(i[0],Nt,l),Pe(i[0],Ue,h,!1,new Lt);let x=te(i[0],0,7.3,-12.6);for(let M=0;M<4;M++)Ye(x,0,0,-M*.11,3.72+M*.15,15185525);let m=[];for(let M=0;M<60;M++){let T=en*M/60;m.push([3.42*N(T),3.42*oe(T),0,.07,M%5?.18:.55,.08,16767622,0,0,-T])}Pe(x,Nt,m,!1,new Lt);let d=te(x);we(d,14393939,0,1.4,.1,.12,3.8,.12);for(let[M,T]of i.entries()){let R=[],D=[];for(let U=0;U<120;U++){let B=U*en/120;R.push([7.6*N(B),0,7.6*oe(B),.38,.055,4.55,[5782083,8609857,6656677,6438206,5325683][M],0,B]),D.push([9.55*N(B),.06,9.55*oe(B),.06,.06,.06,14393939])}Pe(T,Nt,R,!1),Pe(T,fe,D,!1);for(let U of[5.28,9.91,12.34])_r(T,U,.06,.05,14393939)}let y=[1,2,3,4].map(M=>{let T=new yn,R=[];for(let U=0;U<1350;U++)R.push(_e(-16,16),_e(0,15),_e(-16,16));T.setAttribute("position",new Qt(R,3));let D=new tr(T,new Rs({color:[0,8711423,16777215,16750899,11522559][M],size:[0,.038,.082,.06,.04][M]}));return D.material.transparent=!0,xu(D.material),i[M].add(D),T.attributes.position}),_=i.map((M,T)=>{let R=te(M,-4.25,0,.25);if(F(R,Ue,2105399,0,.61,0,.61,1.22,.61),_r(R,.61,1.2,.066,14393939),T===0){we(R,5319736,0,1.72,0,1.48,.98,.16);for(let D=0;D<5;D++)we(R,16767645,-.09,1.39+D*.16,.1,.84+.31*N(D*7),.048,.032,!0)}else T===1?(F(R,Ue,2646101,0,1.65,0,.24,1,.24),we(R,14393939,.24,2.16,0,.98,.08,.16).rotation.z=.22):T===2?F(R,yt,11723258,0,2,0,.59,1.88,.59):F(R,fe,14393939,0,1.72,0,.4);return Mn(R,"",()=>{if(Qe||!s[r]||s[r][0]!==T)return;let[,D,U]=s[r++];j.rail=r,bt(),p.visible=r===5,Vt(D,U,r===5?p.position.clone().add(ne(0,1,0)):R.position.clone().add(ne(0,1,0)),6,2.4)},1.17,18)}),v=te(i[2],0,4,-9);for(let M=0;M<14;M++)we(v,14393939,0,0,0,.13,6.3,.3).rotation.z=M*xe/14;Ye(v,0,0,0,3.18,7794687);let b=xe/2,S=!1,E=0,C=rt("Ride the train",()=>{Ge(19,1.5),Ge(26,1.6),S=!S,S?(It=-.22,qe=b-.257,Ke("Drag to look around. Walk to leave the train.")):(L.set(0,2.65,6.2),qe=It=0)}),w=rt("Face portals",()=>{L.set(0,2.65,6.2),qe=It=0});return ys("The plum train",()=>r===5?"Grandfather made it home with the plums. I can still ride his train.":s[r][1]+" in "+["the observatory","Rain garden","Glass winter","Ember city"][s[r][0]]+". Look left of the portals."),(M,T,R)=>{(R||T!==E||Xi().lengthSq()>.001)&&(S=!1),E=T,C.hidden=r<4||!!R;let D=S?"Leave train":"Ride the train";if(C.textContent!==D&&(C.textContent=D),w.hidden=S||!!R||L.distanceTo(ne(0,2.65,6.2))<2&&Xe(qe)<.7,d.rotation.z=-dt*.23,p.visible=r===5,p.tick(dt,!1),p.wave(dt,!0),r>=2&&(v.rotation.z+=M*.63),v.position.y=r>=3?7:4,_.forEach((U,B)=>{U.enabled=!R&&B===T&&s[r]?.[0]===B,U.enabled&&U.el.textContent!==s[r][1]&&(U.el.textContent=s[r][1])}),T){let U=y[T-1];for(let B=0;B<U.count;B++)U.setY(B,(U.getY(B)+15+M*[0,-6,-1.4,1.16,.4][T])%15);U.needsUpdate=!0}return r>=4&&(b+=M*.38),S&&(L.set(11*N(b-.257),3.24,11*oe(b-.257)),qe+=M*.38),u.forEach((U,B)=>U.rotation.y=b-B*.257),f.forEach((U,B)=>{U.visible=r>=4;let z=(dt*.64+B/14)%1,q=b+.073-z*.42;U.position.set(11*N(q),2.38+z*3.78,11*oe(q)),U.scale.setScalar(.17+.68*z),U.material.opacity=.45*(1-z)}),S}}function Nd(i,e){let t=te(i);for(let r of[-1,1])F(t,fe,6371884,r*.49,.24,0,.34,.38,2.13),we(t,14587981,r*.68,.46,0,.08,.09,3.05);we(t,10315829,0,.28,0,1.28,.18,3.29),F(t,Ue,4666170,0,2.04,0,.056,4,.056);let n=new ni(1,1,8,10),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+.5,a=s.getY(r)+.5;s.setXYZ(r,(o-.5)*(2.64-1.96*a),.86+2.83*a,.06-.62*N(o*xe)*N(a*xe))}return n.computeVertexNormals(),F(t,n,new Nn({side:In,color:e})),we(t,16734519,.38,3.97,0,.82,.18,.03),F(t,fe,16768634,0,.72,-1.42,.13,.21,.13,!0),t}function T1(i,e){let t=te(K,5,2.8,20),n=8,s=21,r=i(n,s),o=6500137;for(let x of[-1,1]){let m=_r(t,3.1,0,.145,o);m.rotation.set(0,xe/2,0),m.position.x=x*.78,we(K,o,5+x*1.04,1,20,.29,5,.32)}for(let x=0;x<20;x++){let m=te(t);m.rotation.x=en*x/20,we(m,12416315,0,3.12,0,1.93,.17,.82),we(m,o,0,1.57,0,.18,3.21,.16)}F(t,Ue,9328194,0,0,0,.24,3.25,.24).rotation.z=xe/2;let a=te(K,n+2,r,s);for(let x=0;x<16;x++)we(a,x%2?9789509:7620146,0,.3*x-1,0,4.5,.28,3);for(let x of[-1,1]){we(a,2639185,x*1.29,4,0,3.14,.2,4.13).rotation.z=-x*.48;for(let m=0;m<3;m++)we(a,16764533,x*1.25,.94+m*.45,1.53,.92,.34,.09,!0)}we(a,o,0,1,1.6,1,2.36,.14);let c=bn(!0);c.position.set(7.1,i(7.1,24),24);let l=St(5,x=>Nd(K,[15757622,16308369,2602939,16613722,3303566][x])),h=1,u=Mn(c,"Meet Nara",()=>{j.sluice||(j.sluice="asked",bt()),Vt("Nara, the miller","I counted five roofs under the flood. My children sleep in one of them. Where should I cut the spillway? Look in the Dune sea.",c.position.clone(),6,3)},2.7,20),f=[-1,1].map((x,m)=>{let d=te(K,5+x*4,i(5+x*4,19),19);return we(d,o,0,1,0,.16,2,.16),we(d,16037465,x*.4,1.77,0,.87,.49,.1,!0),Mn(d,m?"Flood the fields":"Flood the square",()=>{h||j.sluice!=="asked"||(j.sluice=m?"fields":"square",bt(),Vt("The first cut",m?"She breaks the bank with a spade. The city keeps its school. Her family loses its harvest. Move time to the Inland sea.":"She puts the spade in my hands. At dawn we turn the market into a harbour. Move time to the Inland sea.",d.position.clone(),5,3))},2.6,29)}),p=0,g=Mn(l[0],"Read the sail",()=>{j.sail=!0,bt(),Vt("Five roofs",j.sluice==="square"?"The children drew windows on their sails. Five boats head for the floating market.":"The teacher sewed five names into the sail. Every child made it to school.",l[0].position.clone(),5,4)},4.55,70);return ys("Five roofs",()=>j.sail?"I found the five names on the sail.":j.sluice?j.sluice==="asked"?"Go to the Dune sea. Select which bank to cut by the wheel.":"Look for the orange sail in the Inland sea. You flooded the "+j.sluice+".":"Look for the miller on the right as you leave the hill in the Sun dynasty."),(x,m)=>{h=Math.round(m);let d=["fields","square"].includes(j.sluice);u.enabled=c.visible=h===1&&!d,c.tick(dt,!1),c.wave(dt,!0),c.rotation.y=Math.atan2(c.position.x-L.x,c.position.z-L.z),f.forEach(y=>y.enabled=y.obj.visible=h===0&&j.sluice==="asked"),t.rotation.x+=x*(d?1.85:.24)*Dt(.35,1,m),a.visible=h===1,p+=x*.18,l.forEach((y,_)=>{y.visible=d&&h===3;let v=p+_*1.25;y.position.set((j.sluice==="square"?0:11)+9*N(v),e.position.y+.13*N(2*v),5+11*oe(v)),y.rotation.y=v-xe/2,y.rotation.z=.067*N(v*4)}),g.enabled=l[0].visible&&!j.sail}}function E1(i,e,t){let s=te();F(s,Ue,15259327,0,0,0,.62,3.12,.62).rotation.z=xe/2;for(let g of[-1,1]){F(s,fe,2371147,g*1.48,0,0,.64,.61,.61);for(let x=0;x<6;x++)we(s,2642313,0,.07,g*(.97+x*.5),2.6,.14,.46);we(s,10870015,0,.19,g*2.12,.08,.09,3.1,!0)}let r=F(s,fe,16744002,0,.73,0,.2,.2,.2,!0),o=new to(new yn().setFromPoints([ne(),ne()]),new er({color:16759649}));o.frustumCulled=!1,K.add(o);let a=i.map((g,x)=>{let m=te(g),d=e[x][3];m.position.set(0,d,0);let y=[],_=[];for(let S=0;S<26;S++){let E=S*2.4,C=3.6+2.72*N(S*2.6)**2,w=C*oe(E),M=C*N(E);if(M>1&&Xe(w)<2||M<0&&Xe(w)<2)continue;let T=1.16+.8*N(S*7);y.push([w,T*.5-1,M,1.41,T+2,1.19,11709610,0,-E],[w,T,M,1.52,.19,1.37,2371147,0,-E]),_.push([w,T-.35,M,1.44,.12,1.22,9497343,0,-E])}P1(m,y),Ar(Pe(m,Nt,y),2,1,1,.045),Pe(m,Nt,_,!1,new Lt);let v=te(m,3,.2,-2);F(v,Ue,2371147,0,1.62,0,.1,5,.1);let b=te(v,0,4,0);return F(b,new Yi(1.42,20,10,0,en,1.9,1.24),new Nn({color:15789793,side:In})).rotation.x=-.84,F(b,fe,16746339,0,.5,-.54,.15,.15,.15,!0),b}),c=0,l=!1,h=j.pilot||0,u=0,f=rt("Hail the shuttle",()=>{if(!(l||Qe)){if(!h){h=j.pilot=1,bt(),Vt("Pilot Aru","My daughter is on Jade. If I try to land, the cabin splits. Catch my line as I pass overhead.",s.position.clone(),5,2);return}if(h===1){if(s.position.distanceTo(L)>13)return Ke("Wait until the shuttle is within 13 metres.");h=j.pilot=2,bt(),Ke("Line caught. Fall to Jade.")}else{if(h===2&&c!==2)return t(2);if(h===3&&c!==0)return t(0);h===2&&c===2?(h=j.pilot=3,bt(),Vt("Aru","She knows that scratch on the hull. She put it there with her first bicycle. Take us home.",s.position.clone(),5,2)):h===3&&c===0&&(h=j.pilot=4,bt(),Vt("Landing lights","Every apartment goes dark. A moment later, a little row of bicycle lamps flickers along the runway.",i[0].position.clone().add(ne(0,14,0)),6,3))}}}),p=St(16,g=>F(i[0],fe,16765812,g%2?1:-1,12.12,3-Math.floor(g/2)*.68,.075,.075,.075,!0));return ys("Aru\u2019s last run",()=>["Hail the passing shuttle.","Stand near the north colony. Catch the shuttle within 13 metres.","Take the shuttle to Jade. Open the airlock.","Return to Home and release the tow.","Two bicycles lean against the old hangar."][h]),(g,x,m)=>{c=x,l=!!m,a.forEach((v,b)=>v.rotation.y=dt*.69+b),u+=g*.52;let d=i[c].position,y=e[c][3]+4;if(h<2)s.position.copy(d).add(ne(y*N(u),y*oe(u),-2.3)),s.rotation.z=-u;else if(h<4){let v=L.clone().add(ne(3,1.2,-6).applyQuaternion(Ae.quaternion));s.position.lerp(v,1-Xt(-g*4)),s.quaternion.slerp(Ae.quaternion,1-Xt(-g*3))}else s.position.set(0,.81,23.6),s.rotation.set(0,0,0);if(o.visible=h===2||h===3,o.visible){let v=L.clone().add(ne(.37,-.42,-.72).applyQuaternion(Ae.quaternion)),b=o.geometry.attributes.position;b.setXYZ(0,v.x,v.y,v.z),b.setXYZ(1,s.position.x,s.position.y,s.position.z),b.needsUpdate=!0}r.visible=N(dt*8)>0,p.forEach((v,b)=>v.visible=h===4&&N(b*.6-dt*3)>-.6),f.hidden=l||h===4;let _=["Hail the shuttle","Catch line   "+Math.round(s.position.distanceTo(L))+" m",c===2?"Open airlock":"Tow to Jade",c===0?"Release tow":"Return home"][h];_&&f.textContent!==_&&(f.textContent=_)}}function A1(i){let e=(d,y)=>ne(d,i(d,y),y),t=e(-39,-46),n=e(-6,-5),s=wr(1),r=wr(1);s.scale.multiplyScalar(.52),r.position.copy(t);let o=te(K,...t.toArray()),a=[],c=[],l=[];for(let d=0;d<70;d++){let y=xe*(d%14)/13,_=Math.floor(d/14);a.push([3*oe(y),3.4*N(y)-.4,-_,1.03,.89,.87,4866377,y,_,.1]),d%14>1&&d%14<12&&c.push([3.1*oe(y),3.72*N(y),-_,.94,.68,.84,6918219,y,_])}for(let d=0;d<180;d++){let y=d*2.4,_=3.6+2*N(d*3.87),v=_*oe(y),b=_*N(y)+2;l.push([v,i(t.x+v,t.z+b)-t.y+.19,b,.19,.12,.19,d%2?16742450:16769948])}Pe(o,xt,a),Pe(o,fe,c),Pe(o,fe,l,!1,new Lt);let h=ks(85,16766845,.08);h.position.copy(t),h.scale.setScalar(.085);let u=St(50,d=>{let y=d/50,_=un(n.x,t.x,y)+N(y*en)*5,v=un(n.z,t.z,y);return F(K,fe,9764844,_,i(_,v)+.35,v,.081,.092,.18,!0)}),f=j.cub||0,p=0;s.position.copy(f===2?t:f===1?L:n);let g=Mn(s,"Call the cub",()=>{if(!(Qe||f!==0)){if(f===0&&p!==1){Ke("The cub shies away. Inhabit a fox and call again.");return}f=j.cub=1,bt(),Ge(32,1),Ge(39,1),Vt("A borrowed voice","My sister taught this cub our breakfast whistle. He answers twice. Lead him along the green tracks as a fox.",s.position.clone(),6,2)}},1.66,21);g.el.classList.add("bell");let x=rt("Face den",()=>{if(!f){qe=Math.atan2(L.x-s.position.x,L.z-s.position.z),It=-.19,g.fn();return}qe=Math.atan2(L.x-t.x,L.z-t.z),It=-.18}),m=Mn(r,"Untie the ribbon",()=>{f!==1||Qe||s.position.distanceTo(t)>8||(f=j.cub=2,bt(),Vt("The lining","Inside the ribbon is a hand drawn map of every house we ever lived in. The last house has four paws.",t.clone(),6,3))},2.4,17);return m.el.classList.add("bell"),ys("Breakfast whistle",()=>["A cub waits west of Ribbon grass. Call it as a fox.","Stay in fox form to lead the cub. Follow the green tracks to the den and check the mother\u2019s ribbon.","Two foxes sleep at the den. My sister marked this place as home."][f]),(d,y,_)=>{p=y;let v=dt;g.enabled=!_&&f===0,x.hidden=!!_||f===2||f===0&&(y!==1||L.distanceTo(s.position)>19);let b=f===0?"Whistle":"Face den";x.textContent!==b&&(x.textContent=b),m.enabled=f===1&&!_&&s.position.distanceTo(t)<8,u.forEach((w,M)=>{w.visible=f===1,w.scale.y=.12+.09*N(v*4-M*.72)}),h.rotation.y=v*.22;let S=f===2?t.clone().add(ne(1.6*oe(v),0,1.6*N(v))):f===1?L:n,E=s.position.distanceTo(S),C=E>(f===2?.2:1.8)&&(f===2||y===1&&!_);C&&s.position.lerp(S,Yt(1,d*13/ft(E,.01))),s.position.y=i(s.position.x,s.position.z),s.rotation.y=Math.atan2(s.position.x-S.x,s.position.z-S.z),r.rotation.y=Math.atan2(t.x-L.x,t.z-L.z),r.tick(v,!1),s.tick(v,C)}}function C1(){let i=ne(-8,0,-58),e=te(K,i.x,0,i.z),t=[],n=[];for(let b=0;b<26;b++){let S=ft(.72,Vi(-8,-58+b)+.18);if(t.push([0,S,b,3.12,.2,.94,b%2?11301700:9789243]),b%3===0)for(let E of[-1,1])n.push([E*1.51,S/2,b,.145,S+2,.145,5256502])}Pe(e,Nt,t),Pe(e,Ue,n);for(let b of[-1,1])F(e,fe,16759107,b*1.5,2.2,0,.26,.46,.26,!0);let s=Nd(K,15621944);s.scale.setScalar(2.15),s.position.set(-4,0,-59);let r=new no([[-4,-59],[10,-67],[17,-98],[0,-132],[-25,-162],[-32,-187]].map(([b,S])=>ne(b,.32,S))),o=bn(!0),a=!1,c=!1,l=j.ferry||0,h=0,u=0,f=0,p=r.getPointAt(1),g=bn();g.position.copy(p).add(ne(3,.38,-4)),g.rotation.y=xe;let x=te(K,p.x,0,p.z);for(let b=0;b<14;b++)we(x,10049583,3,.54,-b,3.6,.21,.92);for(let b=0;b<5;b++)F(x,Ue,5714737,4.59,.28,-b*3,.17,3,.17);l===2&&(s.position.copy(p),h=1);let m=te(K,p.x,0,p.z);F(m,Ue,9712177,0,1,0,.45,3,.45),F(m,fe,16771979,0,2.8,0,.46,.5,.46,!0);let d=Mn(s,"Take the ferry",()=>{a||Qe||!d.enabled||(a=!0,u=0,c=!1,l||(Ae.position.copy(s.position).add(ne(8,6,12)),Ae.lookAt(s.position.clone().add(ne(0,2,0))),l=j.ferry=1,bt(),Vt("The empty seat","The ferryman\u2019s daughter has been waiting since the tide turned. Take her to the yellow buoy south of the gate.",s.position.clone(),6,5)),qe=f,It=-.32)},8,100),y=St(24,()=>F(K,fe,11856356,0,0,0,.1,.03,.12,!0)),_=rt("Follow channel",()=>{if(a&&(c=!c,c)){let b=1/0;for(let S=0;S<=100;S++){let E=s.position.distanceTo(r.getPointAt(S/100));E<b&&(b=E,h=S/100)}}});function v(){a=c=!1,L.copy(s.position),L.x+=2.7,L.y=1}return ys("The empty seat",()=>l===2?"The ferryman and his daughter are together. The boat is yours.":"Look for the red sail off the ferry landing. Steer with A and D. Use W to sail and S to reverse. Follow channel can steer for you. Press Space to leave."),(b,S)=>{g.tick(dt,!1),g.wave(dt,l===2||L.distanceTo(p)<30),S&&(a=!1),d.enabled=!S&&!a&&s.position.distanceTo(L)<93,_.hidden=!a;let E=c?"Take helm":"Follow channel";if(_.textContent!==E&&(_.textContent=E),o.position.copy(l===2?p:s.position).add(l===2?ne(2,.37,0):ne(0,.86,2.12).applyAxisAngle(ne(0,1,0),f)),o.tick(dt,!1),o.wave(dt,!a),s.rotation.z=.054*N(dt*1.7),s.position.y=.22+.15*N(dt*1.6),m.position.y=.2*oe(dt*2),y.forEach((M,T)=>{if(M.visible=a&&(c||Xe(u)>1),!M.visible)return;let R=(dt*.69+(T>>1)/12)%1;M.position.set((T%2?1:-1)*(1.2+R*2.3),.14,1.5+R*9).applyAxisAngle(ne(0,1,0),f),M.position.x+=s.position.x,M.position.z+=s.position.z,M.scale.set(.27*(1-R),.048,.42)}),!a)return!1;let C=Xi().applyAxisAngle(ne(0,1,0),-qe);if(C.lengthSq()>.04&&(c=!1),c){let T=r.getPointAt(h).sub(s.position);T.y=0,T.length()<2&&(h=_t(h+b*.085)),T.length()>.01&&(f+=Math.atan2(N(Math.atan2(-T.x,-T.z)-f),oe(Math.atan2(-T.x,-T.z)-f))*(1-Xt(-b*5)),s.position.addScaledVector(T,Yt(1,b*17/T.length())))}else{f-=C.x*b*1.45,u=un(u,-C.z*16,1-Xt(-b*3));let M=s.position.x-b*u*N(f),T=s.position.z-b*u*oe(f);Xe(M)<270&&Xe(T)<270&&Vi(M,T)<.2?s.position.set(M,s.position.y,T):u=0}s.rotation.y=f,L.copy(s.position).add(ne(0,1,0)),qe+=Math.atan2(N(f-qe),oe(f-qe))*(1-Xt(-b*5));let w=ne(N(qe),.54,oe(qe));return Ae.position.copy(L).addScaledVector(w,17),Ae.lookAt(L.clone().add(ne(0,2,0))),l===1&&L.distanceTo(p)<5&&(l=j.ferry=2,bt(),c=!1,o.position.copy(p).add(ne(2,.37,0)),o.rotation.y=0,Vt("The yellow buoy","She pulls a rope from the water. The bell rings far above us. From the gate her father rings back.",p,6,5)),Ft(l===2?"The boat is yours.":"Sail to the yellow buoy."),Kt(c?"Following the channel":"ontouchstart"in document?"Use the stick to steer":"W to sail    A and D to steer"),tn(l===2?"The open sea":si(p)),Hn("Leave ferry",v),!0}}var nu=new Map;function R1(i){if(nu.has(i))return nu.get(i);let e=512,t=Pi(3425+i),n=new Float32Array(e*e);for(let o=4;o<=e;o*=2){let a=Float32Array.from({length:o*o},()=>t()-.5),c=(l,h)=>a[h%o*o+l%o];for(let l=0;l<e;l++){let h=l*o/e,u=Math.floor(h),f=Dt(0,1,h-u);for(let p=0;p<e;p++){let g=p*o/e,x=Math.floor(g),m=Dt(0,1,g-x);n[l*e+p]+=un(un(c(x,u),c(x+1,u),m),un(c(x,u+1),c(x+1,u+1),m),f)*.62/Math.pow(o,.32)}}}for(let o=0;o<2700;o++){let a=Math.floor(t(e)),c=Math.floor(t(e)),l=1+Math.floor(t()**4*9),h=t(en),u=t(.38)-.09;for(let f=-l;f<=l;f++)for(let p=-l;p<=l;p++){let g=((p*oe(h)+f*N(h))**2+((f*oe(h)-p*N(h))*1.65)**2)/(l*l);g<1&&(n[(c+f+e)%e*e+(a+p+e)%e]+=u*mu(1-g))}}let s=new Uint8Array(n.length*4);for(let o=0;o<n.length;o++){let a=o%e,c=Math.floor(o/e),l=n[o];if(i===1){let u=Yt((a+32*(Math.floor(c/32)%2))%64,c%32);l=l*.56+(u<1?-.38:u<2?.14:0)}else if(i===2){let u=Yt(a%128,c%128);l=l*.16+(u<2?-.56:u<4?.18:0),a%128>7&&a%128<11&&c%128>7&&c%128<11&&(l=-.4)}let h=_t(196+l*144,30,255);s.set([h,h,h,255],4*o)}let r=new jr(s,e,e);return r.wrapS=r.wrapT=Wr,r.magFilter=pi,r.minFilter=Ji,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,nu.set(i,r),r}function Ar(i,e,t,n,s){let r=i.material;if(Cn||typeof window>"u")return;let o=R1(e),a=i.geometry.clone(),c=a.attributes.uv;for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*t,c.getY(l)*n);i.geometry=a,r.map=r.bumpMap=o,r.bumpScale=s,r.color.multiplyScalar(1.18),r.needsUpdate=!0}function I1(i,e){let t=[],n=[],s=[],r=[];for(let a of[-1,1])for(let c=0;c<8;c++){let l=11-2.7*c,h=a*(8.8+.6*N(c)),u=e(h,l);for(let f=0;f<4;f++)t.push([h,u-.8-f*.21,l+f*.16,2+f*.22,1.65,2.6,14855800]);r.push([h-.8*a,u+1.28,l-1,.07,2.93,.07,5322034],[h+.8*a,u+1.28,l+1,.07,2.93,.07,5322034]);for(let f=0;f<9;f++)s.push([h,u+2.62,l-1.15+f*.28,2.63,.065,.29,f%2?16768426:c%3?11285797:2129280,0,0,.14*a]);for(let f=0;f<5;f++)n.push([h-.9*a,u+.32,l+.39*f-.78,.37,.32,.35,[14043160,13150773,4488244][(c+f)%3]])}Pe(i,Nt,t),Pe(i,Nt,s),Pe(i,Ue,r),Pe(i,fe,n);let o=St(6,a=>{let c=bn(a%2===0);return i.add(c),c.scale.setScalar(.86),c});return a=>o.forEach((c,l)=>{let h=.22*a+l*1.92,u=(l%2?1:-1)*(7.11+.46*N(h*2)),f=2+8.3*N(h);c.position.set(u,ft(e(u,f),-.8),f),c.rotation.y=oe(h)>0?xe:0,c.tick(a+l,!0)})}function P1(i,e){let t=[],n=[],s=[];for(let r=0;r<e.length;r+=2){let[o,,a,,,,,,c]=e[r],l=e[r+1][1];for(let h of[-1,1])for(let u of[-1,1]){let f=.69*h,p=.58*u;s.push([o+f*oe(c)+p*N(c),l*.5-1,a-f*N(c)+p*oe(c),.094,l+2.15,.094,14124345,0,c])}n.push([o,l+.17,a,.84,.13,.72,5596786,0,c]);for(let h=0;h<5;h++)n.push([o,l+.25,a-.22+.11*h,.48,.054,.064,1583163]);t.push([o+.4,l+.43,a-.21,.036,.98,.036,15983302])}Pe(i,Nt,n),Pe(i,Nt,s),Pe(i,Ue,t)}function L1(i){let e=Pi(1949),t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[];for(let g=0;g<31;g++){let x=en*g/31,m=17.8+e(1.7),d=m*oe(x),y=m*N(x),_=5+e(9);for(let b=0;b<6;b++){let S=x+b*2.4,E=d+oe(S)*1.78,C=y+N(S)*1.78,w=_*.67+e(2);s.push([d+.82*oe(S),w-1.04,y+.82*N(S),.19,3,.19,4601140,0,-S,-.69]),t.push([E,w,C,2.45,1.04,2.37,[2709057,4686673,6918984][b%3],.12,x,.04]);for(let M=0;M<12;M++){let T=M*en/12,R=M%2?7316545:4417079;for(let D=0;D<6;D++)n.push([E+oe(T)*1.85+.18*N(D),w-D*.47,C+N(T)*1.86,.17,.39,.1,R,.24,S,.31])}}for(let b=0;b<6;b++){let S=e(en),E=e(3),C=_*(b?.14+e(.65):1);r.push([d+oe(S)*E,C*.49,y+N(S)*E,.32+e(1.44),C,.5+e(1.2),[5737401,8701417,13560815][b%3],.23*oe(S),x,.27*N(S)]),o.push([d+oe(S)*E,.18,y+N(S)*E,2.4,1.06,2.7,14216447])}let v=_*.83;l.push([d,v*.5,y,2.9,v,2.84,g%2?10045237:14654816,0,-x],[d+.52,v+1,y,.37,3.5,.34,6436410]),c.push([d,v+1,y,2.45,2.46,2.45,6040900,0,-x+.785]);for(let b=0;b<v-1;b+=1.37)for(let S of[-.78,0,.78])a.push([d-1.47*oe(x)-S*N(x),b+.8,y-1.47*N(x)+S*oe(x),.07,.81,.37,e()>.31?16762976:4203062,0,-x]);for(let b=0;b<34;b++){let S=e(.14)+.03;h.push([d+e(6)-3,7+N(x*3)*2+e(3),y+e(6)-3,S,S,S,b%2?16308615:9691135])}}Pe(i[1],Ue,s),Pe(i[1],fe,t);let u=Pe(i[1],xt,n,!1);Pe(i[2],new Ti(.08,1,1,5),r),Pe(i[2],fe,o),Ar(Pe(i[3],Nt,l),1,.62,1.77,.075),Pe(i[3],new ir(1,1,4),c),Pe(i[3],Nt,a,!1,new Lt);let f=Pe(i[4],fe,h,!1,new Lt),p=[];for(let g of[-1,1]){let x=te(i[1],g*6,0,-4);F(x,Ue,1598835,0,.14,0,2.33,.18,2.33),_r(x,2.38,.27,.11,11370584);let m=[],d=[];for(let y=0;y<20;y++){let _=y*2.4,v=.7+e(1.3),b=v*oe(_),S=v*N(_);if(m.push([b,.26,S,.31,.04,.32,4355144]),y%3===0)for(let E=0;E<7;E++)d.push([b+oe(E*.9)*.09,.36,S+N(E*.9)*.09,.055,.13,.08,16756894,.6,-E*.9,.17])}Pe(x,Ue,m),Pe(x,fe,d),p.push(_r(x,.62,.25,.012,10811887))}return g=>{u.rotation.y=.012*N(g*1.6),f.rotation.y=g*.066,p.forEach((x,m)=>x.scale.setScalar(.04+3.2*((g*.62+m*.4)%1)))}}var nn=null,da=[["Dewfall",1],["The frozen lock",2],["Kiln mouth",3],["Coal tram",3],["Blue hour",2],["Lantern marsh",1],["The root bridge",1],["Chimney road",3],["Glacier tongue",2],["Quartz fault",2],["The foundry",3],["Floodplain",1],["Star nursery",4],["The last winter",2],["Daybreak",1]],kd=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],Od=["Grandfather taught me to blow glass with a straw and a bowl of soapy water.","In winter we pressed the bubbles against the window. Some lasted until breakfast.","The year I turned eight, he put a door in one.","We had to keep the stove lit. The walls were only a breath thick.","A boy tapped on the other side of the ice. I tapped back.","He said their nights grew longer every time we turned down the lamp.","I planted a plum stone beside his house. By supper it was a forest.","Grandfather measured the rings. A minute here cost them a year.","The boy had grown old before I could ask his name.","I begged Grandfather to crack the glass. He asked what they would breathe.","He built a furnace inside the city. They sent back a drawing of the sun.","There was a little empty chair beside it, just my size.","I know where he went now. Someone had to hold the sky up.","I found the straw in his coat. There was still a bubble on the end.","I opened my hand. Inside the bubble, a girl and her grandfather were making a door."];function D1(){return"<h3>The mirror sea</h3><p>"+Object.values(j.boroughs||{}).reduce((e,t)=>e+t,0)+" of 45 neighborhoods saved. Rescue one to earn a material. Gold increases towing speed. Blue delays the tide beast after a strike. Each bonus stacks five times. Stay for the rest or return through the atlas. Press R to return to the nearest keeper.</p>"+Od.map((e,t)=>j.boroughs?.[t]>=2||j.prisms?.[t]?"<p>"+e+"</p>":"").join("")}function U1(){let i=document.createElement("div");i.id="courseList",i.innerHTML="<h3>Town atlas</h3><p>Visit a town to save more families. Follow the story portal to earn a material.</p>",da.forEach(([e,t],n)=>{let s=document.createElement("button");s.innerHTML="<span>"+e+"</span><small>"+kd[t]+"   "+(j.boroughs?.[n]||0)+" of 3</small>",s.onclick=()=>{Qe||nn||($("#book").hidden=!0,au(t,n,null))},i.append(s)}),$("#entries").append(i)}function _u(i,e,t){Li();let n=K.children.filter(a=>a.visible&&a!==Zt&&!a.isLight);n.forEach(a=>a.visible=!1);let s={fog:K.fog,up:Ae.up.clone(),pos:Ae.position.clone(),q:Ae.quaternion.clone(),yaw:qe,pitch:It,h:$("h1").textContent,ch:$("#chapter").textContent,light:Ht.position.clone(),target:Ht.target.position.clone()};qe=It=0,Ae.up.set(0,1,0),K.fog=t;let r=te();$("h1").textContent=i,$("#chapter").textContent=e,document.body.classList.add("rolling"),$("#rollHUD").hidden=!1,$("#leapGlass").onclick=()=>nn?.use(),$("#resizeGlass").onclick=()=>nn?.change(),$("#quitGlass").onclick=()=>nn?.leave(!1);function o(){document.body.classList.remove("rolling"),$("#rollHUD").hidden=!0,n.forEach(c=>c.visible=!0);let a=new Set([xt,fe,Ue,yt,Nt,...Object.values(Er)]);r.traverse(c=>{c.geometry&&!a.has(c.geometry)&&c.geometry.dispose(),c.material&&!a.has(c.material)&&c.material.dispose(),c.isInstancedMesh&&c.dispose()}),K.remove(r),K.fog=s.fog,Ae.up.copy(s.up),Ae.position.copy(s.pos),Ae.quaternion.copy(s.q),Ht.position.copy(s.light),Ht.target.position.copy(s.target),Ht.target.updateMatrixWorld(),qe=s.yaw,It=s.pitch,$("h1").textContent=s.h,$("#chapter").textContent=s.ch,nn=null,Ri=[0,0],Object.keys(on).forEach(c=>on[c]=!1)}return{root:r,close:o}}function bu(i,e,t,n,s){Ft(i),Kt(e);for(let[r,o]of[["#rollStats",""],["#resizeGlass",t],["#leapGlass",n],["#quitGlass",s]]){let a=$(r);a.textContent!==o&&(a.textContent=o)}}function F1(i,e){let t=e.x-i.x,n=e.z-i.z;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(Math.atan2(t,-n)*4/xe)+8)%8]+" "+Math.round(Math.hypot(t,n))+" m"}function au(i,e,t){let[n,s]=da[e];if(i!==s)throw Error("Town mismatch");let r=[0,1205089,3430013,7351865,2167877][s],o=[0,8184495,13104127,16757596,12227839][s],{root:a,close:c}=_u(n,kd[s],new us([0,11390909,11259117,13665383,5786515][s],.012)),l=Pi(620+e),h=bn(),u=ne(0,0,7),f=ne();a.add(h);let p=(j.harbors??={})[e]??={};j.boroughs??={};let g=null,x=!1,m=1,d=null,y=0,_=!!j.boroughs[e],v=0,b=de=>Yt(5,Object.values(j.harbors).flatMap(Object.values).filter(Me=>Me===de).length),S=we(a,r,0,-1.29,0,370,1.9,370);S.castShadow=!1;let E=[],C=[],w=[];for(let de=0;de<180;de++){let Me=l(en),ht=60+l(90),k=ht*oe(Me),ut=ht*N(Me),Te=6+l(41),ae=3+l(10);E.push([k,Te*.34-4,ut,ae,Te,ae,r,0,Me]),C.push([k,Te*.83-4,ut,ae*.78,Te*.26,ae*.78,o,0,Me])}for(let de=0;de<1100;de++)w.push([l(136)-68,-.29,l(136)-68,.26+l(1.7),.017,.054,de%4?o:16768934]);Pe(a,Ue,E,!1),Pe(a,yt,C,!1);let M=Pe(a,Nt,w,!1,new Lt),T=[ne(-25,0,21),ne(25,0,21)],R=16764500,D=8048383;T.forEach((de,Me)=>{let ht=Me?D:R;for(let k=0;k<3;k++)Ye(a,de.x,.05+k*.12,de.z,6+k*.43,ht).rotation.x=xe/2;for(let k of[-1,1])F(a,Ue,7162174,de.x+k*6,2,de.z,.27,5,.27),F(a,fe,ht,de.x+k*6,5,de.z,.6,1,.6,!0)});let B=["Pip","Orla","Jun","Ada","Sol","Kit","Bram","Anya","Lu","Mira","Tom","Bea","Finn","Noor","Joe","Maz","Val","Fleur","Ari","Basil","Lin","Ola","Fern","Iris","Jo","Tao","Mel","Ava","Ruth","Elio","Lena","Nik","Suri","Ben","Dil","Wren","Xia","Cal","Etta","Jin","Asha","Sage","Yara","Gus","Oren"].slice(e*3,e*3+3),z=[["Our children need bread. Take the mill to gold.","Blue has the last safe place for my maps.","My family lives on both shores. You decide."],["My brother is frozen in the grain store. The gold furnaces could thaw him.","Keep our winter songs safe in the blue library.","The lake froze over while I was fishing. Is home still there?"],["Gold can turn our last coal into heat for hundreds.","My ledger lists every miner still below. Blue can send help.","We lost the kiln. All I have left is its key."],["The little suns need flour to burn. Gold has enough.","That blue beacon is my mother's handwriting.","We keep finding tiny copies of our own town inside the stars."]],q=St(2+O(),de=>{let Me=(de%2?1:-1)*(10+Math.floor(de/2)*7),ht=6+Math.floor(de/2)*7,k=te(a,Me,0,ht),ut=[0,6413777,11262975,16740661,14518783][s];for(let ae=0;ae<3;ae++){let ue=Ye(k,0,.12+ae*.11,0,3.9-ae,ut);ue.rotation.x=xe/2}let Te=F(k,s===2?yt:fe,s===2?12577535:ut,0,.18,0,1.8,.46,1.8,s!==2);return{a:k,core:Te,i:de}});function O(){return Math.floor(e/5)}let X=[null,"Currents pull sideways.","Ice carries your momentum.","Avoid the fire vents.","Gravity wells bend your path."][s],ie=St(3,de=>{let Me=te(a),ht=ne(de===0?0:de===1?-23:23,0,de===0?-5:-14-l(15));Me.position.copy(ht),F(Me,Ue,7881778,0,-.88,0,6.4,1.56,6.4),F(Me,Ue,o,0,-.09,0,6.5,.18,6.5);let k=[],ut=[],Te=[];for(let et=0;et<8;et++){let I=-2.18+et*.614,A=4.6*N(I),Y=-4.6*oe(I),ee=1.9+l(4.5);ut.push([A,ee/2,Y,1.83,ee,1.76,et%2?16772563:12028001,0,-I]),Te.push([A,ee+.87,Y,1.8,2,1.8,[9645107,1457232,14842931][de],0,I]);for(let ge=1;ge<ee;ge+=1.34)k.push([A-.91*N(I),ge,Y+.91*oe(I),.53,.68,.13,16761945,0,-I])}Pe(Me,Nt,ut),Pe(Me,yt,Te),Pe(Me,Nt,k,!1,new Lt);let ae=[],ue=[];for(let et=0;et<6;et++){let I=(et%2?1:-1)*(1.7+l(1.6)),A=2+l(1.5);ue.push([I,.72,A,.13,1.5,.13,6766897]),ae.push([I,1.8,A,.76,i===2?2.1:1.08,.76,[0,3315301,15335423,5781576,10574268][i]])}Pe(Me,Ue,ue),Pe(Me,i===1?fe:yt,ae);let me=bn(!0);Me.add(me),me.position.set(0,0,2),me.rotation.y=xe;let Ee=Tn(Me,0,3.7,2,R),Be=te(Me,0,6.1,-2);F(Me,Ue,7881778,0,3,-2.2,.28,6,.28);for(let et=0;et<4;et++){let I=te(Be);I.rotation.z=et*xe/2,we(I,16771258,.22,1.43,0,.58,2.64,.11)}let ot=p[de]!==void 0;return ot&&Me.position.copy(T[p[de]]).add(ne((de-1)*14,0,17)),{node:Me,npc:me,lamp:Ee,origin:ht,blade:Be,i:de,safe:ot,talked:!1}}),ce=we(a,R,0,0,0,.14,.14,1,!0),le=te(a);F(le,fe,2630459,0,.6,0,1.8,1.5,4);for(let de of[-1,1])F(le,fe,16734266,de*.88,1,-2.89,.22,.17,.19,!0),F(le,fe,3879767,de*2,.5,.3,2.1,.24,1);F(le,yt,3285313,0,2,.3,.7,2,.9);let pe=Ye(le,0,.16,0,4.5,16736835);pe.rotation.x=xe/2;let Ne=St(11,()=>F(a,xt,R,0,.3,0,.14,.18,.42,!0));function Fe(){g&&(g=null,Ke("Tow released.")),x=!x,Ge(x?8:28)}function H(){if(g){g=null;return}if(!d||d.node.position.distanceTo(u)>9)return Ke("Go closer to the waving keeper.");x?d.talked?(g=d,Ge(11)):Ke("Shrink and speak to the keeper first."):(d.talked=!0,Ge(26),Ke(B[d.i]+"   "+z[i-1][d.i]))}function Q(de,Me){c(),_&&!Me&&t&&t()}function be(){d&&u.copy(d.node.position).add(ne(0,0,5)),f.set(0,0,0),g=null,x=!1}function Ie(de){y+=de,v=ft(0,v-de);let Me=y,ht=Xi().applyAxisAngle(ne(0,1,0),-qe);m=un(m,x?3.6:1,1-Xt(-6*de)),h.scale.setScalar(m),f.lerp(ht.multiplyScalar(g?7+b(0):x?17:10),1-Xt(-de*(s===2?2.4:10)));let k="";for(let{a:me,core:Ee,i:Be}of q){let ot=.5+.5*N(2.36*Me+Be);me.rotation.y=Me,Ee.scale.y=s===3?.15+3*ot:s===2?1.5:.5+.33*ot;let et=u.clone().sub(me.position);et.length()>4.2||(k=X,s===1&&(f.x+=de*(Be%2?-1:1)*32),s===2&&f.addScaledVector(et.normalize(),de*6),s===3&&ot>.65&&f.addScaledVector(et.normalize(),de*67),s===4&&f.addScaledVector(et.normalize(),-de*46))}g&&s===4&&(f.x+=de*22*N(Me)),u.addScaledVector(f,de),u.x=_t(u.x,-48,48),u.z=_t(u.z,-48,48),h.position.copy(u),h.tick(Me,f.length()>1),f.length()>1&&(h.rotation.y=Math.atan2(-f.x,-f.z)),M.position.x=N(Me*.72),le.position.set(35*N(Me*.52+e),.23*N(Me*3),8+6*oe(Me*.79)),le.rotation.y=Math.atan2(-17*oe(Me*.52+e),4.74*N(Me*.79)),le.visible=!v,d=null;for(let me of ie)me.blade.rotation.z+=de*(me.safe?2:.55),me.npc.tick(Me,!1),me.npc.wave(Me,!me.safe),me.lamp.visible=!me.safe&&!me.talked,me.node.position.y=.09*N(Me*2+me.i),!me.safe&&((!d||u.distanceTo(me.node.position)<u.distanceTo(d.node.position))&&(d=me),!me.talked&&me.i!==0&&(me.node.position.x=me.origin.x+N(Me*.47+me.i)*4));if(g){let me=g.node.position,Ee=u.clone().sub(me).setY(0);if(Ee.length()>7&&me.addScaledVector(Ee.normalize(),(me.distanceTo(u)-7)*(1-Xt(-de*5))),!v&&me.distanceTo(le.position)<4.5)v=4+b(1),g=null,f.multiplyScalar(-.6),Ke("The tide beast cut the line. Press Space to retie it.");else{let Be=T.findIndex(ot=>ot.distanceTo(me)<6.5);if(Be>=0){let ot=g;ot.safe=!0,g=null,p[ot.i]=Be,j.boroughs[e]=Object.keys(p).length,_=!0,bt(),Ge(28),me.copy(T[Be]).add(ne((ot.i-1)*14,0,17)),Vt(B[ot.i],j.boroughs[e]===2?Od[e]:Be?"The library opens. Our maps still show the path to your grandfather.":"The mill turns. Tonight every family gets a warm loaf.",me.clone().add(ne(0,3,0)),4,14)}}}if(ce.visible=!!g,g){let me=g.node.position.clone().add(ne(0,2,0));ce.position.copy(u).setY(4).lerp(me,.5),ce.lookAt(me),ce.scale.z=2*ce.position.distanceTo(me)}d=g||ie.filter(me=>!me.safe).sort((me,Ee)=>u.distanceTo(me.node.position)-u.distanceTo(Ee.node.position))[0];let ut=g?T[u.x>0?1:0]:d?.node.position;Ne.forEach((me,Ee)=>{me.visible=!!ut,ut&&(me.position.lerpVectors(u,ut,(Ee+1)/12),me.position.y=.38+.14*N(Me*5-Ee),me.lookAt(ut))});let Te=ut&&ut.distanceTo(u)<9,ae=g?k||"Tow past gold for food or blue for books. Avoid the red wake.":d?d.talked?x?"Press Space near the island to tow it.":"Grow into a giant with Q.":x?"Shrink to speak with "+B[d.i]+".":Te?"Press Space to talk to "+B[d.i]+".":"Walk with WASD toward "+B[d.i]+".":"The town is safe. Return to the observatory.";bu(ae,(ut?F1(u,ut)+"     ":"")+(j.boroughs[e]||0)+" of 3 safe",x?"Shrink":"Grow",g?"Release":x?"Tow":"Talk",_&&t?"Take material":"Return");let ue=13+m*4.2;Ae.position.set(u.x,ue*.86,u.z+ue*.77),Ae.lookAt(u.x,m,u.z-2),Ht.target.position.copy(u),Ht.target.updateMatrixWorld(),Ht.position.copy(u).add(ne(25,40,16))}nn={use:H,change:Fe,retry:be,update:Ie,leave:Q,pos:u,islands:ie,docks:T,get active(){return g},get nearest(){return d},get earned(){return _},get giant(){return x}},Ie(0)}function N1(i,e,t){let n=j.plots??=[],s=1,r=!1,o=null,a=[];function c(m){let d=Pi(m.seed),y=te(K,m.x,i(m.x,m.z),m.z),_=te(y),v=te(y),b=[],S=[];for(let M=0;M<18;M++){let T=M*2.4,R=1+d(4.3),D=R*oe(T),U=R*N(T),B=i(m.x+D,m.z+U)-y.position.y,z=1.7+d(3.1);b.push([D,B+z*.45,U,.14,z,.14,6435875]),S.push([D,B+z,U,1.1,1.6,1.1,m.type===1?M%2?16757881:13324619:M%2?2848331:8626993])}Pe(_,Ue,b),Pe(_,xt,S);for(let M of[-1,1])we(v,14861719,M*2,1,0,2.1,2,2.2),F(v,yt,8860971,M*2,2.65,0,2,1.8,2),we(v,16768115,M*2,1,1.12,.51,.6,.1,!0);let E=bn(!0);v.add(E);let C=F(y,Ue,16768404,0,.7,0,.12,1.4,.12),w=F(y,fe,m.type?16749667:7798714,0,1.53,0,.23,.23,.23,!0);a.push({a:m,root:y,live:_,camp:v,walker:E,stake:C,lamp:w})}n.forEach(c);function l(){for(let d of n)d.link=n.some(y=>d!==y&&!y.type&&Math.hypot(d.x-y.x,d.z-y.z)<=15);let m=n.filter(d=>!d.type&&d.link).length;j.basin={groves:m,villages:n.filter(d=>d.type&&d.link).length,drop:Yt(5,m*1.22)}}l();let h=rt("Shape history",()=>{r=!r});function u(m){if(!r||s>1)return;if(o)return Ke("Move at least six meters from the last plot.");if(n.length>=16)return Ke("Clear a plot first.");let d={x:L.x,z:L.z,type:m,era:s,seed:Math.floor((L.x+76)*833+(L.z+72)*101)};n.push(d),c(d),l(),bt(),Ge(20),Ke(m?"An orchard will feed a village near a forest.":"Plant another grove within 15 m to hold the river.")}let f=rt("Plant forest",()=>u(0)),p=rt("Plant orchard",()=>u(1)),g=rt("Clear plot",()=>{if(!o||s>o.a.era)return;let m=a.indexOf(o);K.remove(o.root),a.splice(m,1),n.splice(m,1),o=null,l(),bt()}),x=rt("See flood",()=>Vn.value=s===3?0:1e3);return ys("Roots and roofs",()=>"<p>Choose Shape history. In the first two ages, plant forests 6 to 15 m apart. Each connected forest lowers the final flood by 1.22 m, up to 5 m. Orchards within 15 m of a forest support villages. Return to the planting era to clear land. Four linked forests and two villages unlock a new ending.</p>"),{before(m){s=Math.round(m);let d=Dt(2.04,3,m);e.position.y-=j.basin.drop*d,t.scale.y+=d*.13*j.basin.drop;for(let{a:y,live:_,camp:v,walker:b,root:S,stake:E,lamp:C}of a){let w=Dt(y.era,y.era+1.4,m);S.visible=m>=y.era-.03,_.visible=w>.01,_.scale.setScalar(.05+w),v.visible=!!(y.type&&y.link&&w>.65),v.position.y=ft(0,e.position.y-S.position.y+.18),E.visible=C.visible=w<.3,v.visible&&(b.position.set(3*N(gt),0,2.6),b.rotation.y=oe(gt)>0?-xe/2:xe/2,b.tick(gt,!0))}},after(){o=a.find(({a:m})=>Math.hypot(m.x-L.x,m.z-L.z)<6),h.textContent=r?"Story trail":"Shape history",f.hidden=p.hidden=!r||s>1,g.hidden=!r||!o||s>o.a.era,x.hidden=!r,x.textContent=s===3?"First age":"See flood",r&&(Ft(s>1?"Inspect the new shoreline. Rewind to change it.":o?"Walk 6 to 15 m to link another plot.":"Plant two neighboring forests. Add an orchard nearby."),Kt(j.basin.groves+" linked forests    "+j.basin.villages+" villages    Flood reduced "+j.basin.drop.toFixed(1)+" m"))}}}function k1(i,e){let{root:t,close:n}=_u("Lifeboat",e[i][5]+" orbit",new us(2234691,.004)),s=j.fleet??={jobs:[],cells:0,engine:0},r=ne(0,0,15),o=ne(),a=te(t);F(a,yt,16774085,0,0,0,.78,3,.8).rotation.x=-xe/2,F(a,fe,2504024,0,.35,-.42,.39,.44,.55);for(let D of[-1,1])we(a,15172430,.66*D,0,.42,.96,.23,1.3).rotation.y=D*.48;let c=F(a,yt,10091519,0,0,1.8,.36,2,.3,!0);c.rotation.x=xe/2;let l=ne(0,0,15),h=Ye(t,0,0,15,3,7864266);h.rotation.x=xe/2;for(let D=0;D<8;D++)we(t,9296854,3*oe(D*xe/4),0,15+3*N(D*xe/4),.38,.48,.63);let u=F(t,fe,e[i][4],0,-2,0,5.4),f=Ye(t,0,-.3,0,6,16756089);f.rotation.x=xe/2;for(let D=0;D<26;D++){let U=D*2.399,B=1-D/13,z=Math.sqrt(1-B*B),q=te(u,5.12*z*oe(U),5.12*B,5.12*z*N(U));q.quaternion.setFromUnitVectors(ne(0,1,0),q.position.clone().normalize()),F(q,Ue,3621471,0,.18,0,.24,.62+D%4*.18,.24),F(q,fe,16764544,0,.69+D%4*.09,0,.14,.12,.14,!0)}let p=[],g=Pi(i+2026);for(let D=0;D<460;D++){let U=g(en),B=23+g(11),z=g(.63);p.push([B*oe(U),-6+g(2),B*N(U),z,z,z,D%2?5852528:14001556])}Pe(t,xt,p,!1);let x=[];for(let D=0;D<1e3;D++)x.push([g(125)-62,-8-g(9),g(125)-62,.055,.055,.055,15334399]);Pe(t,xt,x,!1,new Lt);let m=St(3,D=>{let U=te(t);return F(U,Ue,14731181,0,0,0,.65,1.3,.65),Ye(U,0,.3,0,1.5,16767570).rotation.x=xe/2,U}),d=St(9,()=>F(t,xt,16768884,0,0,0,.12,.11,.26,!0)),y=-1,_=0,v=100,b=0,S=0,E;function C(){r.copy(l),o.set(0,0,0),v=100,y=-1,S=b=0}function w(){M()||!S&&v>=9&&(v-=9,S=.55,Ge(18))}function M(){return r.distanceTo(l)>3||s.cells<2||s.engine>=4?!1:(s.cells-=2,s.engine++,bt(),Ge(29),Ke("Thrusters improved."),!0)}function T(){b=.72}function R(D){_+=D;let U=Xi().applyAxisAngle(ne(0,1,0),-qe);b=ft(0,b-D),S=ft(0,S-D);let B=Math.ceil(D*90);for(let ie=0;ie<B;ie++){let ce=D/B;if(r.distanceTo(l)<2.95&&U.length()<.01&&o.length()<.55){o.set(0,0,0);continue}if(o.addScaledVector(r,-ce*(170+i*35)/Math.pow(ft(5,r.length()),3)),v>0&&(o.addScaledVector(U,(8+s.engine*2)*(S?3:1)*ce),v=ft(0,v-ce*(["sky","duet"].includes(j.deep?.fate)?.6:1)*(U.length()*2+(b?1:0))),b&&o.multiplyScalar(Xt(-5*ce))),o.clampLength(0,21),r.addScaledVector(o,ce),r.length()<5.7||r.length()>41||v===0){C(),Ke("Lifeboat recovered. Try a wider orbit.");break}}let z=l,q=1/0;m.forEach((ie,ce)=>{let le=ce*en/3+1.02+i*.33+(ce===1?-1:1)*_*(.09+i*.012),pe=11+ce*3;ie.position.set(pe*oe(le),0,pe*N(le)),ie.visible=!s.jobs.includes(i*3+ce)&&y!==ce,ie.rotation.y=_;let Ne=ie.position.distanceTo(r);ie.visible&&y<0&&Ne<q&&(z=ie.position,q=Ne,E=ce)}),y<0&&q<2.4&&o.length()<5&&(y=E,Ge(23),z=l),r.distanceTo(l)<3&&o.length()<4&&(v=100,y!==-1&&(s.jobs.push(i*3+y),s.cells++,y=-1,bt(),Ge(32),Ke("Crew home. Two cells upgrade the engine at the dock."))),a.position.copy(r),o.length()>.3&&(a.rotation.y=Math.atan2(-o.x,-o.z)),c.visible=U.length()>.1,c.scale.y=S?4:1.5+.21*N(48*_),u.rotation.y=_*.2,d.forEach((ie,ce)=>{ie.position.lerpVectors(r,z,(ce+1)/10),ie.lookAt(z)});let X=y!==-1?"Return to the green dock below 4 m per second.":q===1/0&&y===-1?"All three crews are safe. Visit another planet.":q<5?"Brake below 5 m per second to catch the pod.":"Thrust with WASD. Brake near a gold pod. Avoid the planet.";bu(X,Math.round(o.length())+" m per second    Fuel "+Math.ceil(v)+"    "+s.jobs.length+" of 15 crews",r.distanceTo(l)<=3&&s.cells>=2&&s.engine<4?"Upgrade":"Boost","Brake","Land"),Ae.position.set(r.x*.72,39,r.z*.72+9),Ae.lookAt(r.x*.72,0,r.z*.72)}nn={pos:r,vel:o,pods:m,base:l,get cargo(){return y},change:w,use:T,update:R,retry:C,leave:n},R(0)}function O1(i){let e=[["Ada",1,3,"When my wife died I planted lavender on her grave. I thought she might follow the smell back.","We planted the cuttings together. She knew me by the dirt under my nails.","I left a sprig on the ferry seat. The woman beside me reached for my hand."],["Sol",7,2,"I promised my father I would finish his kiln. I was twelve. I never even liked clay.","Father handed me his apron. I hung it on the wall. Today we made bread instead.","He waved from the chimney. For once he let me choose where to go."],["Kit",6,4,"I watched that roof every night. My mother kept the telescope pointed at our window.","The telescope was still warm. She taught me the names of my own stars.","I took the lens with me. Now every ship has a way to find north."]],t=j.passages??=[],n=!1,s=!1,r=100,o=0,a=0,c=bn(!0),l=F(c,yt,6881270,0,.93,.12,.53,1.4,.53,!0),h=[16760663,9564671,15964368],u=new Bi(16766070,0,12);K.add(u);let f=vr.map((_,v)=>{let b=i(v),S=te(K,b.x,b.y,b.z);F(S,Ue,4862267,0,3,0,.24,6,.24);let E=F(S,fe,16768100,0,6.2,0,.74,1.42,.74,!0),C=Ye(S,0,1,0,10,16761686);return C.rotation.x=xe/2,{v:b,a:S,flame:E}}),p=St(4,_=>{let v=te(),b=Pi(_+34),S=[],E=[];for(let M=0;M<40;M++)S.push([b(27)-13,35+b(6),b(27)-13,6,4,7,3748437]);for(let M=0;M<140;M++)E.push([b(28)-14,b(34),b(28)-14,.049,1+b(3),.049,12430586,0,0,.14]);Pe(v,xt,S,!1);let C=Pe(v,Nt,E,!1,new Lt),w=Ye(v,0,.7,0,19,13082879);return w.rotation.x=xe/2,{a:v,streak:C}}),g=rt("Night watch",()=>{n=!n,s=!1,r=100,o=t.length,a=0}),x=rt("Change shore",()=>{a=1-a,Ge(20)}),m,d=rt("Face lantern",()=>{m&&(qe=Math.atan2(L.x-m.x,L.z-m.z),It=-.06)});ys("Night watch",()=>"Meet a traveler at the lantern. Take them home to make future crossings brighter or guide them to the gate to quiet a storm. Fly clear of violet rain. Rest near an island to refill the light. "+t.map((_,v)=>e[v][4+_]).join(" "));let y=(_,v)=>{let b=v||t.length===3;g.hidden=b,g.textContent=n?"End watch":"Night watch";let S=n&&!b;x.hidden=!S||!s,d.hidden=!S;let E=!1,C=!1;if(f.forEach(({v:z,a:q,flame:O},X)=>{let ie=t.some((ce,le)=>!ce&&e[le][2]===X);q.visible=S||ie,O.scale.y=1.5+.4*N(dt*4+X),Math.hypot(z.x-L.x,z.z-L.z)<18&&(C=!0)}),p.forEach(({a:z,streak:q},O)=>{z.visible=S&&O>=t.filter(Boolean).length,z.position.set(136*N(dt*.23+O*1.73),0,-170+87*O+24*oe(dt*.28+O)),q.position.y=-(dt*18)%4,z.visible&&Math.hypot(z.position.x-L.x,z.position.z-L.z)<19&&(E=!0)}),c.visible=S,u.intensity=S?r*.54:0,!S)return;let[w,M,T,R,D,U]=e[o];l.material=wu(h[o]),m=f[s?a?5:T:M].v;let B=Math.hypot(L.x-m.x,L.z-m.z);if(s){if(c.wave(dt,!1),c.tick(dt,!0),c.position.lerp(L.clone().add(ne(1.8*oe(qe),1.8,-1.8*N(qe))),1-Xt(-_*4)),c.rotation.y=qe,r=_t(r+_*(C?28:E?-26:-4+t.filter(z=>!z).length),0,100),!r){s=!1,a=0,r=100,Ke(w+" returned to the first lantern. Take shelter between flights.");return}if(B<12&&Xe(L.y-m.y)<18){t.push(a),bt(),n=!1,s=!1,Vt(w,a?U:D,m.clone().add(ne(0,3,0)),6,8);return}}else if(c.position.copy(m).add(ne(2,0,0)),c.tick(dt,!1),c.wave(dt,!0),B<12&&Xe(L.y-m.y)<18){s=!0,r=100,Vt(w,R,m.clone().add(ne(0,2,0)),5,6);return}u.position.copy(c.position).add(ne(0,2,0)),x.textContent=a?"Take home":"Take to gate",Ft((E&&!C?"Leave the rain! ":"")+(s?"Guide "+w+" to ":"Meet "+w+" at ")+vr[s?a?5:T:M][4]+"."),Kt(si(m)+"    Lantern "+Math.round(r)+"    "+t.length+" of 3")};return Object.defineProperty(y,"active",{get:()=>n}),y}function Tc(i,e){let t=te(i),n=new ni(3.6,6.4,10,32).rotateX(-xe/2);t.scale.setScalar(e);let s=n.attributes.position,r=s.array.slice(),o=new Nn({color:2000284,emissive:343634,side:In,roughness:.46}),a=F(t,n,o);a.frustumCulled=!1,F(t,fe,1193041,0,0,0,2.05,.53,.95),F(t,fe,10090971,.26,-.19,0,1.79,.4,.85);for(let h of[-1,1])F(t,fe,595243,1.32,.13,h*.58,.31,.24,.21),F(t,fe,16772508,1.43,.16,h*.74,.121,.123,.09,!0),F(t,fe,5366739,1.66,-.12,h*.51,.7,.13,.17).rotation.z=-.18;let c=St(9,h=>F(t,fe,5636077,1.35-h*.34,.52-.014*(h-4)**2,0,.12,.06,.1,!0)),l=St(13,h=>F(t,fe,5362893,0,0,0,.3,.17-h*.011,.17-h*.011));return t.swim=(h,u=0)=>{for(let f=0;f<s.count;f++){let p=r[3*f+2],g=Xe(p)/3.2,x=r[f*3];s.setXYZ(f,x*(1-.96*g**1.6)-.75*g,.18+g**1.6*(1.26*N(2.6*h-g*1.8+x*.22)-.33),p)}s.needsUpdate=!0,n.computeVertexNormals(),c.forEach((f,p)=>f.scale.y=.065+.11*u+.03*N(h*4-p)),l.forEach((f,p)=>f.position.set(-1.48-p*.29,(p+1)*.044*N(2.6*h-.33*p),.041*p*oe(2*h-.25*p)))},t}var fa=[["The dry dock","A tapping comes through the soles of your boots. The miners left this shaft forty years ago."],["Sunken garden","Something brushes your helmet. A young bell ray is copying the rhythm of your steps."],["Glass lung","The colony is using her mother's song to keep the air pumps turning. The little one knows the tune."],["The foundry","A mechanic scratched a message into the lift. We tried to move the mother. She kept coming back for her calf."],["Two heartbeats","The last lift has room for the calf. You can lead her into orbit or release her here with her mother."]];function B1(i){let e=j.deep??={stage:0,notes:[]},t=rt("Follow the song",()=>{!nn&&!Qe&&!t.hidden&&V1(e)}),n=Tc(K,1.08),s=Tc(K,1.9);return ys("The bell below",()=>"Follow the song to enter the old mine. Move with A and D. Space reverses gravity. Q calls to the calf. R resets the current chamber. "+e.notes.length+" of 4 songs heard. "+fa.slice(0,e.stage+1).map(r=>r[1]).join(" ")+(e.fate?e.fate==="duet"?" The four notes let the family migrate together. Both the skiff and the receivers benefit.":e.fate==="sky"?" The calf circles Home. Your skiff uses less fuel.":" The family sings below the pumps. Radio tuning is more forgiving.":"")),(r,o)=>{if(t.hidden=!!o,t.textContent=e.fate?"Visit the rays":e.stage?"Return below":"Follow the song",n.visible=e.fate==="sky"||e.fate==="duet",s.visible=e.fate==="duet",n.visible){let a=dt*.18;n.position.copy(i[0].position).add(ne(20*N(a),14+2*oe(2*a),20*oe(a))),n.rotation.y=a,n.swim(dt),s.visible&&(s.position.copy(n.position).add(ne(0,6,0)),s.rotation.y=a,s.swim(dt*.68))}}}var z1=[[[12,"floor",2.3],[27,"roof",3],[43,"floor",3.5]],[[10,"roof",2],[20,"floor",2],[32,"door",1],[45,"roof",3]],[[11,"floor",2],[26,"tide",2],[40,"floor",2],[50,"latch",1]],[[10,"tide",1.6],[20,"roof",2],[31,"door",1],[40,"floor",2],[50,"tide",1.5]],[]];function V1(i){let e=i.stage,{root:t,close:n}=_u(fa[e][0],"The bell below",new us(598586,.023)),s=bn();t.add(s),F(s,fe,13034715,0,1.97,0,.43,.44,.41),F(s,fe,796739,0,1.97,-.23,.39,.34,.27),F(s,fe,9435647,0,2.18,-.412,.23,.036,.09,!0),we(s,15770675,0,1.33,.34,.59,.84,.32);let r=Tc(t,.64),o=Tc(t,3.6),a=Ye(t,0,0,.4,1,8847346),c=new Bi(9502705,17,10);t.add(c);let l=ne(),h=te(t);h.add(s),s.position.y=-1.06;let u,f,p,g,x,m,d,y=[],_=0,v=0,b=-1,S=!0,E=0,C=0,w=0,M=!1,T=0,R=5,D=0,U=[13,20,25,32];function B(){if(!u)return;let H=new Set([fe,xt,yt,Nt,Ue,...Object.values(Er)]);u.traverse(Q=>{Q.geometry&&!H.has(Q.geometry)&&Q.geometry.dispose(),Q.material&&!H.has(Q.material)&&Q.material.dispose(),Q.isInstancedMesh&&Q.dispose()}),t.remove(u)}function z(){l.set(2,1.06,0),_=v=T=C=w=E=0,b=-1,S=!0,M=!1,R=6,r.position.set(-1,3,0)}function q(){B(),z(),$("h1").textContent=fa[e][0],u=te(t);let H=Pi(310+e),Q=[6547150,9631379,7454719,16758109,16768401][e],be=[1064268,1063987,1780311,4793659,1386568][e];K.fog.color.set(be),y=St(12,Te=>{let ae=te(u),ue=Te*6-3,me=1.8+H(8),Ee=e===1||e===4;if(Ee){F(ae,fe,Q,0,0,0,.66,.44,.48,!0);for(let Be=-1;Be<=1;Be++)F(ae,Ue,Q,Be*.28,-.7,0,.025,1.2,.025,!0)}else if(e===2)F(ae,yt,8699084,0,0,0,.47,3,.53),F(ae,yt,3237546,0,-1.92,0,.47,.84,.53).rotation.x=xe;else{F(ae,Ue,2504517,0,0,0,.72,2,.72);for(let Be of[-1,1])F(ae,Ue,Q,0,.68*Be,0,.75,.08,.75,!0)}return{a:ae,x:ue,y:me,coral:Ee}});let Ie=[],de=[],Me=[],ht=[],k=[];we(u,be,32,6,-49,175,95,1);for(let Te=0;Te<190;Te++){let ae=H(125)-32,ue=-8-H(37),me=H(37)+9;Ie.push([ae,-9,ue,H(5)+1,me,4,be,.1,H(6),H(.42)-.21]),de.push([ae,25,ue,H(4)+1,H(40)+10,4,1519940,xe,H(6),H(.32)-.16])}for(let Te=0;Te<320;Te++){let ae=H(104)-22,ue=-2-H(7),me=Te%2?1:-1,Ee=me>0?0:12,Be=.5+H(5);if(de.push([ae,Ee,ue,.3+H(1.35),Be,1,Te%4?2315110:1455434,me>0?0:xe,H(4),H(.6)-.3]),Te%3===0){let ot=H(2)+.24;k.push([ae,Ee+me*ot*.5,ue,.049,ot,.049,2387568]),Me.push([ae,Ee+me*ot,ue,.34,.22,.34,Q])}}for(let Te=0;Te<600;Te++)ht.push([H(105)-22,H(20)-4,-H(20)-1,.037,.04,.04,Te%3?Q:16757851]);for(let Te of[0,12]){let ae=Te?-1:1;we(u,1255478,31,Te-ae*1.35,0,95,2.7,3),we(u,Q,31,Te-ae*.09,1.51,95,.085,.1,!0);for(let ue=-5;ue<34;ue++){let me=ue*2.2;Ie.push([me,Te-ae*.57,1.56,2.12,1,.28,2773345]),ht.push([me,Te-ae*.53,1.72,.41,.058,.08,Q])}}Pe(u,Nt,Ie,!1),Pe(u,yt,de,!1),Pe(u,Ue,k,!1),Pe(u,fe,Me,!1,new Lt),Pe(u,xt,ht,!1,new Lt),d=St(6,Te=>{let ae=te(u,Te*13,6,-5-Te%2*3);Ye(ae,0,0,0,6,3302772),Ye(ae,0,0,0,5.78,2443351);let ue=[];for(let me=0;me<18;me++){let Ee=me*en/18;ue.push([5.85*oe(Ee),5.85*N(Ee),0,.76,.18,.3,4352624,0,0,Ee])}return Pe(ae,Nt,ue,!1),ae}),f=z1[e].map(([Te,ae,ue])=>{let me=te(u,Te,6,0);if(ae==="door"||ae==="latch"){we(me,1651791,0,0,0,1.4,12,.74);for(let Be=-5;Be<=5;Be++)we(me,16746087,0,Be,0,1.58,.13,.84,!0)}else{let Be=ae==="tide"?1.85:2.6;F(me,fe,10562628,0,0,0,ue,Be,.71);for(let ot=0;ot<14;ot++){let et=en*ot/14;F(me,yt,16741981,ue*.8*oe(et),Be*.8*N(et),0,.29,1.34,.32,!0).rotation.z=et-xe/2}}return{x:Te,kind:ae,w:ue,a:me}}),m=e===2,x=te(u,35,11.66,0),x.visible=m,we(x,16765539,0,0,0,3,.5,1.2,!0),Ye(x,0,-1.7,0,.77,16765539);let ut=[[20,1],[15,11],[19,1],[25,1],[0,0]][e];g=Tn(u,ut[0],ut[1],0,Q),p=te(u,e===4?25:58,6,-.4);for(let Te of[-1,1])Ye(p,0,4.4*Te,0,1.42,Te>0?15979125:9699305),we(p,Q,1.6,3*Te,0,.11,6,.16,!0);e===4?(o.visible=i.fate!=="sky",o.position.set(24,6,-10)):o.visible=!1}function O(){Qe||!S||(b*=-1,S=!1,v=b*3.2,Ge(b>0?26:14))}function X(){return e===4&&!i.fate&&i.notes.length===4&&l.x>14}let ie=()=>e===4&&!i.fate&&i.notes.length<4&&l.x<6;function ce(){if(ie()&&!Qe){e=[0,1,2,3].find(H=>!i.notes.includes(H)),i.stage=e,i.returnToLift=!0,bt(),q(),Ne(0);return}if(X()&&!Qe){i.fate="duet",bt(),Ge(25),Ge(32),Ge(41),Vt("An open sea","Your helmet plays all four notes. The pumps keep turning without her. Two shadows pass over the colony windows.",ne(21,6,-6),7,4);return}Qe||C>0||(C=2.6,a.position.copy(l),a.position.z=.52,Ge(U[e%4]),Ge(U[e%4]+7),g.visible&&g.position.distanceTo(l)<3.3&&(i.notes.push(e),g.visible=!1,bt(),Ke("The calf learned a new note.")),e===2&&Xe(l.x-35)<2&&l.y>9.5&&(M=!0,Ke("The brass brake released."),Ge(35)),f.some(H=>H.kind==="door"&&Xe(H.x-l.x)<9)&&(w=2.5+i.notes.length*.42))}function le(){if(e===4){i.fate||(i.fate=b>0?"sky":"deep",bt(),Vt(i.fate==="sky"?"A second moon":"The reunion",i.fate==="sky"?"She folds her fins and slips through the hatch. In orbit she pulls your lifeboat along in her wake.":"The calf answers her mother. Even the oldest receivers can hear both voices now.",l.clone(),6,3));return}e=i.returnToLift?4:e+1,delete i.returnToLift,i.stage=e,bt(),q(),Ne(0),Vt(...fa[e],ne(6,5,0),5,3)}function pe(H,Q){E+=H,C=ft(0,C-H),w=ft(0,w-H),_=un(_,Q*7.6,1-Xt(-H*16)),l.x=_t(l.x+_*H,.5,e===4?25:58),S||(v+=b*35*H,l.y+=v*H,(l.y>=10.94||l.y<=1.06)&&(S=!0,l.y=b>0?10.94:1.06,v=0));for(let{x:be,kind:Ie,w:de,a:Me}of f){if(Ie==="latch"||Ie==="door"){let ht=Ie==="latch"?M:w>0;Me.visible=!ht,!ht&&Xe(l.x-be)<1.23&&(l.x=be+(l.x>be?1:-1)*1.23,_=0);continue}if(Me.position.y=Ie==="tide"?6+4.14*N(2.35*E+be):Ie==="floor"?0:12,Xe(l.x-be)<de+.36&&Xe(l.y-Me.position.y)<(Ie==="tide"?2.56:3.34)){D++,z(),Ai=.35,Ge(-6),Ke("Back at the lift. Flip before the coral.");return}}S&&l.x>=(e===4?24.6:57.6)&&!i.fate&&le()}function Ne(H){T=un(T,b>0?xe:0,1-Xt(-H*10)),h.position.copy(l),h.rotation.z=T,s.rotation.y=(_<-.1?1:-1)*-b*xe/2,s.tick(E,Xe(_)>.25&&S),a.visible=C>1.6,a.scale.setScalar(.14+9*(2.6-C)),c.position.copy(l).add(ne(0,0,2.5)),y.forEach(({a:Ie,x:de,y:Me,coral:ht},k)=>{Ie.position.set(de+N(E*.5+k),Me+N(E*.79+k),-4-k%3),Ie.rotation.z=.23*N(E+k),ht&&(Ie.scale.y=.96+.26*N(E*2+k))}),d.forEach((Ie,de)=>Ie.rotation.z=N(E*.25+de)*.23),r.visible=e>0&&i.fate!=="sky",r.visible&&(r.position.lerp(i.fate==="deep"?ne(18,6+N(E),-5):ne(l.x-2.6,l.y*.63+2+N(E*2)*.52,-1.25),1-Xt(-H*4)),r.swim(E,C)),o.visible&&(o.swim(E*.52),o.position.y=6+N(.65*E)),g.visible=e<4&&!i.notes.includes(e),g.rotation.y=E*2,x.visible=m&&!M;let Q=f.find(Ie=>Ie.kind==="door"&&Ie.x>l.x-1&&Xe(Ie.x-l.x)<9),be=i.fate?"Your journey is saved. Return to the surface.":ie()?"Call here to revisit a missing song, or walk right to choose a lift.":X()?"Call now to free both rays, or choose a lift.":e===4?"Choose a lift. Ceiling leads to orbit. Floor reunites the family.":g.visible&&g.position.distanceTo(l)<3.3?"Call beside the crystal to learn its song.":Q?w>0?"The gate is open. Cross now.":"Call within nine meters of the striped gate.":m&&!M?"Reach the gold ceiling switch. Call to unlock the far gate.":e===0?"Move right with D. Flip gravity before red coral.":"Wait for rising coral to pass. Flip from solid ground.";bu(be,"Chamber "+(e+1)+" of 5    Songs "+i.notes.length+" of 4",ie()?"Revisit":X()?"Duet":C>0?C.toFixed(1)+" s":"Call","Flip","Surface"),R=un(R,_t(l.x+4,6,e===4?22:54),1-Xt(-H*8)),Ae.position.set(R,6,15),Ae.lookAt(R,6,0),Ht.position.set(R-7,19,9),Ht.target.position.set(R,5,0),Ht.target.updateMatrixWorld()}function Fe(H){let Q=Xi().x,be=Math.ceil(H*90);for(let Ie=0;Ie<be&&!Qe;Ie++)pe(H/be,Q);Ne(H)}q(),nn={update:Fe,use:O,change:ce,leave:n,retry:z,pos:l,get grounded(){return S},get failures(){return D},get t(){return E},get gates(){return f}},Ne(0),i.intro||(i.intro=!0,bt(),Vt(...fa[0],ne(6,6,0),5,2))}var H1=[["The first warning came in a paper boat.","The ink was still wet. I knew my own handwriting.","\u201COpen the river before they build the city.\u201D"],["At midnight the last ferry missed its turn.","Five transmitters went quiet, one after another.","Then a child broke the silence. \u201CCan anybody hear us?\u201D"],["My sister tied her red ribbon to my wrist before she left.","By sunrise, the knot had come undone.","A fox stepped out of the trees. It was wearing her ribbon."],["Grandfather made a tiny winter for every year he was away.","On the last night, a star fell out of the smallest globe.","His note said, \u201CBuild it a home before you bring it back.\u201D"],["My brother held the gate. I ran for the boat.","The bell rang once. Then I was back where I started.","This time I saw myself running. I knew how to get him out."]];function G1(i){let e=new $r,t=16764535,n=1644596,s=[13462608,1052207,13929064,3155011,1644864][i];e.fog=new us(s,[.034,.007,.039,.05,.024][i]),e.background=li(s);let r=new ao(16767895,2.5);r.position.set(-3,7,4),e.add(r,new oo(13363967,11625834,1.17));function o(g,x,m,d,y){let _=new Bi(d,y,18);return _.position.set(g,x,m),e.add(_),_}let a=o(-2,3,1,t,28),c=Pi(i+593),l=St(800,()=>[c(34)-17,c(22)-3,c(36)-25,.019,.019,.019,i===3?11988991:t]),h=Pe(e,xt,l,!1,new Lt),u=(g,x,m,d)=>(e.add(g),g.position.set(x,m,d),g),f=F(e,fe,i===4?10021631:16768913,-6,8,-24,4,4,4,!0),p;if(i===0){let g=we(e,3176320,0,-.6,0,80,1,80),x=Pe(e,Nt,St(490,()=>[c(32)-16,0,c(27)-18,.13+c(2),.012,.045,c()<.25?16764035:7388601]),!1,new Lt),m=te(e);for(let b=-6;b<=6;b++){let S=2+c(6),E=b*2.2;we(m,15382152,E,S/2,-10,2,S,3),F(m,yt,1600116,E,S+1,-10,1.57,2.42,1.6);for(let C=0;C<3;C++)we(m,t,E,S-1-C*1.5,-8.47,.38,.73,.1,!0)}let d=te(e,0,5,-6);F(d,Ue,5649715,0,0,0,2.1,.55,2.1).rotation.x=xe*.5,Ye(d,0,0,.36,2,t);for(let b=0;b<12;b++)we(d,t,1.78*N(b*xe/6),1.78*oe(b*xe/6),.37,.048,.22,.045,!0).rotation.z=-b*xe/6;for(let b of[-1,1])F(e,Ue,8929067,b*1.15,1,-6,.25,5,.25);let y=te(d);we(y,t,0,.8,.45,.12,1.75,.1,!0);let _=te(e);for(let b of[-1,1]){let S=we(_,16772553,0,.23,.25*b,2,.53,.033);S.rotation.x=b*.5,F(_,yt,16766623,b*.34,.48,0,.59,.98,.18).rotation.z=-b*.3}let v=F(_,fe,13513247,0,.29,.33,.16,.16,.05);p=(b,S,E)=>{let C=Dt(7,16,b)*2.8+.04*N(b*3);g.position.y=C-.52,x.position.y=C,x.position.x=N(b*.65),_.position.set(un(-3,1,Dt(0,12,b)),C+.06,-3+4*Dt(0,11,b)),_.rotation.set(.1*N(b*2),.3*N(b*.73),.08*oe(b*2.4)),v.rotation.z=b,y.rotation.z=-b*.75;let w=_.position;return S?S===1?[[w.x+1.9-E*2,w.y+1.1,w.z+2.3],[w.x,w.y+.38,w.z]]:[[-3+E*5,2+C*.7,5],[0,4,-6]]:[[8-E*5,7-E*4,10],[0,2,-5]]}}else if(i===1){f.visible=!1;let g=te(e,0,-18,-24);Ic(g,21,13325369);for(let y=0;y<6;y++)Ye(g,0,0,0,26+y*.87,15248509).rotation.x=1.31;g.rotation.z=.28;let x=[];for(let y=0;y<5;y++){let _=te(e,(y-2)*4,0,-9+Xe(y-2)*1.2);F(_,Ue,6058646,0,-1,0,.14,5,.14),Ye(_,0,1,0,.78,11001087),x.push(F(_,fe,8780543,0,1,0,.5,.5,.5,!0))}let m=te(e);F(m,fe,15262922,0,0,0,1.48,.74,.75);for(let y of[-1,1]){we(m,2706290,0,.13,y*1.5,1.7,.1,2.6);for(let _=0;_<6;_++)we(m,9428991,-.8+_*.31,.21,y*1.5,.03,.02,2.45,!0)}F(m,fe,9240063,-1.29,0,0,.35,.46,.46,!0);let d=Ye(m,0,0,0,1,9240575);p=(y,_,v)=>(m.position.set(-5+9*Dt(0,16,y),3+.7*N(y),1),m.rotation.z=-.18+.18*N(y),x.forEach((b,S)=>b.visible=y<5.6+S*.92||y>13&&S===2),d.visible=_===2,d.scale.setScalar(.5+y*2%5),_?_===1?[[-5+v*10,2,1],[0,.5,-9]]:[[m.position.x+3,5.6,6-v*2],[m.position.x,m.position.y,1]]:[[3,9-v*4,14],[0,2,-8]])}else if(i===2){we(e,7833409,0,-.15,0,56,.3,56),es(e,St(80,()=>[(c(13)+4)*(c(2)>1?1:-1),0,c(28)-19,1+c(1.7)]),[15569462,10893353,16760139]),Pe(e,yt,St(2800,()=>[c(27)-13,.1,c(24)-16,.042,.16+c(.25),.035,c()<.07?16772512:10400596,.32,0,.17]));let g=u(bn(),-1,0,0),x=u(wr(1),0,0,0),m=new ni(1,1,1,42),d=F(e,m,new Nn({color:15344667,side:In}));d.frustumCulled=!1;let y=o(1,3,-3,16759897,45);p=(_,v,b)=>{g.visible=_<9,g.position.set(-1,0,-1.55*_),g.tick(_,!0),x.visible=_>8,x.position.set(.45*N(.75*_),0,-8+8*Dt(8,14,_)),x.rotation.y=xe+.18*N(_),x.tick(_,_<14),d.visible=_<10.5;let S=m.attributes.position;for(let E=0;E<=42;E++){let C=E/42,w=_t((_-C*1.3)/9.6),M=-1+.38*N(_*2-C*4)+w,T=1.5+2.25*N(w*xe)+.35*N(C*7+_*2)-w*.42;for(let R=0;R<2;R++){let D=R?.12:-.12;S.setXYZ(E*2+R,M+D*oe(_+C*4),T+D*N(_+C*4),1.2-w*8+C*2.6)}}return S.needsUpdate=!0,m.computeVertexNormals(),y.position.z=x.position.z,v?v===1?[[2.5,3.4,-2-b*1.5],ne().fromBufferAttribute(S,38).toArray()]:[[1.7-b*.7,1.25,x.position.z+4.1-b],x.position.clone().add(ne(0,.96,0)).toArray()]:[[2.4-b*3,2.3,4-b*3],[-1,1.5,-_*.8]]}}else if(i===3){we(e,5451570,0,-.5,0,30,1,30);for(let d=0;d<26;d++){let y=c(28)-14,_=c(4);we(e,3481921,y,_,-7,.8,8,1.4),we(e,t,y,_+2,-6.25,.7,.09,.05,!0)}let g=[-1,0,1].map(d=>{let y=te(e,d*4,1.82,Xe(d)*-1.7);F(y,Ue,11895111,0,-1.58,0,1.55,.45,1.55);let _=F(y,fe,new io({color:11525631,opacity:.14,transparent:!0,depthWrite:!1,shininess:95}),0,0,0,1.86);Ye(y,0,0,0,1.87,16765062),F(y,fe,15508853,0,-.95,0,1.5,.45,1.5);for(let v=-1;v<=1;v++)F(y,yt,2382179,v*.71,-.15,0,.52,1.7,.52);return y}),x=Tn(e,0,0,0,16763990),m=o(0,3,1,t,25);p=(d,y,_)=>(g.forEach((v,b)=>v.rotation.y=.38*N(.55*d+b)),x.position.set(Dt(7,13,d)*2.18,2.6+N(d)*.18+N(xe*Dt(6,14,d))*2.3-Dt(11,15,d)*2,1.3*Dt(8,14,d)),x.rotation.y=d*1.8,x.scale.setScalar(.42),m.position.copy(x.position),y?y===1?[[2.5,3.5,4.5],x.position.toArray()]:[[4.2,2.7-_*1.7,5],x.position.clone().add(ne(-.45,0,0)).toArray()]:[[-8+_*6,5,8],[0,1.9,0]])}else{we(e,1651784,0,-.89,0,90,1,90);for(let v=-8;v<=10;v++)we(e,6768970,0,0,v,5,.22,.95);for(let v of[-3,3]){we(e,3355982,v,5,-5,1.3,10,2),we(e,t,v,5,-3.95,.17,10,.11,!0);for(let b=0;b<6;b++)F(e,Ue,5653568,v,0,b*2,.22,3,.22)}we(e,n,0,10,-5,8,1,3);let g=we(e,8537137,0,8,-5,5,8,.46),x=te(e,0,9,-3.7);F(x,new Ti(.52,1.16,2,24),14258481,0,-1,0),Ye(x,0,-2,0,1.17,t).rotation.x=xe/2;let m=u(bn(!0),1,.12,-4),d=u(bn(),0,.12,0),y=u(bn(),0,.12,0),_=new Lt({transparent:!0,opacity:.48,color:7012347});y.traverse(v=>{v.isMesh&&(v.material=_)}),p=(v,b,S)=>(m.tick(v,!1),m.wave(v,!0),m.rotation.y=xe,d.tick(v,!0),y.tick(v,!0),d.rotation.y=y.rotation.y=xe,d.position.z=-4+v%10.6*1.4,y.position.set(-1,.13,-4+(v-10.6)*1.85),y.visible=b===2,g.position.y=8-Dt(6,8,v)*4,x.rotation.z=.73*N(v*4)*Dt(4,7,v),b?b===1?[[-1,5,2],[0,6,-4]]:[[-3+S*4,2,d.position.z+5],[0,1.4,d.position.z]]:[[4-S*2,3,10],[0,1.8,d.position.z-1]])}return{set:e,frame(g){let x=Yt(2,Math.floor(g/5.3)),m=_t((g-5.3*x)/5.3),[d,y]=p(g,x,m);return h.rotation.y=g*.056,a.intensity=24+N(g*3)*4,Ae.up.set(0,1,0),Ae.position.set(...d),Ae.lookAt(...y),x}}}var Qe=null,j={},kn,xs,W1,lu,So=[["The water clock","The last letter from the capital arrived wet. It was dated three thousand years from tomorrow."],["A broken orbit","Five colonies drift in silence. Their emergency transmitters are buried just over the horizon."],["Borrowed breath","My sister walked into the valley as a human. At dawn a fox came back wearing her ribbon."],["The glassmaker","Grandfather left me a box of winters and a note. \u201CNever bring a naked star home.\u201D"],["The bell keeper","The bell tolls every twenty seconds. The dead repeat their last walk. Tonight, I need them to remember mine."]];function bt(){try{localStorage.setItem(lu,JSON.stringify(j))}catch{}}function Vt(i,e,t=null,n=5.6,s=0){Os(!1),Li(),Qe={title:i,line:e,t:0,duration:n,pos:Ae.position.clone(),q:Ae.quaternion.clone(),focus:t,wide:s},Qe.up=Ae.up.clone(),Qe.paused=!1,Qe.lastBeat=-1,$("#hold").textContent="Pause",$("#filmSound").textContent=Fs?"Sound on":"Sound off",$("#elapsed").style.transform="scaleX(0)",document.body.classList.remove("switching"),Object.keys(on).forEach(r=>on[r]=!1),Ri=[0,0],$("#subtitle").textContent=e,$("#sceneName").textContent=i,document.body.classList.add("movie"),Ge(7),Ge(19)}function Mr(){if(Qe){if(Ae.up.copy(Qe.up),Qe.stage){let i=new Set([Nt,xt,fe,Ue,yt,...Object.values(Er)]),e=new Set;Qe.stage.set.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()}),e.forEach(t=>{i.has(t)||t.dispose()}),j.seen=!0,bt()}Ae.position.copy(Qe.pos),Ae.quaternion.copy(Qe.q),Qe=null,document.body.classList.remove("movie")}}function Mu(i){let e=Qe;if(e.paused||document.hidden)return;e.t+=i;let t=_t(e.t/e.duration),n=Dt(0,1,t),s=1-n;if($("#elapsed").style.transform="scaleX("+t+")",e.stage){let c=e.stage.frame(e.t);c!==e.lastBeat&&(e.lastBeat=c,$("#subtitle").textContent=(Mo()?b1:H1[st])[c],$("#sceneName").textContent=c===0?So[st][0]:"",Ge([14,22,19][c]),Ge([21,26,31][c])),t>=1&&Mr();return}let r=ne(0,0,-1).applyQuaternion(e.q),o=e.focus||e.pos.clone().addScaledVector(r,st===3?10:16),a=ne(1,0,0).applyQuaternion(e.q).multiplyScalar((e.wide||6)*s);Ae.position.copy(e.pos).add(a).addScaledVector(Ae.up,(e.wide||5)*s*.71).addScaledVector(r,s*(st===3?3:4)),Ae.lookAt(o),Ae.quaternion.slerp(e.q,Dt(.43,1,t)),t===1&&Mr()}function si(i){let e=i.x-L.x,t=i.z-L.z,n=Math.atan2(e,-t)+qe;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(n*4/xe)%8+8)%8]+" "+Math.round(Math.hypot(e,t))+" m"}function Kt(i){$("#status").textContent!==i&&($("#status").textContent=i)}function X1(i){Mr(),document.body.classList.remove("conversation"),$("#book").hidden=!0,$("#status").textContent="",$("#tools").replaceChildren(),kn=xs=W1=null,lu="elsewhere.story.2."+(i===4&&!Qi&&!hn&&!Et?"coast":i),j={};try{j=JSON.parse(localStorage.getItem(lu))||{}}catch{}document.body.classList.remove("switching")}function rt(i,e){let t=document.createElement("button");return t.textContent=i,t.onclick=e,$("#tools").append(t),t}function Su(i){$("#entries").hidden=i!=="log",$("#manual").hidden=i!=="input",$("#session").hidden=i!=="time",$("#replay").hidden=i!=="log",$("#fresh").hidden=i!=="log"||!!Et||hn;for(let e of["log","input","time"])$("#"+e+"Tab").setAttribute?.("aria-pressed",String(i===e));$("#book").scrollTop=0}for(let i of["log","input","time"])$("#"+i+"Tab").onclick=()=>Su(i);function Sr(){Qe&&Mr(),Os(!1),Li();let i=$("#book");if(i.hidden=!i.hidden,i.hidden)return;$("#cameraSettings").hidden=Ro(),$("#tabs").hidden=!1,Su("log"),$("#session").innerHTML=Ru.report();let e=hn?Ao[st].name:Et?Eo[st][0]:Mo()?"The drowned coast":So[st][0],t=hn?Ao[st].start:Et?Eo[st][1]:Mo()?"Ivo traded his place on the last ferry for mine. I came back for him.":So[st][1];$("#entries").innerHTML="<small>"+Rc[st]+"</small><h2>"+e+"</h2><p>"+t+"</p><div id='objective'><small>Current task</small><p>"+$("#mission").textContent+"</p></div>"+(kn?.()||""),st===3&&!Et&&!hn&&!nn&&U1()}$("#journal").onclick=Sr;$("#close").onclick=Sr;$("#skip").onclick=Mr;$("#fresh").onclick=()=>{confirm("Start this story over? This clears its saved progress on this device.")&&(j={},bt(),Ii(st))};var wo=new Set;function Bd(){Qe&&Mr(),$("#book").hidden=!0;let i=yo;Vt(...So[st],null,15.9),Qe.stage=G1(st),yo=i,Mu(0)}function q1(){(!wo.has(st)||!j.seen)&&(wo.add(st),Bd())}function zd(){Qe&&(Qe.paused=!Qe.paused,$("#hold").textContent=Qe.paused?"Resume":"Pause")}$("#hold").onclick=zd;$("#filmSound").onclick=()=>{$("#sound").onclick(),$("#filmSound").textContent=Fs?"Sound on":"Sound off"};$("#rewatch").onclick=()=>{Qe&&(Qe.t=0,Qe.lastBeat=-1,Qe.paused=!1,$("#hold").textContent="Pause",Mu(0))};$("#replay").onclick=$("#opening").onclick=Bd;function Ci(i,e,t){return"<h3>"+i+"</h3>"+e.map((n,s)=>'<p style="opacity:'+(t(s)?1:.62)+'">'+(t(s)?"\u25C6 ":"\u25C7 ")+n+"</p>").join("")}var To=[["Snow leopard",11,15130055,1.22,23,"spots"],["Arctic fox",1,15660287,.84,16],["Yak",5,4601400,1.26,13,"horn"],["Snowy owl",6,16184034,1.24,30],["Mountain goat",9,14933962,.92,18],["Pronghorn",9,14259792,1,25],["Bison",5,5320482,1.43,16,"horn"],["Prairie dog",4,12023858,.8,9],["Kestrel",3,13402197,.58,34],["Coyote",7,11637865,.89,19],["Moose",2,6436645,1.38,17],["Black bear",5,2696760,1,14],["Wolverine",7,4730400,.7,14,"stripe"],["Goshawk",3,7570581,.85,35],["Tundra swan",10,16775153,2,26,"neck"],["Puma",11,11764561,1.24,26,"tail"],["Red panda",1,11485729,.87,11,"stripe"],["Musk deer",9,7692356,.76,15],["Vulture",10,5784368,2.5,27],["Luna moth",8,11534267,1.1,11],["Tiger",11,15239472,1.51,24,"stripe"],["Elk",2,10052928,1.18,21],["Peregrine",10,4413814,1.33,49],["Badger",7,6907753,.69,12,"mask"],["Monarch",8,16750636,.92,16],["Cheetah",11,16236622,1.17,38,"spots"],["Gazelle",9,14854001,.86,27],["Zebra",7,16512749,1.45,22,"stripe"],["Lion",11,13737289,1.44,21,"mane"],["Secretary bird",3,12830412,.91,23,"crest"],["Jaguar",11,14455584,1.31,22,"spots"],["Tapir",5,3617604,.72,12,"saddle"],["Macaw",10,14629168,1.61,32,"crest"],["Morpho",8,2468607,1.3,14],["Ocelot",11,12750935,.88,19,"spots"],["Caribou",2,9598308,1.1,19],["Silver fox",1,6713472,1.12,17],["Puffin",10,2633801,1.08,22,"bill"],["Mountain hare",4,15922687,1.14,16],["Lammergeier",3,9263422,1.42,36],["Fennec",1,16175760,.69,14,"ears"],["Oryx",9,14342335,1.16,26],["Jackal",7,10315316,.79,21],["Desert lynx",11,14915926,1.05,23,"ears"],["Barn owl",6,16113581,.97,27]],ms=i=>To[i-12]?.[1]??i;function Y1(i){let[,e,t,n,,s]=To[i-12],r=wr(e);r.scale.multiplyScalar(n),r.traverse(a=>{if(!a.isMesh)return;let c=a.material.color.getHex();[2694192,2826802,16756007,15389091,16700821,15386528,16771006].includes(c)||(a.material=wu(t))});let o=3154737;s==="mane"&&F(r,fe,8798756,0,1.26,-.65,.62,.67,.41),s==="saddle"&&F(r,fe,16644074,0,.9,.24,.73,.66,.53),s==="neck"&&(F(r,Ue,t,0,.55,-.5,.1,1,.1),F(r,fe,t,0,1,-.53,.18)),s==="bill"&&(F(r,yt,16747814,0,.26,-.76,.21,.54,.23).rotation.x=-xe/2),s==="crest"&&F(r,yt,16768097,0,.6,-.43,.15,.51,.1);for(let a of[-1,1]){if(s==="ears"&&(F(r,yt,t,a*.27,1.66,-.72,.16,.65,.12).rotation.z=-a*.32),s==="horn"&&(F(r,yt,14991766,a*.46,1.34,-.77,.16,.81,.1).rotation.z=-a*1.1),s==="stripe")for(let c=0;c<5;c++)F(r,fe,o,a*.29,1,.24*c-.48,.16,.39,.055).rotation.x=.19;if(s==="spots")for(let c=0;c<10;c++)F(r,xt,o,a*.389,.82+.21*(c%2),.11*c-.47,.043,.077,.065);s==="mask"&&F(r,fe,16775402,a*.15,1.25,-1.1,.053,.25,.11)}return e===11&&(F(r,fe,t,0,.94,1.26,.11,.12,.78).rotation.x=-.19),r}function Z1(i,e,t){let n=j.hunt??={cleared:[],drops:[],amber:0,power:0,heart:0},s=[];To.forEach(([,_],v)=>{let b=Math.floor(v/5),S=(b%3-1)*600,E=(Math.floor(b/3)-1)*600;for(let C=0;C<9;C++){let w=42+C*29,M=1.257*(v%5)+C*2.4;e(v+12,S+w*N(M),E-w*oe(M))}}),e(32,-9,-12),e(34,6,-10),e(36,12,-23);for(let _=0;_<27;_++){let v=(_%3-1)*600+[-145,15,144][Math.floor(_/9)],b=(Math.floor(_/3)%3-1)*600+[90,-46,-164][Math.floor(_/9)],S=ne(v,i(v,b),b),E=_>=18,C=te(K,v,S.y,b);for(let B=0;B<5;B++)F(C,yt,4796500,3*N(B*1.25),1,3*oe(B*1.25),.42,3+B*.61,.4);let w=F(C,fe,16729190,0,5,0,.8,1.5,.8,!0),M=te(),T=te(M,0,1.4,0);F(T,fe,2104370,0,0,0,1.3,1.5,1.15);for(let B of[-1,1])F(T,yt,7353169,B*.72,1.3,0,.33,1.89,.3).rotation.z=-B*.28,F(T,fe,16737615,B*.38,.22,-1.04,.26,.092,.11,!0);let R=Ye(M,0,.13,0,5,16729139);R.rotation.x=xe/2,E&&T.scale.setScalar(1.45),M.position.copy(S);let D=Tn(K,v,S.y+1,b,16767071),U=n.drops.find(B=>B.id===_);U&&D.position.fromArray(U.at),s.push({m:M,origin:S,fire:w,face:T,danger:R,drop:D,id:_,hp:E?14:6,boss:E,wind:0,cool:0})}let r=0,o=null,a=0,c=6+n.heart*2,l=0,h=!1,u=!1,f=Ye(K,0,0,0,1,16772242);f.rotation.x=xe/2;function p(){if(u||a>0||!o)return;let _=ms(r),v=[3,6,8,10].includes(_)?29:[2,5,9].includes(_)?9:14;if(o.m.position.distanceTo(L)>v)return Ke("Get closer. Range "+v+" m.");a=_===11?.32:.67,f.position.copy(o.m.position),f.position.y+=.6,o.face.rotation.z=.26,o.hp-=([2,5,9].includes(_)?4:_===11?2:1)+n.power,Ge(7),o.cool+=.13,o.hp<=0&&(n.cleared.push(o.id),o.drop.position.copy(o.m.position),o.drop.position.y+=1,n.drops.push({id:o.id,at:o.drop.position.toArray()}),o=null,bt(),Ke("Collect the amber where the shade fell."))}let g=rt("Strike",p),x=rt("Hunt shades",()=>{if(h=!h,h){let _=s.filter(v=>!n.cleared.includes(v.id)).sort((v,b)=>v.m.position.distanceTo(L)-b.m.position.distanceTo(L))[0];_&&(qe=Math.atan2(L.x-_.m.position.x,L.z-_.m.position.z),It=-.13)}});function m(_){let v=n[_]+1;n.amber<v||n[_]>=4||(n.amber-=v,n[_]++,c=6+2*n.heart,bt(),Ge(23))}let d=rt("Power",()=>m("power")),y=rt("Heart",()=>m("heart"));return{attack:p,log:()=>"<h3>The hollow court</h3><p>Press B near a shade to strike. Leave its red circle before the pulse. Birds can strike from above. Cats strike quickly. Heavy forms hit hardest. Walk into amber to collect it. Spend it on power or health.</p><p>"+n.cleared.length+" of 27 dens cleared. Amber "+n.amber+". Power "+n.power+". Hearts "+(6+2*n.heart)+".</p>"+t.map((_,v)=>"<p>"+_+". "+To.slice(v*5,v*5+5).map(b=>b[0]).join(", ")+"</p>").join(""),tick(_,v,b){u=b,r=v,a=ft(0,a-_),l=ft(0,l-_),f.visible=a>.02,f.scale.setScalar(1+(1-a/.68)*4);let S=1/0,E=null,C=null;o=null;for(let w of s){let{m:M,origin:T,fire:R,danger:D,drop:U,face:B}=w,z=n.cleared.includes(w.id);if(R.visible=M.visible=!z,U.visible=z&&n.drops.some(O=>O.id===w.id),U.visible&&(U.rotation.y=dt*3,U.position.distanceTo(L)<4?(n.drops=n.drops.filter(O=>O.id!==w.id),n.amber+=w.boss?3:1,c=6+n.heart*2,Ge(27),bt(),Ke("Amber collected. Choose power or health.")):(!C||U.position.distanceTo(L)<C.distanceTo(L))&&(C=U.position)),z)continue;let q=M.position.distanceTo(L);if(q<S&&(S=q,E=M.position),!(q>43||b||!h&&q>22&&!w.wind)){if((!o||q<o.m.position.distanceTo(L))&&(o=w),B.rotation.z*=Xt(-9*_),B.rotation.y=Math.atan2(M.position.x-L.x,M.position.z-L.z),B.position.y=1.7+.26*N(dt*4),w.cool=ft(0,w.cool-_),D.visible=w.wind>0,w.wind>0)w.wind-=_,D.scale.setScalar(1+.08*N(dt*24)),w.wind<=0&&q<5.5&&l<=0&&(l=1,c-=w.boss?3:2,Ai=.42,Ge(-6),c<=0&&(L.set(0,i(0,0),3),c=6+n.heart*2,l=4,Ke("Your sister calls you back to the tree.")));else if(q<5&&!w.cool)w.wind=1.15,w.cool=2.5;else if(q>2&&T.distanceTo(L)<47){let O=L.clone().sub(M.position).setY(0).normalize();M.position.addScaledVector(O,_*(w.boss?6:4)),M.position.y=i(M.position.x,M.position.z)}}}x.textContent=h?"Return to trail":"Hunt shades",g.hidden=!o||b,g.textContent="Strike   B";for(let[w,M,T]of[[d,"power","Power"],[y,"heart","Health"]])w.hidden=n.amber<=n[M]||n[M]>=4,w.textContent=T+"   "+(n[M]+1)+" amber";b||(o?(Ft(o.wind>0?"Dodge the red circle!":"Press B to strike the shade. Move closer for a hit."),Kt("Health "+c+"    Shade "+o.hp+"    "+si(o.m.position))):C&&(h||C.distanceTo(L)<32)?(Ft("Collect amber"),Kt(si(C))):h&&(Ft(E?"Follow the red flame. Defeat its shade.":"All dens are clear."),Kt(n.cleared.length+" of 27    "+(E?si(E):""))))}}}function bn(i=!1){let e=te(),t=te(e,0,1.03,0),n=[],s=i?14121253:1855575,r=2365748,o=10904392,a=2956325;F(t,Ue,s,0,.27,0,.33,.76,.24),F(t,fe,o,0,.92,-.035,.248,.298,.24),F(t,fe,a,0,1,.034,.285,.296,.27),i||F(t,fe,a,0,1.27,.13,.169,.17,.16),i&&(F(t,fe,2311774,0,1.17,0,.32,.23,.32),F(t,Ue,3696513,0,1.07,0,.34,.09,.34),e.scale.setScalar(.91));let c=[];for(let h of[-1,1])c.push(F(t,fe,2431008,h*.108,.927,-.25,.027,.046,.018)),F(t,fe,o,h*.235,.925,0,.053,.082,.05),we(t,a,h*.105,.998,-.243,.077,.018,.017);F(t,fe,7025444,0,.825,-.251,.045,.012,.012),F(t,Ue,i?4426400:14632994,0,.68,0,.345,.17,.31),F(t,Ue,14653769,0,.026,0,.346,.083,.245),we(t,7354659,0,.34,.275,.49,.51,.18),we(t,13139777,0,.46,.33,.52,.23,.16),we(t,16764003,0,.36,.42,.09,.14,.036);for(let h of[-1,1]){let u=te(t,.161*h,-.05,0),f=te(t,.389*h,.55,0);F(u,Ue,3485760,0,-.32,0,.139,.65,.133),F(u,Ue,r,0,-.76,0,.132,.36,.131),F(u,fe,r,0,-.9,-.06,.137,.115,.21),F(f,Ue,s,0,-.245,0,.112,.59,.113),F(f,fe,o,0,-.62,0,.094,.15,.095),n.push(u,f)}let l=te(t,-.19,.64,.3);for(let h=0;h<8;h++){let u=te(l,0,0,.15);we(u,i?5618640:15680793,0,0,0,.16,.025,.185),l=u}return e.wave=(h,u)=>{u?(n[1].rotation.x=2.36+.25*N(h*4),n[1].rotation.z=-.32+.17*oe(4*h)):n[1].rotation.z=0},e.tick=(h,u)=>{for(let g of c)g.scale.y=.046*(1-.94*Dt(.988,1,oe(h*1.9)));t.rotation.y=u?.084*N(10*h):.08*N(h*1.1),t.rotation.z=.021*N(h*(u?10:1.7));let f=u?N(h*10):.035*N(h*2);t.position.y=1.03+Xe(f)*.06,n.forEach((g,x)=>g.rotation.x=f*(x===0||x===3?.65:-.65));let p=l;for(let g=0;g<8;g++,p=p.parent)p.rotation.x=.13*N(5*h+g*.5)+(g===7?u?.2:.84:0),p.rotation.y=.15*oe(h*3-g*.42)},e}var $i=["Human","Fox","Stag","Eagle","Hare","Bear","Owl","Wolf","Moth","Ibex","Raven","Lynx",...To.map(i=>i[0])];function wr(i){if(i>=12)return Y1(i);if(!i)return bn();if(i===1){let h=Id(0,K);return F(h,Ue,15680793,0,1,-.54,.44,.13,.42),h}if([3,6,8,10].includes(i)){let h=Id(i===8?2:1,K);if(i===8&&(h.scale.setScalar(1.4),h.remove(...h.children.filter(u=>u.isLight))),i===6||i===10)if(h.traverse(u=>{u.isMesh&&(u.material=wu(i===6?13087639:2303548))}),i===6){F(h,fe,16772557,0,.34,-.54,.42,.4,.32);for(let u of[-1,1])F(h,fe,16756007,u*.145,.37,-.81,.092)}else h.scale.setScalar(.67);return h}let e=te(),t=i===4?.47:i===5?1.48:i===2?1.27:1,n=[0,0,10375987,0,14138020,5715497,0,7172483,0,9594183,0,14060359][i],s=2826802;e.scale.setScalar(t);let r=[],o=i===2||i===9,a=i===5,c=o?1.25:.88;F(e,fe,n,0,c,0,a?.7:.41,a?.65:.45,.96);let l=te(e,0,c+(o?.67:.33),-.74);F(e,fe,n,0,c+.21,-.58,.36,o?.67:.44,.41),F(l,fe,n,0,0,0,.42,.43,.42),F(l,fe,15386528,0,-.11,-.31,.26,.22,.32),F(l,xt,s,0,-.06,-.59,.114);for(let h of[-1,1]){if(F(l,xt,s,.235*h,.09,-.32,.058),F(l,a||i===4?fe:yt,n,h*.26,i===4?.75:.39,0,.135,i===4?.55:.32,.12).rotation.z=-h*.26,o){let u=te(l,h*.24,.25,0);u.rotation.z=-.42*h;for(let f=0;f<4;f++)F(u,Ue,15389091,0,f*.21,0,.06,.28,.06).rotation.x=.25,i===2&&f>0&&(F(u,yt,16700821,h*.13,f*.21,0,.06,.43,.06).rotation.z=-h*.78)}for(let u of[-1,1]){let f=te(e,h*(a?.38:.227),c,u*.53);F(f,Ue,n,0,-c*.47,0,a?.19:.107,c,.117),F(f,fe,s,0,-c+.074,-.04,.125,.11,.18),r.push(f)}}return F(e,fe,i===4?16777215:n,0,c,.93,.18,.21,i===7?.67:.23),e.tick=(h,u)=>{r.forEach((f,p)=>f.rotation.x=u?.58*N(h*9+(p===1||p===2?xe:0)):0),l.rotation.y=.24*N(h*1.5),l.rotation.x=.12*oe(h*2)},e}function wu(i){return Er[i]??=new Nn({color:i,flatShading:!0})}function Vd(i=null){zs(2450076,16767917,.0036);let e=[[1,-3,-12,"Ribbon grass","Track scent","The ribbon smells of pine. A hoofprint cuts across the trail."],[2,46,-89,"Antler pass","Leap","Her footprints end at the cliff. A feather turns in the wind."],[3,148,-211,"Wind cathedral","Ride thermals","Above the trees I see her signal. Three fires in a triangle."],[4,347,-129,"Burrow hill","Burrow","She hid her notebook underground. The first page is a map of the drowned road."],[5,521,56,"Honey falls","Break stone","Behind the broken wall I hear a lullaby. It plays only after dark."],[6,370,287,"Moon orchard","Night sight","She was trying to wake the valley. She gave each animal a piece of her voice."],[7,46,495,"The long howl","Call pack","The wolves answer in harmony. One note is still missing."],[8,-247,371,"Lantern fen","Illuminate","A thousand wings light the way to the spine of the world."],[9,-540,151,"Knife ridge","Bound","On the ridge I find a nest lined with pages from home."],[10,-623,-216,"Black sails","Dive","The last page reads, \u201CFind the cat who walks without a shadow.\u201D"],[11,-290,-464,"Silent steps","Stalk","My sister is waiting under the first tree. She asks for my own voice."],[0,0,0,"The home tree","Call home","We sing the missing note together. The valley answers in twelve voices."]],t=["Juniper coast","Copper wood","White teeth","Iris marsh","Redleaf basin","Honey terraces","Starfall cliffs","Lavender reach","Saffron flats"],n=i?0:j.step||0,s=new Set(j.animals||[]),r=0,o,a=null,c=0,l=0,h=0,u=0,f=0,p=[],g=[],x=W=>[3,6,8,10].includes(ms(W)),m=(W,ye)=>_t(Math.floor((W+900)/600),0,2)+3*_t(Math.floor((ye+900)/600),0,2);function d(W,ye){let ze=Math.hypot(W,ye),kt=N(W*.011+ye*.004)*19+N(ye*.016)*12+N(W*.041+oe(ye*.024))*4+oe(ye*.047)*3,pt=72*Xt(-((W+480)**2+(ye-156)**2)/43e3)+54*Xt(-((W-192)**2+(ye+320)**2)/28e3);return 5+N(.14*W)*.38+oe(.15*ye)*.37+Dt(19,180,ze)*(kt+pt+6)+Dt(820,1080,ze)*65}let y=(W,ye)=>ft(.18,d(W,ye)),_=[5470036,12236623,7772044,9017704,9349960,13477210,5342062,8815012,13936973];yu(d,(W,ye,ze)=>ze>60?15001049:ze>43?9210233:ze<1.3?14797204:_[m(W,ye)],2200,370);let v=iy(d,m);ya(1604752,0).scale.setScalar(7);let S=[],E=[],C=[],w=[];for(let W=0;W<13400;W++){let ye=_e(-1e3,1e3),ze=_e(-1e3,1e3),kt=d(ye,ze),pt=_e(2.3,7.8),vn=m(ye,ze);if(kt<.8||Xe(ye)<6&&Xe(ze)<32||e.some($t=>Math.hypot(ye-$t[1],ze-$t[2])<15))continue;if(W%4===0||kt>56){C.push([ye,kt-1,ze,pt,pt*_e(.5,2.4),pt*1.4,7498099,_e(),_e(),_e()]);continue}if(N(ye*.038)+oe(ze*.047)<-.45)continue;S.push([ye,kt+pt*.5-1,ze,pt*.117,pt*1.5,pt*.12,6308666]);let Sn=[2647644,15633208,2646376,9918105,14772771,14062119,2711368,11689097,12932656][vn];if(W%3===0||vn===2)for(let $t=0;$t<3;$t++)w.push([ye,kt+pt*(1+$t*.5),ze,pt*(.81-$t*.17),pt*1.51,pt*(.81-$t*.17),2381138]);else for(let $t=0;$t<3;$t++)E.push([ye+oe($t*2)*pt*.37,kt+pt*(1.55-.24*$t),ze+N($t*2)*pt*.37,pt*.76,pt*.65,pt*.82,$t==1?16759380:Sn,0,ye,.23])}for(let[W,ye]of[[Ue,S],[xt,E],[yt,w],[xt,C]]){let ze=new Map;for(let kt of ye){let pt=Math.floor(kt[0]/(Cn?88:220))*100+Math.floor(kt[2]/(Cn?88:220));ze.has(pt)||ze.set(pt,[]),ze.get(pt).push(kt)}for(let kt of ze.values()){let pt=Pe(K,W,kt);Cn&&Ud(pt,315)}}let M=[];for(let W=0;W<210;W++){let ye=_e(0,en),ze=_e(48,139);M.push([oe(ye)*1100,0,N(ye)*1100,ze,_e(100,290),ze,12171457,0,ye,.1])}Pe(K,yt,M,!1);let T=[];for(let W=0;W<70;W++){let ye=_e(-57,57),ze=_e(-60,34);Xe(ye)>9&&T.push([ye,d(ye,ze),ze,_e(1,3)])}es(K,T,[15896368,11156260,14982199,14111770]),vu(K,d,(W,ye)=>Xe(W+N(ye*.13)*2)>1.7,41e3);let R=[],D=2696502;for(let W=0;W<26;W++){let ye=te();for(let ze of[-1,1])F(ye,xt,D,ze*.65,0,0,.78,.053,.19);R.push(ye)}let U=ks(1200),B=F(K,new Yi(60,40,24),16772548,-132,114,-376,1,1,1,!0),z=Ye(K,0,0,0,75);z.rotation.z=.5,z.rotation.x=1.18;let q=te(),O=Tn(q,0,4,0),X=[];for(let W=0;W<8;W++){let ye=W*en/8;F(q,Ue,5784633,oe(ye)*6,1,N(ye)*6,.53,3,.53);let ze=F(q,Ue,16770967,oe(ye)*6,2.6,N(ye)*6,.57,.1,.57,!0);X.push(ze)}Ye(q,0,.22,0,6).rotation.x=xe*.5;let ie=F(q,Ue,new Lt({color:16772509,transparent:!0,opacity:.16,depthWrite:!1}),0,52,0,.46,104,.46),ce=F(K,fe,16777147,0,0,0,.33,.33,.33,!0),le=Ye(K,0,0,0,1);le.rotation.x=xe/2;let pe=["Call home","Track scent","Leap","Ride thermals","Burrow","Break stone","Night sight","Call pack","Illuminate","Bound","Dive","Stalk"],Ne=[7,13,18,37,11,10,23,19,12,17,41,21];for(let[,W,,,ye]of To)pe.push(pe[W]),Ne.push(ye);let Fe=Array.from({length:18},()=>F(K,xt,16772025,0,0,0,.12,.09,.32,!0));function H(W,ye,ze,kt=1){let pt={id:W,x:ye,z:ze,offset:_e(0,en),model:null,scale:kt};return p.push(pt),pt}for(let W of e)W[0]&&H(W[0],W[0]===1?0:W[1]+8,W[0]===1?-6:W[2]+3);for(let W=0;W<720;W++)H(1+W%11,_e(-966,966),_e(-966,966));for(let[W,ye,ze]of[[2,8,-16],[3,-16,-30],[4,11,5],[7,-24,21],[10,19,-41],[8,-8,23]])H(W,ye,ze);let Q=new Map;function be(W){W.model&&(W.model.visible=!1,W.label.enabled=!1,W.label.el.hidden=!0,(Q.get(W.id)||Q.set(W.id,[]).get(W.id)).push([W.model,W.label]),W.model=null)}function Ie(W){let ye=Q.get(W.id)?.pop();ye?([W.model,W.label]=ye,W.model.visible=!0):(W.model=wr(W.id),K.add(W.model),W.label=Mn(W.model,$i[W.id],null,x(W.id)?1.12:2.54,52)),W.label.fn=()=>Re(W),W.label.el.onclick=W.label.fn}function de(W){o&&(o.visible=!1),Me[W]||(Me[W]=wr(W),K.add(Me[W])),o=Me[W],o.visible=!0,r=W,c=x(W)?W===8?2:8:0,l=0,f=0}let Me=[];de(0);let ht=e[ft(0,n-1)];L.set(n?ht[1]:0,0,n?ht[2]+5:3),L.y=y(L.x,L.z),It=-.14;let k=[],ut=[],Te=[],ae=[15259820,11565656,7557471,5735813,13745041];for(let[W,ye,ze]of e){let kt=y(ye,ze);if(W!==0){for(let pt=0;pt<10;pt++){let vn=pt*2.3999,Sn=ye+oe(vn)*(17+3*pt),$t=ze+N(vn)*(17+3*pt),fn=3+(pt*17+W*5)%16,Kn=y(Sn,$t),Gn=.64+.25*(W%3);if([1,4,7].includes(W)){Te.push([Sn,Kn,$t,2,fn*.26,2,5065027,0,vn,.3]);continue}k.push([Sn,Kn+fn*.47,$t,Gn,fn,Gn,ae[W%5]]),ut.push([Sn,Kn+fn*.9,$t,Gn+.15,.28,Gn+.15,16768900])}if([2,3,5,8,10].includes(W))for(let pt=0;pt<4;pt++){let vn=Ye(K,ye,kt+5+W*.7,ze-pt*4,10+pt*1.75,[16770961,8716268,16747607][W%3]);vn.rotation.x=pt*.11,vn.rotation.y=W*.46}}}Pe(K,Ue,k),Pe(K,Ue,ut,!1,new Lt),Pe(K,xt,Te);let ue=ks(850,16767592,.15),me=[],Ee=[],Be=[];for(let W=0;W<9;W++){let ye=(W%3-1)*648+124,ze=(Math.floor(W/3)-1)*648-121,kt=y(ye,ze),pt=Tn(K,ye,kt+9,ze,9437166);pt.scale.setScalar(3.5);let vn=[],Sn={stone:pt,id:W};me.push(Sn);for(let $t=0;$t<9;$t++){let fn=$t*2.4,Kn=_e(15,50),Gn=ye+Kn*oe(fn),ct=ze+Kn*N(fn),Pt=y(Gn,ct),Dn=_e(4,15);Be.push([Gn,Pt+Dn*.47,ct,5,Dn,5,ae[W%5],0,fn]);for(let ts of[-1,1]){let Hs=Gn+ts*2.53*N(fn),Gs=ct+ts*2.53*oe(fn);vn.push([Hs,Pt+2,Gs,1.12,1.57,.09,16761433,0,fn]),Dn>8&&vn.push([Hs,Pt+5,Gs,1.6,1.2,.09,16768661,0,fn])}Ee.push([Gn,Pt+Dn+1.5,ct,4,5,4,9717809,0,fn])}Sn.windows=Pe(K,Nt,vn,!1,new Lt),Sn.windows.visible=!1}Pe(K,Nt,Be),Pe(K,yt,Ee);let ot=new Set(j.routes||[]),et=!1,I=null,A=j.trial||0,Y=te(),ee=Ye(Y,0,0,0,3.5,10092529),ge=Tn(Y,0,0,0,11272142),he=te(Y),tt=[];for(let W=0;W<11;W++)tt.push(F(he,xt,8417901,N(W*2.4)*2,W%4-1,oe(W*2.4)*2,1.4,1.9,1.3));let De=["","Leap through the jade arches.","Fly through the hanging rings. Look up to climb.","Burrow through three root walls.","Break each rock pile at close range.","Use night sight to read the glyphs.","Howl beside the three pack stones.","Light the lost lanterns.","Bound up through the mountain gates.","Dive through the low rings.","Stalk through the three watch posts."];function Ze(){if(!n||n>10||A>=3||e[n][0]!==r)return null;let[,W,ye]=e[n],ze=n*2.16+A*1.67,kt=[31,54,26][A],pt=W+kt*N(ze),vn=ye+kt*oe(ze),Sn=n===2?[10,21,8][A]:n===9?3:2.3;return ne(pt,y(pt,vn)+Sn,vn)}function at(){let W=Ze();if(Y.visible=!!W,!W)return;Y.position.copy(W),ee.lookAt(Ae.position),ge.rotation.y=gt;let ye=Math.hypot(L.x-W.x,L.z-W.z),ze=Xe(L.y-W.y);he.visible=n===4||n===3,!(ye>5.8||a||![!1,c>1.1,ze<5,f>1.3,h>.4,u>0,h>.45,u>0,c>1.6,ze<4,f>.3][n])&&(j.trial=++A,bt(),Ge(22+A*3),Ai=.25,Ke(A<3?"Memory "+A+" of 3":"Return to the golden circle"),lt())}function Ce(){return me.filter(ye=>!ot.has(ye.id)).sort((ye,ze)=>L.distanceTo(ye.stone.position)-L.distanceTo(ze.stone.position))[0]?.stone.position}let Oe=null;function lt(){if(Gi=Wi=0,Oe)return Oe.face();let W=e[n];W?q.position.set(W[1],y(W[1],W[2]),W[2]):q.visible=!1;let ye=g.find(kt=>kt.id===W?.[0]&&kt.label.enabled);if(!et&&ye){let kt=ye.model.position;qe=Math.atan2(L.x-kt.x,L.z-kt.z),It=_t(Math.atan2(kt.y-L.y-1,Math.hypot(L.x-kt.x,L.z-kt.z)),-.72,.6);return}let ze=et&&Ce()||Ze()||W&&q.position;ze&&(qe=Math.atan2(L.x-ze.x,L.z-ze.z),It=-.14)}lt(),n||(qe=0,It=-.1);let je=rt("Lost towns",()=>{et=!et,lt()}),Ve=rt("Face trail",()=>{lt(),It=-.14}),Ct=rt("Return to human",()=>Re(null));Ve.dataset&&(Ve.dataset.key="F",Ct.dataset.key="H",je.dataset.key="T");let V=i?null:_y(me,ot,t,y,()=>{et=ot.size<9,lt()});function Re(W){V?.active||a||Qe||W&&(!W.model||W.id===r||W.model.position.distanceTo(L)>48)||!W&&!r||(hu(!0),a={b:W,from:L.clone(),to:W?W.model.position.clone():L.clone().setY(y(L.x,L.z)),u:0,dir:qe},Ge(19),Ge(26),h=0)}function ke(){if(V?.active)return V.listen();if(a)return;h=1,Ge(16),f=3;let W=ms(r);if([2,4,9].includes(W)&&(l=W===9?20:13),W===3&&!i&&(c=Yt(125,c+9)),W===10&&(c=1),(W===6||W===8)&&(u=18),W===7&&p.length<1260&&H(7,L.x+N(-qe)*10,L.z-oe(qe)*10),i)return;let ye=e[n];if(ye)if(r===ye[0]&&Math.hypot(L.x-ye[1],L.z-ye[2])<16){if(n>0&&n<11&&A<3){lt();return}j.trial=A=0,n++,j.step=n,bt(),Vt(ye[3],n===12&&ot.size===9?"She sings one note. Nine towns sing it back. By morning every window in the valley burns gold.":ye[5],q.position.clone().add(ne(0,3,0)),5.4,9),lt()}else r?ms(r)===1&&Ke("Follow the golden scent."):Ke("Click a nearby animal to borrow its body.")}Hn("Call home",ke),xs=W=>{if(!a){if(W==="KeyQ"){V?.toggle();return}if(V?.active){let ye=["KeyZ","KeyX","KeyC"].indexOf(W);ye>=0&&V.play(ye);return}W==="KeyB"&&Wt?.attack(),W==="KeyT"&&!i&&je.onclick(),W==="KeyC"&&Oe&&Oe.call(),W==="KeyH"&&Re(null),W==="KeyF"&&lt()}},kn=()=>"<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>"+(Wt?.log()||"")+Ci("Field guide    "+s.size+" of "+($i.length-1),$i.slice(1).map((W,ye)=>W+". "+pe[ye+1]),W=>s.has(W+1))+Ci("Lost towns    "+ot.size+" of 9",t.map((W,ye)=>W+(ot.has(ye)?". "+xo[ye][2]:"")),W=>ot.has(W))+Ci("The lost voice",e.map((W,ye)=>W[3]+(n>ye?". "+W[5]:"")),W=>W<n);let Je=0,Se=bn();Se.scale.setScalar(.96);let ve=te(K,0,y(0,0),0),nt=te(ve,7,0,9);es(nt,[[0,0,0,3.6]],[15907648,15494433,13320497]),Se.position.set(2,y(2,0),0);let wt=new Bi(16764280,0,14);K.add(wt);let an=vy(y),Wt=i?null:Z1(y,H,t),Di=i?null:A1(y);i&&(Ve.hidden=je.hidden=!0,Oe=gy(i,y,H,q,x,pe)),Zn=W=>{if(V?.active){V.tick(W);return}$("h1").textContent="Soulshift";let ye=dt,ze=e[n],kt=Xi(),pt=kt.length()>.05;if(ye>=Je&&!a){Je=ye+.38;let ct=p.filter(Pt=>Math.hypot(L.x-Pt.x,L.z-Pt.z)<99).sort((Pt,Dn)=>Math.hypot(L.x-Pt.x,L.z-Pt.z)-Math.hypot(L.x-Dn.x,L.z-Dn.z)).slice(0,14);g.forEach(Pt=>{ct.includes(Pt)||be(Pt)}),g=ct;for(let Pt of g)Pt.model||Ie(Pt)}for(let ct of g){let Pt=ct.model,Dn=ct.offset+ye*(x(ct.id)?.44:.25),ts=ct.id===1?1.15:4,Hs=ct.x+oe(Dn)*ts,Gs=ct.z+N(Dn)*ts;Pt.position.set(Hs,y(Hs,Gs)+(x(ct.id)?(ct.id===8?1.4:4)+N(Dn*3):0),Gs),Pt.rotation.y=xe-Dn,Pt.tick(ye+ct.offset,!0),ct.label.priority=ct.id===(Oe?.species||ze?.[0]),ct.label.enabled=!a&&ct.id!==r&&Pt.position.distanceTo(L)<43}if(f=ft(0,f-W),h=ft(0,h-W*.8),u=ft(0,u-W),!a){let ct=on.ShiftLeft||f>0&&[4,5,7,10,11].includes(ms(r));L.addScaledVector(kt,Ne[r]*W*(ct?1.65:1)),L.x=_t(L.x,-994,994),L.z=_t(L.z,-994,994),x(r)?pt&&(c=_t(c+W*Ne[r]*N(It+.12),1.15,125)):(l-=32*W,c=ft(0,c+l*W),c||(l=0)),L.y=un(L.y,y(L.x,L.z)+c,1-Xt(-W*15))}if(Di?.(W,r,a),at(),v(),ue.position.copy(q.position),ue.rotation.y=.09*ye,V)V.check();else for(let ct of me)ct.stone.visible=!1;let vn=ze?Math.hypot(ze[1]-L.x,ze[2]-L.z):0;o.position.copy(L),o.rotation.y=qe,o.tick(ye,pt),ms(r)===4&&f>2&&(o.position.y-=.48),ms(r)===11&&(o.scale.y=o.scale.x*(f>0?.68:1));let Sn=ne(0,0,-1).applyEuler(new Fn(It,qe,0,"YXZ")),$t=L.clone().add(ne(0,x(r)?.5:1.46,0)),fn=$t.clone().addScaledVector(Sn,(x(r)?-8:-5.8)*Tr);if(fn.addScaledVector(ne(oe(qe),0,-N(qe)),.98),fn.y=ft(fn.y+.65,y(fn.x,fn.z)+1.1),Ae.position.copy(fn),Ae.lookAt($t.clone().addScaledVector(Sn,6)),Se.visible=n>=11,Se.visible&&(Se.tick(ye,!1),Se.rotation.y=Math.atan2(Se.position.x-L.x,Se.position.z-L.z)),ce.visible=!!a,wt.intensity=a?24:ms(r)===8?14:0,wt.position.copy($t),a){let ct=a;if(ct.u=_t(ct.u+W/1.36),ct.b&&ct.to.copy(ct.b.model.position),an(ct,Sn,ce,wt,x(ct.b?.id)),ct.u===1){hu(!1);let Pt=ct.b?.id||0;de(Pt),L.copy(ct.to),Pt&&(s.add(Pt),be(ct.b),g=g.filter(Dn=>Dn!==ct.b),p.splice(p.indexOf(ct.b),1),H(Pt,ct.b.x+5,ct.b.z-4)),i||(j.animals=[...s],bt()),a=null,Ge(31),o.position.copy(L),Ke($i[Pt])}}le.visible=h>0,le.position.copy(L),le.position.y+=.55,le.scale.setScalar(.25+(1-h)*21);let Kn=u?1:.5-.5*oe(ye*.019);Zt.material.uniforms.night.value=Kn,Zt.material.uniforms.high.value.set(2522563).lerp(li(529484),Kn),K.fog.color.set(16768443).lerp(li(5592962),Kn),Zt.material.uniforms.low.value.copy(K.fog.color),xr.intensity=1.54-Kn*.81,Ht.intensity=2.33-Kn*1.83,Ht.target.position.copy(L),Ht.target.updateMatrixWorld(),Ht.position.copy(L).add(ne(35,44,-22)),B.position.copy(L).add(ne(-132,114,-376)),z.position.copy(B.position),U.position.copy(L),U.rotation.y=ye*.06,R.forEach((ct,Pt)=>{ct.position.set(59*N(ye*.13+Pt*.032),35+Pt*.4,60*oe(ye*.13+Pt*.032)-56+Pt),ct.rotation.y=ye*.13,ct.children.forEach((Dn,ts)=>Dn.rotation.z=(ts?1:-1)*N(ye*5+Pt)*.49)}),O.rotation.y=ye,O.position.y=4+N(ye),ie.material.opacity=.13+.07*N(ye*2);for(let ct=0;ct<Fe.length;ct++){let Pt=Fe[ct];Pt.visible=!!ze&&([1,6,8].includes(ms(r))||vn<35),Pt.visible&&(Pt.position.lerpVectors(L,q.position,(ct+.5)/19),Pt.position.y=y(Pt.position.x,Pt.position.z)+.51+.16*N(ct+ye*3),Pt.rotation.y=qe)}if(mn.textContent=pe[r],mn.hidden=!r&&(!!i||n!==11),Ct.hidden=!r,Oe){Fe.forEach(ct=>ct.visible=!1),Oe.tick(W,r,a,h,c,Ct);return}Ve.hidden=!ze&&!et,je.hidden=ot.size>=9,je.textContent=et?"Story":"Lost towns",$("#chapter").textContent=t[m(L.x,L.z)],tn($i[r]),Ft(ze?r!==ze[0]?ze[0]?"Find a "+$i[ze[0]].toLowerCase()+" near "+ze[3]+". Click it to change bodies.":"Return to human form at the home tree.":vn<16?"Use "+ze[4]+" inside the circle.":"Reach "+ze[3]+" as a "+$i[r].toLowerCase()+".":"Your sister is home. Explore the valley."),Kt(ze?ze[3]+"   "+si(q.position):s.size+" species discovered");let Gn=Ze();Gn&&(Ft(De[n]),Kt("Memory "+(A+1)+" of 3    "+si(Gn)+(n===2?"    "+Math.round(Gn.y-L.y)+" m vertical":""))),et&&Ce()&&(Ft("Find the blue ember and listen to the town\u2019s song."),Kt(ot.size+" of 9 towns    "+si(Ce())),q.visible=!1,Fe.forEach(ct=>ct.visible=!1)),V.nearby&&!a&&(Ft("Listen to the lanterns to bring the town back to life."),Kt(xo[V.nearby.id][0])),Wt?.tick(W,r,!!a)}}function J1(i,e,t,n,s){let r=[[1,1,15,"Read the flood letter","The water reached the tower from below. Someone had sealed the old river."],[0,-12,5,"Excavate the buried spring","In the dry sand a stone wheel still turns."],[1,-5,-13,"Open the temple sluice","The river wakes under the market. A seed drifts to the shore."],[2,7,10,"Gather the last acorn","The tree bears a copper tag. It carries your name."],[0,13,-17,"Plant the acorn before the city","Roots grip the cliff where the east wall will stand."],[2,13,-17,"Climb the memory tree","From its crown you see a roof above the coming flood."],[3,0,-24,"Salvage the brass bell","A family of swifts is nesting in the bell."],[1,0,-9,"Warn the people","The bell rings three thousand years early. Lanterns climb the hill."],[3,-21,16,"Count the survivors","Everyone escaped except the keeper of the clock."],[0,-23,-17,"Uncover the keeper\u2019s sundial","A shadow points north, even at noon."],[2,3,-30,"Follow the shadow","The keeper carved a choice into the bark. One city or a living sea."],[1,0,-12,"Return to the sluice","The river is yours to name."]],o=j.step||0,a=Tn(K,0,0,0),c=te(),l=j.anchor,h=te(),u=[],f=1,p=!1;es(h,[[13,i(13,-17),-17,2.6]],[16756003,13457450,16767091]);for(let b=0;b<60;b++)u.push(F(K,xt,16769179,_e(-24,24),_e(6,13),_e(10,29),.17,.26,.17,!0));let g=Mn(a,"",d,1.65,15);function x(){let b=r[o];b&&(qe=Math.atan2(L.x-b[1],L.z-b[2])),It=-.15}function m(b,S){j.ending=b,bt(),j.orchard===6&&b!=="The orchard republic"&&(j.ending="The living archive",bt(),b=j.ending,S="The hive floats the archive above the water. At dawn the swifts return to the roof."),Vn.value=j.ending==="The high city"?333:1e3,Vt(b,S,a.position.clone(),6),mn.hidden=y.hidden=!0}function d(){if(v.use(f)||j.ending)return;if(o===r.length){m("The high city","You divert the river. The archive survives. The swifts never return.");return}if(!p){x();return}let b=r[o];if(f!==b[0])return Ke("Move time to "+s[b[0]]);if(o===5&&!l)return Ke("Pin the oak in Wildwood before the flood.");j.step=++o,bt(),Ge(26),[1,3,5,6,8,11,12].includes(o)?Vt(b[3],b[4],a.position.clone(),4.7):Ke(b[4]),x()}Hn("Face the trail",d);let y=rt("Pin oak",()=>{if(o===r.length)return m("The floating city","You leave the gates open. The city sails on the branches of a tree you planted.");o===5&&f===2&&p&&(j.anchor=l=!0,bt(),Ke("This tree will survive the flood."))}),_=rt("Found the orchard republic",()=>{o!==r.length||j.ending||!(j.basin?.groves>=4&&j.basin?.villages>=2)||m("The orchard republic","The water stops below the school steps. The orchard keepers carry the books home by hand. The last ferry becomes a market stall.")}),v=by(i,e,s);if(kn=()=>Ci("River bees",gr.map((b,S)=>S<(j.orchard||0)?b[4]:b[3]),b=>b<(j.orchard||0))+Ci("Letters from the flood",r.map((b,S)=>s[b[0]]+"    "+b[3]+(S<o?". "+b[4]:"")),b=>b<o),o){let b=r[o-1];L.set(b[1],0,b[2]+4),Vn.value=b[0]*333,x()}return(b,S)=>{f=Math.round(b);let E=r[o];if(h.visible=o>=5,h.scale.y=l?1:ft(.02,Dt(0,2,b)),u.forEach((R,D)=>{R.visible=o>=8,R.position.y=8+N(gt*.6+D)*2+D%9}),y.hidden=!(o===5&&p&&f===2&&!l||!E&&!j.ending),_.hidden=!!E||!!j.ending||!(j.basin?.groves>=4&&j.basin?.villages>=2),v.tick(f)){_.hidden=!0,y.hidden=g.enabled=a.visible=!1;return}if(!E){a.visible=g.enabled=!1,Ft(j.ending||"Choose what survives when the water returns."),tn("The keeper\u2019s choice"),Kt("12 of 12    "+s[f]),mn.hidden=!!j.ending,mn.textContent="Save the archive",y.textContent="Let the river run";return}let[C,w,M,T]=E;a.position.set(w,ft(i(w,M),e.position.y)+1.7+.23*N(gt*2),M),a.rotation.y=gt,p=Math.hypot(w-L.x,M-L.z)<6,g.enabled=a.visible=C===f,g.el.textContent=p?T:"Approach",mn.textContent=p?C===f?T:"Find "+s[C]:"Face the trail",tn(s[f]+"    "+Math.round(-5e3+b*3e3).toLocaleString("en-US")+" yr"),Ft(T+". "+(f===C?"Approach the gold marker.":"Move time to "+s[C]+".")),Kt(si(a.position)+"    "+o+" of 12    "+(o>=7?"Brass bell":l?"Oak pinned":o>=4?"Acorn":"Flood letter"))}}function K1(i,e,t){let n=j.step||0,s=[0,1,1,2,3,3,4,2,1,4,0,0],r=["We stopped receiving weather reports before the stars went dark.","The mine is intact. Someone stripped its transmitter.","A child has scratched the frequency into a window.","The signal points to a hospital ship trapped in orbit.","The hull is cold. The flight recorder still has power.","A voice says, \u201CDo not bring us home until you find the cure.\u201D","A violet lichen grows on the sunless side of Rose.","The greenhouses can grow enough for all five colonies.","The furnace lights. The first capsules leave the surface.","The ship has answered. Two hundred heartbeats.","There is one last cable under the old observatory.","The radio fills with voices. For the first time in years, nobody is alone."],o=te(),a=Tn(o,0,3,0),c=F(o,Ue,11828555,0,1,0,.23,2,.23),l=Mn(a,"Tune",E,1.6,18),h=!1,u=0,f=0,p=0,g=!1,x=0,m=0,d=ne(),y=!1;for(let C=0;C<3;C++)Ye(o,0,3,0,1.4+C*.23,16763779).rotation.x=xe/2;let _=My(i,e),v=()=>["deep","duet"].includes(j.deep?.fate)?.7:.43,b=()=>(j.fleet?.jobs.length||0)>(j.crewUsed||0),S=!1;function E(){if(S||n>=12||y)return;if(u!==s[n])return t(s[n]);if(f>.28){h=!h;return}let C=b();if(C&&(j.crewUsed=(j.crewUsed||0)+1,x=3),!g&&!C){g=!0,x=0,m=0;return}if(C||Xe(N(m))<v()?(x++,Ge(17+x*4),m=xe*.5):(Ke("Wait for the center"),x=ft(0,x-1)),x>=1+Math.floor(n/4)){let M=n++;g=!1,h=!1,j.step=n,bt(),Vt(e[u][5]+"    Transmission "+(M+1),M===11&&j.signals?.length===5?"Five rescue ships turn toward home. A gardener finally hears his daughter sing.":r[M],a.getWorldPosition(ne()),4.6,3)}}return Hn("Approach",E),kn=()=>"<p>Walk around the planet or use Follow bearing. Start tuning beside the station. Pulse when the cursor crosses the middle of the dial. Later transmitters need consecutive pulses.</p>"+Ci("Passengers",Jd.map((C,w)=>j.signals?.includes(w)?C:e[w][5]),C=>j.signals?.includes(C))+Ci("Radio log",r.map((C,w)=>w<n?C:e[s[w]][5]),C=>C<n),(C,w,M,T,R)=>{y=!!R,u=w;let D=s[n];if(o.visible=l.enabled=!1,$("#tuner").hidden=!0,S=_(C,u,y),S){h=g=!1;return}if(mn.hidden=!1,D===void 0){Ft("Radio link restored. Explore the five colonies."),Kt("12 of 12"),tn(e[u][5]),mn.hidden=!0;return}if(y||D!==u){g=h=!1,Ft("Take the signal to "+e[D][5]+"."),Kt(n+" of 12"),mn.textContent="Fall to "+e[D][5],tn(y?"Free fall":e[u][5]);return}let U=ne(N(n*2.74+.4),oe(n*1.82+.8),-oe(n*2.12)).normalize();if(f=M.angleTo(U),d.copy(U).projectOnPlane(M).normalize(),f<.23&&(h=!1),h&&C>0){let z=M.clone().applyAxisAngle(M.clone().cross(d).normalize(),Yt(C*.48,f));M.copy(z),T.copy(U).projectOnPlane(M).normalize(),L.copy(i[D].position).addScaledVector(M,e[D][3]+1.7)}o.visible=!0,o.position.copy(i[D].position).addScaledVector(U,e[D][3]),o.quaternion.setFromUnitVectors(ne(0,1,0),U),a.rotation.y=gt,l.enabled=f<.28,f>.28&&(g=!1);let B=Math.atan2(d.dot(T.clone().cross(M)),d.dot(T));mn.textContent=b()&&f<.28?"Call crew":g?"Pulse":f<.28?"Tune transmitter":h?"Stop":"Follow bearing",Kt(e[D][5]+"    "+n+" of 12    "+Math.ceil(f*e[D][3])+" m"),g?(m+=C*(1.63+n*.09),Kd(N(m),0,v()),tn("Pulses    "+x+" of "+(1+Math.floor(n/4))),Ft(Xe(N(m))<v()?"Pulse now!":"Wait for the center.")):(Ft(b()&&f<.28?"Call a rescued crew to tune this station.":"Reach the transmitter or pilot the skiff to rescue a crew."),tn(f<.28?"Signal locked":Xe(B)<.36?"\u2191 Straight ahead":B>0?"\u21BB Turn right":"\u21BA Turn left"))}}function $1(i,e){let t=[["A lens for the blind","Dew","Ice","Lens",[1,2,3,0],"Through the lens, a tiny city appears in the ash."],["A fire that can travel","Cinder","Coal","Lantern",[3,2,1,0],"Light returns to the glassmaker\u2019s desk. A moth circles it."],["A tree that remembers","Pip","Sprout","Frost pine",[1,3,2,0],"A tree grows a branch for each winter he spent alone."],["A shell for the sun","Quartz","Glass","Cradle",[2,3,1,0],"The shell opens. It is just big enough for a star."],["A new constellation","Star","Blue star","Living sun",[4,2,1,0],"The old man was building a morning. Now you can finish it."]],n=j.step||0,s=j.craft||0,r=[],o=0;for(let[y,_]of i.entries()){let v=Tn(_,0,2,-2.8,[16760688,10221468,12053759,16745305,16769186][y]);v.scale.setScalar(.56),r.push({pedestal:v,t:Mn(v,"Work",h,.04)})}let a=0,c=!1;function l(){nn||c||g.active||s===3||!t[n]||t[n][4][s]!==a||au(a,n*3+s,()=>h(!0))}function h(y=!1){if(g.active)return;let _=t[n];if(!c){if(a&&a!==_?.[4][s])return au(a,f(a),null);if(!(!_||a!==_[4][s])){if(s<3&&y!==!0)return l();s++,Ge(14+s*3),s===4?(n++,s=0,Vt(_[0],n===5&&j.garden===4?"Your grandfather steps out of the night garden. The sun rises for both of you.":_[5],r[a].pedestal.position.clone(),4.6)):Ke(_[s]+" acquired"),j.step=n,j.craft=s,bt()}}}function u(){let y=t[n];return y?s===0?"Gather "+y[1]:s===3?"Install "+y[3]:"Make "+y[s+1]:"Dawn restored"}function f(y){let _=da.findIndex(b=>b[1]===y),v=da.findIndex((b,S)=>b[1]===y&&(j.boroughs?.[S]||0)<3);return v<0?_:v}let p=rt("Gather",h),g=Sy(i[0],e),x=rt("Town atlas",()=>{Sr(),$("#courseList")?.scrollIntoView?.({block:"start"})});kn=()=>"<p>Walk on the mirror sea. Talk to the island keeper at human size. Grow into a giant with Q. Press Space to tow the island to a harbor. A gold harbor feeds the city. A blue harbor preserves the glass library. Rescue a second or third neighborhood for its letter. Install each finished piece at the observatory.</p>"+D1()+Ci("Winter garden",Mc.map(([y,,_],v)=>v<(j.garden||0)?_:y),y=>y<(j.garden||0))+Ci("Glassmaker\u2019s notebook",t.map(y=>y[0]+". "+y[4].map(_=>e[_]).join(" \u2192 ")),y=>y<n);let m=te(i[0]),d=t.map((y,_)=>{let v=Tn(m,(_-2)*1.26,5.4,-3,[10025727,16757849,11333753,16748735,16769423][_]);return v.scale.setScalar(.31),v});return{next(){return g.active?null:t[n]?.[4][s]},enter:g.enter,arrived(y){a=y,c=!1,l()},allowed:y=>y.to===4&&n<4?(Ke("Build the cradle first"),!1):!0,tick(y,_,v,b){a=_,c=!!b;let S=t[n],E=S?.[4][s];d.forEach((M,T)=>{M.visible=T<n,M.rotation.y=gt});let C=_>0&&_!==E,w=C?"Visit "+da[f(_)][0]:s===3?u():"Visit town";if(r.forEach(({pedestal:M,t:T},R)=>{M.rotation.y=gt,M.visible=T.enabled=R===_&&(C||R===E)&&!c,T.el.textContent=w}),x.hidden=c||g.active,p.hidden=c||!C&&a!==E,p.textContent=w,Ft(S?S[0]+"    "+u()+" in "+e[E]+".":"The sun is home. Every world is open."),tn(e[_]+"    Depth "+v.length+"    "+n+" of 5"),Kt("Carrying "+(S?s?S[s].toLowerCase():"nothing":"sunlight")+(v.length?"    "+v.map(M=>e[M]).join(" \u203A "):"")),g.tick(_,v,b,n)){p.hidden=!0;for(let M of r)M.t.enabled=M.pedestal.visible=!1}return n===5&&(Zt.material.uniforms.low.value.set(16767371),Zt.material.uniforms.high.value.set(5676008)),n===5}}}var _c=[["The bell","My brother held the west door until his hands bled. This time I can hold it for him.",[-7,2],[7,2]],["The crossing","The keeper stole a second from everyone who entered. Follow the cold light.",[-10,-3],[0,4],[10,-3]],["The orchard","I planted three bells here. The roots remember the order.",[9,5],[-9,-3],[-3,2]],["Low tide","The tide recedes only when all four voices sing.",[-11,3],[-5,-3],[5,-3],[11,3]],["The choir","The youngest voice always starts last. Cross the amber marks before the blue ones.",[10,-4],[-10,4],[9,5],[-7,-3]],["One more morning","At last I hear his footsteps beyond the gate. He was holding it from the other side.",[-10,-3],[10,-3],[-5,3],[5,3],[0,-2]]],iu,Hd=()=>{},pa=!0;function j1(){let i=Zt.material.uniforms;i.realm={value:st},Zt.material.fragmentShader=Zt.material.fragmentShader.replace("void main()",`
 uniform float realm;
 float cloud(vec2 q){float s=0.,w=.54;for(int i=0;i<6;i++){s+=w*n(q);q=mat2(1.66,-1.21,1.21,1.66)*q+vec2(7.9,4.3);w*=.48;}return s;}
 void main()`).replace("gl_FragColor=vec4(c,1.);",`
 vec2 az=vec2(atan(v.x,-v.z),v.y);
 float wd=cloud(q*.82+v.y*2.);float deck=smoothstep(.49,.71,wd)*smoothstep(.02,.24,v.y);
 vec3 rim=mix(vec3(.22,.27,.42),vec3(1.8,1.38,.93),smoothstep(.5,.78,wd));
 c=mix(c,rim*(1.-night*.87),deck*.83);
 float starsAmount=max(night,realm==1.?1.:0.);
 float web=cloud(az*vec2(1.7,3.)+vec2(4.,.06*time*.1));
 float stream=exp(-abs(az.y-.34-.37*sin(az.x*1.7)-.4*(web-.5))*6.);
 vec3 mist=mix(vec3(.028,.016,.12),vec3(.08,.37,.42),web);
 if(realm==1.) c=mix(vec3(.002,.004,.018),mist*.24,web);
 c+=starsAmount*(mist+.035)*stream*pow(web*1.52,3.);
 c+=starsAmount*vec3(.64,.82,1.)*smoothstep(.985,1.,h(floor(uv*.31)))*(1.-smoothstep(.02,.24,length(fract(uv*.31)-.5)));
 c+=vec3(1.,.76,.36)*pow(max(0.,1.-d*4.),5.)*2.8*(1.-night);
 gl_FragColor=vec4(c,1.);`),Cn&&(Zt.material.fragmentShader=`varying vec3 dir;uniform vec3 high,low;uniform float night,realm;
    void main(){vec3 v=normalize(dir);float y=clamp(v.y,0.,1.);
    vec3 c=mix(low,high,sqrt(y));
    c+=vec3(1.,.66,.3)*pow(max(dot(v,normalize(vec3(.48,.34,-1.))),0.),85.)*(1.-night);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`),ny(i),xr.groundColor.set(10781046),xr.color.set(12968703),Ht.color.set(16767895),Ht.shadow.radius=2;let e=[],t=[];K.traverse(c=>{c.isPoints&&(t.push(c),c.material.blending=Ls,c.material.depthWrite=!1),c.geometry?.type==="TorusGeometry"&&e.push(c)});let n=st===2?.83:st===0?.81:1.12;if(st!==2&&(xr.intensity=1.12,Ht.intensity=3.15),Cn){let c=new Map;K.traverse(l=>{let h=l.material;!h?.isMeshStandardMaterial||h.transparent||h.emissive.getHex()||h.onBeforeCompile!==ei.prototype.onBeforeCompile||(c.has(h)||c.set(h,new Oi({color:h.color,vertexColors:h.vertexColors,map:h.map,side:h.side,fog:h.fog})),l.material=c.get(h))})}let s=new Set;K.traverse(c=>{let l=c.material;!l||s.has(l)||!l.isMeshStandardMaterial||l.onBeforeCompile!==ei.prototype.onBeforeCompile||(s.add(l),l.onBeforeCompile=h=>{h.uniforms.sunClock=Co,h.vertexShader=`varying vec3 stonePos;
`+h.vertexShader.replace("#include <project_vertex>",`
 #include <project_vertex>
 vec4 stoneVertex=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 stoneVertex=instanceMatrix*stoneVertex;
 #endif
 stonePos=(modelMatrix*stoneVertex).xyz;`),h.fragmentShader=`uniform float sunClock; varying vec3 stonePos;
 float grain(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float coat(vec3 p){vec3 a=floor(p),d=fract(p);d=d*d*(3.-2.*d);return mix(mix(grain(a),grain(a+vec3(1,0,0)),d.x),mix(grain(a+vec3(0,0,1)),grain(a+vec3(1,0,1)),d.x),d.z);}
 `+h.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 s=stonePos+stonePos.y*vec3(.62,-1.,.83);
 float mottle=coat(s*1.45)*.22+coat(s*8.)*.115+grain(floor(s*49.))*.085;
 // Fine grain fades with distance. Broad drifting shadows tie terrain and architecture together.
 float farField=smoothstep(8.,58.,length(vViewPosition));
 vec3 cover=vec3(stonePos.xz*.034+sunClock*vec2(.014,.007),0.).xzy;
 float canopy=smoothstep(.38,.76,coat(cover)*.72+coat(cover*2.25)*.28);
 diffuseColor.rgb*=mix(.76+mottle,.97,farField)*mix(vec3(1.06,1.04,1.),vec3(.67,.76,.89),canopy);
 `).replace("#include <opaque_fragment>",`
 float grazing=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
 outgoingLight+=vec3(.23,.126,.054)*grazing;
 #include <opaque_fragment>`)})});let r=[];function o(c,l,h,u,f,p){let g=new Bi(u,f,p);g.position.set(c,l,h),K.add(g),r.push(g)}if(!hn&&!Et&&(st===4&&Qi||st===3)){for(let h of[-1,1])o(h*(st===4?7:3),3,st===4?2:-4,h<0?5300991:16750645,90,17);o(0,6,-10,16763750,165,24);let c=[],l=[];for(let h=0;h<170;h++){let u=h*2.4,f=26+h%23*2.2,p=6+27*(.5+.5*oe(h*2.8)),g=N(u)*f,x=oe(u)*f;c.push([g,p*.42-8,x,1.7,p,1.7,2105657,0,u,.06]),l.push([g,p*.92-8,x,1.77,.08,1.77,16763778,0,u])}if(Pe(K,Nt,c,!1),Pe(K,Nt,l,!1,new Lt),st===4){let h=te(K,0,12,-25);for(let u=0;u<9;u++)Ye(h,0,0,-u*.5,6+u*.88,u%2?16169829:8578047);for(let u=0;u<72;u++){let f=u*xe/36;we(h,16764805,10*oe(f),10*N(f),0,u%6?1:4,.079,.1,!0).rotation.z=f}h.name="orrery"}}!Et&&st===0&&o(0,6,-9,16755257,220,26);for(let c of e)c.material.isMeshBasicMaterial&&c.material.color.r>.7&&!c.material.userData.hot&&(c.material.color.multiplyScalar(1.8),c.material.userData.hot=!0);let a=K.getObjectByName("orrery");Hd=()=>{for(let c of r)c.visible=Bs.level<2;a&&(a.rotation.z=gt*.056),st===2&&(xr.intensity=n+.32*(1-i.night.value),Ht.intensity=3.33-2.57*i.night.value);for(let c=0;c<t.length;c++)t[c].material.opacity=.68+.22*N(c+gt*.85)}}function Q1(){let i=new gi(1,1,{type:Yn.extensions.has("EXT_color_buffer_float")?Us:yi,depthTexture:new nr(1,1),samples:0}),e=new gi(1,1,{depthBuffer:!1}),t=e.clone(),n=new Rn(new ni(2,2)),s=new lr(-1,1,1,-1,0,1);n.frustumCulled=!1;let r={src:{value:i.texture},lightMap:{value:e.texture},depthMap:{value:i.depthTexture},texel:{value:new Rt},axis:{value:new Rt},flare:{value:new G},realm:{value:0}};function o(l){return new ti({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D src,depthMap,lightMap;uniform vec2 texel,axis;uniform vec3 flare;uniform float realm;
 `+l})}let a=o(`void main(){
 vec3 c=vec3(0.);
 for(int i=-5;i<=5;i++){
 float f=float(i);vec3 rgb=texture2D(src,coord+f*axis).rgb;
 if(axis.x>0.)rgb=max(vec3(0.),rgb-.64)*.78;
 c+=rgb*exp(-.105*f*f);
 }
 gl_FragColor=vec4(c*.185,1.);}`),c=o(`
 float dist(vec2 p){return .055/(1.00006471-texture2D(depthMap,p).r);}
 void main(){
 vec2 uv=coord;float z=dist(uv);vec3 rgb=texture2D(src,uv).rgb;
 float ao=0.;vec3 haze=vec3(0.);vec3 scatter=vec3(0.);
 for(int i=0;i<9;i++){
 float j=float(i);vec2 v=vec2(cos(2.4*j),sin(2.4*j));float d=dist(uv+v*texel*(3.+j));
 float delta=z-d;ao+=smoothstep(.012,.15,delta)*(1.-smoothstep(.2,2.,abs(delta)));
 haze+=texture2D(lightMap,uv+v*texel*(j*3.2)).rgb;
 vec2 samp=mix(uv,flare.xy,j*.058);
 scatter+=texture2D(lightMap,samp).rgb;
 }
 rgb*=1.-.048*ao;
 rgb+=.038*haze+.36*texture2D(lightMap,uv).rgb;
 rgb+=scatter*.032*flare.z*max(0.,1.-length(uv-flare.xy));
 rgb*=vec3(1.03,.984,1.015);
 rgb=mix(vec3(.004,.012,.022),rgb,1.-.085*exp(-rgb.g*3.));
 rgb=(rgb*(2.02*rgb+.11))/(rgb*(1.88*rgb+.57)+.145);
 rgb*=1.-.38*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(19.16,97.23)))*43758.545)-.5)*.016;
 }`);return()=>{let l=Jn.width,h=Jn.height;(i.width!==l||i.height!==h)&&(i.setSize(l,h),e.setSize(Math.ceil(l/4),Math.ceil(h/4)),t.setSize(e.width,e.height),r.texel.value.set(1/l,1/h));let u=ne(.48,.34,-1).add(Ae.position).project(Ae);r.flare.value.set(u.x*.5+.5,u.y*.5+.5,u.z<1?1:0),Yn.setRenderTarget(i),Yn.render(Qe?.stage?.set||K,Ae),n.material=a,r.src.value=i.texture,r.axis.value.set(3/l,0),Yn.setRenderTarget(t),Yn.render(n,s),r.src.value=t.texture,r.axis.value.set(0,3/h),Yn.setRenderTarget(e),Yn.render(n,s),r.src.value=i.texture,n.material=c,Yn.setRenderTarget(null),Yn.render(n,s)}}function ey(){if(Hd(),h1(),!pa||Bs.level>=2)return Yn.render(Qe?.stage?.set||K,Ae);iu||(iu=Q1()),iu()}function Ic(i,e,t){let n=F(i,new sr(1,5),t,0,0,0,e);return n.material=n.material.clone(),n.material.flatShading=!1,Ar(n,0,16,8,.14),n.material.onBeforeCompile=s=>{s.vertexShader=`varying vec3 globePosition;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 globePosition=position;`),s.fragmentShader=`varying vec3 globePosition;
 float gHash(vec2 x){return fract(sin(dot(x,vec2(12.543,83.2)))*42717.319);}
 float flow(vec2 p){vec2 s=floor(p);vec2 q=fract(p);q=q*q*(3.-2.*q);return mix(mix(gHash(s),gHash(s+vec2(1,0)),q.x),mix(gHash(s+vec2(0,1)),gHash(s+1.),q.x),q.y);}
 `+s.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 g=globePosition;
 vec2 uvp=vec2(g.x*3.+g.z,12.*g.y+2.*g.z);
 float baseFlow=flow(uvp);
 float eddy=flow(uvp*3.+baseFlow*3.);
 float band=sin(g.y*105.+eddy*1.3+baseFlow*6.)*.21;
 diffuseColor.rgb*=.53+baseFlow*.6+eddy*.28+band;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.81,.93),smoothstep(.77,1.,abs(g.y)+.09*eddy));
 `).replace("#include <opaque_fragment>",`outgoingLight+=vec3(.17,.45,.51)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 #include <opaque_fragment>`)},n}function ty(i,e){if(Cn)return;let t=[],n=[],s=Pi(333);for(let[r,o,a,c,l,h,u]of e){for(let f=0;f<48;f++){let p=f*2.39996,g=s(2)-1,x=mu(1-g*g),m=.16+s(.21);t.push([r+oe(p)*x*c,o+g*l,a+N(p)*x*h,c*m,l*m*.62,h*m,u,s(.83),p,s(1)-.5])}n.push([r,o-l*.9,a,.12*c,l*1.8,.12*h,5649719,.3,r,.5])}_o(i,xt,t,new Oi,36),_o(i,Ue,n,new Oi,45)}var su;function ny(i){typeof window>"u"||(su??=new ea().load(new URL("firmament.png",document.currentScript?.src||document.querySelector('script[src*="game.js"]')?.src||location.href).href),su.colorSpace=jn,i.stars={value:su},i.board={value:+!!Et},Zt.material.fragmentShader=`uniform sampler2D stars;uniform float board;
`+Zt.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);",`
 vec3 facing=normalize(v*mat3(viewMatrix));
 vec2 galactic=vec2(.5+atan(v.x,-v.z)/6.283185,.5+asin(clamp(v.y,-1.,1.))/3.14159);
 vec2 envelope=.5+facing.xy*vec2(.62,.81);
 vec2 skyUV=mix(galactic,envelope,board);
 vec3 vapor=texture2D(stars,skyUV).rgb;
 float blendAmount=board>.5?1.:smoothstep(0.,.1,min(galactic.x,1.-galactic.x));
 float exposed=realm==1.?1.:(realm==3.||realm==4.? .68:night*.65);
 vec3 ink=realm==3.?vec3(1.8,.56,1.56):realm==4.?vec3(.61,.8,1.47):vec3(1.1);
 c=mix(c,c*(board>.5?.06:.33)+vapor*ink*1.6,exposed*blendAmount);
 gl_FragColor=vec4(c,1.);`))}function Gd(i){return Cn&&!hn?new Oi({color:i,transparent:!0,opacity:.83,depthWrite:!1}):new ti({transparent:!0,depthWrite:!1,uniforms:{sea:{value:li(i)},clock:Co,fogLight:{value:K.fog.color}},vertexShader:`
 varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
 `,fragmentShader:`
 uniform vec3 sea,fogLight;
 uniform float clock;
 varying vec3 wp;
 float wave(vec2 p){
 float value=0.;float a=.52;
 for(int i=0;i<5;i++){
 value+=a*sin(p.x+sin(p.y*1.34+clock*.46)+clock*(.61+float(i)*.13));
 p=mat2(1.61,-1.11,1.11,1.61)*p;
 a*=.54;}
 return value;}
 void main(){
 vec3 eye=normalize(cameraPosition-wp);
 vec2 p=wp.xz*vec2(1.12,2.4);
 float v=wave(p);
 vec3 norm=normalize(vec3(.56*(v-wave(p+vec2(.11,0.))),1.,v-wave(p+vec2(0.,.1))));
 vec3 r=reflect(-eye,norm);
 float fres=pow(1.-max(0.,dot(eye,norm)),3.);
 vec3 reflected=mix(fogLight,vec3(.07,.26,.33),smoothstep(0.,.8,r.y));
 float sun=pow(max(0.,dot(r,normalize(vec3(.48,.34,-1.)))),90.);
 vec3 c=mix(sea*vec3(.17,.44,.43)+vec3(.015,.052,.05)*v,reflected,.24+fres*.62);
 c+=vec3(1.,.77,.38)*(sun*2.6+pow(sun,4.)*4.);
 c=mix(c,fogLight,smoothstep(48.,365.,distance(cameraPosition,wp)));
 gl_FragColor=vec4(c,.79+.21*fres);
 #include <colorspace_fragment>
 }`})}function iy(i,e){let n=[],s=[8690262,13804355,10857347,9665953,11514942,14853715,7639649,11898550,13481559],r="",o=new wn,a=new yn;a.setAttribute("position",new Qt([-.046,0,0,.046,0,0,-.03,.62,.073,.03,.62,.073,0,1,.215],3)),a.setIndex([0,2,1,1,2,3,2,4,3]),a.computeVertexNormals();let c=new Oi({side:In});c.onBeforeCompile=l=>{l.uniforms.clock=Co,l.vertexShader=`uniform float clock;
`+l.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 stem=instanceMatrix[3].xyz;
 transformed.x+=.18*sin(clock*2.+stem.x*.68+stem.z*.31)*position.y*position.y;`)};for(let l=0;l<9;l++){let h=new Qr(a,c,2400);h.receiveShadow=!0,h.frustumCulled=!1,K.add(h),n.push(h)}return()=>{let l=Math.round(L.x/16),h=Math.round(L.z/16),u=l+"/"+h,f=pa&&Bs.level<3&&L.y-i(L.x,L.z)<20;for(let g of n)g.visible=f;if(!f||u===r)return;r=u;let p=[];for(let g=l-1;g<=l+1;g++)for(let x=h-1;x<=h+1;x++){let m=n.find(v=>v.userData.x===g&&v.userData.z===x);if(m){p.push(m);continue}let d=n.find(v=>!p.includes(v)&&(v.userData.x==null||Xe(v.userData.x-l)>1||Xe(v.userData.z-h)>1));d.userData={x:g,z:x},p.push(d);let y=Pi(14e4+g*491+x),_=0;for(let v=0;v<2400;v++){let b=(g+y()-.5)*16,S=(x+y()-.5)*16,E=i(b,S);E<.28||E>58||Xe(b)<36&&Xe(S)<36||(o.position.set(b,E-.062,S),o.rotation.y=y(en),o.scale.set(1.1,.3+y(.72),1),o.updateMatrix(),d.setMatrixAt(_,o.matrix),d.setColorAt(_++,li(s[e(b,S)]).multiplyScalar(.46+y(.84))))}d.count=_,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}}function sy(i,e){let t=te(),n=[13189670,16767619,1602415],s=[];for(let o=0;o<7;o++){let a=te(t);s.push(a),F(a,fe,6764849,0,.06,0,.43,.28,1.43),F(a,Ue,6963253,0,1.21,0,.04,2.4,.04);let c=new yn;c.setAttribute("position",new Qt([0,.57,-.06,0,2.37,0,.16,.74,1.12,-.09,.6,-.84,0,2.28,-.04,0,.61,0],3)),c.computeVertexNormals(),F(a,c,new Nn({color:n[o%3],side:In}))}let r=[];for(let o=0;o<18;o++){let a=o%2?1:-1,c=a*(6.52+o%3*.12),l=9-o*1.92;F(i,Ue,7554600,c,2,l,.053,6,.053);let h=we(i,n[o%3],c+a*.53,4.27,l,1.06,1.37,.048);r.push(h),we(i,16758595,c+a*.53,3.67,l,1.12,.084,.067,!0)}return o=>{t.visible=e.position.y>-1.51,t.position.y=e.position.y,s.forEach((a,c)=>{let l=39-(o*1.4+c*12)%84;a.position.set(7*N(l*.13)+N(c*3.45)*.47,.065*N(o*1.7+c),l),a.rotation.set(.032*N(c+o),Math.atan(.91*oe(l*.13)),.065*oe(o*1.7+c))}),r.forEach((a,c)=>a.rotation.y=.29*N(o*2+c))}}function Wd(i){let t=new Float32Array(5850),n=new yn,s=new Bn(t,3);n.setAttribute("position",s);let r=i.region===10||i.region===1,o=new Jo(n,new er({color:r?16777215:10676479,opacity:r?.59:.38,transparent:!0,depthWrite:!1})),a=Pi(i.code+37),c=St(975,()=>[a(46),a(30),a(48)]);return o.frustumCulled=!1,K.add(o),(l,h)=>{if(o.visible=h,!!h){for(let u=0;u<975;u++){let[f,p,g]=c[u],x=6*u,m=(f+l*4)%46-23,d=15-(p+l*(r?3:20))%30;t[x]=m,t[x+1]=d,t[x+2]=g-24,t[x+3]=m+(r?.072:.151),t[x+4]=d-(r?.08:.79),t[x+5]=g-24}s.needsUpdate=!0,o.position.copy(L)}}}var Pc=-999,ii=null,Et=!1,yc=0,ru=0,zt;var Tu=[["Salt delta","River of glass","Cradle valley","Rose quarry","Stone gardens","Wind terraces","Floodplain","Amber caves","Twin marshes","Clock forest","Sunken capital","Headwaters"],["Perihelion","Pale giants","Reef of moons","The divide","Coronal sea","Nebula nine","Graveyard","Hall of ice","Falling stars","Red tide","Binary dawn","Aphelion"],["Redleaf basin","Starfall cliffs","Juniper coast","Knife ridge","Honey terraces","Copper wood","Lavender reach","Wind cathedral","Iris marsh","Black sails","White teeth","Saffron flats"],["Sea glass","Moth lantern","Winter seed","Black mirror","Fountain","Paper sun","Cloud pearl","Ivory tower","Rain barrel","Snow globe","Prism garden","Grand Orrery"],["The pier","Embalmer","Ash fields","Priory","Silent wells","The vault","Chapel","Iron bridge","Lighthouse","River mouth","The choir","Last crossing"]],Eo=[["Water remembers","The inland sea has receded. Reach back into the past and reroute the aqueducts before the wells run dry.","A heron lands beside the first full cistern. A village can return."],["Drift pilots","The last courier missed her burn. Trace her route and carry her cargo through the gravity wells.","The mail pod opens. Families read their first letters in years."],["The great migration","Something is driving the animals out of their homes. Lead the stragglers across the valley before the herds separate.","At the edge of the valley, the herd answers your call."],["The light inside","A mirror broke inside the last snow globe. Restore the paths of light that keep the sleeping cities warm.","The smallest window in the smallest house lights up."],["The ferryman","Each door remembers who stood at its threshold. Leave echoes at the seals to guide the lost through the maze.","A boat slips from the pier with every seat filled."]];function Pi(i){let e=(i+1)*1597334677>>>0;return(t=1)=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296*t)}function St(i,e){return Array.from({length:i},(t,n)=>e(n))}var Xd=i=>"elsewhere.atlas.1."+i;function qd(i){try{return JSON.parse(localStorage.getItem(Xd(i)))||{}}catch{return{}}}function ry(){try{localStorage.setItem(Xd(st),JSON.stringify(ii))}catch{}}function ji(){Et&&(ii.runs[Et-1]=zt,ry())}function bc(i){Et&&ji(),hn=!1,Et=i,Ii(st)}function oy(i){if(ii=qd(i),ii.runs??={},Vn.oninput=null,Vn.setAttribute?.("aria-label",Et&&i===1?"Heading":"Time"),yc=0,ru=4,$("#trips").textContent=Et?"Atlas":"Expeditions",$("#choose").textContent=Et?"Story":"Games",$("#reset").textContent=Et?"Retry leg":"\u21BB Retry",$("#fresh").hidden=!!Et,$("#replay").hidden=!!Et,!Et){[p1,m1,Vd,x1,Qi?y1:S1][i]();return}let e=Et-1,t=Math.floor(e/12),n=e%12;zt=ii.runs[e]??={leg:0,seconds:0,errors:0},ii.recent=e,zt.done&&(zt.leg=0,zt.done=!1,zt.errors=zt.seconds=0,zt.camp=0,zt.assists=0);let s=zt.leg,r=6+Math.floor(n/3)+Math.floor(t/4),o=Math.min(11,Math.floor((t+n)/2)+Math.floor(s/4)),a={id:e,region:t,index:n,leg:s,count:r,difficulty:o,name:Tu[i][t],code:1+e*37+s+st*100003};a.random=Pi(a.code);let c=a.name+"    Route "+(n+1);$("#chapter").textContent=c;let l=Eo[i],h=!1;a.hint=()=>{zt.assists=(zt.assists||0)+1,ji()},a.fail=()=>{zt.errors++,ji()},a.advance=()=>{if(h)return;h=!0,zt.leg++,zt.best=zt.leg===r?Yt(zt.best||1/0,zt.seconds):zt.best,zt.leg===r&&(zt.done=!0,zt.clean=zt.clean||!zt.errors&&!zt.assists),ji(),Ge(19),Ge(26),$("#tools").replaceChildren(),Vn.hidden=!0;let p=zt.done;for(let g of xa)g.enabled=!1;xs=null,Ft(p?l[2]:"Checkpoint saved. Continue when ready."),tn(p?"Expedition complete":zt.leg+" of "+r+" complete"),Kt(c+"    "+Ec(zt.seconds)+"    "+zt.errors+" misses    "+(zt.assists||0)+" assists"),Zn=()=>{},Hn(p?"Return to atlas":"Continue",()=>{p?Eu():Ii(st)}),p&&Vt(a.name,l[2],null,4.4)},a.status=p=>Kt(s+1+" of "+r+"    "+p),[ly,uy,my,cy,dy][i](a);let u=Zn;Zn=p=>{h||(!document.hidden&&p>0&&(gt-Pc<24||Object.values(on).some(Boolean)||Ri.some(Boolean))&&(zt.seconds+=p,ii.active=(ii.active||0)+p,yc+=p,yc>ru&&(ru=yc+5,ji())),u(p))};let f=kn;kn=()=>"<h3>"+c+"</h3><p>"+l[1]+"</p><p>Leg "+(s+1)+" of "+r+"    "+Ec(zt.seconds)+" in this expedition    "+zt.errors+" misses    "+(zt.assists||0)+" assists</p>"+(f?.()||""),ji()}function Ec(i){return Math.floor(i/60)+"m "+Math.floor(i%60)+"s"}function Eu(){if(!$("#book").hidden){$("#book").hidden=!0;return}Sr(),$("#replay").hidden=$("#fresh").hidden=!0,$("#manual").hidden=!0,$("#tabs").hidden=!0;let i=ii.recent||0,e=Object.values(ii.runs),t=e.filter(s=>s.best!=null).length,n=s=>{$("#entries").innerHTML="<small>"+Rc[st]+" expeditions</small><h2>"+Eo[st][0]+"</h2><p>"+Eo[st][1]+"</p><p>"+t+" of 144 finished    "+e.filter(a=>a.clean).length+" flawless    "+Ec(ii.active||0)+' active</p><div class="row" id="quick"></div><hr><div class="row" id="region"></div><div id="atlasGrid"></div><p>Choose any route. Each leg saves automatically when you finish it. Your story has a separate save.</p>';function r(a,c,l){let h=document.createElement("button");return h.textContent=c,h.onclick=l,$(a).append(h),h}r("#quick",Et?"Back to story":"Keep playing story",()=>{hn?Uc(!1):Et?bc(0):Sr()});let o=ii.runs[i];o?.done||(r("#quick",o?"Continue route "+(i+1):"Begin route 1",()=>bc(i+1)).className="active"),r("#region","\u2039 Prev",()=>n((s+11)%12)),r("#region",s+1+"    "+Tu[st][s],()=>{}),r("#region","Next \u203A",()=>n((s+1)%12));for(let a=0;a<12;a++){let c=s*12+a,l=ii.runs[c],h=6+Math.floor(a/3)+Math.floor(s/4),u=l?.done?"Replay    "+Ec(l.best):l?.leg?"Resume    "+l.leg+" of "+h:h+" legs",f=r("#atlasGrid","",()=>bc(c+1));f.innerHTML="<strong>"+String(c+1).padStart(3,"0")+(l?.clean?" \u2726":l?.best?" \u2713":"")+"</strong>"+u,l&&!l.done&&(f.className="active")}};n(Math.floor(i/12))}$("#trips").onclick=Eu;$("#choose").onclick=()=>{Os(!1),hn?Uc(!1):Et?bc(0):document.body.classList.toggle("switching")};$("#quality").onclick=()=>{pa=!pa,$("#quality").textContent=pa?"FX auto":"FX off"};function ay(){if(!Et){q1();return}let i="arrival"+st;zt.seen&&wo.has(i)||(wo.add(i),zt.seen=!0,ji(),Vt(Tu[st][Math.floor((Et-1)/12)],Eo[st][1],null,5))}function Lc(i){zs(...[[1325928,16757619],[395300,4079710],[2381945,15445129],[2364478,13330321],[1052969,6771301]][st],.006),Zt.material.uniforms.night.value=st===0?.18:.86,ks(2200);let t=[];for(let s=0;s<160;s++){let r=_e(0,en),o=_e(48,115),a=_e(1,4),c=_e(3,26);t.push([o*N(r),-8,o*oe(r),a,c,a,3028294,0,r,.09])}(st===0||st===4)&&Pe(K,st===4?Nt:xt,t,!1),Zt.material.uniforms.high.value.offsetHSL(i.region*.037,0,0),Zt.material.uniforms.low.value.offsetHSL(i.region*.037,0,0);let n=new Bi([16760680,9038591,16768899,16752093,7065087][st],240,38);n.position.set(-5,9,-4),K.add(n)}function Dc(i,e=.8){let t=i*(1.1+ft(0,1.38-Ae.aspect)*.4);Ae.position.set(0,t*N(e),t*oe(e)),Ae.lookAt(0,0,0)}function Au(i,e){let t={obj:i,fn:e,enabled:!0,range:300};return xa.push(t),t}var Ac=[[0,-1],[1,0],[0,1],[-1,0]];function Ns(i,e,t){let n=i%t+Ac[e][0],s=Math.floor(i/t)+Ac[e][1];return n<0||s<0||n>=t||s>=t?-1:s*t+n}function Yd(i,e){let t=Math.floor(e(i*i)),n=St(i*i,()=>[]),s=new Set([t]),r=[t];for(;r.length;){let o=Math.floor(e(r.length)),a=r[o],c=St(4,u=>u).filter(u=>Ns(a,u,i)>=0&&!s.has(Ns(a,u,i)));if(!c.length){r.splice(o,1);continue}let l=c[Math.floor(e(c.length))],h=Ns(a,l,i);s.add(h),r.push(h),n[a].push(l),n[h].push((l+2)%4)}return{start:t,lanes:n}}function ly(i){Lc(i);let e=4+Math.floor(i.difficulty/3),t=i.random,{start:n,lanes:s}=Yd(e,t),r=St(e*e,S=>S===n?0:Math.floor(t(4))),o=2.25,a=[],c=0,l=[],h=[],u=0,f=0,p=-1;ya(1467515,-1.8);let g=te(),x=[12810568,3971205,6317198],m=i.difficulty<2?1:i.difficulty<7?2:3,d=St(e*e,S=>S%m),y=rt("Next era",()=>{c=(c+1)%m,v()});y.hidden=m===1;function _(S){if(S!==n){if(d[S]!==c){Ke("Switch to "+["dawn","noon","dusk"][d[S]]);return}a.push(S),r[S]=(r[S]+1)%4,Ge(10+S%e),f++,v()}}for(let S=0;S<e*e;S++){let E=(S%e-(e-1)/2)*o,C=(Math.floor(S/e)-(e-1)/2)*o,w=te(g,E,0,C),M=te(w),T=te(M);we(w,2503489,0,-1.12,0,2.17,2.2,2.17);let R=we(w,x[d[S]],0,0,0,2.11,.19,2.11),D=new Lt({color:16245171});F(T,Ue,D,0,.15,0,.24,.13,.24);for(let z of s[S]){let q=te(T);q.rotation.y=-z*xe/2,we(q,3159108,0,.12,-.54,.53,.12,1.14),we(q,D,0,.2,-.54,.24,.06,1.14)}let U=te(w);S===n?Tn(U,0,.95,0,10289151).scale.setScalar(.51):s[S].length===1&&(F(U,Ue,16767650,0,.51,0,.28,.68,.28),F(U,yt,14052152,0,1,0,.46,.48,.46));let B=F(w,xt,x[d[S]],-.76,.19,-.76,.12,.12,.12,!0);Au(w,()=>_(S)),l.push({a:T,light:D,top:R,crown:U,marker:B,tile:w})}function v(){let S=new Set([n]);for(let E of S)for(let C of s[E]){let w=(C+r[E])%4,M=Ns(E,w,e);M>=0&&s[M].includes((w+6-r[M])%4)&&S.add(M)}u=S.size,l.forEach(({a:E,light:C,top:w,marker:M},T)=>{E.rotation.y=-r[T]*xe/2,C.color.set(S.has(T)?3599359:16770474).multiplyScalar(S.has(T)?2.15:.83),w.material=Er[x[d[T]]+!1],w.visible=d[T]===c||T===n,M.visible=!w.visible}),u===e*e&&i.advance()}Hn("Undo",()=>{if(!a.length)return;let S=a.pop();r[S]=(r[S]+3)%4,v()}),rt("Trace fault",()=>{let S=s.findIndex((E,C)=>E.some(w=>!E.includes((w+r[C])%4)));S>=0&&(p=S,c=d[S],v(),Ke("Turn the raised tile "+(4-r[S])+" times"),i.hint())}),kn=()=>"<p>Turn tiles to connect every channel to the crystal. Blue channels carry water. In later regions each era unlocks a different set of raised tiles. All three eras share one network.</p>",$("#keys").textContent="Click a tile to turn it clockwise    Space undoes one turn";function b(){Dc(e*2.88,1.12);for(let[S,E]of l.entries())E.tile.position.y=un(E.tile.position.y,S===p?.38:E.top.visible?.12:0,.16),S===p&&!s[S].some(C=>!s[S].includes((C+r[S])%4))&&(p=-1);Zt.material.uniforms.night.value=c*.34,Ft(m===1?"Turn the aqueducts. Supply every tile with blue water.":"Turn raised tiles. Change era to reach the others."),i.status(u+" of "+e*e+" irrigated"),tn(["Dawn","Noon","Dusk"][c]+"    "+f+" turns")}Zn=b,b(),v()}function cy(i){Lc(i);let e=i.random,t=4+Math.floor(i.difficulty/4),n=i.difficulty>=7?3:2,s=i.index%4,r=["Cross","Diagonals","Row and column","Ring"][s],o=St(t*t,y=>St(t*t,_=>{let v=Xe(y%t-_%t),b=Xe(Math.floor(y/t)-Math.floor(_/t));return[v+b<=1,v===b&&v<=1,v===0||b===0,ft(v,b)<=1][s]?_:-1}).filter(_=>_>=0)),a=St(t*t,()=>0),c=[],l=St(t*t,()=>0),h=-1,u=0;function f(y,_){for(let v of o[y])l[v]=(l[v]+n+_)%n;a[y]=(a[y]+n+_)%n}function p(){if(l.flatMap((_,v)=>_?[v]:[]).length<4)return!0;for(let _=0;_<a.length;_++){f(_,1);let v=l.flatMap((S,E)=>S?[E]:[]),b=v.length===0||v.every(S=>l[S]===n-1)&&o.some(S=>S.length===v.length&&S.every((E,C)=>v[C]===E));if(f(_,-1),b)return!0}return!1}for(let y=0;y<64;y++){a.fill(0),l.fill(0);for(let _=0;_<6+i.difficulty+i.leg+i.id%3;_++)f(Math.floor(e(t*t)),1);if(!p())break}let g=[],x=[16762730,5560831,16671932];function m(y){c.push(y),f(y,1),h=-1,u++,Ge(12+2*(y%t)),l.every(_=>!_)&&i.advance()}let d=te();for(let y=0;y<t*t;y++){let _=y%t,v=Math.floor(y/t),b=te(d,(_-(t-1)/2)*3,0,(v-(t-1)/2)*3),S=F(b,Ue,1382199,0,-.48,0,1.23,.77,1.23),E=F(b,new Yi(1.04,24,18),new jo({color:11262716,transparent:!0,opacity:.18,depthWrite:!1,roughness:.12,metalness:.42}),0,.74,0),C=te(b,0,.6,0),w=new Lt({color:16777215}),M=Ye(b,0,.04,0,1.16);M.material=w,M.rotation.x=xe/2;let T=F(C,new rr(.64),w);for(let D=0;D<7;D++)F(C,xt,w,.72*oe(D*.9),.09*N(D*2),.72*N(D*.9),.067);let R=Ye(b,0,.77,0,.92);R.material=w,Au(b,()=>m(y)),g.push({m:w,inner:C,a:b,satellite:R,gemShape:T})}Hn("Undo",()=>{c.length&&f(c.pop(),-1),h=-1}),rt("Reveal move",()=>{h=a.findIndex(y=>y!==0),h>=0&&(i.hint(),Ke("Turn the raised star "+(n-a[h])+" time"+(n-a[h]>1?"s":"")))}),kn=()=>"<p>A click changes the selected globe and its neighbors in the indicated pattern. Turn every globe gold. The late puzzles add pink between blue and gold. The raised hint always has a route back to gold.</p>",$("#keys").textContent="Click to change a group    Space to undo",Zn=()=>{Dc(t*3.94,1.1);let y=0;g.forEach(({a:_,m:v,inner:b,satellite:S,gemShape:E},C)=>{let w=l[C];w||y++,v.color.set(x[w]).multiplyScalar(1.64),b.rotation.y=gt*(w+1)*.36,S.rotation.x=w===0?1.55:w===1?.19:-.72,_.position.y=un(_.position.y,C===h?.85:0,.12),E.scale.y=w===0?.58:1.16}),Ft("Turn every globe gold. Each move affects a "+r.toLowerCase()+"."),i.status(y+" of "+l.length+" restored"),tn(r+"    "+u+" turns    "+(n===2?"Blue \u2192 gold":"Blue \u2192 pink \u2192 gold"))}}function cu(i,e,t,n=ne(-11,.65,0)){let s=n.x,r=n.z,o=oe(e)*t,a=N(e)*t,c=[ne(s,.65,r)];for(let l=0;l<900;l++){for(let h of i){let u=h.x-s,f=h.z-r,p=u*u+f*f;if(p<h.s*h.s)return c;let g=h.mass/((p+.24)**1.5*90);o+=u*g,a+=f*g}if(s+=o/90,r+=a/90,Xe(r)>9.7||Xe(s)>12.5)return c;c.push(ne(s,.65,r))}return c}function hy(i){let e=i.random;for(let n=0;n<40;n++){let s=St(2+Math.floor(i.difficulty/4),l=>({x:-5+3.7*l+e(1.6),z:(l%2===0?-1:1)*(1.5+e(4.3)),s:.82+e(1.05),mass:28+e(65)})),r=(Math.floor(e(101))-50)*xe/180,o=5+Math.floor(e(60))*.1,a=cu(s,r,o),c=a.findIndex(l=>l.x>9.4);if(c>0)return{wells:s,angle:r,power:o,trace:a.slice(0,c+1)}}let t=[{x:0,z:-4,s:1.5,mass:42},{x:0,z:4,s:1.5,mass:42}];return{wells:t,angle:0,power:9,trace:cu(t,0,9).filter(n=>n.x<=10)}}function uy(i){Lc(i);let e=hy(i),{wells:t}=e,n=St(2+Math.floor(i.difficulty/4),M=>e.trace[Math.round((e.trace.length-1)*(M+1)/(2+Math.floor(i.difficulty/4)))]),s=[];for(let[M,T]of t.entries()){let R=te(K,T.x,.65,T.z);Ic(R,T.s,[14179897,5416644,12089009,7843455][M]);let D=Ye(R,0,0,0,T.s*1.43);D.rotation.x=1.24,D.rotation.y=M,s.push(R)}let r=n.map((M,T)=>{let R=te(K,...M.toArray()),D=Ye(R,0,0,0,.92,10158079);D.rotation.x=xe*.5;let U=Ye(R,0,0,0,.77,16318463);return U.rotation.x=xe*.5,T===n.length-1&&Tn(R,0,0,0).scale.setScalar(.52),R}),o=te();F(o,yt,16774064,0,0,0,.22,.91,.22,!0).rotation.z=-xe/2;let a=F(o,xt,6155775,-.48,0,0,.29,.12,.14,!0),c=[],l=St(100,()=>F(K,xt,14743551,0,0,0,.044,.044,.044,!0)),h=0,u=8,f=0,p=0,g=!1,x=!1,m=i.difficulty>=2||i.leg>=2,d=ne(-11,.65,0),y=()=>{if(!p)return[e.angle*180/xe,e.power];let M=e.trace.indexOf(n[p-1]),T=e.trace[M].clone().sub(e.trace[M-1]).multiplyScalar(90);return[Math.atan2(T.z,T.x)*180/xe,T.length()]};function _(){[h,u]=y(),x=!0,S(),Ke("Flight computer aligned")}let v=te(o);for(let M of[-1,1])F(v,xt,8112895,-.14,0,M*.23,.39,.08,.14,!0),F(v,yt,16756066,-.5,0,M*.23,.1,.56,.1,!0).rotation.z=xe/2;let b=St(28,()=>F(K,xt,7536639,0,0,0,.1,.06,.1,!0));function S(){c=cu(t,h*xe/180,u,d),l.forEach((M,T)=>{M.visible=T*4<c.length,M.visible&&M.position.copy(c[T*4])}),Vn.value=500+h/(p?.36:.14),o.position.copy(c[0]),o.rotation.y=-h*xe/180}function E(M,T){if(g)return;x=!1;let R=p?180:70;h=_t(h+M,-R,R),u=_t(Math.round((u+T)*10)/10,p?1:4,p?30:13),S()}function C(){if(g){w();return}f=0,g=!0,Ge(16)}function w(){g=!1,x&&(p=0,d=ne(-11,.65,0),x=!1),i.fail(),Ke(p+" gates cleared. Adjust your course."),m||(p=0),f=0,S()}Hn("Launch",C),rt("\u2212 2\xB0",()=>E(-2,0)),rt("+ 2\xB0",()=>E(2,0)),rt("\u2212 thrust",()=>E(0,-.25)),rt("+ thrust",()=>E(0,.25)),rt("Navigator",()=>{g||(i.hint(),_())}),Vn.hidden=!1,Vn.value=500,Vn.oninput=()=>E(Math.round((+Vn.value-500)*(p?.36:.14))-h,0),xs=M=>{M==="KeyA"&&E(-1,0),M==="KeyD"&&E(1,0),M==="KeyW"&&E(0,.1),M==="KeyS"&&E(0,-.1)},kn=()=>"<p>Set your heading and thrust to cross the gates from left to right. Dots preview the first part of your trajectory. Heavy worlds bend the route. Later routes dock at each ring. Set a new heading and speed before you leave. Navigator flies a valid route and counts as an assist.</p>",$("#keys").textContent="A and D heading    W and S thrust    Space launch or abort",S(),Zn=M=>{if(Dc(24,1.38),b.forEach((T,R)=>{let D=Math.floor(f)-R*2;T.visible=g&&D>=0&&D<c.length,T.visible&&(T.position.copy(c[D]),T.scale.setScalar(.094*(1-R/28)))}),s.forEach((T,R)=>T.rotation.y=gt*.09*(R+1)),r.forEach((T,R)=>{T.rotation.y=gt,T.visible=R>=p}),a.scale.x=.34+.16*N(gt*37),g){let T=f+M*90;for(let R=Math.floor(f)+1;R<=Math.floor(T);R++){if(R>=c.length){w();return}o.position.copy(c[R]);let D=c[R].clone().sub(c[R-1]);if(o.rotation.y=-Math.atan2(D.z,D.x),c[R].distanceTo(n[p])<.91){if(Ge(14+p*4),p++,p===n.length){i.advance();return}if(m&&!x){d=n[p-1],f=0,g=!1,h=0,u=8,S(),Ke("Docked. Set the next burn.");return}}}f=T}Ft(m?"Dock at each ring. Adjust your next burn before launch.":"Bend your flight through all "+n.length+" rings. Avoid the planets."),i.status(p+" of "+n.length+" gates"),tn(Math.round(h)+"\xB0    "+u.toFixed(1)+" thrust"),mn.textContent=g?"Abort":"Launch"}}function fy(i){let e=6+Math.floor(i.difficulty*.5),t=i.random,{start:n,lanes:s}=Yd(e,t),r=[n],o={};o[n]=-1;for(let u of r)for(let f of s[u]){let p=Ns(u,f,e);o[p]===void 0&&(o[p]=u,r.push(p))}let a=r.pop(),l=r.filter(u=>u!==n&&s[u].length===1).concat(r.filter(u=>u!==n&&s[u].length>1)),h=[];for(;h.length<2+Math.floor(i.difficulty/3);)h.push(l.splice(Math.floor(t(Yt(l.length,8))),1)[0]);return{n:e,start:n,lanes:s,seals:h,exit:a,pred:o}}function dy(i){Lc(i);let{n:e,start:t,lanes:n,seals:s,exit:r}=fy(i),o=t,a=[t],c=[],l=0,h=o,u=U=>ne((U%e-(e-1)/2)*2,.56,(Math.floor(U/e)-(e-1)/2)*2),f=[],p=[],g=[],x=[];n.forEach((U,B)=>{let z=u(B);p.push([z.x,-.48,z.z,1.98,.86,1.98,B%2?3556958:2502729]);let q=we(K,new Lt({transparent:!0,opacity:0,depthWrite:!1}),z.x,.16,z.z,1.96,.04,1.96);Au(q,()=>{b.length||l>0||(b=m(B))});for(let O of[0,1,2,3]){if(U.includes(O)||O===0&&B>=e||O===3&&B%e!==0)continue;let X=z.x+Ac[O][0],ie=z.z+Ac[O][1];f.push([X,.38,ie,O%2?.14:2.06,.85,O%2?2.06:.14,8939612]),g.push([X,.83,ie,O%2?.06:2,.042,O%2?2:.06,16759157])}}),Pe(K,Nt,f),Pe(K,Nt,p),Pe(K,Nt,g,!1,new Lt);function m(U){let B=new Map([[o,[]]]);for(let[z,q]of B){if(z===U)return q;for(let O of n[z]){let X=Ns(z,O,e);B.has(X)||B.set(X,[...q,X])}}return[]}function d(U){let B=te();return F(B,yt,U,0,0,0,.38,1,.38,!0),F(B,fe,U,0,.54,0,.24,.24,.24,!0),B}let y=d(16740918);y.position.copy(u(o));let _=Ye(K,...u(t).toArray(),.67);_.rotation.x=xe/2;let v=Tn(K,...u(r).toArray());v.scale.setScalar(.6);let b=[],S=0,E=0,C=s.map(U=>{let B=Ye(K,...u(U).toArray(),.69,9299967);return B.rotation.x=xe/2,B}),w=St(Math.min(4,Math.floor((i.difficulty+1)/3)),U=>{let B=te();F(B,fe,16724553,0,0,0,.39,.39,.39,!0),Ye(B,0,0,0,.6,16724553).rotation.x=xe/2;let z=St(e*e,X=>X).filter(X=>X!==t&&X!==r&&!s.includes(X)),q=z[Math.floor(i.random(z.length))],O=[q];for(let X=0;X<5;X++){let ie=n[q];q=Ns(q,ie[Math.floor(i.random(ie.length))],e),O.push(q)}return{t:B,route:O.concat(O.slice(1,-1).reverse())}});function M(){if(s.indexOf(o)<0||l>0||c.some(B=>B.end===o)){Ke("Stop on an empty cyan seal first");return}c.push({end:o,steps:a.slice(),pawn:d(8519679)}),T(),Ge(22)}function T(){b=[],o=h=t,y.position.copy(u(t)),a=[t],l=S=0}Hn("Rewind",M),rt("Return to entrance",T),rt("Undo echo",()=>{c.length&&K.remove(c.pop().pawn),T()});function R(U){l>0||!n[o].includes(U)||(b=[Ns(o,U,e)])}xs=U=>R(["KeyW","KeyD","KeyS","KeyA"].indexOf(U)),$("#keys").textContent="Click a floor tile to walk    WASD step    Space rewind",rt("Freeze sentries",()=>{w.length&&(i.hint(),w.forEach(U=>U.t.visible=!1),w.length=0,Ke("Sentries frozen"))}).hidden=!w.length,kn=()=>"<p>Send the orange keeper to a cyan ring. Rewind to leave a copy. Once all rings hold echoes, reach the gold exit. Red sentries reset the active walk. You can make short moves to wait for a gap.</p>",Zn=U=>{Dc(e*2.77,1.29),S+=U,!l&&b.length&&(h=o,o=b.shift(),l=.21,a.push(o)),l=ft(0,l-U),y.position.lerpVectors(u(h),u(o),1-l/.21),c.forEach(z=>{let q=S/.21,O=Yt(z.steps.length-1,Math.floor(q));z.pawn.position.lerpVectors(u(z.steps[O]),u(z.steps[Yt(O+1,z.steps.length-1)]),q%1)}),E=0,C.forEach((z,q)=>{let O=c.some(X=>X.end===s[q]&&S>=(X.steps.length-1)*.21);O&&E++,z.visible=!O});let B=E===s.length;for(let[z,q]of w.entries()){let O=S*(1.2+z*.2),X=Math.floor(O)%q.route.length;q.t.position.lerpVectors(u(q.route[X]),u(q.route[(X+1)%q.route.length]),O%1),!B&&o!==t&&!s.includes(o)&&y.position.distanceTo(q.t.position)<.57&&(T(),i.fail(),Ke("Caught. Your echoes remain."))}if(v.rotation.y=gt,v.scale.setScalar(B?.88:.39),!l&&o===r&&B){i.advance();return}Ft(B?"Reach the gold exit.":c.length===C.length?"Wait for the echoes to arrive.":"Walk to each cyan seal and rewind."+(w.length?" Dodge red sentries.":"")),i.status(E+" of "+C.length+" seals"),tn(D())};function D(){return a.length-1+" steps    "+c.length+" echoes"}}function py(i){let e=i.random,t=[[0,0],[-500,570],[-615,-610],[-495,154],[624,23],[10,-635],[-20,650],[158,-318],[-652,3],[-655,-316],[632,-595],[647,689]],[n,s]=t[i.region];n+=e(290)-145,s+=e(290)-145;let r=e(en),o=4+Math.floor(i.difficulty/3),a=St(o,(l,h)=>{r+=e(1.95)-.975;let u=118+e(128);function f(p){return Xe(p)>923?Math.sign(p)*(1846-Xe(p)):p}return n=f(n+N(r)*u),s=f(s+oe(r)*u),[n,s]}),c=1+(i.index+i.region*3+i.leg*5)%11;return{points:a,species:c}}function my(i){Vd(i)}function gy(i,e,t,n,s,r){let{points:o,species:a}=py(i),c=s(a),l=zt.camp||0,h=St(3,T=>{let R=wr(a);return K.add(R),R.scale.multiplyScalar(.63+T*.065),R}),u=Tn(K,0,0,0,10747869),f=!1,p=0,g=!1,x=0,m=0,d=St(26,()=>F(K,xt,10485759,0,0,0,.115,.1,.27,!0)),y=Ye(K,0,0,0,7,9502707);y.rotation.x=xe/2;let _=o[ft(0,l-1)],v=ne(),b=Wd(i);L.set(_[0],e(..._),_[1]+18);function S(){let T=o[l];v.set(T[0],e(...T),T[1]),n.visible=!0,n.position.copy(v),y.position.copy(v),y.position.y+=.51}S();function E(){let T=f?v:u.position;qe=Math.atan2(L.x-T.x,L.z-T.z),It=f?-.13:_t(Math.atan2(T.y-L.y-5,11),-.8,.5)}function C(){let T=L.x+2,R=L.z-11;t(a,T,R),u.position.set(T,e(T,R)+5,R)}C(),E(),h.forEach((T,R)=>T.position.copy(L).add(ne((R-1)*2,0,4)));let w=rt("Face trail",E);w.dataset&&(w.dataset.key="F");let M=rt("Call herd",()=>{x>0||(p=6,x=11,Ge(24))});return M.dataset&&(M.dataset.key="C"),kn=()=>"<p>Storms slow the herd. Whistle when they fall behind, then let your call recharge. In bird form, descend before using your ability. Inhabit the animal beneath the blue light. Cross the valley with all three young animals. Lost animals follow your whistle. Use your ability at each spring when all three have caught up. Shift sprints. F faces the spring.</p>",{face:E,species:a,call:()=>M.onclick(),tick(T,R,D,U,B,z){if(g)return;w.hidden=!1,M.hidden=!f,z.hidden=!R,!D&&R===a&&!f&&(f=!0,u.visible=!1,Ke("Three young follow your footsteps")),f&&R!==a&&(f=!1,C(),u.visible=!0,E());let q=i.difficulty>=2&&N(dt*.16+i.leg)>.22;b(dt,q),x=ft(0,x-T),M.textContent=x>0?"Call in "+Math.ceil(x)+"s":"Call herd",K.fog.density=un(K.fog.density,q?.012:.0036,T);let O=0,X=0;p=ft(0,p-T);for(let[Ne,Fe]of h.entries()){let Q=L.clone().add(ne((Ne-1)*2.45,0,3+Ne*.77).applyAxisAngle(ne(0,1,0),qe)).sub(Fe.position);Q.y=0;let be=Q.length();if(f&&be>.45){let Ie=(c?35:17)*(p>0?2.6:q?.54:.9);Fe.position.addScaledVector(Q,Yt(1,Ie*T/be)),Fe.rotation.y=Math.atan2(-Q.x,-Q.z)}Fe.position.y=e(Fe.position.x,Fe.position.z)+(c?2+Ne+N(gt*3+Ne)*.45:0),Fe.tick(gt+Ne,f&&be>.45),Math.hypot(Fe.position.x-v.x,Fe.position.z-v.z)<18&&X++,O=ft(be,O)}let ie=Math.hypot(v.x-L.x,v.z-L.z);u.rotation.y=gt,d.forEach((Ne,Fe)=>{Ne.visible=f,f&&(Ne.position.lerpVectors(L,v,Yt(1,(Fe+1)*2.6/ft(ie,1))),Ne.position.y=e(Ne.position.x,Ne.position.z)+.83+N(gt*3+Fe*.6)*.27,Ne.rotation.y=Math.atan2(v.x-L.x,v.z-L.z))});let ce=f&&ie<11&&X===3,le=c&&B>15,pe=[2,9].includes(R);if(ce&&le&&Ft("Descend below 15 m to meet the herd."),Ft(f?O>32?"Slow down and call the young back to you.":ce?le?"Descend below 15 m to meet the herd.":"Use "+r[R]+" to awaken the spring.":ie<11?"Wait for the entire herd.":"Guide all three young to the golden spring.":"Find the "+$i[a].toLowerCase()+" near the blue light. Click to inhabit it."),i.status("Spring "+(l+1)+" of "+o.length+"    "+si(f?v:u.position)),tn($i[R]+"    "+(f?(q?"Storm    ":"")+"Herd distance "+Math.ceil(O)+" m"+(c?"    Height "+Math.ceil(B)+" m":""):"Seeking "+$i[a])),ce&&!le&&(!pe||B>1.1)&&U>.51&&!D){if(l++,zt.camp=l%o.length,ji(),l===o.length){g=!0,i.advance();return}S(),E(),Ke("The spring runs clear")}}}}var ci=!1,va=0,_a=0,Gi=0,Wi=0,Tr=1,Cc=1,go=100,vi=!1,Vs=!1,Hi=null,gs=null;function Ro(){return!!Et&&st!==2}function Li(){ci=!1,va=_a=0,Gi=Wi=0,An=null,document.pointerLockElement===Jn&&document.exitPointerLock()}function Os(i){$("#options").hidden=!i,$("#menu").setAttribute?.("aria-expanded",String(i)),i&&Li()}function ou(){Qe||!$("#book").hidden||Ro()||(ci=!0,gs=null,va=_a=0,Ke("Move the pointer from center to turn. Esc releases it."))}function xy(){if(!(Ro()||Qe||!$("#book").hidden||Vs)){if(vi||ci)return Li();if(!Jn.requestPointerLock)return ou();try{Jn.requestPointerLock()?.catch(ou)}catch{ou()}}}function hu(i){Vs=i,document.body.classList.toggle("shifting",i),Gi=Wi=0,Hi=null}if(typeof window<"u"){try{go=_t(Number(localStorage.getItem("elsewhere.look"))||100,25,200)}catch{}let i=$("#sensitivity");i.value=go,i.oninput=()=>{go=+i.value;try{localStorage.setItem("elsewhere.look",go)}catch{}},$("#menu").onclick=()=>Os($("#options").hidden),$("#guide").onclick=()=>{Sr(),Su("input")},document.addEventListener("pointerlockchange",()=>{ci=!1,vi=document.pointerLockElement===Jn,gs=An=null,Gi=Wi=0,vi&&Ke("Press Esc to release the mouse")}),document.addEventListener("pointerdown",e=>{e.target.closest("aside")||Os(!1)})}function uu(i,e){nn||Vs||Qe||document.body.classList.contains("listening")||Ro()||(Gi-=i*go*36e-6,Wi-=e*go*32e-6)}function yy(i){if(ci){let t=n=>Math.sign(n)*Math.pow(ft(0,Xe(n)-.1),1.5);uu(t(va)*820*i,t(_a)*510*i)}let e=1-Xt(-32*i);qe+=Gi*e,It=_t(It+Wi*e,st===2?-1.12:-1.42,st===2?1.1:1.42),Gi*=1-e,Wi*=1-e,Tr=un(Tr,Cc,1-Xt(-12*i))}function Cu(){let i=st===2&&!hn,e=innerWidth/2,t=innerHeight/2,n=$("#sight");n.hidden=Ro()||!i&&!vi&&!ci;let s=1/0,r=null,o=1/0;Hi=null;let a=Ae.getWorldDirection(ne());for(let c of bo){if(!c.enabled||!c.obj.visible){c.el.hidden||(c.el.hidden=!0);continue}if(document.body.classList.contains("listening")&&!c.el.classList.contains("bell")){c.el.hidden=!0;continue}let l=c.obj.getWorldPosition(ne()),h=l.clone().sub(Ae.position);if(h.dot(a)<=0||h.length()>=c.range){c.el.hidden=!0;continue}let u=l.clone();if(u.y+=i&&!c.el.classList.contains("bell")?c.dy*.32:c.el.classList.contains("bell")?2:0,u.project(Ae),l.y+=c.dy,l.project(Ae),Xe(l.x)>.99||Xe(u.y)>.98){c.el.hidden=!0;continue}let f=e*(1+u.x),p=t*(1-u.y),g=Math.hypot(f-e,p-t),x=i?_t(1.75*t/h.length(),44,92):36;if(g<x&&g<s&&(Hi=c,s=g),gs&&!vi&&!ci&&!An){let d=Math.hypot(gs.x-f,gs.y-p);d<x&&d<o&&(r=c,o=d)}c.el.hidden&&(c.el.hidden=!1);let m=Math.min(e,Math.max(48,12+c.el.textContent.length*3.8));c.el.style.left=_t(e*(1+l.x),m,innerWidth-m)+"px",c.el.style.top=_t(c.el.classList.contains("bell")?t*(1-l.y):Math.min(t*(1-l.y),p-(i?32:0)),18,innerHeight-28)+"px"}if(n.classList.toggle("ready",!!Hi),i){for(let l of bo){if(l.el.hidden)continue;let h=l===(r||Hi)||l.priority||l.el.classList.contains("bell");l.el.classList.toggle("point",!h),l.el.classList.toggle("focused",h)}Jn.style.cursor=An?"grabbing":r?"pointer":"grab";let c=matchMedia("(pointer:coarse)").matches?"Drag to look. Tap an animal to switch.":r||Hi?"E   "+((r||Hi).el.classList.contains("bell")?"":"Inhabit ")+(r||Hi).el.textContent:ci?"Move from center to turn. Esc to exit":vi?"Aim at wildlife to switch":"Drag to look. Press L for free look.";$("#hint").textContent!==c&&($("#hint").textContent=c)}return r}function Zd(i){if(nn||Vs||Qe||!$("#book").hidden)return;!vi&&!ci&&(gs={x:i.clientX,y:i.clientY});let e=Cu();if((vi||ci)&&Hi)return Hi.fn();if(st===2&&e)return e.fn();f1(vi||ci?{clientX:innerWidth/2,clientY:innerHeight/2}:i)}function vy(i){let e=te();e.visible=!1;let t=St(4,u=>{let f=new ni(1,1,1,60),p=new Lt({color:[8190719,16767849,16775392,8781774][u],transparent:!0,depthWrite:!1,side:In,blending:Ls}),g=new Rn(f,p);return g.frustumCulled=!1,e.add(g),g}),n=St(3,u=>Ye(e,0,0,0,1,new Lt({color:u===1?6291445:16769441,transparent:!0,depthWrite:!1,blending:Ls}))),s=380,r=new yn,o=new Bn(new Float32Array(s*3),3);r.setAttribute("position",o);let a=new tr(r,xu(new Rs({color:16770729,size:.093,transparent:!0,depthWrite:!1,blending:Ls})));a.frustumCulled=!1,e.add(a);let c=ne(),l=ne(),h=ne(0,1,0);return function(u,f,p,g,x){e.visible=u.u<1;let m=u.u,d=Dt(.05,.93,m),y=N(d*xe),_=u.from.distanceTo(u.to);l.set(oe(u.dir),0,-N(u.dir));let v=_t(_*.17,2.3,7);function b(M){return c.lerpVectors(u.from,u.to,M).addScaledVector(l,N(M*xe)*Yt(3,_*.24)*oe(M*xe)),c.y=ft(c.y,i(c.x,c.z))+un(1.25,.74,M)+v*N(M*xe),c}let S=b(d).clone();p.position.copy(S),g.position.copy(S),g.intensity=35+y*82,p.scale.setScalar(.16+.23*y),t.forEach((M,T)=>{let R=M.geometry.attributes.position;for(let D=0;D<=60;D++){let U=D/60,B=_t(d-U*.65*(1-Dt(.71,1,m))),z=12*B+m*5+T*xe*.5,q=(.1+.52*N(xe*B))*(1-U),O=(T===0?.13:.076)*(1-U)*(.45+y),X=b(B).addScaledVector(l,oe(z)*q).addScaledVector(h,N(z)*q);for(let ie=0;ie<2;ie++){let ce=(ie?1:-1)*O;R.setXYZ(D*2+ie,X.x+l.x*ce,X.y+ce*N(z+1),X.z+l.z*ce)}}R.needsUpdate=!0,M.material.opacity=.87*(1-Dt(.85,1,m))});for(let M=0;M<s;M++){let T=(M*.61803+m*.9)%1,R=_t(d-T*.46),D=M*2.39996+5*m,U=T*(.33+2*y+Dt(.68,.96,m)*3),B=b(R).addScaledVector(l,U*oe(D));o.setXYZ(M,B.x+.55*U*N(M*37),B.y+U*N(D),B.z+.55*U*oe(M*34))}o.needsUpdate=!0,a.material.opacity=1-Dt(.84,1,m),n.forEach((M,T)=>{let R=_t((m-.56-T*.056)*3.25);M.position.copy(u.to),M.position.y+=.7+R*(T===1?1:.24),M.scale.setScalar(.01+5*(1-(1-R)**2)),M.rotation.x=xe/2+(T-1)*.26,M.rotation.y=.24*N(T+m*3),M.material.opacity=N(R*xe)});let E=u.to.clone().addScaledVector(h,x?.5:1.46),C=Ae.position.clone().lerp(E.clone().addScaledVector(f,-(x?8:5.8)*Tr).addScaledVector(h,.65).addScaledVector(l,.98),d);C.addScaledVector(l,y*Yt(4,1.4+_*.13)).addScaledVector(h,y*(v+.7)),C.y=ft(C.y,i(C.x,C.z)+1.1);let w=u.from.clone().addScaledVector(h,1.46).lerp(E,d).addScaledVector(f,6).lerp(S,y*.94);Ae.position.copy(C),Ae.lookAt(w),Ae.rotateZ(.065*N(en*d)*y),Ae.fov=ma()+y*14,Ae.updateProjectionMatrix(),!u.chime&&m>.67&&(u.chime=!0,Ge(38,1.3))}}var xo=[["The ferryman","The last boat left in fog. Ring the bells from the far shore back to the pier.","A ferry knocks against the jetty. Its passenger is a fox with a ribbon in its teeth.","31221","reverse"],["Copper leaves","Each autumn the trees keep one note for themselves. Play the missing beat where the light fades.","A hundred copper leaves turn over. Each one bears a name.","121323","silent"],["The snow line","The mountain answers each low note with a high one. The middle note stays the same.","Snow slips off the roofs. Someone left two pairs of boots beside the door.","1332123","mirror"],["Water glass","The rushes lean with the wind. Answer the bells in reverse order.","A woman stands in the reeds. She holds a paper boat your sister made.","32312","reverse"],["The empty chair","A child has been tapping the same three notes on the kitchen table. Answer her.","The shutters fly open. A small voice asks if you will stay for supper.","132","echo"],["The beekeeper","The hive hums in two voices. Swap the low and high notes.","The beekeeper puts a jar on the sill. A single bee circles the sun.","21233","mirror"],["The falling star","Read the lanterns even when their sound falls away.","A falling star stops above the town. For the first time in years, it casts a shadow.","3112321","silent"],["The night garden","Repeat the gardener\u2019s tune. Watch for the double note.","The gate swings inward. Nine rows of lavender bend toward the mountain.","221312","echo"],["The last loom","Unpick the weaver\u2019s song. Start at the last note and work back to the first.","A strip of red cloth runs through every window. The loose end is tied around your wrist.","13231221","reverse"]];function Ld([,,,i,e]){return e==="reverse"?[...i].reverse().join(""):e==="mirror"?[...i].map(t=>4-Number(t)).join(""):i}function _y(i,e,t,n,s){let r=[12,16,19],o=[7207166,16764004,16748736],a=te(),c=te(a);a.visible=!1;let l=St(3,T=>{let R=te(c,(T-1)*3,0,0);F(R,Ue,4405322,0,1,0,.23,4,.23),F(R,yt,4016212,0,3.7,0,1.34,1.1,1.34);for(let z of[.75,3.2])F(R,Ue,11893561,0,z,0,1,.15,1);let D=F(R,fe,o[T],0,2,0,.65,1.04,.65,!0),U=Ye(R,0,2,0,1.2,o[T]),B=Mn(R,["Z    Low","X    Middle","C    High"][T],()=>C(T),-.5,55);return B.el.className="tag bell",B.enabled=!1,{g:R,core:D,rim:U,label:B}}),h=null,u=null,f=0,p=-1,g="",x=-1,m=0,d=0,y=rt("Listen",b);y.hidden=!0,y.dataset&&(y.dataset.key="Q");let _=rt("Repeat tune",v);_.hidden=!0,_.dataset&&(_.dataset.key="Space");function v(){f=-.65,p=-1,g="",x=-1,d++}function b(){if(h){S();return}if(!u||Vs||Qe)return;Li(),h=u;let T=h.stone.position;a.position.set(T.x,T.y-7,T.z),a.visible=!0,h.stone.visible=!1,l.forEach(R=>R.label.enabled=!0),document.body.classList.add("listening"),y.className=_.className="song",y.textContent="Leave",_.hidden=!1,d=0,v()}function S(){l.forEach(T=>T.label.enabled=!1),a.visible=!1,h=null,_.hidden=!0,y.textContent="Listen",document.body.classList.remove("listening")}function E(T,R=!0){x=T,m=.52,R&&Ge(r[T],1.5)}function C(T){if(!h||Qe||f<xo[h.id][3].length*.79)return;let R=xo[h.id],D=Ld(R);if(D[g.length]!==String(T+1)){Ge(3),Ke("Listen again"),v();return}if(E(T),g+=String(T+1),g===D){let U=h.id;e.add(U),j.routes=[...e],bt(),h.windows.visible=!0,S(),y.hidden=!0,u=null,s(),Vt(t[U],R[2]+(e.size===9?" The valley remembers every name.":""),a.position.clone(),6,13)}}function w(){u=null;for(let T of i){if(T.windows.visible=e.has(T.id),T.stone.visible=!T.windows.visible&&h!==T,!T.stone.visible)continue;T.stone.rotation.y=dt*.6;let R=T.stone.position;Math.hypot(L.x-R.x,L.z-R.z)<16&&Xe(L.y-R.y)<22&&(u=T)}y.hidden=!u&&!h}function M(T){let[R,D,,U,B]=xo[h.id];f+=T,m-=T;let z=Math.floor(f/.79),q=z<U.length;z!==p&&q&&z>=0&&(p=z,E(+U[z]-1,B!=="silent"||z%2===0)),l.forEach(({core:X,g:ie,rim:ce},le)=>{let pe=le===x?_t(m*2):0;X.scale.setScalar(.43+.62*pe),X.scale.y*=1.5,ie.position.y=.13*N(gt*1.5+le)+pe*.4,ce.scale.setScalar(1+.6*pe),ce.rotation.y=.26*N(gt+le)}),Ae.position.copy(a.position).add(ne(0,4.3,10.5)),Ae.lookAt(a.position.clone().add(ne(0,1.9,0))),$("#chapter").textContent=t[h.id],$("h1").textContent=R,Ft(D),Kt(q?"Listen and watch":"Play your answer");let O=d>=3?Ld(xo[h.id]):"";tn([...U].map((X,ie)=>ie<g.length?"\u25C6":O?"ZXC"[+O[ie]-1]:"\u25C7").join("    "))}return{check:w,tick:M,play:C,get active(){return!!h},get nearby(){return u},toggle:b,listen:v}}var gr=[[0,22,21,"Bury the pear seeds","The children packed their last lunch in this tin. A note inside asks for shade."],[2,22,21,"Graft a branch","A bee lands on your thumb. Its wings are dusted with blue pollen."],[1,-23,23,"Give pollen to the mason","She presses the pollen into wet clay. The bricks will bloom underwater."],[3,-23,23,"Dive for the clay hive","The bees have learned to breathe in silver bubbles."],[0,-25,-19,"Hide the hive in the cliff","The cliff starts to hum. Even the keeper can hear it."],[2,-25,-19,"Release the river bees","The first white flower opens on the roof of the archive."]];function by(i,e,t){let n=!1,s=j.orchard||0,r=Tn(K,0,0,0,8519665),o=te(),a=St(3,p=>{let[,g,x]=gr[p*2],m=te(o,g,i(g,x),x);return es(m,[[0,0,0,1.32],[4,0,3,.86],[-5,0,-3,1.04]],[16759981,16768966,16159657]),m}),c=St(32,()=>F(o,xt,16767561,0,0,0,.066,.058,.11,!0)),l=rt("River bees",()=>{n=!n,l.textContent=n?"Main story":"River bees",h()});function h(){if(!n)return;let[,p,g]=gr[s];qe=Math.atan2(L.x-p,L.z-g),It=-.1}function u(p){if(!n)return!1;let[g,x,m,d,y]=gr[s];return p!==g?(Ke("Set time to "+t[g]),!0):Math.hypot(L.x-x,L.z-m)>5?(h(),!0):(j.orchard=++s,bt(),Vt(d,y,r.position.clone(),4,4),s===gr.length?(n=!1,l.hidden=!0):h(),!0)}function f(p){if(l.hidden=s===gr.length||!!j.ending,a.forEach((y,_)=>{y.visible=s>=_*2+1,y.scale.y=.24+p*.43,y.position.y=ft(i(y.position.x,y.position.z),e.position.y-.5)}),c.forEach((y,_)=>{y.visible=s>=2;let v=a[_%Math.floor(ft(s,2)/2)].position;y.position.set(v.x+N(gt+_*7)*4,v.y+2+N(gt*3+_),v.z+oe(gt*.73+_)*3)}),r.visible=n,!n)return!1;let[g,x,m,d]=gr[s];return r.position.set(x,ft(i(x,m),e.position.y)+1.8,m),r.rotation.y=dt,Ft(d+" in "+t[g]+"."),Kt("River bees    "+(s+1)+" of 6    "+si(r.position)),tn(t[p]),mn.hidden=!1,mn.textContent=p!==g?"Find "+t[g]:Math.hypot(L.x-x,L.z-m)>5?"Face the grove":d,!0}return{use:u,tick:f}}var Jd=["A gardener whistles the tune he taught his daughter before launch.","An engineer taps the hull. Three knocks mean the air still holds.","A nursery sends the sound of rain to children born in orbit.","The pilot asks you to leave one light burning on the landing strip.","A small voice answers the gardener. She knows the second verse."];function My(i,e){let t=!1,n=0,s=0,r=-1,o=new Set(j.signals||[]),a=rt("Search radio",()=>{t=!t,s=n=0}),c=i.map((l,h)=>{let u=te(l);for(let f=0;f<4;f++){let p=te(u);p.rotation.y=f*xe/2;let g=te(p,e[h][3]+5,0,0);F(g,fe,16772039,0,0,0,.36,.44,1),we(g,9895935,0,0,0,1.78,.075,.42,!0)}return u});return function(l,h,u){if(c.forEach((x,m)=>{x.visible=o.has(m),x.rotation.set(m*.53,dt*.23,m*1.13)}),(r!==h||u)&&(t=!1,s=n=0,r=h),a.hidden=u||o.has(h),a.textContent=t?"Cancel search":"Search radio",!t)return!1;let f=N(n*1.27+h)*.76;n+=l*(.65+.08*h);let g=Xe(N(n*2.3)-f)<.29;return Ft("Hold Space or press the dial while the needle is inside the band. Release outside it."),tn("Reception    "+Math.floor(s*100)+"%"),Kt(e[h][5]+"    "+o.size+" of 5 recordings"),Kd(N(n*2.3),f,.29),mn.hidden=!0,(on.Space||ba)&&(s=_t(s+l*(g?.46:-.32))),s>=1&&(o.add(h),j.signals=[...o],bt(),t=!1,Vt("A voice from "+e[h][5],Jd[h],null,5)),!0}}var ba=!1;function Kd(i,e=0,t=.43){let n=$("#tuner");n.hidden=!1,n.style.left="50%",$("#band").style.width=t*100+"%",$("#band").style.left=50*(1+e-t)+"%",$("#needle").style.left=50*(i+1)+"%",$("#needle").style.background=Xe(i-e)<t?"#8dffcf":"white"}$("#tuner").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),ba=!0};$("#tuner").onpointerup=$("#tuner").onpointercancel=()=>ba=!1;var Mc=[["Rain fern",[1,2,3],"Cold dew wakes the fern. It feeds on cinders."],["Glass orchid",[2,1,3,1],"A flower grows a second window. You can see your grandfather waving."],["Cinder vine",[1,3,1,2,3],"A vine stitches the crack in the ceiling. Warm rain falls on the desk."],["Night fruit",[2,3,1,2,3,4],"A tiny moon ripens in your hand. It will keep the sun company."]];function Sy(i,e){let t=j.garden||0,n=!1,s=0,r=Mc.map((a,c)=>{let l=te(i,(c-1.5)*2,0,-.3);for(let h=0;h<12;h++){let u=te(l,0,.13*h,0);u.rotation.y=h*2.4,F(u,Ue,5535320,0,0,0,.035,.19,.035),F(u,fe,h<6?6008697:[6422514,16751317,16760440,14071295][c],.24,0,0,.29,.056,.1,h>=6).rotation.z=.38}return l}),o=rt("Winter garden",()=>{n=!n,s=0});return{enter(a){if(!n)return;let c=Mc[t][1];if(!(s>=c.length)){if(c[s]!==a){s=0,Ke("The seed cooled. Return to the observatory.");return}s++,Ge(18+s*2)}},tick(a,c,l,h){if(r.forEach((g,x)=>{g.visible=x<t,g.rotation.y=N(gt+x)*.34}),o.hidden=t===4||!!l||!n&&(a!==0||t===3&&h<4),o.textContent=n?"Put seed away":"Winter garden",!n)return!1;let[u,f,p]=Mc[t];return!l&&a===0&&s===f.length?(j.garden=++t,bt(),n=!1,Vt(u,p,r[t-1].position.clone(),5,3),!1):(!a&&s>0&&s<f.length&&!l&&(s=0),Ft(s===f.length?"Bring the seed back to the observatory.":s===0&&a!==0?"Return home to collect a new seed.":"Carry the seed through these worlds in order."),Kt(s===f.length?"Return home":f.slice(s).map(g=>e[g]).join(" then ")),tn(u+"    "+s+" of "+f.length),!0)},get active(){return n}}}function wy(i,e){let t=new Set(j.rescued||[]),n=!1,s=0,r=rt("Rescue a spirit",()=>{n=!n,s=0}),o=St(3,a=>{let c=[-8,7,-5][a]*(i%2?-1:1),l=[10,6,-3][a],h=Tn(K,c,1.52,l,16746448),u=Mn(h,"Follow",()=>e(ne(c,0,l)),1.1);return{a:h,label:u}});return{reset(){s=0},tick(a,c){r.hidden=c||!a||t.has(i),r.hidden&&(n=!1),r.textContent=n?"Leave the spirit":"Rescue a spirit",o.forEach(({a:l,label:h},u)=>{l.visible=h.enabled=n&&s===u,l.rotation.y=gt,l.visible&&Math.hypot(l.position.x-L.x,l.position.z-L.z)<1.8&&(l.visible=h.enabled=!1,s++,Ge(17+u*5))}),n&&(s===3?(t.add(i),j.rescued=[...t],bt(),Ke("A spirit follows you through the gate"),n=!1):(Ft("Catch all three pink lights before the bell rings."),Kt("Spirit "+(i+1)+"    "+(s+1)+" of 3    "+si(o[s].a.position))))}}}var Ru=(()=>{let i=["Story","Sky story","Expeditions"],e=0,t="",n=-1/0;function s(h,u){return"elsewhere.active.1."+h+"."+u}function r(h){try{return ft(0,Number(localStorage.getItem(h))||0)}catch{return 0}}function o(){if(e&&t){try{localStorage.setItem(t,String(r(t)+e))}catch{}e=0}}function a(h,u,f){let p=h-n;n=h;let g=s(st,hn?1:Et?2:0);if(t!==g){o(),t=g;return}!f||!u||p<=0||p>.75||(e+=p,e>=10&&o())}typeof window<"u"&&(window.addEventListener("pagehide",o),window.addEventListener("blur",o));function c(){o();let h=i.map((p,g)=>r(s(st,g))),u=h.reduce((p,g)=>p+g,0),f=p=>p>=3600?Math.floor(p/3600)+" h "+Math.floor(p%3600/60)+" min":p>=60?Math.floor(p/60)+" min":Math.floor(p)+" s";return"<h3>Active play on this device</h3><p>"+f(u)+" in "+l()+"</p>"+i.map((p,g)=>"<div>"+p+"    "+f(h[g])+"</div>").join("")+"<p>Estimates include retries. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"}function l(){return $("h1").textContent}return{frame:a,flush:o,report:c}})(),hn=!1,Iu=null,fu=null,Ao=[{name:"The drowned meridian",start:"At noon the sea climbed the clock tower. My mother is still up there, winding it by hand.",colors:[6834529,16757868,1332326,16102499,9060661],night:.14,stops:[["The brass quay",0,14,-36,"The tide runs backwards when I touch the hour hand."],["The dry cistern",-74,8,-69,"Below the water, a second town still waits for sunrise."],["The sundial",59,43,-91,"Mother has two keys. One opens the locks. The other stops time."]],choice:["Open the locks","Stop the clock"],fork:[["The spillway",92,10,28,"The lower town empties into a river. Someone rings a school bell."],["The frozen wave",-94,56,33,"Every drop hangs in the air. Mother walks across the water."]],end:["The minute hand",0,65,-118],ends:["Across the new river, two towns build a bridge from the old clock hands.","Mother puts the spring in my palm. Tomorrow, she says, we can take our time."]},{name:"The long return",start:"Four people left the orbital nursery. The launch manifest has five names. Find the missing pressure suit.",colors:[1643341,7423844,2103372,8711679,13323554],night:1,stops:[["Service dock",0,21,-41,"Oxygen is still flowing into the fifth suit."],["Relay seven",83,48,-24,"A tiny voice counts the stars. Someone is hiding in the service pod."],["Cold storage",-43,14,-94,"The child will come out if we promise to take the greenhouse too."]],choice:["Tow the greenhouse","Carry the seeds"],fork:[["The freight arm",89,60,53,"The greenhouse is heavy. Our engines are running hot."],["The seed vault",-89,10,31,"She makes me count all forty envelopes before we leave."]],end:["Docking cradle",0,77,-115],ends:["The first thing the rescue crew sees is a lemon tree drifting through the airlock.","We plant the first seed in a boot. She writes her name on the side."]},{name:"The wind nursery",start:"My sister taught me the call of the sailback. Tonight a calf answers from the other side of the storm.",colors:[2384267,16763025,1267556,8781789,15690054],night:.18,stops:[["Reed island",0,17,-34,"A strip of red cloth hangs from a fin. My sister found this calf before I did."],["The kelp forest",-73,8,-49,"It can hear me, but it is afraid to cross the open water."],["Cloud shelf",68,49,-83,"Two calls answer. Its mother is high above us. The rest of the pod has gone south."]],choice:["Follow its mother","Lead the pod back"],fork:[["The nesting cliff",-86,67,-91,"Its mother circles once and lowers a wing."],["Shelter bay",81,11,55,"One by one the missing sailbacks rise from the mist."]],end:["The crown",0,70,-122],ends:["The calf falls asleep against her wing. For a moment I feel my sister\u2019s hand in mine.","The whole pod takes up our call. Nine towns hear the tune before morning."]},{name:"The glass ocean",start:"A hairline crack runs across Grandfather\u2019s last globe. Inside it, the people have started to see our sky.",colors:[2500955,16625083,5780597,16762608,7366616],night:.68,stops:[["The prism",0,18,-38,"The first shard holds a street. Every door has my number."],["The rose window",74,37,-65,"A girl in the glass copies every move I make except one. She waves."],["The blue kiln",-64,13,-70,"She asks me to leave a way out. The glassmaker taught me never to leave a seam."]],choice:["Cut a doorway","Make a window"],fork:[["The thin place",-94,47,50,"There is a warm breeze on both sides of the glass."],["The lens",84,22,36,"She draws a map in the condensation. A second sun shines through."]],end:["The inner sky",0,56,-118],ends:["In the morning two sets of footprints cross the glassmaker\u2019s desk.","Every night she lights a lamp. Every night I light one too."]},{name:"The last crossing",start:"The ferryman counted six souls on the pier. A seventh shadow keeps pace with my boat.",colors:[530493,9397647,1517376,9694463,5069191],night:.96,stops:[["The jetty",0,10,-32,"A bell rings where the boat was a moment ago."],["The drowned choir",-76,20,-65,"The shadow follows my old footsteps. It knows my brother\u2019s name."],["Vigil tower",67,39,-78,"I remember now. The seventh shadow is the part of me that stayed with him."]],choice:["Invite it aboard","Give it the boat"],fork:[["The quiet bend",78,9,40,"It sits beside me. For once the oars dip together."],["The far shore",-84,29,42,"It sails away alone. I find I can walk on the river."]],end:["The seventh bell",0,59,-109],ends:["The ferryman counts again. Six souls. My shadow is finally under my feet.","Long after I have gone home, a lamp moves on the river. Someone else is getting a ride."]}];function Sc(i,e,t=!1){let n=(l,h,u)=>Math.atan((.028*N(h-l*.27)-l*.00756*oe(h-l*.27)-u*.054)/.24),s=te(i),r=[],o=[],a=e[4],c=e[3];F(s,fe,a,0,0,.15,.85,.44,1.82),F(s,fe,16772557,0,-.18,-.16,.8,.29,1.54);for(let l of[-1,1]){F(s,fe,1318968,.61*l,.07,-.83,.19,.14,.25),F(s,fe,c,.735*l,.1,-.95,.085,.075,.106,!0);let h=new ni(1,1,32,12),u=h.attributes.position,f=h.attributes.uv,p=[];for(let x=0;x<u.count;x++){let m=f.getX(x),d=f.getY(x),y=li(a).lerp(li(c),Dt(.52,.96,m)*.84);(d<.12||d>.94||Xe(m-.7)<.03)&&(y=li(16770732)),p.push(...y.toArray())}h.setAttribute("color",new Qt(p,3));let g=F(s,h,new Nn({vertexColors:!0,side:In,roughness:.56,metalness:.2}));g.frustumCulled=!1,r.push({side:l,shape:h,pos:u,uv:f})}for(let l=0;l<19;l++){let h=.25*(1-l/22);o.push(F(s,fe,l%5===0?c:a,0,0,1+l*.24,h,h,.24,l%5===0))}if(!t){let l=bn();s.add(l),l.scale.setScalar(.48),l.position.set(0,.28,0),l.tick(0,!1),s.rider=l}return s.flap=(l,h,u)=>{let f=l*2.7;for(let{side:p,shape:g,pos:x,uv:m}of r){for(let d=0;d<x.count;d++){let y=m.getX(d),_=m.getY(d),v=N(f-y*2.5+_*.65);x.setXYZ(d,p*(.28+y*4.5),y*(.28+v*(h?1.45:.73)+u*p*.42)+N(_*xe)*.23,(_-.5)*(3.1*(1-y**1.32)+.06)+y*y*1.65-.2)}x.needsUpdate=!0,g.computeVertexNormals()}o.forEach((p,g)=>{p.position.x=g*.028*N(f-g*.27)-u*g*.054,p.position.y=g*.022*oe(f*.7-g*.22),p.rotation.y=n(g,f,u)}),s.rider&&(s.rider.tick(l,!1),s.rider.rotation.x=-.29+(h?-.2:0),s.rider.rotation.z=u*.28)},s}function Ty(i,e){let t=[7354181,3418963,3425875,7423856,2570062][i],n=[],s=[],r=[],o=[],a=te(K,0,0,-161),c=[];function l(u,f,p,g,x=0){let m=Ye(u,0,p,0,f,g);return m.rotation.x=x,m}for(let u=0;u<65;u++){let f=u*2.4,p=N(f)*_e(185,279),g=oe(f)*_e(183,252),x=_e(18,102);g<0&&Xe(p)<90||s.push([p,0,g,_e(14,37),x,32,t,0,f,.12*oe(f)])}if(i===0){for(let p=-3;p<=3;p++){let g=p*21,x=82-Xe(p)*11;we(a,t,g,x/2,0,16,x,15),F(a,yt,3438963,g,x+9,0,11,23,11);for(let m=0;m<x-4;m+=8)we(a,e[3],g,m,0,17,.51,16,!0)}let u=te(a,0,74,13);for(let p=0;p<12;p++)we(u,16773056,23*N(p*xe/6),23*oe(p*xe/6),0,1,4,1,!0).rotation.z=-p*xe/6;l(u,26,0,e[3]),l(u,22,0,e[3]);let f=te(u);we(f,e[3],0,10,1,1,21,1,!0),c.push(p=>f.rotation.z=-p*.36)}else if(i===1){let u=te(a,0,108,-57);Ic(u,68,14111284);for(let p=0;p<8;p++)l(u,85+p*2.1,0,p%3===0?e[3]:12083550,1.25).rotation.z=.4;u.rotation.z=.4;let f=te(a,0,57,0);l(f,46,0,e[3]);for(let p=0;p<8;p++){let g=te(f);g.rotation.z=p*xe/4,we(g,t,0,24,0,2,45,3),we(g,16767661,0,46,0,18,7,6),we(g,e[3],0,46,3.1,15,1,1,!0)}c.push(p=>f.rotation.z=p*.085)}else if(i===2){for(let u of[-1,1]){let f=te(a,u*35,0,0);for(let p=0;p<10;p++){let g=-u*32*(p/10)**3;F(f,xt,6633520,g,10*p+2,0,16-p*.65,18,16-p*.55);for(let x=0;x<4;x++){let m=x*1.57+p*.8;p>=6&&r.push([u*35+g+oe(m)*19,10*p+3,-161+N(m)*19,3.8])}}}for(let u=0;u<15;u++){let f=_e(24,72),p=_e(-62,62),g=te(a,p,102,_e(-14,14));F(g,Ue,3230038,0,-f/2,0,.18,f,.18),F(g,fe,e[3],0,-f,0,.86,1.9,.86,!0),c.push(x=>g.rotation.z=.05*N(x+u))}}else if(i===3){for(let u=0;u<5;u++){let f=te(a,0,52,0);f.rotation.z=u*.66,l(f,35+u*6,0,u%2?16747137:e[3]);for(let p=0;p<8;p++)F(f,new rr(1),e[4],(35+u*6)*oe(p*.7854),(35+u*6)*N(p*.7854),0,3,6,3);c.push(p=>f.rotation.y=.94*N(p*.26+u))}F(a,fe,16773044,0,52,0,20,20,20,!0)}else{for(let f=-4;f<=4;f++){let p=100-Xe(f)*13;we(a,t,f*18,p*.5,0,9,p,10),F(a,yt,4007766,f*18,p+14,0,9,32,9);for(let g=0;g<3;g++)we(a,e[3],f*18+g*2-2,p-17,5.1,.38,25,1,!0)}let u=te(a,0,65,23);F(u,new Ti(7,15,24,32),12086837,0,-8,0),l(u,15,-20,16759910,xe/2),F(u,fe,e[3],0,-24,0,4,4,4,!0),c.push(f=>u.rotation.z=N(f)*.31)}for(let u=0;u<70;u++){let f=u*2.3999,p=_e(42,173),g=N(f)*p,x=oe(f)*p,m=_e(1,10);Xe(g)<14||x<-135||(s.push([g,-.7,x,8,m,8,t,0,f,0]),i===2||i===0?r.push([g,m-.9,x,_e(.7,1.7)]):n.push([g,m+2,x,2,_e(6,19),2,t,0,f,.1]))}for(let u=0;u<200;u++){let f=_e(-128,128),p=_e(-128,120),g=_e(1,5);o.push([f,g,p,.13,.52,.13,e[3]])}r.length&&es(K,r,i===2?[13785142,16758844,15426348]:[2388325,3446657,7648877]),n.length&&Pe(K,Nt,n),Pe(K,xt,s);let h=Pe(K,fe,o,!1,new Lt);return u=>{for(let f of c)f(u);h.position.y=.67*N(u),h.rotation.y=u*.01}}function Ey(i){let e=Ao[i],t=e.colors;zs(t[0],t[1],.0039),Zt.material.uniforms.night.value=e.night;let n=ya(t[2],0);n.scale.setScalar(3);let s={value:0},r=Ty(i,t),o=Sc(K,t),a=Sc(K,t,!0);a.scale.setScalar(.54);let c="elsewhere.flight.1."+i,l={leg:0,choice:-1,history:[]};try{Object.assign(l,JSON.parse(localStorage.getItem(c)||"{}"))}catch{}let h=()=>{try{localStorage.setItem(c,JSON.stringify(l))}catch{}},u=l.leg,f=l.choice,p=!1,g=!1,x=()=>[...e.stops,e.fork[ft(0,f)],e.end],m=I=>ne(...x()[I].slice(1,4)),d=ne(),y=ne(),_=0,v=0,b=0,S=!1,E=!1,C=te(),w=Ye(C,0,0,0,6,new Lt({color:t[3]})),M=Tn(C,0,0,0,16773042),T=9,R=Mn(M,"Fly here",()=>{E?vo?.():de()},3,360),D=St(18,I=>F(K,xt,t[3],0,0,0,.12,.1,.35,!0)),U=te(),B=St(26,I=>F(U,xt,t[3],0,0,0,.14,.14,.14,!0)),z=["Set the hour","Cool engines","Call the calf","Turn prism","Leave echo"],q=l.choice===1&&i===0,O=rt(e.choice[0],()=>Me(0)),X=rt(e.choice[1],()=>Me(1)),ie=rt("Main story",()=>Uc(!1)),ce=0,le=0,pe=!1,Ne=["Advance the clock to the requested hour.","Brake and hold still to dock. Tap to vent heat.","Call when the calf comes close to you.","Match the colours in the lantern.","Leave an echo and fly clear. Return after it lights up."],Fe=[8185595,16755783,16744879,13565830],H=["blue","amber","rose","green"],Q=()=>u===0?ne(0,19,36):m(u-1);function be(){d.copy(m(Yt(u,4))),C.position.copy(d),v=ce=le=0,b=0,pe=S=!1,y.set(0,0,0),Ie()}function Ie(){let I=d.clone().sub(L);qe=Math.atan2(-I.x,-I.z),It=Math.atan2(I.y,Math.hypot(I.x,I.z)),Gi=Wi=0}function de(){if(!(p||g)){if(S){S=!1;return}Ie(),S=!0}}function Me(I){!p||Qe||(l.choice=f=I,p=!1,h(),be(),q=f===1&&i===0,Ke(e.choice[I]),ue())}function ht(){if(g||p||Qe)return;let I=x()[u];u++,l.leg=u,h(),Ge(19),Ge(26),u===3&&f<0&&(p=!0),u===5&&(g=!0,l.history=[...new Set([...l.history,f])],h()),!p&&!g?be():(y.set(0,0,0),S=!1),ue(),Vt(I[0],g?e.ends[f]:I[4],o.position.clone(),5.5,7)}function k(){if(!(Qe||p)){if(g){l.leg=0,l.choice=-1,h(),Ii(i);return}if(!E){de();return}i===0&&(le=(le+1)%12,Ge(13+le),le===(u*5+2+(f===1?3:0))%12&&ht()),i===1&&(v=Yt(1,v+.18),y.multiplyScalar(.25),Ge(13+Math.floor(v*10))),i===2&&(a.position.distanceTo(L)<6?(ce++,Ge(19+ce*3),b=0,ce>=2&&ht()):Ke("Wait for the calf to fold its wings")),i===3&&(le=(le+1)%4,Ge(14+le*4)),i===4&&!pe&&(pe=!0,S=!1,Ge(15))}}function ut(){!E||i!==3||p||g||Qe||(le===Te()?(ce++,Ge(24),ce===3&&ht()):(ce=0,Ke("The lantern went dark. Try the first colour again.")))}function Te(){return(u+ce*(f===1?3:1)+1)%4}let ae=rt("Seal colour",ut);xs=I=>{if(me.active){I==="KeyF"&&me.pointAtGate();return}I==="KeyF"&&Ie(),I==="KeyQ"&&ut()};function ue(){if(E=L.distanceTo(d)<T,R.el.textContent=E?z[i]:"Fly here",C.visible=R.enabled=!p&&!g,O.hidden=X.hidden=!p,ae.hidden=i!==3||!E||p||g,ie.hidden=!g,Hn(g?"Fly again":p?"":E?z[i]:S?"Brake":"Fly to beacon",k),p){Ft(e.stops[2][4]),Kt("Choose your course"),tn("");return}if(g){Ft(e.ends[f]),Kt("Landing complete"),tn(l.history.length+" of 2 endings");return}let I=d.distanceTo(L),A=Math.round(d.y-L.y);Kt(x()[u][0]+"    "+Math.ceil(I)+" m    "+si(d).split(" ")[0]+(Xe(A)>3?"    "+Xe(A)+" m "+(A>0?"above":"below"):""));let Y=E?Ne[i]:"Follow the lights or select the beacon to glide there.",ee="";i===0&&E&&(ee="Hand "+(le||12)+"    Set to "+((u*5+2+(f===1?3:0))%12||12)),i===1&&E&&(ee="Docking    "+Math.floor(v*100)+"%"),i===2&&E&&(ee="Calls    "+ce+" of 2",a.position.distanceTo(L)<6&&(Y="Call now while the calf is close.")),i===3&&E&&(ee="Prism    "+H[le]+"    Need "+H[Te()],Y="Turn to "+H[Te()]+", then seal the colour. "+ce+" of 3 sealed."),i===4&&pe&&(Y=v?"Return to the echo.":"Move at least 15 m away from the echo.",v||Hn("Fly clear",()=>{y.set(0,0,135),S=!1,It=0,qe=0}),ee=v?"Echo awake":"Echo waiting"),Ft(Y),tn(ee||"Crossing "+(u+1)+" of 5")}u>=5&&(g=!0),p=u===3&&f<0,L.copy(Q()),be(),$("#chapter").textContent="Sky story",$("h1").textContent=e.name,$("#keys").textContent="WASD   Fly and turn    Drag to steer    Space   Interact    F   Face beacon    Shift   Accelerate"+(i===3?"    Q   Seal colour":""),$("#choose").textContent="Main story",$("#reset").textContent="Retry crossing",$("#trips").textContent="Expeditions",kn=()=>"<h3>"+e.name+"</h3><p>"+e.start+"</p><p>"+Ne[i]+"</p>"+Ci("Flight log",x().map((I,A)=>u>A?I[4]||e.ends[f]:"Undiscovered"),I=>I<u)+Ci("Endings",e.choice,I=>l.history.includes(I));let me=Cy(i,l,h,y,()=>{L.copy(Q()),be(),ue()}),Ee=Wd({region:i===3?10:3,code:235+i}),Be=qe,ot=i===2?St(3,I=>{let A=Sc(K,[...t.slice(0,4),1730439],!0);return A.scale.setScalar(I===0?4:1.4),A}):[],et=I=>{r(I);let A=!me.active&&!g&&u===2&&(i===2||i===3||i===4);Ee(I,A),K.fog.density=A?.007:.0039,ot.forEach((ee,ge)=>{if(ee.visible=u>=3&&(ge===0||f===1),!ee.visible)return;let he=I*.24+ge*.34;ee.position.set(54*oe(he),53+5*N(he*3)-ge*6,-90+21*N(he)+ge*7),ee.rotation.y=xe-he,ee.flap(I*.53+ge,!1,0)}),o.flap(I,y.length()>13,_),a.flap(I+1.1,a.position.distanceTo(L)>6,-_);let Y=i===2&&E?8+5*oe(b*2.25):6;a.position.copy(L).add(ne(oe(I*.45)*Y,1.4+N(I*2),N(I*.45)*Y)),a.rotation.y=-I*.45,a.visible=i===2||u>=3,C.lookAt(Ae.position),M.rotation.y=I,w.rotation.z=I*.3,i===3&&w.material.color.set(Fe[le]),i===0&&(n.material.uniforms.clock=q?s:Co,n.material.uniforms.sea.value.set(q?8969706:t[2]))};Iu=et,Zn=I=>{if(me.active?!me.over:!p&&!g){let ee=+!!on.KeyD-+!!on.KeyA+Ri[0],ge=+!!on.KeyW-+!!on.KeyS-Ri[1];Xe(ge)+Xe(ee)>.08&&(S=!1),qe-=ee*I*1.55;let he=ne(0,0,-1).applyEuler(new Fn(It,qe,0,"YXZ")),tt=ne(),De=on.ShiftLeft?37:19;if(i===1&&f===0&&(De*=.7),S&&!me.active){let Ze=d.clone().sub(L);Ze.length()<4?(S=!1,y.multiplyScalar(.15)):tt.copy(Ze).normalize().multiplyScalar(Yt(De,Ze.length()*1.7))}else tt.copy(he).multiplyScalar(ge*De);y.lerp(tt,1-Xt(-I*5.8)),L.addScaledVector(y,I),L.x=_t(L.x,-145,145),L.z=_t(L.z,-137,146),L.y=_t(L.y,4,118),_=un(_,_t((qe-Be)*9,-.62,.62),1-Xt(-I*5)),Be=qe}o.position.copy(L),o.rotation.set(It*.66,qe,_,"YXZ");let A=ne(0,0,-1).applyEuler(new Fn(It,qe,0,"YXZ"));if(Ae.position.copy(L).addScaledVector(A,-12*Tr),Ae.position.y=ft(2.2,Ae.position.y+4.7),Ae.lookAt(L.clone().addScaledVector(A,9).add(ne(0,2,0))),me.active){S=!1,C.visible=R.enabled=!1,O.hidden=X.hidden=ae.hidden=ie.hidden=!0,U.visible=!1,D.forEach(ee=>ee.visible=!1),me.animate(I),me.show(),et(dt);return}me.show();let Y=L.distanceTo(d);D.forEach((ee,ge)=>{ee.visible=!g&&!p&&Y>T,ee.position.lerpVectors(L,d,(ge+dt%1)/19),ee.lookAt(d)}),E=Y<T,b+=I,i===1&&E&&!p&&!g&&(v=_t(v+(y.length()<1.8?.19:-.1)*I),v>=1&&ht()),i===4&&pe&&!g&&!p&&(Y>15&&(v=1),v&&E&&ht()),U.position.copy(d),U.visible=pe&&!p&&!g,B.forEach((ee,ge)=>ee.position.set(4*oe(ge*.242+dt),4*N(ge*.242+dt),N(dt*2+ge))),v&&i===4&&U.scale.setScalar(1.6),et(dt),ue()},fu=l}function Uc(i){Et&&ji(),Et=0,hn=i,Ii(st)}$("#flight").onclick=()=>Uc(!hn);var Ay=[[[0,19,-19],[-35,17,-50],[-78,12,-92],[-46,40,-103],[18,65,-88],[69,48,-64],[86,17,16],[52,10,71],[-42,17,94],[0,19,36]],[[0,29,-19],[36,54,-47],[94,74,-63],[104,38,-9],[73,24,66],[0,49,103],[-62,83,60],[-76,44,1],[-52,17,-75],[0,19,36]],[[0,15,-20],[28,12,-51],[65,36,-89],[28,67,-105],[-21,71,-104],[-75,37,-75],[-105,17,-18],[-73,25,37],[-39,42,89],[0,19,36]],[[0,24,-21],[-27,42,-63],[-78,61,-62],[-87,26,10],[-24,11,49],[41,36,51],[92,64,-4],[68,31,-63],[21,21,-91],[0,19,36]],[[0,14,-22],[20,10,-65],[58,24,-92],[94,52,-41],[61,39,8],[22,15,57],[-38,23,81],[-87,40,49],[-58,17,-19],[0,19,36]]];function Cy(i,e,t,n,s){let r=Ay[i].map(v=>ne(...v)),o=!1,a=0,c=0,l=[],h=!1,u=te();u.visible=!1;let f=r.map((v,b)=>{let S=te(u);return S.position.copy(v),S.lookAt(r[(b+r.length-1)%r.length]),Ye(S,0,0,0,8.5,new Lt({color:10288618,transparent:!0,opacity:.42}))}),p=te(u);for(let v of[-1,1])F(p,fe,10747894,v*1.4,0,0,1.94,.15,.75,!0).rotation.z=.25*v;let g=rt("Time trial",m),x=rt("Leave trial",()=>{o=!1,u.visible=!1,s()});x.hidden=!0;function m(){Li(),o=!0,h=!1,c=0,l=[],a=0,L.set(0,19,36),n.set(0,0,0),u.visible=!0,d(),Ge(14),y()}function d(){let v=r[a].clone().sub(L);qe=Math.atan2(-v.x,-v.z),It=Math.atan2(v.y,Math.hypot(v.x,v.z)),Gi=Wi=0}function y(){if(g.hidden=o,x.hidden=!o,!o)return;let v=e.bestTime?"Best "+e.bestTime.toFixed(2)+" s":"First attempt";if(h){Hn("Try again",m),Ft("Circuit complete. Race your fastest flight."),tn(c.toFixed(2)+" s"),Kt(v);return}let b=r[a];Hn("Face next gate",d),Ft("Fly through the gold gates. Hold W to fly and Shift to sprint."),Kt("Gate "+(a+1)+" of 10    "+si(b)+"    "+Math.round(b.y-L.y)+" m vertical"),tn(c.toFixed(2)+" s    "+v)}function _(v){if(h)return;(n.length()>.05||c)&&(c+=v),l.length<3e3&&l.length<=c*8&&l.push(L.toArray().map(E=>Math.round(E*10)/10));let b=e.track,S=c*8|0;if(p.visible=!!b?.[S+1],p.visible){let E=ne(...b[S+1]);p.position.set(...b[S]).lerp(E,c*8-S),p.lookAt(E)}L.distanceTo(r[a])<8.5&&(Ge(15+a*2),++a===r.length&&(h=!0,n.set(0,0,0),(!e.bestTime||c<e.bestTime)&&(e.bestTime=c,e.track=l,t()))),f.forEach((E,C)=>{E.visible=C>=a,E.material.opacity=C===a?1:.23,E.material.color.set(C===a?16763480:9106431)})}return{show:y,animate:_,pointAtGate:d,get active(){return o},get over(){return h}}}if(typeof window<"u"){for(let i of["keydown","pointerdown","wheel"])window.addEventListener(i,()=>Pc=gt,{passive:!0});window.addEventListener("pagehide",()=>{Et&&ji()})}function Ii(i){if(nn&&nn.leave(!1,!0),pu.length=0,du.length=0,Bs.reset(),Ru.flush(),Pc=-1/0,Jn.style.cursor="",Li(),hu(!1),Os(!1),Tr=Cc=1,gs=null,document.body.classList.toggle("wild",i===2&&!hn),$("#hint").textContent="",document.body.classList.remove("listening"),$("#tuner").hidden=!0,ba=!1,Iu=fu=null,Et&&(hn=!1),$("#flight").textContent=hn?"Main story":"Sky story",i!==4&&(Qi=!1),$("#shore").hidden=i!==4||!!Et||hn,$("#shore").textContent=Qi?"Open coast":"Echo chambers",X1(i),document.body.classList.toggle("board",!!Et&&i!==2),document.body.classList.toggle("helm",!!Et&&i===1),K){let t=new Set;K.traverse(n=>{n.geometry&&t.add(n.geometry),n.material&&t.add(n.material),n.isInstancedMesh&&n.dispose(),n.shadow?.dispose()}),t.forEach(n=>n.dispose())}st=i,K=new $r,Ae.up.set(0,1,0),Ae.fov=ma(),Ae.updateProjectionMatrix(),L=ne(),qe=It=dt=0,yo=1101,bo=[],xa=[],Er={},$("#tags").replaceChildren(),Vn.hidden=!0,Hn("",null),tn(""),wc=0,Ai=.35,Ri=[0,0],document.querySelectorAll("nav button").forEach((t,n)=>t.classList.toggle("on",n===i)),$("h1").textContent=Rc[i],$("#chapter").textContent=So[i][0],$("#keys").textContent=["WASD to explore    Drag to look    Scroll to change time","WASD to walk    Drag to look    Click to fall","WASD move    Drag to look    Click wildlife    Space ability","WASD to move    Click a miniature to enter    Space talks or tows    Q changes size    Backspace returns","WASD to move    Drag to look    Space to rewind"][i],Mo()&&($("#keys").textContent="WASD   Move    Drag   Look    Space   Spread or fold wings    Shift   Surge    F   Face the next call    E   Interact"),hn?(ii=qd(i),ii.runs??={},Ey(i)):oy(i),$("#keys").textContent=$("#keys").textContent.replace(/ {3,}/g,`
`)+`
J   Journal
X   Expeditions`,i===2&&!hn&&($("#keys").textContent+=`
E   Inhabit the highlighted animal
Wheel   Zoom
H   Return to human form
F   Face the trail
Shift   Sprint`+(Et?`
C   Call herd`:`
T   Lost towns
B   Strike a shade`)),j1(),Zn(0),hn?((!fu.leg||!wo.has("sky"+i))&&Vt(Ao[i].name,Ao[i].start,null,8,12),wo.add("sky"+i)):ay();let e=hn?"?chapter=sky":Mo()?"":st===4&&Qi&&!Et?"?chapter=chambers":Et?"?route="+Et:"";try{location.protocol==="file:"?history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&")):document.body.dataset.start?history.replaceState(null,"","../"+["eons","falling-up","soulshift","worlds-within","afterlife"][i]+"/"+e):history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&"))}catch{}}Rc.forEach((i,e)=>{let t=document.createElement("button");t.innerHTML="<b>0"+(e+1)+"</b>"+i,t.onclick=()=>{Et=0,Ii(e)},$("nav").append(t)});$("#reset").onclick=()=>Ii(st);onkeydown=i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(Qe){if(i.repeat)return;if(i.code==="Space"){i.preventDefault(),zd();return}if(i.code==="KeyR"){$("#rewatch").onclick();return}["Escape","Enter"].includes(i.code)&&(i.preventDefault(),Mr());return}if(i.code==="Escape"&&(vi||ci)){Li();return}if(i.code==="Escape"&&!$("#options").hidden){Os(!1);return}if(i.repeat&&["KeyX","KeyJ","Escape","Space"].includes(i.code)){i.preventDefault();return}if(i.code==="KeyX"&&!nn&&!document.body.classList.contains("listening")){Eu();return}if(i.code==="KeyJ"||i.code==="Escape"){i.code==="KeyJ"||!$("#book").hidden?Sr():document.body.classList.contains("switching")?document.body.classList.remove("switching"):Os(!0);return}if(!(!$("#book").hidden||!$("#options").hidden)&&!document.body.classList.contains("conversation")&&(on[i.code]=!0,!i.repeat)){if(nn){i.code==="Space"&&(i.preventDefault(),nn.use()),i.code==="KeyQ"&&nn.change(),i.code==="KeyR"&&nn.retry(),i.key==="Backspace"&&(i.preventDefault(),nn.leave(!1));return}if(document.body.classList.contains("listening")){i.code==="Space"?(i.preventDefault(),vo?.()):xs?.(i.code);return}if(i.code==="KeyL")return xy();if(i.code==="KeyE"&&!Ro()&&!Vs){(Cu()||Hi)?.fn();return}xs?.(i.code),i.code==="Space"&&(i.preventDefault(),vo?.()),i.key==="Backspace"&&st===3&&!hn&&(i.preventDefault(),vo?.()),i.code==="KeyR"&&Ii(st),/^[1-5]$/.test(i.key)&&(Et=0,Ii(+i.key-1))}}};onkeyup=i=>on[i.code]=!1;onblur=()=>{Object.keys(on).forEach(i=>on[i]=!1),Ri=[0,0],ba=!1,An=null,Li()};Jn.oncontextmenu=i=>i.preventDefault();Jn.onpointerdown=i=>{if(!(nn||Qe||Vs||document.body.classList.contains("conversation"))){if(vi||ci){i.button===0?Zd(i):i.button===2&&Li();return}Jn.setPointerCapture(i.pointerId),An={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}}};Jn.onpointermove=i=>{if(ci){va=i.clientX*2/innerWidth-1,_a=i.clientY*2/innerHeight-1;return}if(vi){uu(i.movementX,i.movementY);return}if(i.pointerType==="mouse"&&(gs={x:i.clientX,y:i.clientY}),!An||An.id!==i.pointerId)return;let e=i.clientX-An.x,t=i.clientY-An.y;!An.moved&&Math.hypot(e,t)<5||(An.moved=!0,uu(e,t),An.x=i.clientX,An.y=i.clientY)};Jn.onpointerleave=()=>{gs=null,va=_a=0};Jn.onpointerup=i=>{if(vi||An?.id!==i.pointerId)return;let e=!An.moved&&i.button===0;An=null,e&&Zd(i)};Jn.onpointercancel=()=>An=null;onwheel=i=>{nn||Qe||!$("#book").hidden||Vs||((st===2||hn||Mo())&&(Cc=_t(Cc*Math.exp(_t(i.deltaY,-150,150)*.0015),.62,2.6)),st===0&&!Et&&!hn&&(Vn.value=_t(+Vn.value+i.deltaY*.7,0,1e3)))};var br=$("#pad");br.onpointerdown=i=>{br.setPointerCapture(i.pointerId),br.onpointermove(i)};br.onpointermove=i=>{if(i.buttons){let e=br.getBoundingClientRect();Ri=[(i.clientX-e.x-e.width/2)/25,(i.clientY-e.y-e.height/2)/25]}};br.onpointerup=br.onpointercancel=()=>Ri=[0,0];function $d(i){let e=Yt(.06,i*.001-gt);gt=i*.001,Co.value=gt,Ru.frame(gt,gt-Pc<15||Object.values(on).some(Boolean)||Ri.some(Boolean),document.hasFocus()&&!document.hidden&&!Qe&&$("#book").hidden&&$("#options").hidden&&!document.body.classList.contains("switching")),Qe?(Qe.stage||Iu?.(dt+Qe.t),Mu(e)):$("#book").hidden&&$("#options").hidden&&!document.body.classList.contains("switching")&&!document.hidden&&(nn||yy(e),dt+=e,Zn(e)),Zt.position.copy(Ae.position),Zt.material.uniforms.time.value=gt,Ae.updateMatrixWorld(),!Qe&&!nn&&$("#book").hidden&&Cu(),wc-=e,$("#toast").style.opacity=wc>0?1:0,Ai=ft(0,Ai-e*1.6),$("#veil").style.opacity=Ai,Fs&&!Qe&&gt>Rd&&(Rd=gt+1.8,Ge([0,7,12,16,19,24][Math.floor(_e(0,6))],5)),Bs.sample(gt,!document.hidden&&$("#book").hidden&&$("#options").hidden)&&(gu(),Dd()),ey(),requestAnimationFrame($d)}Et=Number(new URLSearchParams(location.search).get("route"));Qi=new URLSearchParams(location.search).get("chapter")==="chambers";hn=!Et&&new URLSearchParams(location.search).get("chapter")==="sky";(!Number.isInteger(Et)||Et<1||Et>144)&&(Et=0);Ii(_t(parseInt(new URLSearchParams(location.search).get("variant"))||Number(document.body.dataset.start)||1,1,5)-1);requestAnimationFrame($d);})();
