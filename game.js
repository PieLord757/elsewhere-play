(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $u=0,gh=1,ju=2;var xh=1,gl=2,Xi=3,as=0,On=1,Un=2,cs=0,Ys=1,Rs=2,yh=3,vh=4,Qu=5,Ss=100,ef=101,tf=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,Wa=204,Xa=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,xl=0,yl=1,vl=2,Zs=3,_l=4,bl=5,Ml=6,Sl=7,Qo=0,yf=1,vf=2,hs=0,_f=1,bf=2,Mf=3,Sf=4,wf=5,Tf=6,Ef=7;var _h=300,or=301,ar=302,wl=303,Tl=304,ea=306,zr=1e3,Ms=1001,qa=1002,ii=1003,Af=1004;var ta=1005;var di=1006,El=1007;var qi=1008;var xi=1009,bh=1010,Mh=1011,ro=1012,Al=1013,Is=1014,Di=1015,Ps=1016,Cl=1017,Rl=1018,oo=1020,Sh=35902,wh=35899,Th=1021,Eh=1022,Si=1023,Vr=1026,ao=1027,Il=1028,Pl=1029,Ah=1030,Ll=1031;var Dl=1033,na=33776,ia=33777,sa=33778,ra=33779,Ul=35840,Fl=35841,Nl=35842,kl=35843,Ol=36196,Bl=37492,zl=37496,Vl=37808,Hl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,Kl=37817,$l=37818,jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,rc=36284,oc=36285,ac=36286;var ko=2300,Ya=2301,Ha=2302,oh=2400,ah=2401,lh=2402;var Cf=3200,Rf=3201;var oa=0,If=1,us="",Jn="srgb",Js="srgb-linear",Oo="linear",tn="srgb";var qs=7680;var ch=519,Pf=512,Lf=513,Df=514,Ch=515,Uf=516,Ff=517,Nf=518,kf=519,hh=35044;var Rh="300 es",Li=2e3,Bo=2001;var ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,Za=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function Hd(i,e){return(i%e+e)%e}function Lc(i,e,t){return(1-t)*i+t*e}function Co(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var At=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,d*y);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let v=a*y;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new G,bu=new pi,Lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],_=s[4],v=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*m+a*_+l*S,r[6]=o*d+a*v+l*T,r[1]=c*x+h*y+u*b,r[4]=c*m+h*_+u*S,r[7]=c*d+h*v+u*T,r[2]=f*x+p*y+g*b,r[5]=f*m+p*_+g*S,r[8]=f*d+p*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new Lt;function Ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Hr("canvas");return i.style.display="block",i}var Mu={};function Gr(i){i in Mu||(Mu[i]=!0,console.warn(i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Su=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===tn&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===tn&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:e,whitePoint:n,transfer:Oo,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),i}var Wt=Gd();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Hr("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wd=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xd=0,Nc=new G,Kn=class i extends ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ms,s=Ms,r=di,o=qi,a=Si,l=xi,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=aa(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=_h;Kn.DEFAULT_ANISOTROPY=1;var en=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(p+1)/2,b=(d+1)/2,S=(h+f)/4,T=(u+x)/4,R=(g+m)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=T/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this.w=Ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this.w=Ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Kn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zo=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends Kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),va.subVectors(this.max,Ro),Er.subVectors(e.a,Ro),Ar.subVectors(e.b,Ro),Cr.subVectors(e.c,Ro),ms.subVectors(Ar,Er),gs.subVectors(Cr,Ar),Hs.subVectors(Er,Cr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Hs.z,Hs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Hs.z,0,-Hs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Hs.y,Hs.x,0];return!kc(t,Er,Ar,Cr,va)||(t=[1,0,0,0,1,0,0,0,1],!kc(t,Er,Ar,Cr,va))?!1:(_a.crossVectors(ms,gs),t=[_a.x,_a.y,_a.z],kc(t,Er,Ar,Cr,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new G,new G,new G,new G,new G,new G,new G,new G],Ri=new G,ya=new Vi,Er=new G,Ar=new G,Cr=new G,ms=new G,gs=new G,Hs=new G,Ro=new G,va=new G,_a=new G,Gs=new G;function kc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qd=new Vi,Io=new G,Oc=new G,Hi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Io.subVectors(e,this.center);let t=Io.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Io,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Io.copy(e.center).add(Oc)),this.expandByPoint(Io.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ts=new G,Bc=new G,ba=new G,xs=new G,zc=new G,Ma=new G,Vc=new G,Ks=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),ba.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ba),a=xs.dot(this.direction),l=-xs.dot(ba),c=xs.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(ba,f),p}intersectSphere(e,t){ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){zc.subVectors(t,e),Ma.subVectors(n,e),Vc.crossVectors(zc,Ma);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,e);let l=a*this.direction.dot(Ma.crossVectors(xs,Ma));if(l<0)return null;let c=a*this.direction.dot(zc.cross(xs));if(c<0||l+c>o)return null;let h=-a*xs.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yd,e,Zd)}lookAt(e,t,n){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ys.crossVectors(n,ui),ys.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ys.crossVectors(n,ui)),ys.normalize(),Sa.crossVectors(ui,ys),s[0]=ys.x,s[4]=Sa.x,s[8]=ui.x,s[1]=ys.y,s[5]=Sa.y,s[9]=ui.y,s[2]=ys.z,s[6]=Sa.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],_=n[7],v=n[11],b=n[15],S=s[0],T=s[4],R=s[8],w=s[12],M=s[1],E=s[5],C=s[9],D=s[13],U=s[2],B=s[6],z=s[10],q=s[14],O=s[3],W=s[7],te=s[11],le=s[15];return r[0]=o*S+a*M+l*U+c*O,r[4]=o*T+a*E+l*B+c*W,r[8]=o*R+a*C+l*z+c*te,r[12]=o*w+a*D+l*q+c*le,r[1]=h*S+u*M+f*U+p*O,r[5]=h*T+u*E+f*B+p*W,r[9]=h*R+u*C+f*z+p*te,r[13]=h*w+u*D+f*q+p*le,r[2]=g*S+x*M+m*U+d*O,r[6]=g*T+x*E+m*B+d*W,r[10]=g*R+x*C+m*z+d*te,r[14]=g*w+x*D+m*q+d*le,r[3]=y*S+_*M+v*U+b*O,r[7]=y*T+_*E+v*B+b*W,r[11]=y*R+_*C+v*z+b*te,r[15]=y*w+_*D+v*q+b*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,_=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,b=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,S=t*y+n*_+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=y*T,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*T,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*T,e[4]=_*T,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*T,e[8]=v*T,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*T,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*d+t*a*d)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*T,e[12]=b*T,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,y=l*c,_=l*h,v=l*u,b=n.x,S=n.y,T=n.z;return s[0]=(1-(x+d))*b,s[1]=(p+v)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(f+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*T,s[9]=(m-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ii.copy(this);let c=1/r,h=1/o,u=1/a;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=h,Ii.elements[5]*=h,Ii.elements[6]*=h,Ii.elements[8]*=u,Ii.elements[9]*=u,Ii.elements[10]*=u,t.setFromRotationMatrix(Ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Li,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Li)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Bo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Li,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Li)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Bo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new G,Ii=new Jt,Yd=new G(0,0,0),Zd=new G(1,1,1),ys=new G,Sa=new G,ui=new G,Tu=new Jt,Eu=new pi,Ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,Au=new G,Ir=new pi,ns=new Jt,wa=new G,Po=new G,Kd=new G,$d=new pi,Cu=new G(1,0,0),Ru=new G(0,1,0),Iu=new G(0,0,1),Pu={type:"added"},jd={type:"removed"},Pr={type:"childadded",child:null},Hc={type:"childremoved",child:null},Sn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ln,n=new pi,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Lt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Po,wa,this.up):ns.lookAt(wa,Po,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(ns),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new G(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new G,is=new G,Gc=new G,ss=new G,Lr=new G,Dr=new G,Lu=new G,Wc=new G,Xc=new G,qc=new G,Yc=new en,Zc=new en,Jc=new en,bs=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pi.subVectors(s,t),is.subVectors(n,t),Gc.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(is),l=Pi.dot(Gc),c=is.dot(is),h=is.dot(Gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ss.x),l.addScaledVector(o,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,n,s){return Pi.subVectors(n,t),is.subVectors(e,t),Pi.cross(is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Pi.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Dr.subVectors(r,n),Wc.subVectors(e,n);let l=Lr.dot(Wc),c=Dr.dot(Wc);if(l<=0&&c<=0)return t.copy(n);Xc.subVectors(e,s);let h=Lr.dot(Xc),u=Dr.dot(Xc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Lr,o);qc.subVectors(e,r);let p=Lr.dot(qc),g=Dr.dot(qc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Dr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Lu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Lu,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=Hd(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kc(o,r,e+1/3),this.g=Kc(o,r,e),this.b=Kc(o,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){let n=zf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Wt.workingToColorSpace(Gn.copy(this),e),Math.round(Ot(Gn.r*255,0,255))*65536+Math.round(Ot(Gn.g*255,0,255))*256+Math.round(Ot(Gn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Jn){Wt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(Ta);let n=Lc(vs.h,Ta.h,t),s=Lc(vs.s,Ta.s,t),r=Lc(vs.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new bt;bt.NAMES=zf;var Qd=0,si=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=Ys,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==as&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tn=new G,Ea=new At,ep=0,kn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Co(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ni(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Co(t,this.array)),t}setX(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Co(t,this.array)),t}setY(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Co(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Co(t,this.array)),t}setW(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),n=ni(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),n=ni(n,this.array),s=ni(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),n=ni(n,this.array),s=ni(s,this.array),r=ni(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hh&&(e.usage=this.usage),e}};var Vo=class extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ho=class extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Kt=class extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}},tp=0,bi=new Jt,$c=new Sn,Ur=new G,fi=new Vi,Lo=new Vi,Pn=new G,_n=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?Ho:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(fi.min,Lo.min),fi.expandByPoint(Pn),Pn.addVectors(fi.max,Lo.max),fi.expandByPoint(Pn)):(fi.expandByPoint(Lo.min),fi.expandByPoint(Lo.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Pn.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(e,c),Pn.add(Ur)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new G,l[R]=new G;let c=new G,h=new G,u=new G,f=new At,p=new At,g=new At,x=new G,m=new G;function d(R,w,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(E),a[R].add(x),a[w].add(x),a[M].add(x),l[R].add(m),l[w].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,w=y.length;R<w;++R){let M=y[R],E=M.start,C=M.count;for(let D=E,U=E+C;D<U;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new G,v=new G,b=new G,S=new G;function T(R){b.fromBufferAttribute(s,R),S.copy(b);let w=a[R];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(S,w);let E=v.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,E)}for(let R=0,w=y.length;R<w;++R){let M=y[R],E=M.start,C=M.count;for(let D=E,U=E+C;D<U;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new kn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new Jt,Ws=new Ks,Aa=new Hi,Uu=new G,Ca=new G,Ra=new G,Ia=new G,jc=new G,Pa=new G,Fu=new G,La=new G,Dn=class extends Sn{constructor(e=new _n,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(jc.fromBufferAttribute(u,e),o?Pa.addScaledVector(jc,h):Pa.addScaledVector(jc.sub(t),h))}t.add(Pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Aa.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Aa,Uu)===null||Ws.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Du.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=_;v<b;v+=3){let S=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);s=Da(this,d,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Da(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,b=_;v<b;v+=3){let S=v,T=v+1,R=v+2;s=Da(this,d,e,n,c,h,u,S,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,_=m+1,v=m+2;s=Da(this,o,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function np(i,e,t,n,s,r,o,a){let l;if(e.side===On?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===as,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:i}}function Da(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ca),i.getVertexPosition(l,Ra),i.getVertexPosition(c,Ia);let h=np(i,e,t,n,Ca,Ra,Ia,Fu);if(h){let u=new G;bs.getBarycoord(Fu,Ca,Ra,Ia,u),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,u,new At)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,u,new At)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};bs.getNormal(Ca,Ra,Ia,f.normal),h.face=f,h.barycoord=u}return h}var ws=class i extends _n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(x,m,d,y,_,v,b,S,T,R,w){let M=v/T,E=b/R,C=v/2,D=b/2,U=S/2,B=T+1,z=R+1,q=0,O=0,W=new G;for(let te=0;te<z;te++){let le=te*E-D;for(let ae=0;ae<B;ae++){let he=ae*M-C;W[x]=he*y,W[m]=le*_,W[d]=U,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[d]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ae/T),u.push(1-te/R),q+=1}}for(let te=0;te<R;te++)for(let le=0;le<T;le++){let ae=f+le+B*te,he=f+le+B*(te+1),Fe=f+(le+1)+B*(te+1),Le=f+(le+1)+B*te;l.push(ae,he,Le),l.push(he,Fe,Le),O+=6}a.addGroup(p,O,w),p+=O,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let s in n)e[s]=n[s]}return e}function ip(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var Vf={clone:lr,merge:Wn},sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sp,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Go=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new G,Nu=new At,ku=new At,Nn=class extends Go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,ku),t.subVectors(ku,Nu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fr=-90,Nr=1,ja=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Fr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Fr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new Nn(Fr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new Nn(Fr,Nr,e,t);a.layers=this.layers,this.add(a);let l=new Nn(Fr,Nr,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Fr,Nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wo=class extends Kn{constructor(e=[],t=or,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:cs});r.uniforms.tEquirect.value=t;let o=new Dn(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=di),new ja(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},rs=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ts=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yr=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zr=class extends Kn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ii,h=ii,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends kn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Jt,Ou=new Jt,Ua=[],Bu=new Vi,ap=new Jt,Do=new Dn,Uo=new Hi,Jr=class extends Dn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ap)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Bu.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Uo.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),e.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Ou.multiplyMatrices(n,kr),Do.matrixWorld=Ou,Do.raycast(e,Ua);for(let o=0,a=Ua.length;o<a;o++){let l=Ua[o];l.instanceId=r,l.object=this,t.push(l)}Ua.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,Il,Di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qc=new G,lp=new G,cp=new Lt,zi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qc.subVectors(n,t).cross(lp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cp.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new Hi,hp=new At(.5,.5),Fa=new G,Kr=class{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],y=r[12],_=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,p-h,d-g,b-y).normalize(),s[1].setComponents(c+o,p+h,d+g,b+y).normalize(),s[2].setComponents(c+a,p+u,d+x,b+_).normalize(),s[3].setComponents(c-a,p-u,d-x,b-_).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,d-m,b-v).normalize();else if(s[4].setComponents(c-l,p-f,d-m,b-v).normalize(),t===Li)s[5].setComponents(c+l,p+f,d+m,b+v).normalize();else if(t===Bo)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=hp.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new G,tl=new G,zu=new Jt,Fo=new Ks,Na=new Hi,eh=new G,Vu=new G,$r=class extends Sn{constructor(e=new _n,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;zu.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),y=h.getX(x+1),_=ka(this,e,Fo,l,d,y,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=ka(this,e,Fo,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=ka(this,e,Fo,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=ka(this,e,Fo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ka(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,eh,Vu)>n)return;eh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:Vu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Hu=new G,Gu=new G,qo=class extends $r{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Gu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Gu);e.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Es=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wu=new Jt,uh=new Ks,Oa=new Hi,Ba=new G,js=class extends Sn{constructor(e=new _n,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;Wu.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Wu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Ba.fromBufferAttribute(u,m),Xu(Ba,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Ba.fromBufferAttribute(u,g),Xu(Ba,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xu(i,e,t,n,s,r,o){let a=uh.distanceSqToPoint(i);if(a<t){let l=new G;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qs=class extends Kn{constructor(e,t,n=Is,s,r,o,a=ii,l=ii,c,h=Vr,u=1){if(h!==Vr&&h!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Yo=class extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Mi=class i extends _n{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2));function y(){let v=new G,b=new G,S=0,T=(t-e)/n;for(let R=0;R<=r;R++){let w=[],M=R/r,E=M*(t-e)+e;for(let C=0;C<=s;C++){let D=C/s,U=D*l+a,B=Math.sin(U),z=Math.cos(U);b.x=E*B,b.y=-M*n+m,b.z=E*z,u.push(b.x,b.y,b.z),v.set(B,T,z).normalize(),f.push(v.x,v.y,v.z),p.push(D,1-M),w.push(g++)}x.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let M=x[w][R],E=x[w+1][R],C=x[w+1][R+1],D=x[w][R+1];(e>0||w!==0)&&(h.push(M,E,D),S+=3),(t>0||w!==r-1)&&(h.push(E,C,D),S+=3)}c.addGroup(d,S,0),d+=S}function _(v){let b=g,S=new At,T=new G,R=0,w=v===!0?e:t,M=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let E=g;for(let C=0;C<=s;C++){let U=C/s*l+a,B=Math.cos(U),z=Math.sin(U);T.x=w*z,T.y=m*M,T.z=w*B,u.push(T.x,T.y,T.z),f.push(0,M,0),S.x=B*.5+.5,S.y=z*.5*M+.5,p.push(S.x,S.y),g++}for(let C=0;C<s;C++){let D=b+C,U=E+C;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),R+=3}c.addGroup(d,R,v===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends Mi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zo=class i extends _n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new G,v=new G,b=new G;for(let S=0;S<t.length;S+=3)p(t[S+0],_),p(t[S+1],v),p(t[S+2],b),l(_,v,b,y)}function l(y,_,v,b){let S=b+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let w=y.clone().lerp(v,R/S),M=_.clone().lerp(v,R/S),E=S-R;for(let C=0;C<=E;C++)C===0&&R===S?T[R][C]=w:T[R][C]=w.clone().lerp(M,C/E)}for(let R=0;R<S;R++)for(let w=0;w<2*(S-R)-1;w++){let M=Math.floor(w/2);w%2===0?(f(T[R][M+1]),f(T[R+1][M]),f(T[R][M])):(f(T[R][M+1]),f(T[R+1][M+1]),f(T[R+1][M]))}}function c(y){let _=new G;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new G;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;o.push(v,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],b=o[y+4],S=Math.max(_,v,b),T=Math.min(_,v,b);S>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new G,_=new G,v=new G,b=new G,S=new At,T=new At,R=new At;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),S.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),b.copy(y).add(_).add(v).divideScalar(3);let E=m(b);x(S,M+0,y,E),x(T,M+2,_,E),x(R,M+4,v,E)}}function x(y,_,v,b){b<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new At:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new Jt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Lh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var za=new G,th=new Lh,nh=new Lh,ih=new Lh,Qr=class extends nl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),c=za);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),th.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),nh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),ih.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),nh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ih.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(th.calc(l),nh.calc(l),ih.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var er=class i extends Zo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var tr=class i extends Zo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ri=class i extends _n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let _=y+c*d,v=y+c*(d+1),b=y+1+c*(d+1),S=y+1+c*d;p.push(_,v,S),p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class i extends _n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new G,f=new G,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,v=0;d===0&&o===0?v=.5/t:d===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+v,1-_),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let _=h[d][y+1],v=h[d][y],b=h[d+1][y],S=h[d+1][y+1];(d!==0||o>0)&&p.push(_,v,S),(d!==n-1||l<Math.PI)&&p.push(v,b,S)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var nr=class i extends _n{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new G,u=new G,f=new G;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jn=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},eo=class extends si{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ir=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Va(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var sr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends sr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ah:r=e,a=2*t-n;break;case lh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:o=e,l=2*n-t;break;case lh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let b=0;b!==a;++b)r[b]=d*o[h+b]+y*o[c+b]+_*o[l+b]+v*o[u+b];return r}},ol=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},al=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ko:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&up(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ya;var As=class extends gi{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ko;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends gi{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ko;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hf=new fl,to=class{constructor(e){this.manager=e!==void 0?e:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=new WeakMap,dl=class extends to{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ga.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Or.get(o);u===void 0&&(u=[],Or.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Hr("img");function l(){h(),t&&t(this);let u=Or.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ga.remove(`image:${e}`);let f=Or.get(this)||[];for(let p=0;p<f.length;p++){let g=f[p];g.onError&&g.onError(u)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var $o=class extends to{constructor(e){super(e)}load(e,t,n,s){let r=new Kn,o=new dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},no=class extends Sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sh=new Jt,qu=new G,Yu=new G,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zu=new Jt,No=new G,rh=new G,fh=class extends pl{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new en(2,1,1,1),new en(0,1,1,1),new en(3,1,1,1),new en(1,1,1,1),new en(3,0,1,1),new en(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),No.setFromMatrixPosition(e.matrixWorld),n.position.copy(No),rh.copy(n.position),rh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rh),n.updateMatrixWorld(),s.makeTranslation(-No.x,-No.y,-No.z),Zu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zu,n.coordinateSystem,n.reversedDepth)}},Wi=class extends no{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rr=class extends Go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dh=class extends pl{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new dh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ml=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Dh="\\[\\]\\.:\\/",fp=new RegExp("["+Dh+"]","g"),Uh="[^"+Dh+"]",dp="[^"+Dh.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Uh),mp=/(WCOD+)?/.source.replace("WCOD",dp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),yp=new RegExp("^"+pp+mp+gp+xp+"$"),vp=["material","materials","bones","map"],ph=class{constructor(e,t,n){let s=n||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=ph;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var Ju=new Jt,jo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(e,t=!0,n=[]){return mh(e,this,n,t),n.sort(Ku),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)mh(e[s],this,n,t);return n.sort(Ku),n}};function Ku(i,e){return i.distance-e.distance}function mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)mh(r[o],e,t,!0)}}function Fh(i,e,t,n){let s=_p(n);switch(t){case Th:return i*e;case Il:return i*e/s.components*s.byteLength;case Pl:return i*e/s.components*s.byteLength;case Ah:return i*e*2/s.components*s.byteLength;case Ll:return i*e*2/s.components*s.byteLength;case Eh:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Dl:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _p(i){switch(i){case xi:case bh:return{byteLength:1,components:1};case ro:case Mh:case Ps:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case Is:case Al:case Di:return{byteLength:4,components:1};case Sh:case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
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
#endif`,Lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,Yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,M0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,km=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,eg=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Sp,alphahash_pars_fragment:wp,alphamap_fragment:Tp,alphamap_pars_fragment:Ep,alphatest_fragment:Ap,alphatest_pars_fragment:Cp,aomap_fragment:Rp,aomap_pars_fragment:Ip,batching_pars_vertex:Pp,batching_vertex:Lp,begin_vertex:Dp,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Np,bumpmap_pars_fragment:kp,clipping_planes_fragment:Op,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Vp,color_fragment:Hp,color_pars_fragment:Gp,color_pars_vertex:Wp,color_vertex:Xp,common:qp,cube_uv_reflection_fragment:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:$p,emissivemap_pars_fragment:jp,colorspace_fragment:Qp,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:y0,lights_phong_pars_fragment:v0,lights_physical_fragment:_0,lights_physical_pars_fragment:b0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:N0,morphnormal_vertex:k0,morphtarget_pars_vertex:O0,morphtarget_vertex:B0,normal_fragment_begin:z0,normal_fragment_maps:V0,normal_pars_fragment:H0,normal_pars_vertex:G0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:vm,uv_vertex:_m,worldpos_vertex:bm,background_vert:Mm,background_frag:Sm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Em,cube_frag:Am,depth_vert:Cm,depth_frag:Rm,distanceRGBA_vert:Im,distanceRGBA_frag:Pm,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:Nm,meshbasic_frag:km,meshlambert_vert:Om,meshlambert_frag:Bm,meshmatcap_vert:zm,meshmatcap_frag:Vm,meshnormal_vert:Hm,meshnormal_frag:Gm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Zm,meshtoon_frag:Jm,points_vert:Km,points_frag:$m,shadow_vert:jm,shadow_frag:Qm,sprite_vert:eg,sprite_frag:tg},Be={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Yi={basic:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new bt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Wn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Wn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new bt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Wn([Be.points,Be.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Wn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Wn([Be.common,Be.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Wn([Be.sprite,Be.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Wn([Be.common,Be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Wn([Be.lights,Be.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Yi.physical={uniforms:Wn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var lc={r:0,b:0,g:0},cr=new Ln,ng=new Jt;function ig(i,e,t,n,s,r,o){let a=new bt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=g(_);b===null?d(a,l):b&&b.isColor&&(d(b,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ea)?(h===void 0&&(h=new Dn(new ws(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:lr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(v.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(cr)),h.material.toneMapped=Wt.getTransfer(b.colorSpace)!==tn,(u!==b||f!==b.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Dn(new ri(2,2),new $n({name:"BackgroundMaterial",uniforms:lr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(b.colorSpace)!==tn,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(lc,Ph(i)),n.buffers.color.setClear(lc.r,lc.g,lc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m,dispose:y}}function sg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,E,C,D,U){let B=!1,z=u(D,C,E);r!==z&&(r=z,c(r.object)),B=p(M,D,C,U),B&&g(M,D,C,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(M,E,C,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,E,C){let D=C.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let B=U[E.id];B===void 0&&(B={},U[E.id]=B);let z=B[D];return z===void 0&&(z=f(l()),B[D]=z),z}function f(M){let E=[],C=[],D=[];for(let U=0;U<t;U++)E[U]=0,C[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:D,object:M,attributes:{},index:null}}function p(M,E,C,D){let U=r.attributes,B=E.attributes,z=0,q=C.getAttributes();for(let O in q)if(q[O].location>=0){let te=U[O],le=B[O];if(le===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function g(M,E,C,D){let U={},B=E.attributes,z=0,q=C.getAttributes();for(let O in q)if(q[O].location>=0){let te=B[O];te===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(te=M.instanceColor));let le={};le.attribute=te,te&&te.data&&(le.data=te.data),U[O]=le,z++}r.attributes=U,r.attributesNum=z,r.index=D}function x(){let M=r.newAttributes;for(let E=0,C=M.length;E<C;E++)M[E]=0}function m(M){d(M,0)}function d(M,E){let C=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;C[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==E&&(i.vertexAttribDivisor(M,E),U[M]=E)}function y(){let M=r.newAttributes,E=r.enabledAttributes;for(let C=0,D=E.length;C<D;C++)E[C]!==M[C]&&(i.disableVertexAttribArray(C),E[C]=0)}function _(M,E,C,D,U,B,z){z===!0?i.vertexAttribIPointer(M,E,C,U,B):i.vertexAttribPointer(M,E,C,D,U,B)}function v(M,E,C,D){x();let U=D.attributes,B=C.getAttributes(),z=E.defaultAttributeValues;for(let q in B){let O=B[q];if(O.location>=0){let W=U[q];if(W===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),W!==void 0){let te=W.normalized,le=W.itemSize,ae=e.get(W);if(ae===void 0)continue;let he=ae.buffer,Fe=ae.type,Le=ae.bytesPerElement,$=Fe===i.INT||Fe===i.UNSIGNED_INT||W.gpuType===Al;if(W.isInterleavedBufferAttribute){let ce=W.data,Ce=ce.stride,He=W.offset;if(ce.isInstancedInterleavedBuffer){for(let fe=0;fe<O.locationSize;fe++)d(O.location+fe,ce.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let fe=0;fe<O.locationSize;fe++)m(O.location+fe);i.bindBuffer(i.ARRAY_BUFFER,he);for(let fe=0;fe<O.locationSize;fe++)_(O.location+fe,le/O.locationSize,Fe,te,Ce*Le,(He+le/O.locationSize*fe)*Le,$)}else{if(W.isInstancedBufferAttribute){for(let ce=0;ce<O.locationSize;ce++)d(O.location+ce,W.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ce=0;ce<O.locationSize;ce++)m(O.location+ce);i.bindBuffer(i.ARRAY_BUFFER,he);for(let ce=0;ce<O.locationSize;ce++)_(O.location+ce,le/O.locationSize,Fe,te,le*Le,le/O.locationSize*ce*Le,$)}}else if(z!==void 0){let te=z[q];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(O.location,te);break;case 3:i.vertexAttrib3fv(O.location,te);break;case 4:i.vertexAttrib4fv(O.location,te);break;default:i.vertexAttrib1fv(O.location,te)}}}}y()}function b(){R();for(let M in n){let E=n[M];for(let C in E){let D=E[C];for(let U in D)h(D[U].object),delete D[U];delete E[C]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let C in E){let D=E[C];for(let U in D)h(D[U].object),delete D[U];delete E[C]}delete n[M.id]}function T(M){for(let E in n){let C=n[E];if(C[M.id]===void 0)continue;let D=C[M.id];for(let U in D)h(D[U].object),delete D[U];delete C[M.id]}}function R(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function rg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==xi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Di&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function ag(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zi,a=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=d.clippingState||null;l.value=v,v=h(g,f,_,p);for(let b=0;b!==_;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function lg(i){let e=new WeakMap;function t(o,a){return a===wl?o.mapping=or:a===Tl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===Tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qa(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var co=4,Gf=[.125,.215,.35,.446,.526,.582],fr=20,Nh=new rr,Wf=new bt,kh=null,Oh=0,Bh=0,zh=!1,ur=(1+Math.sqrt(5))/2,lo=1/ur,Xf=[new G(-ur,lo,0),new G(ur,lo,0),new G(-lo,0,ur),new G(lo,0,ur),new G(0,ur,-lo),new G(0,ur,lo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],cg=new G,uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cg}=r;kh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kh,Oh,Bh),this._renderer.xr.enabled=zh,e.scissorTest=!1,cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:Ps,format:Si,colorSpace:Js,depthBuffer:!1},s=qf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hg(r)),this._blurMaterial=ug(r,e,t)}return s}_compileMaterial(e){let t=new Dn(this._lodPlanes[0],e);this._renderer.compile(t,Nh)}_sceneToCubeUV(e,t,n,s,r){let l=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Wf),u.toneMapping=hs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ut({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),m=new Dn(new ws,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(Wf),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;cc(s,v*b,_>2?b:0,b,b),u.setRenderTarget(s),d&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===or||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;cc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Nh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xf[(s-r-1)%Xf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Dn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):fr;m>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fr}`);let d=[],y=0;for(let T=0;T<fr;++T){let R=T/x,w=Math.exp(-R*R/2);d.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],b=3*v*(s>_-co?s-_+co:0),S=4*(this._cubeSize-v);cc(t,b,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Nh)}};function hg(i){let e=[],t=[],n=[],s=i,r=i-co+1+Gf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-co?l=Gf[o-i+co-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let S=0;S<p;S++){let T=S%3*2/3-1,R=S>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(w,x*g*S),_.set(f,m*g*S);let M=[S,S,S,S,S,S];v.set(M,d*g*S)}let b=new _n;b.setAttribute("position",new kn(y,x)),b.setAttribute("uv",new kn(_,m)),b.setAttribute("faceIndex",new kn(v,d)),e.push(b),s>co&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qf(i,e,t){let n=new mi(i,e,t);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ug(i,e,t){let n=new Float32Array(fr),s=new G(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Yf(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Zf(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function fg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wl||l===Tl,h=l===or||l===ar;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new uc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new uc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],S=y[_+1],T=y[_+2];f.push(b,S,S,T,T,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,S=_+1,T=_+2;f.push(b,S,S,T,T,b)}}else return;let m=new(Ih(f)?Ho:Vo)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,e,t){let n=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*u),T=new zo(S,v,b,u);T.type=Di,T.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let E=m[M],C=d[M],D=y[M],U=v*b*4*M;for(let B=0;B<E.count;B++){let z=B*R;p===!0&&(s.fromBufferAttribute(E,B),S[U+z+0]=s.x,S[U+z+1]=s.y,S[U+z+2]=s.z,S[U+z+3]=0),g===!0&&(s.fromBufferAttribute(C,B),S[U+z+4]=s.x,S[U+z+5]=s.y,S[U+z+6]=s.z,S[U+z+7]=0),x===!0&&(s.fromBufferAttribute(D,B),S[U+z+8]=s.x,S[U+z+9]=s.y,S[U+z+10]=s.z,S[U+z+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new At(v,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function yg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var dd=new Kn,Jf=new Qs(1,1),pd=new zo,md=new $a,gd=new Wo,Kf=[],$f=[],jf=new Float32Array(16),Qf=new Float32Array(9),ed=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Rn(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Rn(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Rn(t,e)}}function Sg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),Rn(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),Rn(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),Rn(t,n)}}function Eg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Rn(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Rn(t,e)}}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Rn(t,e)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Rn(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Rn(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Rn(t,e)}}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jf.compareFunction=Ch,r=Jf):r=dd,t.setTexture2D(e||r,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||md,s)}function Ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gd,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pd,s)}function Og(i){switch(i){case 5126:return vg;case 35664:return _g;case 35665:return bg;case 35666:return Mg;case 35674:return Sg;case 35675:return wg;case 35676:return Tg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Cg;case 35669:case 35673:return Rg;case 5125:return Ig;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return kg}}function Bg(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function Vg(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function Hg(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function Gg(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xg(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qg(i,e){i.uniform1iv(this.addr,e)}function Yg(i,e){i.uniform2iv(this.addr,e)}function Zg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function Kg(i,e){i.uniform1uiv(this.addr,e)}function $g(i,e){i.uniform2uiv(this.addr,e)}function jg(i,e){i.uniform3uiv(this.addr,e)}function Qg(i,e){i.uniform4uiv(this.addr,e)}function ex(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||dd,r[o])}function tx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||md,r[o])}function nx(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gd,r[o])}function ix(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pd,r[o])}function sx(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return Vg;case 35666:return Hg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return $g;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Og(t.type)}},Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function td(i,e){i.seq.push(e),i.map[e.id]=e}function rx(i,e,t){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){td(t,c===void 0?new Hh(a,i,e):new Gh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Wh(a),td(t,u)),t=u}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);rx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function nd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ox=37297,ax=0;function lx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var id=new Lt;function cx(i){Wt._getMatrix(id,Wt.workingColorSpace,i);let e=`mat3( ${id.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Oo:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(e),a)}else return r}function hx(i,e){let t=cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ux(i,e){let t;switch(e){case _f:t="Linear";break;case bf:t="Reinhard";break;case Mf:t="Cineon";break;case Sf:t="ACESFilmic";break;case Tf:t="AgX";break;case Ef:t="Neutral";break;case wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new G;function fx(){Wt.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function px(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function rd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(gx,yx)}var xx=new Map;function yx(i,e){let t=kt[e];if(t===void 0){let n=xx.get(e);if(n!==void 0)t=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xh(t)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(i){return i.replace(vx,_x)}function _x(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Mx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function wx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qo:e="ENVMAP_BLENDING_MULTIPLY";break;case yf:e="ENVMAP_BLENDING_MIX";break;case vf:e="ENVMAP_BLENDING_ADD";break}return e}function Tx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ex(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bx(t),c=Mx(t),h=Sx(t),u=wx(t),f=Tx(t),p=dx(t),g=px(r),x=s.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(la).join(`
`),d.length>0&&(d+=`
`)):(m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),d=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?kt.tonemapping_pars_fragment:"",t.toneMapping!==hs?ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,hx("linearToOutputTexel",t.outputColorSpace),fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=Xh(o),o=rd(o,t),o=od(o,t),a=Xh(a),a=rd(a,t),a=od(a,t),o=ad(o),a=ad(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,v=y+d+a,b=nd(s,s.VERTEX_SHADER,_),S=nd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,b),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(S)||"",B=C.trim(),z=D.trim(),q=U.trim(),O=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,S);else{let te=sd(s,b,"vertex"),le=sd(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+te+`
`+le)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||q==="")&&(W=!1);W&&(E.diagnostics={runnable:O,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:d}})}s.deleteShader(b),s.deleteShader(S),R=new ho(s,x),w=mx(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ox)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ax++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var Ax=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yh(e),t.set(e,n)),n}},Yh=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Cx(i,e,t,n,s,r,o){let a=new Xr,l=new qh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,E,C,D){let U=C.fog,B=D.geometry,z=w.isMeshStandardMaterial?C.environment:null,q=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),O=q&&q.mapping===ea?q.image.height:null,W=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,le=te!==void 0?te.length:0,ae=0;B.morphAttributes.position!==void 0&&(ae=1),B.morphAttributes.normal!==void 0&&(ae=2),B.morphAttributes.color!==void 0&&(ae=3);let he,Fe,Le,$;if(W){let Ht=Yi[W];he=Ht.vertexShader,Fe=Ht.fragmentShader}else he=w.vertexShader,Fe=w.fragmentShader,l.update(w),Le=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);let ce=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,Me=!!w.map,St=!!w.matcap,F=!!q,ct=!!w.aoMap,Ge=!!w.lightMap,ye=!!w.bumpMap,de=!!w.normalMap,be=!!w.displacementMap,Pe=!!w.emissiveMap,Ze=!!w.metalnessMap,ut=!!w.roughnessMap,rt=w.anisotropy>0,I=w.clearcoat>0,A=w.dispersion>0,X=w.iridescence>0,j=w.sheen>0,ue=w.transmission>0,re=rt&&!!w.anisotropyMap,je=I&&!!w.clearcoatMap,Ie=I&&!!w.clearcoatNormalMap,We=I&&!!w.clearcoatRoughnessMap,st=X&&!!w.iridescenceMap,we=X&&!!w.iridescenceThicknessMap,Ne=j&&!!w.sheenColorMap,ot=j&&!!w.sheenRoughnessMap,Je=!!w.specularMap,Oe=!!w.specularColorMap,Et=!!w.specularIntensityMap,V=ue&&!!w.transmissionMap,Te=ue&&!!w.thicknessMap,Ue=!!w.gradientMap,Xe=!!w.alphaMap,_e=w.alphaTest>0,ge=!!w.alphaHash,Qe=!!w.extensions,_t=hs;w.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_t=i.toneMapping);let rn={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:Fe,defines:w.defines,customVertexShaderID:Le,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Js,alphaToCoverage:!!w.alphaToCoverage,map:Me,matcap:St,envMap:F,envMapMode:F&&q.mapping,envMapCubeUVHeight:O,aoMap:ct,lightMap:Ge,bumpMap:ye,normalMap:de,displacementMap:f&&be,emissiveMap:Pe,normalMapObjectSpace:de&&w.normalMapType===If,normalMapTangentSpace:de&&w.normalMapType===oa,metalnessMap:Ze,roughnessMap:ut,anisotropy:rt,anisotropyMap:re,clearcoat:I,clearcoatMap:je,clearcoatNormalMap:Ie,clearcoatRoughnessMap:We,dispersion:A,iridescence:X,iridescenceMap:st,iridescenceThicknessMap:we,sheen:j,sheenColorMap:Ne,sheenRoughnessMap:ot,specularMap:Je,specularColorMap:Oe,specularIntensityMap:Et,transmission:ue,transmissionMap:V,thicknessMap:Te,gradientMap:Ue,opaque:w.transparent===!1&&w.blending===Ys&&w.alphaToCoverage===!1,alphaMap:Xe,alphaTest:_e,alphaHash:ge,combine:w.combine,mapUv:Me&&x(w.map.channel),aoMapUv:ct&&x(w.aoMap.channel),lightMapUv:Ge&&x(w.lightMap.channel),bumpMapUv:ye&&x(w.bumpMap.channel),normalMapUv:de&&x(w.normalMap.channel),displacementMapUv:be&&x(w.displacementMap.channel),emissiveMapUv:Pe&&x(w.emissiveMap.channel),metalnessMapUv:Ze&&x(w.metalnessMap.channel),roughnessMapUv:ut&&x(w.roughnessMap.channel),anisotropyMapUv:re&&x(w.anisotropyMap.channel),clearcoatMapUv:je&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:We&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:we&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ot&&x(w.sheenRoughnessMap.channel),specularMapUv:Je&&x(w.specularMap.channel),specularColorMapUv:Oe&&x(w.specularColorMap.channel),specularIntensityMapUv:Et&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:Te&&x(w.thicknessMap.channel),alphaMapUv:Xe&&x(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(de||rt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Me||Xe),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:ae,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Me&&w.map.isVideoTexture===!0&&Wt.getTransfer(w.map.colorSpace)===tn,decodeVideoTextureEmissive:Pe&&w.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(w.emissiveMap.colorSpace)===tn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Un,flipSided:w.side===On,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&w.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)M.push(E),M.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],E;if(M){let C=Yi[M];E=Vf.clone(C.uniforms)}else E=w.uniforms;return E}function b(w,M){let E;for(let C=0,D=h.length;C<D;C++){let U=h[C];if(U.cacheKey===M){E=U,++E.usedTimes;break}}return E===void 0&&(E=new Ex(i,M,w,r),h.push(E)),E}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:R}}function Rx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Ix),n.length>1&&n.sort(f||cd),s.length>1&&s.sort(f||cd)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Px(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hd,i.set(n,[o])):s>=r.length?(o=new hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new bt};break;case"SpotLight":t={position:new G,direction:new G,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ux=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nx(i){let e=new Lx,t=Dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new Jt,o=new Jt;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,_=0,v=0,b=0,S=0,T=0;c.sort(Fx);for(let w=0,M=c.length;w<M;w++){let E=c[w],C=E.color,D=E.intensity,U=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*D,u+=C.g*D,f+=C.b*D;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],D);T++}else if(E.isDirectionalLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,O=t.get(E);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=z,p++}else if(E.isSpotLight){let z=e.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(C).multiplyScalar(D),z.distance=U,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let q=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,q.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[x]=q.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,v++}x++}else if(E.isRectAreaLight){let z=e.get(E);z.color.copy(C).multiplyScalar(D),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=z,m++}else if(E.isPointLight){let z=e.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let q=E.shadow,O=t.get(E);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=E.shadow.matrix,_++}n.point[g]=z,g++}else if(E.isHemisphereLight){let z=e.get(E);z.skyColor.copy(E.color).multiplyScalar(D),z.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[d]=z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=T,n.version=Ux++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let _=c[d];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ud(i){let e=new Nx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function kx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ud(i),e.set(s,[a])):r>=o.length?(a=new ud(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
}`;function zx(i,e,t){let n=new Kr,s=new At,r=new At,o=new en,a=new il({depthPacking:Rf}),l=new sl,c={},h=t.maxTextureSize,u={[as]:On,[On]:as,[Un]:Un},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new _n;g.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Dn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let d=this.type;this.render=function(S,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),C=i.state;C.setBlending(cs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=d!==Xi&&this.type===Xi,U=d===Xi&&this.type!==Xi;for(let B=0,z=S.length;B<z;B++){let q=S[B],O=q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();if(s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y)),O.map===null||D===!0||U===!0){let le=this.type!==Xi?{minFilter:ii,magFilter:ii}:{};O.map!==null&&O.map.dispose(),O.map=new mi(s.x,s.y,le),O.map.texture.name=q.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let te=O.getViewportCount();for(let le=0;le<te;le++){let ae=O.getViewport(le);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),C.viewport(o),O.updateMatrices(q,le),n=O.getFrustum(),v(T,R,O.camera,q,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&y(O,R),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,M,E)};function y(S,T){let R=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,R,p,x,null)}function _(S,T,R,w){let M=null,E=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)M=E;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=M.uuid,D=T.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let B=U[D];B===void 0&&(B=M.clone(),U[D]=B,T.addEventListener("dispose",b)),M=B}if(M.visible=T.visible,M.wireframe=T.wireframe,w===Xi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=i.properties.get(M);C.light=R}return M}function v(S,T,R,w,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Xi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let D=e.update(S),U=S.material;if(Array.isArray(U)){let B=D.groups;for(let z=0,q=B.length;z<q;z++){let O=B[z],W=U[O.materialIndex];if(W&&W.visible){let te=_(S,W,w,M);S.onBeforeShadow(i,S,T,R,D,te,O),i.renderBufferDirect(R,null,D,te,S,O),S.onAfterShadow(i,S,T,R,D,te,O)}}}else if(U.visible){let B=_(S,U,w,M);S.onBeforeShadow(i,S,T,R,D,B,null),i.renderBufferDirect(R,null,D,B,S,null),S.onAfterShadow(i,S,T,R,D,B,null)}}let C=S.children;for(let D=0,U=C.length;D<U;D++)v(C[D],T,R,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(let R in c){let w=c[R],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Vx={[xl]:yl,[vl]:Ml,[_l]:Sl,[Zs]:bl,[yl]:xl,[Ml]:vl,[Sl]:_l,[bl]:Zs};function Hx(i,e){function t(){let V=!1,Te=new en,Ue=null,Xe=new en(0,0,0,0);return{setMask:function(_e){Ue!==_e&&!V&&(i.colorMask(_e,_e,_e,_e),Ue=_e)},setLocked:function(_e){V=_e},setClear:function(_e,ge,Qe,_t,rn){rn===!0&&(_e*=_t,ge*=_t,Qe*=_t),Te.set(_e,ge,Qe,_t),Xe.equals(Te)===!1&&(i.clearColor(_e,ge,Qe,_t),Xe.copy(Te))},reset:function(){V=!1,Ue=null,Xe.set(-1,0,0,0)}}}function n(){let V=!1,Te=!1,Ue=null,Xe=null,_e=null;return{setReversed:function(ge){if(Te!==ge){let Qe=e.get("EXT_clip_control");ge?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Te=ge;let _t=_e;_e=null,this.setClear(_t)}},getReversed:function(){return Te},setTest:function(ge){ge?ce(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ge){Ue!==ge&&!V&&(i.depthMask(ge),Ue=ge)},setFunc:function(ge){if(Te&&(ge=Vx[ge]),Xe!==ge){switch(ge){case xl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xe=ge}},setLocked:function(ge){V=ge},setClear:function(ge){_e!==ge&&(Te&&(ge=1-ge),i.clearDepth(ge),_e=ge)},reset:function(){V=!1,Ue=null,Xe=null,_e=null,Te=!1}}}function s(){let V=!1,Te=null,Ue=null,Xe=null,_e=null,ge=null,Qe=null,_t=null,rn=null;return{setTest:function(Ht){V||(Ht?ce(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Ht){Te!==Ht&&!V&&(i.stencilMask(Ht),Te=Ht)},setFunc:function(Ht,Ci,H){(Ue!==Ht||Xe!==Ci||_e!==H)&&(i.stencilFunc(Ht,Ci,H),Ue=Ht,Xe=Ci,_e=H)},setOp:function(Ht,Ci,H){(ge!==Ht||Qe!==Ci||_t!==H)&&(i.stencilOp(Ht,Ci,H),ge=Ht,Qe=Ci,_t=H)},setLocked:function(Ht){V=Ht},setClear:function(Ht){rn!==Ht&&(i.clearStencil(Ht),rn=Ht)},reset:function(){V=!1,Te=null,Ue=null,Xe=null,_e=null,ge=null,Qe=null,_t=null,rn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,b=null,S=null,T=new bt(0,0,0),R=0,w=!1,M=null,E=null,C=null,D=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=q>=2);let W=null,te={},le=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),he=new en().fromArray(le),Fe=new en().fromArray(ae);function Le(V,Te,Ue,Xe){let _e=new Uint8Array(4),ge=i.createTexture();i.bindTexture(V,ge),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<Ue;Qe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Xe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(Te+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ge}let $={};$[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(Zs),ye(!1),de(gh),ce(i.CULL_FACE),ct(cs);function ce(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Ce(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function He(V,Te){return u[V]!==Te?(i.bindFramebuffer(V,Te),u[V]=Te,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function fe(V,Te){let Ue=p,Xe=!1;if(V){Ue=f.get(Te),Ue===void 0&&(Ue=[],f.set(Te,Ue));let _e=V.textures;if(Ue.length!==_e.length||Ue[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Qe=_e.length;ge<Qe;ge++)Ue[ge]=i.COLOR_ATTACHMENT0+ge;Ue.length=_e.length,Xe=!0}}else Ue[0]!==i.BACK&&(Ue[0]=i.BACK,Xe=!0);Xe&&i.drawBuffers(Ue)}function Me(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let St={[Ss]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};St[nf]=i.MIN,St[sf]=i.MAX;let F={[rf]:i.ZERO,[of]:i.ONE,[af]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[ff]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(V,Te,Ue,Xe,_e,ge,Qe,_t,rn,Ht){if(V===cs){x===!0&&(Ce(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),V!==Qu){if(V!==m||Ht!==w){if((d!==Ss||v!==Ss)&&(i.blendEquation(i.FUNC_ADD),d=Ss,v=Ss),Ht)switch(V){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,_=null,b=null,S=null,T.set(0,0,0),R=0,m=V,w=Ht}return}_e=_e||Te,ge=ge||Ue,Qe=Qe||Xe,(Te!==d||_e!==v)&&(i.blendEquationSeparate(St[Te],St[_e]),d=Te,v=_e),(Ue!==y||Xe!==_||ge!==b||Qe!==S)&&(i.blendFuncSeparate(F[Ue],F[Xe],F[ge],F[Qe]),y=Ue,_=Xe,b=ge,S=Qe),(_t.equals(T)===!1||rn!==R)&&(i.blendColor(_t.r,_t.g,_t.b,rn),T.copy(_t),R=rn),m=V,w=!1}function Ge(V,Te){V.side===Un?Ce(i.CULL_FACE):ce(i.CULL_FACE);let Ue=V.side===On;Te&&(Ue=!Ue),ye(Ue),V.blending===Ys&&V.transparent===!1?ct(cs):ct(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Xe=V.stencilWrite;a.setTest(Xe),Xe&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(V){M!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),M=V)}function de(V){V!==$u?(ce(i.CULL_FACE),V!==E&&(V===gh?i.cullFace(i.BACK):V===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),E=V}function be(V){V!==C&&(z&&i.lineWidth(V),C=V)}function Pe(V,Te,Ue){V?(ce(i.POLYGON_OFFSET_FILL),(D!==Te||U!==Ue)&&(i.polygonOffset(Te,Ue),D=Te,U=Ue)):Ce(i.POLYGON_OFFSET_FILL)}function Ze(V){V?ce(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function ut(V){V===void 0&&(V=i.TEXTURE0+B-1),W!==V&&(i.activeTexture(V),W=V)}function rt(V,Te,Ue){Ue===void 0&&(W===null?Ue=i.TEXTURE0+B-1:Ue=W);let Xe=te[Ue];Xe===void 0&&(Xe={type:void 0,texture:void 0},te[Ue]=Xe),(Xe.type!==V||Xe.texture!==Te)&&(W!==Ue&&(i.activeTexture(Ue),W=Ue),i.bindTexture(V,Te||$[V]),Xe.type=V,Xe.texture=Te)}function I(){let V=te[W];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function We(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(V){he.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),he.copy(V))}function ot(V){Fe.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Fe.copy(V))}function Je(V,Te){let Ue=c.get(Te);Ue===void 0&&(Ue=new WeakMap,c.set(Te,Ue));let Xe=Ue.get(V);Xe===void 0&&(Xe=i.getUniformBlockIndex(Te,V.name),Ue.set(V,Xe))}function Oe(V,Te){let Xe=c.get(Te).get(V);l.get(Te)!==Xe&&(i.uniformBlockBinding(Te,Xe,V.__bindingPointIndex),l.set(Te,Xe))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,te={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,b=null,S=null,T=new bt(0,0,0),R=0,w=!1,M=null,E=null,C=null,D=null,U=null,he.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ce,bindFramebuffer:He,drawBuffers:fe,useProgram:Me,setBlending:ct,setMaterial:Ge,setFlipSided:ye,setCullFace:de,setLineWidth:be,setPolygonOffset:Pe,setScissorTest:Ze,activeTexture:ut,bindTexture:rt,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:X,texImage2D:st,texImage3D:we,updateUBOMapping:Je,uniformBlockBinding:Oe,texStorage2D:Ie,texStorage3D:We,texSubImage2D:j,texSubImage3D:ue,compressedTexSubImage2D:re,compressedTexSubImage3D:je,scissor:Ne,viewport:ot,reset:Et}}function Gx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return p?new OffscreenCanvas(I,A):Hr("canvas")}function x(I,A,X){let j=1,ue=rt(I);if((ue.width>X||ue.height>X)&&(j=X/Math.max(ue.width,ue.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let re=Math.floor(j*ue.width),je=Math.floor(j*ue.height);u===void 0&&(u=g(re,je));let Ie=A?g(re,je):u;return Ie.width=re,Ie.height=je,Ie.getContext("2d").drawImage(I,0,0,re,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+re+"x"+je+")."),Ie}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),I;return I}function m(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,A,X,j,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let re=A;if(A===i.RED&&(X===i.FLOAT&&(re=i.R32F),X===i.HALF_FLOAT&&(re=i.R16F),X===i.UNSIGNED_BYTE&&(re=i.R8)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.R8UI),X===i.UNSIGNED_SHORT&&(re=i.R16UI),X===i.UNSIGNED_INT&&(re=i.R32UI),X===i.BYTE&&(re=i.R8I),X===i.SHORT&&(re=i.R16I),X===i.INT&&(re=i.R32I)),A===i.RG&&(X===i.FLOAT&&(re=i.RG32F),X===i.HALF_FLOAT&&(re=i.RG16F),X===i.UNSIGNED_BYTE&&(re=i.RG8)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RG8UI),X===i.UNSIGNED_SHORT&&(re=i.RG16UI),X===i.UNSIGNED_INT&&(re=i.RG32UI),X===i.BYTE&&(re=i.RG8I),X===i.SHORT&&(re=i.RG16I),X===i.INT&&(re=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGB8UI),X===i.UNSIGNED_SHORT&&(re=i.RGB16UI),X===i.UNSIGNED_INT&&(re=i.RGB32UI),X===i.BYTE&&(re=i.RGB8I),X===i.SHORT&&(re=i.RGB16I),X===i.INT&&(re=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),X===i.UNSIGNED_INT&&(re=i.RGBA32UI),X===i.BYTE&&(re=i.RGBA8I),X===i.SHORT&&(re=i.RGBA16I),X===i.INT&&(re=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),A===i.RGBA){let je=ue?Oo:Wt.getTransfer(j);X===i.FLOAT&&(re=i.RGBA32F),X===i.HALF_FLOAT&&(re=i.RGBA16F),X===i.UNSIGNED_BYTE&&(re=je===tn?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(I,A){let X;return I?A===null||A===Is||A===oo?X=i.DEPTH24_STENCIL8:A===Di?X=i.DEPTH32F_STENCIL8:A===ro&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Is||A===oo?X=i.DEPTH_COMPONENT24:A===Di?X=i.DEPTH_COMPONENT32F:A===ro&&(X=i.DEPTH_COMPONENT16),X}function b(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==ii&&I.minFilter!==di?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){let A=I.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&h.delete(A)}function T(I){let A=I.target;A.removeEventListener("dispose",T),M(A)}function R(I){let A=n.get(I);if(A.__webglInit===void 0)return;let X=I.source,j=f.get(X);if(j){let ue=j[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(I),Object.keys(j).length===0&&f.delete(X)}n.remove(I)}function w(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let X=I.source,j=f.get(X);delete j[A.__cacheKey],o.memory.textures--}function M(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ue=0;ue<A.__webglFramebuffer[j].length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[j][ue]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=I.textures;for(let j=0,ue=X.length;j<ue;j++){let re=n.get(X[j]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(X[j])}n.remove(I)}let E=0;function C(){E=0}function D(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function B(I,A){let X=n.get(I);if(I.isVideoTexture&&Ze(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,I,A);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function z(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){$(X,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function q(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){$(X,I,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function O(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ce(X,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let W={[zr]:i.REPEAT,[Ms]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},te={[ii]:i.NEAREST,[Af]:i.NEAREST_MIPMAP_NEAREST,[ta]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},le={[Pf]:i.NEVER,[kf]:i.ALWAYS,[Lf]:i.LESS,[Ch]:i.LEQUAL,[Df]:i.EQUAL,[Nf]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function ae(I,A){if(A.type===Di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===di||A.magFilter===El||A.magFilter===ta||A.magFilter===qi||A.minFilter===di||A.minFilter===El||A.minFilter===ta||A.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,W[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,W[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,W[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,le[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ii||A.minFilter!==ta&&A.minFilter!==qi||A.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(I,A){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",S));let j=A.source,ue=f.get(j);ue===void 0&&(ue={},f.set(j,ue));let re=U(A);if(re!==I.__cacheKey){ue[re]===void 0&&(ue[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[re].usedTimes++;let je=ue[I.__cacheKey];je!==void 0&&(ue[I.__cacheKey].usedTimes--,je.usedTimes===0&&w(A)),I.__cacheKey=re,I.__webglTexture=ue[re].texture}return X}function Fe(I,A,X){return Math.floor(Math.floor(I/X)/A)}function Le(I,A,X,j){let re=I.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,j,A.data);else{re.sort((we,Ne)=>we.start-Ne.start);let je=0;for(let we=1;we<re.length;we++){let Ne=re[je],ot=re[we],Je=Ne.start+Ne.count,Oe=Fe(ot.start,A.width,4),Et=Fe(Ne.start,A.width,4);ot.start<=Je+1&&Oe===Et&&Fe(ot.start+ot.count-1,A.width,4)===Oe?Ne.count=Math.max(Ne.count,ot.start+ot.count-Ne.start):(++je,re[je]=ot)}re.length=je+1;let Ie=i.getParameter(i.UNPACK_ROW_LENGTH),We=i.getParameter(i.UNPACK_SKIP_PIXELS),st=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let we=0,Ne=re.length;we<Ne;we++){let ot=re[we],Je=Math.floor(ot.start/4),Oe=Math.ceil(ot.count/4),Et=Je%A.width,V=Math.floor(Je/A.width),Te=Oe,Ue=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Et,V,Te,Ue,X,j,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function $(I,A,X){let j=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=i.TEXTURE_3D);let ue=he(I,A),re=A.source;t.bindTexture(j,I.__webglTexture,i.TEXTURE0+X);let je=n.get(re);if(re.version!==je.__version||ue===!0){t.activeTexture(i.TEXTURE0+X);let Ie=Wt.getPrimaries(Wt.workingColorSpace),We=A.colorSpace===us?null:Wt.getPrimaries(A.colorSpace),st=A.colorSpace===us||Ie===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let we=x(A.image,!1,s.maxTextureSize);we=ut(A,we);let Ne=r.convert(A.format,A.colorSpace),ot=r.convert(A.type),Je=_(A.internalFormat,Ne,ot,A.colorSpace,A.isVideoTexture);ae(j,A);let Oe,Et=A.mipmaps,V=A.isVideoTexture!==!0,Te=je.__version===void 0||ue===!0,Ue=re.dataReady,Xe=b(A,we);if(A.isDepthTexture)Je=v(A.format===ao,A.type),Te&&(V?t.texStorage2D(i.TEXTURE_2D,1,Je,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Je,we.width,we.height,0,Ne,ot,null));else if(A.isDataTexture)if(Et.length>0){V&&Te&&t.texStorage2D(i.TEXTURE_2D,Xe,Je,Et[0].width,Et[0].height);for(let _e=0,ge=Et.length;_e<ge;_e++)Oe=Et[_e],V?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Oe.width,Oe.height,Ne,ot,Oe.data):t.texImage2D(i.TEXTURE_2D,_e,Je,Oe.width,Oe.height,0,Ne,ot,Oe.data);A.generateMipmaps=!1}else V?(Te&&t.texStorage2D(i.TEXTURE_2D,Xe,Je,we.width,we.height),Ue&&Le(A,we,Ne,ot)):t.texImage2D(i.TEXTURE_2D,0,Je,we.width,we.height,0,Ne,ot,we.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,Je,Et[0].width,Et[0].height,we.depth);for(let _e=0,ge=Et.length;_e<ge;_e++)if(Oe=Et[_e],A.format!==Si)if(Ne!==null)if(V){if(Ue)if(A.layerUpdates.size>0){let Qe=Fh(Oe.width,Oe.height,A.format,A.type);for(let _t of A.layerUpdates){let rn=Oe.data.subarray(_t*Qe/Oe.data.BYTES_PER_ELEMENT,(_t+1)*Qe/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,_t,Oe.width,Oe.height,1,Ne,rn)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Oe.width,Oe.height,we.depth,Ne,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Je,Oe.width,Oe.height,we.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Oe.width,Oe.height,we.depth,Ne,ot,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Je,Oe.width,Oe.height,we.depth,0,Ne,ot,Oe.data)}else{V&&Te&&t.texStorage2D(i.TEXTURE_2D,Xe,Je,Et[0].width,Et[0].height);for(let _e=0,ge=Et.length;_e<ge;_e++)Oe=Et[_e],A.format!==Si?Ne!==null?V?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Oe.width,Oe.height,Ne,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Je,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Oe.width,Oe.height,Ne,ot,Oe.data):t.texImage2D(i.TEXTURE_2D,_e,Je,Oe.width,Oe.height,0,Ne,ot,Oe.data)}else if(A.isDataArrayTexture)if(V){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,Je,we.width,we.height,we.depth),Ue)if(A.layerUpdates.size>0){let _e=Fh(we.width,we.height,A.format,A.type);for(let ge of A.layerUpdates){let Qe=we.data.subarray(ge*_e/we.data.BYTES_PER_ELEMENT,(ge+1)*_e/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,we.width,we.height,1,Ne,ot,Qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ne,ot,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,we.width,we.height,we.depth,0,Ne,ot,we.data);else if(A.isData3DTexture)V?(Te&&t.texStorage3D(i.TEXTURE_3D,Xe,Je,we.width,we.height,we.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ne,ot,we.data)):t.texImage3D(i.TEXTURE_3D,0,Je,we.width,we.height,we.depth,0,Ne,ot,we.data);else if(A.isFramebufferTexture){if(Te)if(V)t.texStorage2D(i.TEXTURE_2D,Xe,Je,we.width,we.height);else{let _e=we.width,ge=we.height;for(let Qe=0;Qe<Xe;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,Je,_e,ge,0,Ne,ot,null),_e>>=1,ge>>=1}}else if(Et.length>0){if(V&&Te){let _e=rt(Et[0]);t.texStorage2D(i.TEXTURE_2D,Xe,Je,_e.width,_e.height)}for(let _e=0,ge=Et.length;_e<ge;_e++)Oe=Et[_e],V?Ue&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Ne,ot,Oe):t.texImage2D(i.TEXTURE_2D,_e,Je,Ne,ot,Oe);A.generateMipmaps=!1}else if(V){if(Te){let _e=rt(we);t.texStorage2D(i.TEXTURE_2D,Xe,Je,_e.width,_e.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ot,we)}else t.texImage2D(i.TEXTURE_2D,0,Je,Ne,ot,we);m(A)&&d(j),je.__version=re.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ce(I,A,X){if(A.image.length!==6)return;let j=he(I,A),ue=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let re=n.get(ue);if(ue.version!==re.__version||j===!0){t.activeTexture(i.TEXTURE0+X);let je=Wt.getPrimaries(Wt.workingColorSpace),Ie=A.colorSpace===us?null:Wt.getPrimaries(A.colorSpace),We=A.colorSpace===us||je===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,we=A.image[0]&&A.image[0].isDataTexture,Ne=[];for(let ge=0;ge<6;ge++)!st&&!we?Ne[ge]=x(A.image[ge],!0,s.maxCubemapSize):Ne[ge]=we?A.image[ge].image:A.image[ge],Ne[ge]=ut(A,Ne[ge]);let ot=Ne[0],Je=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),Et=_(A.internalFormat,Je,Oe,A.colorSpace),V=A.isVideoTexture!==!0,Te=re.__version===void 0||j===!0,Ue=ue.dataReady,Xe=b(A,ot);ae(i.TEXTURE_CUBE_MAP,A);let _e;if(st){V&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Et,ot.width,ot.height);for(let ge=0;ge<6;ge++){_e=Ne[ge].mipmaps;for(let Qe=0;Qe<_e.length;Qe++){let _t=_e[Qe];A.format!==Si?Je!==null?V?Ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,_t.width,_t.height,Je,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,Et,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,_t.width,_t.height,Je,Oe,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,Et,_t.width,_t.height,0,Je,Oe,_t.data)}}}else{if(_e=A.mipmaps,V&&Te){_e.length>0&&Xe++;let ge=rt(Ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Et,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(we){V?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ne[ge].width,Ne[ge].height,Je,Oe,Ne[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Et,Ne[ge].width,Ne[ge].height,0,Je,Oe,Ne[ge].data);for(let Qe=0;Qe<_e.length;Qe++){let rn=_e[Qe].image[ge].image;V?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,rn.width,rn.height,Je,Oe,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,Et,rn.width,rn.height,0,Je,Oe,rn.data)}}else{V?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Je,Oe,Ne[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Et,Je,Oe,Ne[ge]);for(let Qe=0;Qe<_e.length;Qe++){let _t=_e[Qe];V?Ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,Je,Oe,_t.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,Et,Je,Oe,_t.image[ge])}}}m(A)&&d(i.TEXTURE_CUBE_MAP),re.__version=ue.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ce(I,A,X,j,ue,re){let je=r.convert(X.format,X.colorSpace),Ie=r.convert(X.type),We=_(X.internalFormat,je,Ie,X.colorSpace),st=n.get(A),we=n.get(X);if(we.__renderTarget=A,!st.__hasExternalTextures){let Ne=Math.max(1,A.width>>re),ot=Math.max(1,A.height>>re);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,re,We,Ne,ot,A.depth,0,je,Ie,null):t.texImage2D(ue,re,We,Ne,ot,0,je,Ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ue,we.__webglTexture,0,be(A)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ue,we.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(I,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let j=A.depthTexture,ue=j&&j.isDepthTexture?j.type:null,re=v(A.stencilBuffer,ue),je=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=be(A);Pe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,re,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,re,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,je,i.RENDERBUFFER,I)}else{let j=A.textures;for(let ue=0;ue<j.length;ue++){let re=j[ue],je=r.convert(re.format,re.colorSpace),Ie=r.convert(re.type),We=_(re.internalFormat,je,Ie,re.colorSpace),st=be(A);X&&Pe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,We,A.width,A.height):Pe(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,We,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,We,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),B(A.depthTexture,0);let ue=j.__webglTexture,re=be(A);if(A.depthTexture.format===Vr)Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(A.depthTexture.format===ao)Pe(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Me(I){let A=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let j=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",ue)};j.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=j}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=I.texture.mipmaps;j&&j.length>0?fe(A.__webglFramebuffer[0],I):fe(A.__webglFramebuffer,I)}else if(X){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=i.createRenderbuffer(),He(A.__webglDepthbuffer[j],I,!1);else{let ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,re)}}else{let j=I.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),He(A.__webglDepthbuffer,I,!1);else{let ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(I,A,X){let j=n.get(I);A!==void 0&&Ce(j.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Me(I)}function F(I){let A=I.texture,X=n.get(I),j=n.get(A);I.addEventListener("dispose",T);let ue=I.textures,re=I.isWebGLCubeRenderTarget===!0,je=ue.length>1;if(je||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=A.version,o.memory.textures++),re){X.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[Ie]=[];for(let We=0;We<A.mipmaps.length;We++)X.__webglFramebuffer[Ie][We]=i.createFramebuffer()}else X.__webglFramebuffer[Ie]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ie=0;Ie<A.mipmaps.length;Ie++)X.__webglFramebuffer[Ie]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(je)for(let Ie=0,We=ue.length;Ie<We;Ie++){let st=n.get(ue[Ie]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Pe(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ie=0;Ie<ue.length;Ie++){let We=ue[Ie];X.__webglColorRenderbuffer[Ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Ie]);let st=r.convert(We.format,We.colorSpace),we=r.convert(We.type),Ne=_(We.internalFormat,st,we,We.colorSpace,I.isXRRenderTarget===!0),ot=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Ne,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,X.__webglColorRenderbuffer[Ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),He(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),ae(i.TEXTURE_CUBE_MAP,A);for(let Ie=0;Ie<6;Ie++)if(A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)Ce(X.__webglFramebuffer[Ie][We],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,We);else Ce(X.__webglFramebuffer[Ie],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);m(A)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let Ie=0,We=ue.length;Ie<We;Ie++){let st=ue[Ie],we=n.get(st),Ne=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ne,we.__webglTexture),ae(Ne,st),Ce(X.__webglFramebuffer,I,st,i.COLOR_ATTACHMENT0+Ie,Ne,0),m(st)&&d(Ne)}t.unbindTexture()}else{let Ie=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,j.__webglTexture),ae(Ie,A),A.mipmaps&&A.mipmaps.length>0)for(let We=0;We<A.mipmaps.length;We++)Ce(X.__webglFramebuffer[We],I,A,i.COLOR_ATTACHMENT0,Ie,We);else Ce(X.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,Ie,0);m(A)&&d(Ie),t.unbindTexture()}I.depthBuffer&&Me(I)}function ct(I){let A=I.textures;for(let X=0,j=A.length;X<j;X++){let ue=A[X];if(m(ue)){let re=y(I),je=n.get(ue).__webglTexture;t.bindTexture(re,je),d(re),t.unbindTexture()}}}let Ge=[],ye=[];function de(I){if(I.samples>0){if(Pe(I)===!1){let A=I.textures,X=I.width,j=I.height,ue=i.COLOR_BUFFER_BIT,re=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,je=n.get(I),Ie=A.length>1;if(Ie)for(let st=0;st<A.length;st++)t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);let We=I.texture.mipmaps;We&&We.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let st=0;st<A.length;st++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,je.__webglColorRenderbuffer[st]);let we=n.get(A[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,ue,i.NEAREST),l===!0&&(Ge.length=0,ye.length=0,Ge.push(i.COLOR_ATTACHMENT0+st),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ge.push(re),ye.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ye)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ie)for(let st=0;st<A.length;st++){t.bindFramebuffer(i.FRAMEBUFFER,je.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,je.__webglColorRenderbuffer[st]);let we=n.get(A[st]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,je.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function Pe(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function ut(I,A){let X=I.colorSpace,j=I.format,ue=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Js&&X!==us&&(Wt.getTransfer(X)===tn?(j!==Si||ue!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function rt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=O,this.rebindTextures=St,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Pe}function Wx(i,e){function t(n,s=us){let r,o=Wt.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Si)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===ao)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Nl||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dn(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends ls{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Zh,d={},y=t.getContextAttributes(),_=null,v=null,b=[],S=[],T=new At,R=null,w=new Nn;w.viewport=new en;let M=new Nn;M.viewport=new en;let E=[w,M],C=new ml,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=b[$];return ce===void 0&&(ce=new qr,b[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=b[$];return ce===void 0&&(ce=new qr,b[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=b[$];return ce===void 0&&(ce=new qr,b[$]=ce),ce.getHandSpace()};function B($){let ce=S.indexOf($.inputSource);if(ce===-1)return;let Ce=b[ce];Ce!==void 0&&(Ce.update($.inputSource,$.frame,c||o),Ce.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let $=0;$<b.length;$++){let ce=S[$];ce!==null&&(S[$]=null,b[$].disconnect(ce))}D=null,U=null,m.reset();for(let $ in d)delete d[$];e.setRenderTarget(_),p=null,f=null,u=null,s=null,v=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,He=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=y.stencil?ao:Vr,He=y.stencil?oo:Is);let Me={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new mi(f.textureWidth,f.textureHeight,{format:Si,type:xi,depthTexture:new Qs(f.textureWidth,f.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new mi(p.framebufferWidth,p.framebufferHeight,{format:Si,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let ce=0;ce<$.removed.length;ce++){let Ce=$.removed[ce],He=S.indexOf(Ce);He>=0&&(S[He]=null,b[He].disconnect(Ce))}for(let ce=0;ce<$.added.length;ce++){let Ce=$.added[ce],He=S.indexOf(Ce);if(He===-1){for(let Me=0;Me<b.length;Me++)if(Me>=S.length){S.push(Ce),He=Me;break}else if(S[Me]===null){S[Me]=Ce,He=Me;break}if(He===-1)break}let fe=b[He];fe&&fe.connect(Ce)}}let O=new G,W=new G;function te($,ce,Ce){O.setFromMatrixPosition(ce.matrixWorld),W.setFromMatrixPosition(Ce.matrixWorld);let He=O.distanceTo(W),fe=ce.projectionMatrix.elements,Me=Ce.projectionMatrix.elements,St=fe[14]/(fe[10]-1),F=fe[14]/(fe[10]+1),ct=(fe[9]+1)/fe[5],Ge=(fe[9]-1)/fe[5],ye=(fe[8]-1)/fe[0],de=(Me[8]+1)/Me[0],be=St*ye,Pe=St*de,Ze=He/(-ye+de),ut=Ze*-ye;if(ce.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ut),$.translateZ(Ze),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),fe[10]===-1)$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let rt=St+Ze,I=F+Ze,A=be-ut,X=Pe+(He-ut),j=ct*F/I*rt,ue=Ge*F/I*rt;$.projectionMatrix.makePerspective(A,X,j,ue,rt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function le($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ce=$.near,Ce=$.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),C.near=M.near=w.near=ce,C.far=M.far=w.far=Ce,(D!==C.near||U!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,U=C.far),C.layers.mask=$.layers.mask|6,w.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let He=$.parent,fe=C.cameras;le(C,He);for(let Me=0;Me<fe.length;Me++)le(fe[Me],He);fe.length===2?te(C,w,M):C.projectionMatrix.copy(w.projectionMatrix),ae($,C,He)};function ae($,ce,Ce){Ce===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(Ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Za*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function($){return d[$]};let he=null;function Fe($,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let He=!1;Ce.length!==C.cameras.length&&(C.cameras.length=0,He=!0);for(let F=0;F<Ce.length;F++){let ct=Ce[F],Ge=null;if(p!==null)Ge=p.getViewport(ct);else{let de=u.getViewSubImage(f,ct);Ge=de.viewport,F===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let ye=E[F];ye===void 0&&(ye=new Nn,ye.layers.enable(F),ye.viewport=new en,E[F]=ye),ye.matrix.fromArray(ct.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(ct.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),F===0&&(C.matrix.copy(ye.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),He===!0&&C.cameras.push(ye)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(Ce[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<Ce.length;F++){let ct=Ce[F].camera;if(ct){let Ge=d[ct];Ge||(Ge=new Yo,d[ct]=Ge);let ye=u.getCameraImage(ct);Ge.sourceTexture=ye}}}}for(let Ce=0;Ce<b.length;Ce++){let He=S[Ce],fe=b[Ce];He!==null&&fe!==void 0&&fe.update(He,ce,c||o)}he&&he($,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Le=new fd;Le.setAnimationLoop(Fe),this.setAnimationLoop=function($){he=$},this.dispose=function(){}}},hr=new Ln,Yx=new Jt;function Zx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ph(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===On&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===On&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,hr.copy(v),hr.x*=-1,hr.y*=-1,hr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),m.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(hr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===On&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(y,b);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),b=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let R=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,M=R.length;w<M;w++){let E=R[w];if(p(E,S,w,b)===!0){let C=E.__offset,D=Array.isArray(E.value)?E.value:[E.value],U=0;for(let B=0;B<D.length;B++){let z=D[B],q=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,C+U,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,v,b){let S=y.value,T=_+"_"+v;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let R=b[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,b=16;for(let T=0,R=_.length;T<R;T++){let w=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,E=w.length;M<E;M++){let C=w[M],D=Array.isArray(C.value)?C.value:[C.value];for(let U=0,B=D.length;U<B;U++){let z=D[U],q=x(z),O=v%b,W=O%q.boundary,te=O+W;v+=W,te!==0&&b-te<q.storage&&(v+=b-te),C.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=q.storage}}}let S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var fc=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Jn;let S=0,T=0,R=null,w=-1,M=null,E=new en,C=new en,D=null,U=new bt(0),B=0,z=t.width,q=t.height,O=1,W=null,te=null,le=new en(0,0,z,q),ae=new en(0,0,z,q),he=!1,Fe=new Kr,Le=!1,$=!1,ce=new Jt,Ce=new G,He=new en,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function St(){return R===null?O:1}let F=n;function ct(P,Y){return t.getContext(P,Y)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),F===null){let Y="webgl2";if(F=ct(Y,P),F===null)throw ct(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ge,ye,de,be,Pe,Ze,ut,rt,I,A,X,j,ue,re,je,Ie,We,st,we,Ne,ot,Je,Oe,Et;function V(){Ge=new dg(F),Ge.init(),Je=new Wx(F,Ge),ye=new og(F,Ge,e,Je),de=new Hx(F,Ge),ye.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),be=new gg(F),Pe=new Rx,Ze=new Gx(F,Ge,de,Pe,ye,Je,be),ut=new lg(v),rt=new fg(v),I=new Mp(F),Oe=new sg(F,I),A=new pg(F,I,be,Oe),X=new yg(F,A,I,be),we=new xg(F,ye,Ze),Ie=new ag(Pe),j=new Cx(v,ut,rt,Ge,ye,Oe,Ie),ue=new Zx(v,Pe),re=new Px,je=new kx(Ge),st=new ig(v,ut,rt,de,X,p,l),We=new zx(v,X,ye),Et=new Jx(F,be,ye,de),Ne=new rg(F,Ge,be),ot=new mg(F,Ge,be),be.programs=j.programs,v.capabilities=ye,v.extensions=Ge,v.properties=Pe,v.renderLists=re,v.shadowMap=We,v.state=de,v.info=be}V();let Te=new Jh(v,F);this.xr=Te,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let P=Ge.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ge.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(z,q,!1))},this.getSize=function(P){return P.set(z,q)},this.setSize=function(P,Y,ee=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,q=Y,t.width=Math.floor(P*O),t.height=Math.floor(Y*O),ee===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(z*O,q*O).floor()},this.setDrawingBufferSize=function(P,Y,ee){z=P,q=Y,O=ee,t.width=Math.floor(P*ee),t.height=Math.floor(Y*ee),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(E)},this.getViewport=function(P){return P.copy(le)},this.setViewport=function(P,Y,ee,ne){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,Y,ee,ne),de.viewport(E.copy(le).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(ae)},this.setScissor=function(P,Y,ee,ne){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,Y,ee,ne),de.scissor(C.copy(ae).multiplyScalar(O).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(P){de.setScissorTest(he=P)},this.setOpaqueSort=function(P){W=P},this.setTransparentSort=function(P){te=P},this.getClearColor=function(P){return P.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,ee=!0){let ne=0;if(P){let Z=!1;if(R!==null){let Ee=R.texture.format;Z=Ee===Dl||Ee===Ll||Ee===Pl}if(Z){let Ee=R.texture.type,ze=Ee===xi||Ee===Is||Ee===ro||Ee===oo||Ee===Cl||Ee===Rl,tt=st.getClearColor(),qe=st.getClearAlpha(),yt=tt.r,wt=tt.g,ht=tt.b;ze?(g[0]=yt,g[1]=wt,g[2]=ht,g[3]=qe,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=yt,x[1]=wt,x[2]=ht,x[3]=qe,F.clearBufferiv(F.COLOR,0,x))}else ne|=F.COLOR_BUFFER_BIT}Y&&(ne|=F.DEPTH_BUFFER_BIT),ee&&(ne|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),st.dispose(),re.dispose(),je.dispose(),Pe.dispose(),ut.dispose(),rt.dispose(),X.dispose(),Oe.dispose(),Et.dispose(),j.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",H),Te.removeEventListener("sessionend",me),ke.stop()};function Ue(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=be.autoReset,Y=We.enabled,ee=We.autoUpdate,ne=We.needsUpdate,Z=We.type;V(),be.autoReset=P,We.enabled=Y,We.autoUpdate=ee,We.needsUpdate=ne,We.type=Z}function _e(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){let Y=P.target;Y.removeEventListener("dispose",ge),Qe(Y)}function Qe(P){_t(P),Pe.remove(P)}function _t(P){let Y=Pe.get(P).programs;Y!==void 0&&(Y.forEach(function(ee){j.releaseProgram(ee)}),P.isShaderMaterial&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ee,ne,Z,Ee){Y===null&&(Y=fe);let ze=Z.isMesh&&Z.matrixWorld.determinant()<0,tt=at(P,Y,ee,ne,Z);de.setMaterial(ne,ze);let qe=ee.index,yt=1;if(ne.wireframe===!0){if(qe=A.getWireframeAttribute(ee),qe===void 0)return;yt=2}let wt=ee.drawRange,ht=ee.attributes.position,Vt=wt.start*yt,on=(wt.start+wt.count)*yt;Ee!==null&&(Vt=Math.max(Vt,Ee.start*yt),on=Math.min(on,(Ee.start+Ee.count)*yt)),qe!==null?(Vt=Math.max(Vt,0),on=Math.min(on,qe.count)):ht!=null&&(Vt=Math.max(Vt,0),on=Math.min(on,ht.count));let vn=on-Vt;if(vn<0||vn===1/0)return;Oe.setup(Z,ne,tt,ee,qe);let fn,cn=Ne;if(qe!==null&&(fn=I.get(qe),cn=ot,cn.setIndex(fn)),Z.isMesh)ne.wireframe===!0?(de.setLineWidth(ne.wireframeLinewidth*St()),cn.setMode(F.LINES)):cn.setMode(F.TRIANGLES);else if(Z.isLine){let mt=ne.linewidth;mt===void 0&&(mt=1),de.setLineWidth(mt*St()),Z.isLineSegments?cn.setMode(F.LINES):Z.isLineLoop?cn.setMode(F.LINE_LOOP):cn.setMode(F.LINE_STRIP)}else Z.isPoints?cn.setMode(F.POINTS):Z.isSprite&&cn.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),cn.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))cn.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let mt=Z._multiDrawStarts,gn=Z._multiDrawCounts,Xt=Z._multiDrawCount,ci=qe?I.get(qe).bytesPerElement:1,wr=Pe.get(ne).currentProgram.getUniforms();for(let hi=0;hi<Xt;hi++)wr.setValue(F,"_gl_DrawID",hi),cn.render(mt[hi]/ci,gn[hi])}else if(Z.isInstancedMesh)cn.renderInstances(Vt,vn,Z.count);else if(ee.isInstancedBufferGeometry){let mt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,gn=Math.min(ee.instanceCount,mt);cn.renderInstances(Vt,vn,gn)}else cn.render(Vt,vn)};function rn(P,Y,ee){P.transparent===!0&&P.side===Un&&P.forceSinglePass===!1?(P.side=On,P.needsUpdate=!0,un(P,Y,ee),P.side=as,P.needsUpdate=!0,un(P,Y,ee),P.side=Un):un(P,Y,ee)}this.compile=function(P,Y,ee=null){ee===null&&(ee=P),d=je.get(ee),d.init(Y),_.push(d),ee.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),P!==ee&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let ne=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let ze=0;ze<Ee.length;ze++){let tt=Ee[ze];rn(tt,ee,Z),ne.add(tt)}else rn(Ee,ee,Z),ne.add(Ee)}),d=_.pop(),ne},this.compileAsync=function(P,Y,ee=null){let ne=this.compile(P,Y,ee);return new Promise(Z=>{function Ee(){if(ne.forEach(function(ze){Pe.get(ze).currentProgram.isReady()&&ne.delete(ze)}),ne.size===0){Z(P);return}setTimeout(Ee,10)}Ge.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ht=null;function Ci(P){Ht&&Ht(P)}function H(){ke.stop()}function me(){ke.start()}let ke=new fd;ke.setAnimationLoop(Ci),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(P){Ht=P,Te.setAnimationLoop(P),P===null?ke.stop():ke.start()},Te.addEventListener("sessionstart",H),Te.addEventListener("sessionend",me),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(Y),Y=Te.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,Y,R),d=je.get(P,_.length),d.init(Y),_.push(d),ce.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Fe.setFromProjectionMatrix(ce,Li,Y.reversedDepth),$=this.localClippingEnabled,Le=Ie.init(this.clippingPlanes,$),m=re.get(P,y.length),m.init(),y.push(m),Te.enabled===!0&&Te.isPresenting===!0){let Ee=v.xr.getDepthSensingMesh();Ee!==null&&Nt(Ee,Y,-1/0,v.sortObjects)}Nt(P,Y,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,te),Me=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Me&&st.addToRenderList(m,P),this.info.render.frame++,Le===!0&&Ie.beginShadows();let ee=d.state.shadowsArray;We.render(ee,P,Y),Le===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Z=m.transmissive;if(d.setupLights(),Y.isArrayCamera){let Ee=Y.cameras;if(Z.length>0)for(let ze=0,tt=Ee.length;ze<tt;ze++){let qe=Ee[ze];yn(ne,Z,P,qe)}Me&&st.render(P);for(let ze=0,tt=Ee.length;ze<tt;ze++){let qe=Ee[ze];pt(m,P,qe,qe.viewport)}}else Z.length>0&&yn(ne,Z,P,Y),Me&&st.render(P),pt(m,P,Y);R!==null&&T===0&&(Ze.updateMultisampleRenderTarget(R),Ze.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(v,P,Y),Oe.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],Le===!0&&Ie.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Nt(P,Y,ee,ne){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ee=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Fe.intersectsSprite(P)){ne&&He.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ce);let ze=X.update(P),tt=P.material;tt.visible&&m.push(P,ze,tt,ee,He.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Fe.intersectsObject(P))){let ze=X.update(P),tt=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),He.copy(P.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),He.copy(ze.boundingSphere.center)),He.applyMatrix4(P.matrixWorld).applyMatrix4(ce)),Array.isArray(tt)){let qe=ze.groups;for(let yt=0,wt=qe.length;yt<wt;yt++){let ht=qe[yt],Vt=tt[ht.materialIndex];Vt&&Vt.visible&&m.push(P,ze,Vt,ee,He.z,ht)}}else tt.visible&&m.push(P,ze,tt,ee,He.z,null)}}let Ee=P.children;for(let ze=0,tt=Ee.length;ze<tt;ze++)Nt(Ee[ze],Y,ee,ne)}function pt(P,Y,ee,ne){let Z=P.opaque,Ee=P.transmissive,ze=P.transparent;d.setupLightsView(ee),Le===!0&&Ie.setGlobalState(v.clippingPlanes,ee),ne&&de.viewport(E.copy(ne)),Z.length>0&&Mn(Z,Y,ee),Ee.length>0&&Mn(Ee,Y,ee),ze.length>0&&Mn(ze,Y,ee),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function yn(P,Y,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ne.id]===void 0&&(d.state.transmissionRenderTarget[ne.id]=new mi(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Ps:xi,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Ee=d.state.transmissionRenderTarget[ne.id],ze=ne.viewport||E;Ee.setSize(ze.z*v.transmissionResolutionScale,ze.w*v.transmissionResolutionScale);let tt=v.getRenderTarget(),qe=v.getActiveCubeFace(),yt=v.getActiveMipmapLevel();v.setRenderTarget(Ee),v.getClearColor(U),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Me&&st.render(ee);let wt=v.toneMapping;v.toneMapping=hs;let ht=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),d.setupLightsView(ne),Le===!0&&Ie.setGlobalState(v.clippingPlanes,ne),Mn(P,ee,ne),Ze.updateMultisampleRenderTarget(Ee),Ze.updateRenderTargetMipmap(Ee),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let on=0,vn=Y.length;on<vn;on++){let fn=Y[on],cn=fn.object,mt=fn.geometry,gn=fn.material,Xt=fn.group;if(gn.side===Un&&cn.layers.test(ne.layers)){let ci=gn.side;gn.side=On,gn.needsUpdate=!0,Zt(cn,ee,ne,mt,gn,Xt),gn.side=ci,gn.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ze.updateMultisampleRenderTarget(Ee),Ze.updateRenderTargetMipmap(Ee))}v.setRenderTarget(tt,qe,yt),v.setClearColor(U,B),ht!==void 0&&(ne.viewport=ht),v.toneMapping=wt}function Mn(P,Y,ee){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Ee=P.length;Z<Ee;Z++){let ze=P[Z],tt=ze.object,qe=ze.geometry,yt=ze.group,wt=ze.material;wt.allowOverride===!0&&ne!==null&&(wt=ne),tt.layers.test(ee.layers)&&Zt(tt,Y,ee,qe,wt,yt)}}function Zt(P,Y,ee,ne,Z,Ee){P.onBeforeRender(v,Y,ee,ne,Z,Ee),P.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(v,Y,ee,ne,P,Ee),Z.transparent===!0&&Z.side===Un&&Z.forceSinglePass===!1?(Z.side=On,Z.needsUpdate=!0,v.renderBufferDirect(ee,Y,ne,Z,P,Ee),Z.side=as,Z.needsUpdate=!0,v.renderBufferDirect(ee,Y,ne,Z,P,Ee),Z.side=Un):v.renderBufferDirect(ee,Y,ne,Z,P,Ee),P.onAfterRender(v,Y,ee,ne,Z,Ee)}function un(P,Y,ee){Y.isScene!==!0&&(Y=fe);let ne=Pe.get(P),Z=d.state.lights,Ee=d.state.shadowsArray,ze=Z.state.version,tt=j.getParameters(P,Z.state,Ee,Y,ee),qe=j.getProgramCacheKey(tt),yt=ne.programs;ne.environment=P.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(P.isMeshStandardMaterial?rt:ut).get(P.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,yt===void 0&&(P.addEventListener("dispose",ge),yt=new Map,ne.programs=yt);let wt=yt.get(qe);if(wt!==void 0){if(ne.currentProgram===wt&&ne.lightsStateVersion===ze)return Vn(P,tt),wt}else tt.uniforms=j.getUniforms(P),P.onBeforeCompile(tt,v),wt=j.acquireProgram(tt,qe),yt.set(qe,wt),ne.uniforms=tt.uniforms;let ht=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ht.clippingPlanes=Ie.uniform),Vn(P,tt),ne.needsLights=In(P),ne.lightsStateVersion=ze,ne.needsLights&&(ht.ambientLightColor.value=Z.state.ambient,ht.lightProbe.value=Z.state.probe,ht.directionalLights.value=Z.state.directional,ht.directionalLightShadows.value=Z.state.directionalShadow,ht.spotLights.value=Z.state.spot,ht.spotLightShadows.value=Z.state.spotShadow,ht.rectAreaLights.value=Z.state.rectArea,ht.ltc_1.value=Z.state.rectAreaLTC1,ht.ltc_2.value=Z.state.rectAreaLTC2,ht.pointLights.value=Z.state.point,ht.pointLightShadows.value=Z.state.pointShadow,ht.hemisphereLights.value=Z.state.hemi,ht.directionalShadowMap.value=Z.state.directionalShadowMap,ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ht.spotShadowMap.value=Z.state.spotShadowMap,ht.spotLightMatrix.value=Z.state.spotLightMatrix,ht.spotLightMap.value=Z.state.spotLightMap,ht.pointShadowMap.value=Z.state.pointShadowMap,ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=wt,ne.uniformsList=null,wt}function Yn(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=ho.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Vn(P,Y){let ee=Pe.get(P);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function at(P,Y,ee,ne,Z){Y.isScene!==!0&&(Y=fe),Ze.resetTextureUnits();let Ee=Y.fog,ze=ne.isMeshStandardMaterial?Y.environment:null,tt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Js,qe=(ne.isMeshStandardMaterial?rt:ut).get(ne.envMap||ze),yt=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,wt=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),ht=!!ee.morphAttributes.position,Vt=!!ee.morphAttributes.normal,on=!!ee.morphAttributes.color,vn=hs;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(vn=v.toneMapping);let fn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,cn=fn!==void 0?fn.length:0,mt=Pe.get(ne),gn=d.state.lights;if(Le===!0&&($===!0||P!==M)){let Zn=P===M&&ne.id===w;Ie.setState(ne,P,Zn)}let Xt=!1;ne.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==gn.state.version||mt.outputColorSpace!==tt||Z.isBatchedMesh&&mt.batching===!1||!Z.isBatchedMesh&&mt.batching===!0||Z.isBatchedMesh&&mt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&mt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&mt.instancing===!1||!Z.isInstancedMesh&&mt.instancing===!0||Z.isSkinnedMesh&&mt.skinning===!1||!Z.isSkinnedMesh&&mt.skinning===!0||Z.isInstancedMesh&&mt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&mt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&mt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&mt.instancingMorph===!1&&Z.morphTexture!==null||mt.envMap!==qe||ne.fog===!0&&mt.fog!==Ee||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Ie.numPlanes||mt.numIntersection!==Ie.numIntersection)||mt.vertexAlphas!==yt||mt.vertexTangents!==wt||mt.morphTargets!==ht||mt.morphNormals!==Vt||mt.morphColors!==on||mt.toneMapping!==vn||mt.morphTargetsCount!==cn)&&(Xt=!0):(Xt=!0,mt.__version=ne.version);let ci=mt.currentProgram;Xt===!0&&(ci=un(ne,Y,Z));let wr=!1,hi=!1,Ao=!1,xn=ci.getUniforms(),vi=mt.uniforms;if(de.useProgram(ci.program)&&(wr=!0,hi=!0,Ao=!0),ne.id!==w&&(w=ne.id,hi=!0),wr||M!==P){de.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xn.setValue(F,"projectionMatrix",P.projectionMatrix),xn.setValue(F,"viewMatrix",P.matrixWorldInverse);let ti=xn.map.cameraPosition;ti!==void 0&&ti.setValue(F,Ce.setFromMatrixPosition(P.matrixWorld)),ye.logarithmicDepthBuffer&&xn.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&xn.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,hi=!0,Ao=!0)}if(Z.isSkinnedMesh){xn.setOptional(F,Z,"bindMatrix"),xn.setOptional(F,Z,"bindMatrixInverse");let Zn=Z.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),xn.setValue(F,"boneTexture",Zn.boneTexture,Ze))}Z.isBatchedMesh&&(xn.setOptional(F,Z,"batchingTexture"),xn.setValue(F,"batchingTexture",Z._matricesTexture,Ze),xn.setOptional(F,Z,"batchingIdTexture"),xn.setValue(F,"batchingIdTexture",Z._indirectTexture,Ze),xn.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xn.setValue(F,"batchingColorTexture",Z._colorsTexture,Ze));let _i=ee.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&we.update(Z,ee,ci),(hi||mt.receiveShadow!==Z.receiveShadow)&&(mt.receiveShadow=Z.receiveShadow,xn.setValue(F,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(vi.envMap.value=qe,vi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(vi.envMapIntensity.value=Y.environmentIntensity),hi&&(xn.setValue(F,"toneMappingExposure",v.toneMappingExposure),mt.needsLights&&Pt(vi,Ao),Ee&&ne.fog===!0&&ue.refreshFogUniforms(vi,Ee),ue.refreshMaterialUniforms(vi,ne,O,q,d.state.transmissionRenderTarget[P.id]),ho.upload(F,Yn(mt),vi,Ze)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ho.upload(F,Yn(mt),vi,Ze),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&xn.setValue(F,"center",Z.center),xn.setValue(F,"modelViewMatrix",Z.modelViewMatrix),xn.setValue(F,"normalMatrix",Z.normalMatrix),xn.setValue(F,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Zn=ne.uniformsGroups;for(let ti=0,Ic=Zn.length;ti<Ic;ti++){let Vs=Zn[ti];Et.update(Vs,ci),Et.bind(Vs,ci)}}return ci}function Pt(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function In(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,Y,ee){let ne=Pe.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Pe.get(P.texture).__webglTexture=Y,Pe.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ee,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let ee=Pe.get(P);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0};let Qi=F.createFramebuffer();this.setRenderTarget=function(P,Y=0,ee=0){R=P,S=Y,T=ee;let ne=!0,Z=null,Ee=!1,ze=!1;if(P){let qe=Pe.get(P);if(qe.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(F.FRAMEBUFFER,null),ne=!1;else if(qe.__webglFramebuffer===void 0)Ze.setupRenderTarget(P);else if(qe.__hasExternalTextures)Ze.rebindTextures(P,Pe.get(P.texture).__webglTexture,Pe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ht=P.depthTexture;if(qe.__boundDepthTexture!==ht){if(ht!==null&&Pe.has(ht)&&(P.width!==ht.image.width||P.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(P)}}let yt=P.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ze=!0);let wt=Pe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(wt[Y])?Z=wt[Y][ee]:Z=wt[Y],Ee=!0):P.samples>0&&Ze.useMultisampledRTT(P)===!1?Z=Pe.get(P).__webglMultisampledFramebuffer:Array.isArray(wt)?Z=wt[ee]:Z=wt,E.copy(P.viewport),C.copy(P.scissor),D=P.scissorTest}else E.copy(le).multiplyScalar(O).floor(),C.copy(ae).multiplyScalar(O).floor(),D=he;if(ee!==0&&(Z=Qi),de.bindFramebuffer(F.FRAMEBUFFER,Z)&&ne&&de.drawBuffers(P,Z),de.viewport(E),de.scissor(C),de.setScissorTest(D),Ee){let qe=Pe.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,qe.__webglTexture,ee)}else if(ze){let qe=Y;for(let yt=0;yt<P.textures.length;yt++){let wt=Pe.get(P.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,wt.__webglTexture,ee,qe)}}else if(P!==null&&ee!==0){let qe=Pe.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,ee)}w=-1},this.readRenderTargetPixels=function(P,Y,ee,ne,Z,Ee,ze,tt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe){de.bindFramebuffer(F.FRAMEBUFFER,qe);try{let yt=P.textures[tt],wt=yt.format,ht=yt.type;if(!ye.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-ne&&ee>=0&&ee<=P.height-Z&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+tt),F.readPixels(Y,ee,ne,Z,Je.convert(wt),Je.convert(ht),Ee))}finally{let yt=R!==null?Pe.get(R).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ee,ne,Z,Ee,ze,tt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ze!==void 0&&(qe=qe[ze]),qe)if(Y>=0&&Y<=P.width-ne&&ee>=0&&ee<=P.height-Z){de.bindFramebuffer(F.FRAMEBUFFER,qe);let yt=P.textures[tt],wt=yt.format,ht=yt.type;if(!ye.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Vt),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+tt),F.readPixels(Y,ee,ne,Z,Je.convert(wt),Je.convert(ht),0);let on=R!==null?Pe.get(R).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,on);let vn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Bf(F,vn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Vt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.deleteBuffer(Vt),F.deleteSync(vn),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,ee=0){let ne=Math.pow(2,-ee),Z=Math.floor(P.image.width*ne),Ee=Math.floor(P.image.height*ne),ze=Y!==null?Y.x:0,tt=Y!==null?Y.y:0;Ze.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,ze,tt,Z,Ee),de.unbindTexture()};let Bs=F.createFramebuffer(),zs=F.createFramebuffer();this.copyTextureToTexture=function(P,Y,ee=null,ne=null,Z=0,Ee=null){Ee===null&&(Z!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=Z,Z=0):Ee=0);let ze,tt,qe,yt,wt,ht,Vt,on,vn,fn=P.isCompressedTexture?P.mipmaps[Ee]:P.image;if(ee!==null)ze=ee.max.x-ee.min.x,tt=ee.max.y-ee.min.y,qe=ee.isBox3?ee.max.z-ee.min.z:1,yt=ee.min.x,wt=ee.min.y,ht=ee.isBox3?ee.min.z:0;else{let _i=Math.pow(2,-Z);ze=Math.floor(fn.width*_i),tt=Math.floor(fn.height*_i),P.isDataArrayTexture?qe=fn.depth:P.isData3DTexture?qe=Math.floor(fn.depth*_i):qe=1,yt=0,wt=0,ht=0}ne!==null?(Vt=ne.x,on=ne.y,vn=ne.z):(Vt=0,on=0,vn=0);let cn=Je.convert(Y.format),mt=Je.convert(Y.type),gn;Y.isData3DTexture?(Ze.setTexture3D(Y,0),gn=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ze.setTexture2DArray(Y,0),gn=F.TEXTURE_2D_ARRAY):(Ze.setTexture2D(Y,0),gn=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let Xt=F.getParameter(F.UNPACK_ROW_LENGTH),ci=F.getParameter(F.UNPACK_IMAGE_HEIGHT),wr=F.getParameter(F.UNPACK_SKIP_PIXELS),hi=F.getParameter(F.UNPACK_SKIP_ROWS),Ao=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,fn.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fn.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,wt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ht);let xn=P.isDataArrayTexture||P.isData3DTexture,vi=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let _i=Pe.get(P),Zn=Pe.get(Y),ti=Pe.get(_i.__renderTarget),Ic=Pe.get(Zn.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,ti.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let Vs=0;Vs<qe;Vs++)xn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(P).__webglTexture,Z,ht+Vs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(Y).__webglTexture,Ee,vn+Vs)),F.blitFramebuffer(yt,wt,ze,tt,Vt,on,ze,tt,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||Pe.has(P)){let _i=Pe.get(P),Zn=Pe.get(Y);de.bindFramebuffer(F.READ_FRAMEBUFFER,Bs),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,zs);for(let ti=0;ti<qe;ti++)xn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_i.__webglTexture,Z,ht+ti):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_i.__webglTexture,Z),vi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zn.__webglTexture,Ee,vn+ti):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zn.__webglTexture,Ee),Z!==0?F.blitFramebuffer(yt,wt,ze,tt,Vt,on,ze,tt,F.COLOR_BUFFER_BIT,F.NEAREST):vi?F.copyTexSubImage3D(gn,Ee,Vt,on,vn+ti,yt,wt,ze,tt):F.copyTexSubImage2D(gn,Ee,Vt,on,yt,wt,ze,tt);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vi?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(gn,Ee,Vt,on,vn,ze,tt,qe,cn,mt,fn.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(gn,Ee,Vt,on,vn,ze,tt,qe,cn,fn.data):F.texSubImage3D(gn,Ee,Vt,on,vn,ze,tt,qe,cn,mt,fn):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,Vt,on,ze,tt,cn,mt,fn.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,Vt,on,fn.width,fn.height,cn,fn.data):F.texSubImage2D(F.TEXTURE_2D,Ee,Vt,on,ze,tt,cn,mt,fn);F.pixelStorei(F.UNPACK_ROW_LENGTH,Xt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ci),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wr),F.pixelStorei(F.UNPACK_SKIP_ROWS,hi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ao),Ee===0&&Y.generateMipmaps&&F.generateMipmap(gn),de.unbindTexture()},this.initRenderTarget=function(P){Pe.get(P).__webglFramebuffer===void 0&&Ze.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ze.setTextureCube(P,0):P.isData3DTexture?Ze.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ze.setTexture2DArray(P,0):Ze.setTexture2D(P,0),de.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,de.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};var K=i=>document.querySelector(i),qn=K("canvas"),Bn=K("input"),mn=K("#action"),nn={},wc=["Eons","Falling Up","Soulshift","Worlds Within","Afterlife"],se=(...i)=>new G(...i),ai=i=>new bt(i),{sin:N,cos:oe,PI:pe,abs:$e,sqrt:lu,min:ln,max:dt,exp:jt}=Math,sn=2*pe,vt=(i,e=0,t=1)=>dt(e,ln(i,t)),pn=(i,e,t)=>i+(e-i)*t,Dt=(i,e,t)=>(t=vt((t-i)/(e-i)),t*t*(3-2*t)),mo=13;function ve(i=0,e=1){return mo=mo*16807%2147483647,pn(i,e,mo/2147483647)}var oi=new fc({canvas:qn,antialias:!0,powerPreference:"high-performance"}),Se=new Nn(64,1,.055,850),xd=new jo;oi.shadowMap.enabled=!0;oi.shadowMap.type=gl;function ua(){return vt(2*Math.atan(.86/(innerWidth/innerHeight))*180/pe,64,126)}function Md(){Se.fov=ua(),oi.setPixelRatio(ln(devicePixelRatio,1.55,1800/innerWidth)),oi.setSize(innerWidth,innerHeight),Se.aspect=innerWidth/innerHeight,Se.updateProjectionMatrix()}Md();onresize=Md;var J,qt,Qt,pr,nt,ft=0,gt,Xn,go,xo=[],da=[],L=se(),Ve,Ct,Ni,Ti=[0,0],En,mr,Ls=!1,_c=0,yd=0,mc;function Ye(i,e=3){if(!Ls)return;let t=mr.createOscillator(),n=mr.createGain(),s=mr.currentTime;t.frequency.value=110*2**(i/12),n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.068,s+.09),n.gain.exponentialRampToValueAtTime(1e-4,s+e),t.connect(n).connect(mc),t.start(),t.stop(s+e)}K("#sound").onclick=()=>{mr||(mr=new AudioContext,mc=mr.createGain(),mc.connect(mr.destination)),Ls=!Ls,mc.gain.value=+Ls,K("#sound").textContent=Ls?"Sound on":"Sound off",Ye(19)};function Ke(i){K("#toast").textContent=i,_c=3,Ye(24),Ye(31)}function Ft(i){K("#mission").textContent!==i&&(K("#mission").textContent=i)}function $t(i){K("#meter").textContent!==i&&(K("#meter").textContent=i)}function zn(i,e){mn.hidden=!i,mn.textContent!==i&&(mn.textContent=i),go=e}mn.onclick=()=>go?.();function ie(i=J,e=0,t=0,n=0){let s=new rs;return i.add(s),s.position.set(e,t,n),s}var zt=new ws,xt=new er(1,0),xe=new er(1,1),Tt=new jr(1,1,9),De=new Mi(1,1,1,12),wo={};function k(i,e,t,n=0,s=0,r=0,o=1,a=o,l=o,c=!1){let h=t.isMaterial?t:wo[t+c]??=c?new Ut({color:t}):new jn({color:t,flatShading:!0,roughness:.86}),u=new Dn(e,h);return i.add(u),u.position.set(n,s,r),u.scale.set(o,a,l),u.castShadow=u.receiveShadow=!c,u}function Ae(i,...e){return k(i,zt,...e)}function et(i,e,t,n,s,r=16768392){return k(i,new nr(s,s*.017,6,80),r,e,t,n,1,1,1,!0)}function bn(i,e,t,n=1,s=150){let r=document.createElement("button");r.className="tag",r.textContent=e,K("#tags").append(r),r.onclick=t;let o={el:r,obj:i,dy:n,range:s,fn:t,enabled:!0};return xo.push(o),da.push(o),o}function $x(i){if(lt)return;let e=new At(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2);xd.setFromCamera(e,Se);let t=da.filter(s=>s.enabled&&s.obj.visible&&Se.position.distanceTo(s.obj.getWorldPosition(se()))<s.range),n=xd.intersectObjects(t.map(s=>s.obj),!0)[0];if(n){let s=n.object;for(;s;){let r=t.find(o=>o.obj===s);if(r){r.fn();return}s=s.parent}}}function ji(){if(lt)return se();let i=+!!(nn.KeyD||nn.ArrowRight)-!!(nn.KeyA||nn.ArrowLeft)+Ti[0],e=+!!(nn.KeyS||nn.ArrowDown)-!!(nn.KeyW||nn.ArrowUp)+Ti[1];return se(i,0,e).clampLength(0,1).applyAxisAngle(se(0,1,0),Ve)}function fa(i,e=Ct){Se.position.copy(i),Se.rotation.set(e,Ve,0,"YXZ")}function jx(i,e,t=7,n=46){L.addScaledVector(ji(),i*t*(nn.ShiftLeft?1.85:1)),L.x=vt(L.x,-n,n),L.z=vt(L.z,-n,n),L.y=e(L.x,L.z)+2.25,fa(L)}function Ns(i,e,t=.012){J.fog=new Ts(e,t),pr=new io(16774888,12101570,1.63),J.add(pr),Qt=new so(16769198,2.22),Qt.position.set(42,53,-38),Qt.castShadow=!0,Qt.shadow.mapSize.set(2048,2048),Object.assign(Qt.shadow.camera,{left:-52,right:52,bottom:-52,top:52,near:.5,far:180}),Qt.shadow.normalBias=.04,Qt.shadow.bias=-24e-5,J.add(Qt),qt=k(J,new Gi(610,48,32),new $n({side:On,depthWrite:!1,uniforms:{high:{value:ai(i)},low:{value:ai(e)},time:{value:0},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
}`})),qt.castShadow=!1,qt.receiveShadow=!1}function cu(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.a *= 1.-smoothstep(.06,.5,length(gl_PointCoord-.5));`)},i.depthWrite=!1,i}function Us(i=1200,e=16772523,t=.082){let n=new _n,s=[];for(let o=0;o<i;o++)s.push(ve(-44,44),ve(.4,22),ve(-44,44));n.setAttribute("position",new Kt(s,3));let r=new js(n,cu(new Es({size:t*1.32,color:e,transparent:!0,opacity:.83})));return J.add(r),r}function Re(i,e,t,n=!0,s=new jn({flatShading:!0})){let r=new Jr(e,s,t.length),o=new Sn;return t.forEach(([a,l,c,h,u,f,p,g=0,x=0,m=0],d)=>{o.position.set(a,l,c),o.scale.set(h,u,f),o.rotation.set(g,x,m),o.updateMatrix(),r.setMatrixAt(d,o.matrix),r.setColorAt(d,ai(p))}),r.castShadow=n,r.receiveShadow=!0,i.add(r),r}function Sd(i=6913432){let e=[];for(let t=0;t<130;t++){let n=ve(0,sn),s=ve(78,165),r=ve(13,50);e.push([N(n)*s,-15,oe(n)*s,r,ve(23,70),r,i,ve(-.2,.2),n,ve(-.3,.3)])}Re(J,xt,e,!1)}function hu(i,e,t=170,n=156){let s=new ri(t,t,n,n);s.rotateX(-pe/2);let r=s.attributes.position,o=[];for(let l=0;l<r.count;l++){let c=r.getX(l),h=r.getZ(l),u=i(c,h);r.setY(l,u),o.push(...ai(e(c,h,u)).multiplyScalar(ve(.79,1.02)).toArray())}s.setAttribute("color",new Kt(o,3)),s.computeVertexNormals();let a=k(J,s,new jn({flatShading:!0,vertexColors:!0}));return a.castShadow=!1,Sr(a,0,t/6,t/6,.12),a}function $i(i,e,t){let n=[],s=[];for(let[r,o,a,l]of e){n.push([r,o+1.8*l,a,.32*l,4.5*l,.31*l,5519417,0,0,.05]);for(let c=0;c<9;c++){let h=c*2.4,u=c/9*2.5*l;s.push([r+u*oe(h),o+(5-c*.17)*l,a+u*N(h),l*ve(1,2),l*ve(.85,1.5),l*ve(1,1.9),t[c%t.length],0,h,.15])}}Re(i,De,n),Re(i,xe,s),k1(i,s)}function uu(i,e,t,n=27e3){let s=[],r=[];for(let a=0;a<n;a++){let l=ve(-40,40),c=ve(-36,39);if(!t(l,c))continue;let h=e(l,c),u=ve(.12,.61);s.push([l,h+u*.35,c,.041,u,.043,[10399300,8493372,15125351,6587701][a%4],.14,0,ve(-.45,.45)]),a%9==0&&r.push([l,h+u*.73,c,.091,.067,.091,[16772283,16225863,16763305,16777215][a%4]])}let o=new ir;o.onBeforeCompile=a=>{a.uniforms.clock=To,a.vertexShader=`uniform float clock;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);`)},Re(i,Tt,s,!1,o),Re(i,xt,r,!1)}var To={value:0};function pa(i,e){let t=k(J,new ri(380,380),Dd(i),0,e,0);return t.rotation.x=-pe/2,t.castShadow=t.receiveShadow=!1,t}function An(i,e,t,n,s=16771733){let r=ie(i,e,t,n);return k(r,new tr(1),s,0,0,0,.36,.85,.36,!0),et(r,0,0,0,1.07,s),et(r,0,0,0,.93,s).rotation.y=1.2,r}function Qx(){Ns(3440574,16767667,.013),Sd();let i=(b,S)=>.45*N(.18*b+.1*S)+.34*oe(.34*S)+.21*N(.55*b)+.023*dt(0,$e(b)-10)**1.89+dt(0,S-12)*.38-2.4*jt(-((b-7*N(S*.13))**2)/17),e=hu(i,()=>16777215),t=pa(2006186,-1.3),n=ie(),s=ie(),r=Us(),o=[];for(let b=0;b<230;b++){let S=ve(-44,44),T=ve(-39,35);$e(S)<9||i(S,T)<.3||T>9&&$e(S)<14||o.push([S,i(S,T),T,ve(.45,1.32)])}$i(J,o.filter(b=>b[2]>12),[6914122,10068548,7635780]),$i(n,o,[6586934,12364611,11188286,5406279]),uu(n,i,(b,S)=>i(b,S)>-.3);let a=[],l=[],c=[];for(let b=0;b<125;b++){let S=ve(-33,33),T=ve(-37,9),R=ve(1.4,3.6),w=ve(2,12);if(!($e(S)<9||$e(S)>23&&T>0)){for(let M=1;M<w-1;M+=1.6)for(let E of[-1,1])c.push([S+E*R*.21,M,T+R*.5,.31,.78,.055,6504246]),c.push([S+E*R*.5,M,T,.055,.78,.44,5847353]);a.push([S,w*.5-1,T,R,w+2,R,16767908]),l.push([S,w,T,R+.27,.42,R+.27,11557688]),b%3==0&&k(s,Tt,1475464,S,w+1.3,T,R*.68,2.8,R*.68)}}Re(s,zt,c),Sr(Re(s,zt,a),1,.66,1.7,.06),Re(s,zt,l);for(let b of[-1,1]){for(let S=0;S<7;S++){let T=-12-S*2;k(s,De,16769198,b*5,4,T,.68,12,.68),Ae(s,16757584,b*5,10,T,1.8,.55,2)}Ae(s,16769965,b*5,10.65,-18,2,1,15);for(let S=0;S<5;S++)Ae(s,15051893,b*10,1-S*.4,-13,5+S,3,7+S)}Ae(s,16764289,0,10.7,-12,13,1.45,2.1),k(s,new Gi(5.3,28,12,0,sn,0,pe/2),1343107,0,11,-18),k(s,Tt,16760918,0,17,-18,.48,5,.48);for(let b=0;b<6;b++)Ae(s,16766617,0,.32-b*.24,-15+b*.53,13+b*.35,2,8);let h=et(s,0,5.5,-12,3,16773546),u=["Dune sea","Sun dynasty","Wildwood","Inland sea"],f=[14063701,12362586,7838271,6327672],p=[10248524,2526402,1469320,2699370],g=[16764576,16769972,12446680,16756116],x=.33;L.set(0,0,34),Ct=-.156,Bn.hidden=!1,Bn.value=330;let m=m1(s,i),d=z1(s,t),y=P1(i,t,s,n,u),_=h1(i,t),v=b1(i,t,s);Xn=b=>{x=pn(x,+Bn.value/1e3,1-jt(-4*b));let S=x*3,T=ln(2,Math.floor(S)),R=Dt(0,1,S-T),w=Math.round(S),M=Dt(.82,1.9,S),E=Dt(2.04,3,S),C=D=>ai(D[T]).lerp(ai(D[T+1]),R);e.material.color.copy(C(f)),qt.material.uniforms.high.value.copy(C(p)),qt.material.uniforms.low.value.copy(C(g)),J.fog.color.copy(C(g)),Qt.position.set(42*oe(x*3.6),20+35*N(x*pe),-35),t.position.y=-3.5+2.64*Dt(0,.89,S)+6*E,s.scale.y=.001+Dt(.05,.92,S)*(1-.81*Dt(1.06,2.12,S)),s.visible=S>.09,n.scale.y=.001+M,n.visible=M>.03,h.rotation.y=ft*.28,r.rotation.y=ft*.012,v.before(S),jx(b,(D,U)=>dt(i(D,U),t.position.y-.54),8,35),d(ft),m(gt),y(S,x),_(b,S),v.after()}}function e1(){Ns(2565724,16758664,.004),qt.material.uniforms.night.value=.54,Us(2300);let i=[],e=[],t=0,n=null,s=new Set([0]),r=se(0,1,0),o=se(0,0,-1),a=0,l=[[0,-12,20,12,8957788,"Home"],[-21,6,-29,11,16489829,"Ember"],[20,19,-50,16,5942168,"Jade"],[48,-10,6,10,11323125,"Frost"],[-42,32,19,9,14323917,"Rose"]];function c(p){if(p===t||n)return;let g=e[p],x=L.clone().sub(g.position).normalize(),m=g.position.clone().addScaledVector(x,l[p][3]+1.7),d=x.clone().cross(r);d.length()<.1&&(d=se(1,0,0)),n={t:0,start:L.clone(),end:m,i:p,normal:x,side:d.normalize(),rot:Se.quaternion.clone()},Ye(7,4)}l.forEach(([p,g,x,m,d,y],_)=>{let v=ie(J,p,g,x);e.push(v),Tc(v,m,d);let b=[],S=[];for(let T=0;T<74;T++){let R=new pi().setFromUnitVectors(se(0,1,0),se(ve(-1,1),ve(-1,1),ve(-1,1)).normalize()),w=se(0,1,0).applyQuaternion(R);if(w.y>.66)continue;let M=w.multiplyScalar(m),E=new Ln().setFromQuaternion(R);S.push([...M.toArray(),ve(.5,2),ve(1,5),ve(.65,2),T%3?d:4608104,E.x,E.y,E.z])}if(Re(v,Tt,S),et(v,0,0,0,m*1.35).rotation.x=1.3,_>0){let T=et(v,0,m+2,0,2.7);T.rotation.y=-.4}bn(v,y,()=>c(_),m*.45,200)});for(let p=0;p<480;p++){let g=ve(0,sn),x=ve(65,150);i.push([oe(g)*x,ve(-65,55),N(g)*x,ve(.1,2.1),ve(.25,4),ve(.23,2),7431818,g,g])}Re(J,xt,i,!1),L.set(0,1.7,20),Ct=.18;let h=L1(e,l,c),u=u1(e,l,c);ks("Lifeboat",()=>"Choose Pilot skiff on each planet. Steer with WASD. Brake with Space to collect a crew below 5 m per second. Dock below 4. Each crew can tune one transmitter for you. Spend two cells at the green dock with Q to improve thrust. "+(Q.fleet?.jobs.length||0)+" of 15 crews. Cells "+(Q.fleet?.cells||0)+".");let f=it("Pilot skiff",()=>{!n&&!an&&M1(t,l)});Xn=p=>{if(an)return an.update(p);if(f.hidden=!!n,n){let g=n;g.t=ln(1,g.t+p*.49);let x=Dt(0,1,g.t);L.lerpVectors(g.start,g.end,x).addScaledVector(g.side,N(pe*x)*7).addScaledVector(r,N(pe*x)*8),Se.position.copy(L),Se.up.copy(r.clone().lerp(g.normal,x).normalize()),Se.lookAt(e[g.i].position),Se.quaternion.slerp(g.rot,1-Dt(0,.45,x));let m=se(0,1,0).projectOnPlane(g.normal);m.length()<.1&&(m=se(0,0,-1).projectOnPlane(g.normal));let d=new pi().setFromRotationMatrix(new Jt().lookAt(se(),m.normalize().addScaledVector(g.normal,-.13),g.normal));Se.quaternion.slerp(d,Dt(.56,1,x)),Se.fov=ua()+N(pe*x)*ln(28,137-ua()),Se.updateProjectionMatrix(),g.t>=1&&(t=g.i,r.copy(g.normal),o.copy(se(0,1,0).projectOnPlane(r)),o.length()<.1&&o.copy(se(0,0,-1).projectOnPlane(r)),o.normalize(),Ct=-.13,Ve=a=0,s.add(t),n=null,Ke(s.size===5?"Five skies, one orbit":l[t][5]),s.size===5&&Ft("All five worlds visited. Walk around any horizon."))}else{o.applyAxisAngle(r,Ve-a),a=Ve;let g=o.clone().cross(r).normalize(),x=ji().applyAxisAngle(se(0,1,0),-Ve);L.addScaledVector(g,x.x*p*7).addScaledVector(o,-x.z*p*7);let m=L.clone().sub(e[t].position).normalize();o.applyQuaternion(new pi().setFromUnitVectors(r,m)),r.copy(m),L.copy(e[t].position).addScaledVector(r,l[t][3]+1.7),Se.position.copy(L),Se.up.copy(r),Se.lookAt(L.clone().addScaledVector(o,oe(Ct)).addScaledVector(r,N(Ct)))}xo.slice(0,5).forEach((g,x)=>g.enabled=x!==t&&!n),h(p,t,r,o,n),u(p,t,n)}}function vd(i,e){let t=ie(e),n=14111265,s=16771006,r=2694192,o=[];if(i===0){k(t,xe,n,0,.69,0,.39,.43,.84),k(t,xe,n,0,1.09,-.67,.51,.47,.45),k(t,xt,s,0,.97,-1,.35,.23,.32),k(t,xt,r,0,.99,-1.24,.12);for(let l of[-1,1]){k(t,Tt,n,l*.32,1.55,-.63,.19,.54,.18).rotation.z=-l*.24,k(t,xt,r,l*.235,1.16,-1,.06);for(let c of[-.43,.43])o.push(k(t,De,r,.22*l,.32,c,.094,.66,.12))}let a=ie(t,0,.72,.57);k(a,xe,n,0,0,.46,.25,.27,.72),k(a,xe,s,0,0,.99,.18,.18,.31),a.rotation.x=-.31,o.push(a)}else if(i===1){k(t,xe,4534069,0,.1,0,.28,.31,.74),k(t,xe,s,0,.27,-.53,.29,.32,.29),k(t,Tt,16491826,0,.21,-.89,.16,.37,.14).rotation.x=-pe/2;for(let a of[-1,1]){let l=ie(t,a*.16,.13,0);o.push(l),k(l,xe,7751740,a*.94,0,0,1.2,.13,.45);for(let c=0;c<8;c++)k(l,xt,c>4?s:3418169,a*(.4+c*.24),0,.31,.235,.087,.65).rotation.y=a*.38}}else{k(t,xe,r,0,0,0,.18,.21,.38),k(t,xe,16772983,0,0,.29,.19,.2,.23,!0);for(let l of[-1,1])o.push(k(t,xe,11534335,l*.28,.08,0,.31,.045,.18,!0));let a=new Wi(16766529,5,4);t.add(a)}return t.tick=(a,l)=>{i?o.forEach((c,h)=>c.rotation.z=(h?1:-1)*.56*N(a*(i==1?5:34))):o.forEach((c,h)=>{h<4?c.rotation.x=l?.65*N(12*a+(h==1||h==2?pe:0)):0:c.rotation.y=.31*N(5*a)})},t}function t1(i,e){let t=ie(i),n=[6325875,12245503,15041358,10644430][e];k(t,xe,n,0,-.43,0,2,.53,1.82);for(let r=0;r<22;r++){let o=ve(0,sn),a=ve(.15,1.57),l=a*oe(o),c=a*N(o),h=ve(.17,.46);if(e==0&&(k(t,De,6897974,l,.14,c,.048,.46,.048),k(t,Tt,2249794,l,h+.16,c,h,2*h,h)),e==1&&(k(t,Tt,r%3?13168383:5740239,l,.46,c,h,4*h,h).rotation.z=l*.18),e==2&&(Ae(t,16763289,l,h,c,h,h*2,h),k(t,Tt,11877175,l,2*h+.17,c,h,.48,h)),e==3){let u=k(t,xe,r%2?15569604:11764986,l,h,c,h);et(u,0,0,0,1.43).rotation.x=1.22}}let s=k(t,new Gi(2.12,32,18),new eo({color:11067391,transparent:!0,opacity:.092,depthWrite:!1,shininess:35}),0,0,0);return s.castShadow=!1,et(t,0,0,0,2.11,16771757),et(t,0,-.41,0,2.11).rotation.x=pe*.5,t}function n1(){Ns(1512501,5849448,.014),qt.material.uniforms.night.value=1;let i=Us(2400),e=[],t=[],n=[],s=null,r=0,o=0,a=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],l=[2102835,3896422,9025504,12279351,4535907],c=[11233163,16769184,16312306,16763012,14912701];for(let d=0;d<5;d++){let y=ie();e.push(y),y.visible=!d,Sr(k(y,De,new jn({color:l[d],roughness:.56,metalness:.24}),0,-1,0,20,1.9,20),1,4,4,.046);for(let _=0;_<5;_++)xr(y,3.92+_*2.84,.02,.032,9919801);for(let _=0;_<33;_++){let v=_*sn/33,b=N(v)*17,S=oe(v)*17,T=ve(5,18);d===1?(k(y,De,4338745,b,T*.33,S,.6,T,.6),k(y,xe,4286530,b,T*.84,S,2.4,1.5,2.4)):d===2?k(y,Tt,12315647,b,2,S,2.7,T,2.7):d!==3&&(k(y,De,2696256,b,T*.25,S,.45,T,.45),k(y,xe,16767895,b,T*.75,S,.53,.53,.53,!0))}if(d==4)for(let _=0;_<6;_++)et(y,0,3,-8,2+_*.63).rotation.x=.4*_;else for(let _ of[-1,1]){let v=d===0?_<0?1:2:d===1?_<0?2:3:d===2?_<0?3:1:_<0?1:4,b=t1(y,v-1);b.position.set(_*3,3,-4),k(y,De,3681868,_*3,.55,-4,1.25,1.1,1.25),et(y,_*3,1.14,-4,1.2).rotation.x=pe/2,t.push({a:b,from:d,to:v})}}let h=x1(e),u=D1(e,a);function f(d){if(!(s||!u.allowed(d))){if(n.length>=7){Ke("Return one level to make room");return}u.enter(d.to),s={q:d,t:0,from:Se.position.clone()},Ye(16)}}for(let d of t)d.tag=bn(d.a,d.to==5?"Take star":a[d.to],()=>f(d),-1.24);function p(){s||!n.length||(r=n.pop(),L.set(0,2.65,6.2),Ni=1,Ve=0,Ct=0,Ye(7),r===0&&o&&Ke("A new sun for the observatory"))}let g=An(e[0],0,4,-6);zn("Return",p);let x=c1(e),m=it("Play",()=>{let d=t.find(y=>y.from===r&&y.to===u.next());d&&f(d)});L.set(0,2.65,6.2),Xn=d=>{if(an){an.update(d);return}qt.material.uniforms.high.value.set(l[r]),qt.material.uniforms.low.value.set(c[r]),J.fog.color.set(c[r]),qt.material.uniforms.night.value=r===0||r===4?.95:.1,e.forEach((_,v)=>_.visible=v===r),i.rotation.y=ft*.03,g.visible=!!o,g.rotation.y=ft;for(let _ of t)_.tag.enabled=_.from===r&&!s&&!(_.to===5&&o),_.a.visible=_.tag.enabled||_===s?.q,_.a.position.y=3+.14*N(ft),_.a.rotation.y=.48*N(ft*.45),_.a.rotation.z=.06*oe(ft*.52);mn.hidden=n.length===0||!!s,mn.textContent="\u2191 Return to "+a[n.at(-1)],o=u.tick(d,r,n,s);let y=t.find(_=>_.from===r&&_.to===u.next());if(m.hidden=!!s||!y,y&&(m.textContent="Enter "+a[y.to]),h(gt),x(d,r,s))for(let _ of xo)_.enabled=!1;if(!s){L.addScaledVector(ji(),d*(nn.ShiftLeft?8:5));let _=Math.hypot(L.x,L.z);_>14&&(L.x*=14/_,L.z*=14/_),fa(L)}if(s){let _=s;_.t+=d*.86,Se.position.lerpVectors(_.from,_.q.a.position,Dt(0,1,_.t)),Se.lookAt(_.q.a.position),_.t>.76&&(Ni=vt((_.t-.76)*5)),_.t>=1&&(n.push(r),r=_.q.to,L.set(0,2.65,6.2),s=null,Ve=Ct=0,Ni=1,Ye(24),u.arrived(r))}}}function i1(){let i=ln(gc.length-1,Q.step||0),e=gc[i],t=e.length-2,n=[2,4,5].includes(i),s=[20,19,18,16,15,14][i];Fn=()=>(!Q.promises?.[i]&&Q.step!==6?"<p>Talk to Ivo before recording an echo. He can hold the first seal or lend you five seconds on every loop in that room.</p>":"")+"<p>Click a seal to walk there. Rewind while standing on it. A replay holds the last position you recorded. In a numbered room, record the seals in order. Your body must be free to exit.</p><p>Open a gate to start a spirit rescue. Collect three pink lights before time runs out. You have saved "+(Q.rescued?.length||0)+" of 6 spirits.</p>"+wi("Six chambers",gc.map((O,W)=>O[0]+(W<(Q.step||0)?". "+O[1]:"")+(Q.promises?.[W]==="lead"?" Ivo holds the first seal.":Q.promises?.[W]==="lend"?" Ivo lends you five seconds each loop.":"")),O=>O<(Q.step||0)),Ns(529475,15567207,.018),qt.material.uniforms.night.value=.89,Sd(5784421);let r=Us(1900);pa(3947623,-.32);let o=5523033,a=[];for(let O=-7;O<=7;O++)for(let W=-9;W<=8;W++)a.push([O*2,-.46,W*2,1.97,.9,1.97,W%2?5589080:5852512]);Re(J,zt,a);for(let O of[-1,1]){Ae(J,3417913,O*8,3,-7,12,6,1.2);for(let W=-5;W<=5;W++){let te=ve(3,11);if(k(J,De,o,O*14,te*.5,3*W,.68,te,.68),k(J,De,16761972,O*14,te-.33,3*W,.73,.13,.73,!0),W<0){let le=et(J,O*8,3,-6.34,2.4+.24*W);le.rotation.z=W*.2}}}for(let O of[-12,-4,-2.25,2.25,4,12])Ae(J,5785178,O,3,-6.21,.32,6.5,.32),Ae(J,16768398,O,3,-6,.044,5.8,.035,!0);for(let O=0;O<4;O++)et(J,0,4,-8-O*.18,5+O*.73);for(let O=0;O<2;O++)for(let W=0;W<20;W++){let te=(O?1:-1)*(W%2?.78:1.1);Ae(J,16575686,te,.019,12-W*.94,.09,.015,.09,!0).rotation.y=.76}let l=Ae(J,9462589,0,3,-7,4,6,.7);et(l,0,0,.52,.35).scale.set(1,2/3,1);let c=e.slice(2).map(([O,W])=>se(O,0,W)),h=c.map((O,W)=>{let te=ie(J,O.x,0,O.z);k(te,De,11833429,0,.09,0,2,.17,2);let le=et(te,0,.2,0,1.91);le.rotation.x=pe/2;let ae=An(te,0,1.3,0);return ae.scale.setScalar(.55),{a:te,b:le,c:ae,label:bn(te,"Seal "+(W+1),()=>{d=O.clone()},2.5)}}),u=An(J,0,2,-13),f=et(J,0,2.2,-14,3),p=bn(u,"Sanctum",()=>{v=!0,d=se(0,0,-13)},1.7),g=[],x=[],m=0,d=null,y=Q.step===6,_=!1,v=!1,b=Array.from({length:t},(O,W)=>{let te=ie();for(let le=0;le<10;le++)k(te,xt,7982586,0,0,0,.098,.098,.098,!0);return te}),S=et(J,0,4,-6,2.9);S.material=new Ut({color:16767649});let T=it("Next seal",()=>{let O=c.findIndex((W,te)=>!g.some(le=>le.site===te));O>=0?d=c[O].clone():_&&(v=!0,d=se(0,0,-13))}),R=it("Undo echo",()=>{if(g.length<=B.first)return;let O=g.pop();O&&(J.remove(O.a),g.forEach(W=>W.index=0),C())}),w=i>0?Array.from({length:i%3+1},(O,W)=>{let te=ie(J,0,.4,7-W*3.25),le=Ae(te,16741442,0,0,0,5,.13,.16,!0);return k(te,xt,16769674,0,0,0,.29,.29,.29,!0),te}):[];qt.material.uniforms.high.value.set([529475,2507344,6366269,1591356,4528449,10503746][i]);function M(O=!1){let W=ie(),te=new Ut({color:8190719,transparent:!0,opacity:.7});O&&te.color.set(16758106);let le=wn(O);return W.add(le),le.traverse(ae=>{ae.isMesh&&(ae.material=te)}),W.pose=(ae,he)=>{le.tick(ae,he),O&&le.wave(ae,!he)},et(W,0,2.62,0,.37,O?16761991:9894655).rotation.x=pe/2,W}let E=oy(i,O=>{v=!1,d=O});function C(){E.reset(),v=!1,m=0,x=[],g.forEach(O=>O.index=0),L.set(0,1.85,13),Ve=0,Ct=-.13,d=null}function D(){if(B.talking)return;if(y){Q.step>=6&&(Q.step=0,delete Q.promises,It()),Ei(4);return}if(m<.1)return;if(x.every(W=>W.p.distanceToSquared(L)<.02)){g.forEach(W=>W.index=0),C();return}let O=c.findIndex(W=>Math.hypot(L.x-W.x,L.z-W.z)<2);if(O<0){Ke("Stand on a seal to leave an echo"),g.forEach(W=>W.index=0),C();return}if(g.length===t){Ke("Walk to the gate.");return}if(n&&O!==g.length){Ke("Record seal "+(g.length+1)+" first"),g.forEach(W=>W.index=0),C();return}if(g.some(W=>W.site===O)){Ke("That seal already has an echo.");return}g.push({a:M(),trail:x,site:O}),g.forEach(W=>W.index=0),C(),Ni=.8,Ke("Echo "+g.length+" awakens")}C();let U=s1(i),B=r1(i,c,g,M,C);zn("Rewind",D),y&&(E.tick(!1,!0),fa(L),Ft("Your brother is free."),$t("6 of 6"),mn.textContent="Play again",T.hidden=R.hidden=!0,l.position.y=10),Xn=O=>{if(r.rotation.y=ft*.018,u.rotation.y=ft,f.rotation.z=ft,y){B.tick(gt,!0);return}if(U(gt),B.tick(gt,y),B.talking){mn.hidden=!0,T.hidden=R.hidden=!0;return}mn.hidden=T.hidden=!1,m+=O;let W=ji();W.length()&&(d=null,v=!1),v&&(d=se(0,0,L.z>.4?0:-13)),S.rotation.z=ft*.2,w.forEach((he,Fe)=>{he.position.x=N(m*(1.4+i*.11)+Fe*2)*10,he.rotation.y=.36*oe(m*3)}),_?w.forEach(he=>he.visible=!1):w.forEach(he=>he.visible=!0),b.forEach((he,Fe)=>{he.visible=Fe<g.length,he.visible&&he.children.forEach((Le,$)=>{Le.position.copy(g[Fe].trail[Math.floor($*g[Fe].trail.length/10)].p),Le.position.y=.3})}),d&&(W.copy(d).sub(L),W.y=0,W.length()<.15?(d=null,W.set(0,0,0)):W.normalize());let te=L.clone();if(L.addScaledVector(W,O*6.7),L.x=vt(L.x,-13,13),L.z=vt(L.z,-17,15),$e(L.z+7)<1.02&&(!_||$e(L.x)>1.75)&&(L.z=te.z,$e(L.z+7)<1.02&&(L.x=te.x)),!_&&!c.some(he=>Math.hypot(he.x-L.x,he.z-L.z)<1.8)&&w.some(he=>$e(he.position.x-L.x)<2.45&&$e(L.z-he.position.z)<.32)){g.forEach(he=>he.index=0),C(),Ke("The beam caught you. Your echoes remain."),Ni=.43;return}x.push({t:m,p:L.clone()}),g.forEach(he=>{let Fe=he.index||0;for(;Fe+1<he.trail.length&&he.trail[Fe+1].t<m;)Fe++;he.index=Fe;let Le=he.trail[Fe],$=he.trail[Fe+1]||Le,ce=$.p.clone().sub(Le.p);ce.lengthSq()>1e-5&&(he.a.rotation.y=Math.atan2(-ce.x,-ce.z)),he.a.pose(m,ce.lengthSq()>1e-5),he.a.position.lerpVectors(Le.p,$.p,vt((m-Le.t)/dt(1e-4,$.t-Le.t))),he.a.visible=m>.21||he.brother,he.a.position.y=.12*N(4*ft)});let le=0;h.forEach(({a:he,b:Fe,c:Le,label:$},ce)=>{let Ce=[L,...g.map(He=>He.a.position)].some(He=>Math.hypot(He.x-he.position.x,He.z-he.position.z)<2);Ce&&le++,Le.rotation.y=ft,Le.visible=!Ce,Fe.material=Ce?z:q,$.el.textContent=Ce?"Held":"Seal "+(ce+1)}),le===t&&!_&&Ye(24),_=le===t&&g.length===t,p.enabled=_,l.position.y=pn(l.position.y,_?9.5:3,1-jt(-6*O));let ae=c.findIndex(he=>Math.hypot(L.x-he.x,L.z-he.z)<2);fa(L),$t(dt(0,s+B.bonus-m).toFixed(1)+" s    "+le+" of "+t+" seals    "+g.length+(g.length===1?" echo":" echoes")),Yt("Chamber "+(i+1)+" of 6    "+e[0]),T.textContent=g.length===t?"Enter gate":"Next seal",R.hidden=g.length<=B.first,Ft(_?"Enter the sanctum.":g.length===t?"Wait for the echoes to arrive.":ae>=0?"Rewind to leave an echo.":(n?"Record seal "+(g.length+1)+" next. ":"Stand on a seal and rewind. ")+(i?"Dodge the sweeping beams.":"")),E.tick(_,y),L.z<-11&&$e(L.x)<3&&(E.tick(!1,!0),y=!0,Q.step=i+1,It(),Gt(e[0],i===5&&Q.rescued?.length===6?"Seven shadows stretch across the pier. Your brother steps aboard last. No one is left behind.":B.finalLine(e[1]),u.position.clone(),5),Ft(i===5?"Your brother is free.":"Beyond the door, another bell."),$t(g.length+" echoes"),T.hidden=R.hidden=!0,mn.textContent=i===5?"Play again":"Next chamber"),m>=s+B.bonus&&!y&&(g.forEach(he=>he.index=0),C(),Ke("The bell turns back time."))};let z=new Ut({color:7471091}),q=new Ut({color:16768392})}var _d=[["Ivo","I know that look. You\u2019re about to run back for me. Let me help this time."],["The crossing","The keeper takes a second each time we cross. I kept a few in my sleeve."],["The orchard","Do you remember the pear tree? You used to climb first and tell me where to put my feet."],["Low tide","I can hear the sea through these boards. Our boat must still be out there."],["The choir","Those voices belong to the people we left behind. We still have time to turn back."],["One more morning","This is the door I held for you. I want to know what it feels like to walk through it."]];function s1(i){let n=[],s=[3417147,1655896,4282433,2314342,4793673,8475214],r=[],o=[];for(let a=-8;a<=8;a++)for(let l of[-1,1])r.push([l*13.2,.018,a*1.8,1.28,.034,1.65,s[i]]),o.push([l*12.4,.034,a*1.8,.045,.03,1.78,i%2?9172716:16761971]);if(i===0){let a=ie(J,0,11,-7);k(a,new Mi(1.1,2.3,3.1,32),12875826,0,-1.5,0),et(a,0,-3,0,2.34,16761971).rotation.x=pe/2,k(a,xe,16761971,0,-3.3,0,.48,.8,.48,!0),n.push(l=>a.rotation.z=.22*N(l*1.7));for(let l of[-1,1])for(let c=0;c<5;c++){let h=ie(J,l*(5+c*2),7+c%3,4-c*2);k(h,De,10307120,0,0,0,.41,1.3,.41),k(h,xe,16758614,0,.03,0,.52,.57,.52,!0),n.push(u=>h.position.y=6+c%3+.53*N(u+c))}}else if(i===1)for(let a=-11;a<16;a+=5){let l=et(J,0,0,a,15,9172716);l.scale.y=.81;for(let c of[-1,1])for(let h=0;h<8;h++){let u=(h+.5)*pe/16;r.push([c*15*oe(u),12.4*N(u),a,1.4,3.1,1.2,3499139,0,0,u*c])}}else if(i===2){let a=[];for(let c of[-1,1])for(let h=0;h<8;h++)a.push([c*(15+h%2*3),0,13-h*3.7,1.4+h%3*.35]);$i(J,a,[14106659,16751429,12000822]);let l=Re(J,xt,Rt(440,()=>[ve(-14,14),ve(0,10),ve(-8,15),.09,.03,.16,16755275,ve(0,3),ve(0,6)]),!1,new Ut);n.push(c=>{l.rotation.y=c*.048,l.position.y=N(c*.5)*1.4})}else if(i===3){for(let a=0;a<18;a++){let l=ie(J,(a%2?1:-1)*(16+a%3*3),0,14-a*1.65);k(l,xt,7482919,0,0,0,1.4,.74,3.6),k(l,De,3680054,0,2,0,.082,5,.082),k(l,Tt,a%3?16502448:13521718,0,2.8,.8,.09,3.8,1.18),n.push(c=>{l.position.y=N(c+a)*.48,l.rotation.z=.17*N(c+a)})}for(let a=0;a<28;a++)r.push([0,.022,14-a,24,.03,.96,a%2?3496053:4022394])}else if(i===4)for(let a of[-1,1])for(let l=0;l<26;l++){let c=a*(3+l*.52),h=7+N(l*.53)*3+l*.29,u=ie(J,c,h*.5,-8.8);k(u,De,12285777,0,0,0,.23,h,.23),k(u,De,16761971,0,h*.5,0,.25,.24,.25,!0),n.push(f=>u.position.y=h*.5+.9*N(3*f+l*.5))}else{let a=k(J,xe,16762233,0,14,-56,10,10,10,!0);n.push(l=>a.position.y=14+N(l*.16)*2);for(let l=0;l<14;l++){let c=et(J,0,0,-18-l*2,10+l*.35,16761971);c.scale.y=1.5}for(let l of[-1,1])for(let c=0;c<60;c++)o.push([l*(3+ve(0,11)),ve(7,15),ve(-14,15),.08,.45,.08,16761971])}return Re(J,zt,r),Re(J,zt,o,!1,new Ut),a=>n.forEach(l=>l(a))}function r1(i,e,t,n,s){let r=wn(!0);J.add(r),r.position.set(3.6,.06,6),r.rotation.y=pe;let o=bn(r,"Talk to Ivo",x,2.8,30),a=Q.promises||{},l=!1,c=a[i]||"",h=0,u=it("Ivo takes the first seal",()=>d("lead")),f=it("Borrow five seconds",()=>d("lend")),p=it("Decide later",()=>{l=!1,g()});function g(){document.body.classList.toggle("conversation",l),K("h1").textContent=l?"Ivo":"Afterlife",K("#chapter").textContent=l?gc[i][0]:vo[4][0],u.hidden=f.hidden=p.hidden=!l,l&&(Ft(_d[i][1]),Yt(i>0&&a[i-1]==="lead"?"Ivo remembers leading you through the last gate.":"Ivo is waiting for your answer."),$t("Choose what Ivo does"))}function x(){!o.enabled||lt||(l=!0,h=gt,Ai(),g())}function m(){if(t.length)return;let y=e[0],_=[];for(let v=0;v<=60;v++){let b=v/60;_.push({t:b*2.7,p:se(3.6,1.85,6).lerp(se(y.x,1.85,y.z),b)})}t.push({a:n(!0),trail:_,site:0,brother:!0}),s()}function d(y){l&&(c=y,a[i]=y,Q.promises=a,It(),l=!1,o.enabled=!1,g(),fa(L),y==="lead"?m():s(),Gt(_d[i][0],y==="lead"?"Follow my footsteps. I\u2019ll keep the first seal lit.":"Take five of my seconds. Spend them on someone who needs them.",r.position.clone().add(se(0,1.3,0)),4,3))}return g(),c==="lead"&&m(),{get talking(){return l},get bonus(){return c==="lend"?5:0},get first(){return c==="lead"?1:0},tick(y,_){if(l){let v=Dt(0,.58,y-h),b=r.position.clone().add(se(0,1.6,0));Se.position.copy(L).lerp(b.clone().add(se(-1.35,.28,3.15)),v),Se.lookAt(b)}o.enabled=!_&&!c&&!l&&!t.length,r.visible=o.enabled||l||!_&&c==="lend",r.visible&&(r.tick(y,!1),r.rotation.y=Math.atan2(r.position.x-L.x,r.position.z-L.z),r.wave?.(y,o.enabled||l))},finalLine(y){let _=Object.values(a).filter(v=>v==="lead").length;return i===5&&Object.keys(a).length>=5?_>=3?"Ivo steps onto the boat first. He turns and holds out his hand. This time we leave together.":"The bell falls silent. Ivo gives me one last second. We spend it watching the sun rise.":c==="lead"?"Ivo kept his promise. "+y:c==="lend"?"The keeper crosses five seconds off his ledger. "+y:y}}}var Ki=!1,yo=()=>nt===4&&!Mt&&!hn&&!Ki;K("#shore").onclick=()=>{Ki=!Ki,Ei(4)};var o1=["My brother held the gate. I ran for the boat.","I jumped overboard when I heard him calling.","The drowned gave me their wings. Now I can go back."],gr=[[0,0,64,13,"The ferry landing"],[-48,-105,47,22,"The windmill"],[106,-68,62,34,"Cinder village"],[-138,36,58,16,"The lavender grove"],[76,143,64,26,"The observatory"],[0,-236,51,28,"The gate"],[-166,-187,46,47,"West crag"],[182,32,40,14,"The shallows"]];function Ui(i,e){let t=-4;for(let[n,s,r,o]of gr){let a=(i-n)/r,l=(e-s)/r,c=a*a+l*l;c<1.4&&(t=dt(t,o*(1-Dt(.04,1.18,c))-4))}return t+(.48*N(i*.24+e*.09)+.34*oe(e*.38)+1.2*N(i*.1)*oe(e*.13))*Dt(0,10,Math.hypot(i,e))}function a1(i){Ns(1589108,16762005,.0046);let e=hu(Ui,(m,d,y)=>y<1.5?15978132:y>36?13422294:y>24?7959155:m<-80?9594760:d<-175?4814455:9674825,650,352);e.material.flatShading=!1;let t=k(J,new ri(1480,1480).rotateX(-pe/2),Dd(552579));t.castShadow=t.receiveShadow=!1;let n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[],u=[];for(let m=0;m<240;m++){let d=m*2.4,y=ve(313,474),_=ve(40,174);u.push([y*N(d),-14,y*oe(d),ve(30,89),_*(.6+.4*N(5*d))*(.26+.74*Dt(.04,.5,$e(N(d)))),ve(34,82),3950950,.08,d,ve(-.26,.26)])}for(let[m,d,y,_]of gr)for(let v=0;v<490;v++){let b=ve(0,sn),S=y*lu(ve(.05,1.16)),T=m+S*N(b),R=d+S*oe(b),w=Ui(T,R),M=ve(.25,2.5);if(w<2)s.push([T,w-.64,R,M,M*.72,M*.89,5525862,b,v,.16]);else if(v%4===0&&$e(T)>7){let E=ve(.65,1.6);if(m===-138&&v%16===0)h.push([T,w,R,E]);else{l.push([T,w+E,R,.2*E,4*E,.2*E,4796472]);for(let C=0;C<21;C++){let D=C*2.4,U=E*(1.25-C*.043);n.push([T+U*.72*oe(D),w+(1.8+C*.18)*E,R+U*.72*N(D),U*.54,E*.63,U*.86,[2050373,2973782,4421993][C%3],.54,-D+pe/2,.12])}for(let C=0;C<4;C++)a.push([T,w+(2.1+C)*E,R,(1.7-.29*C)*E,3*E,(1.7-.29*C)*E,[1326915,2512470,3699301,6456919][C]])}}else if(w>2)for(let E=0;E<7;E++)c.push([T+ve(-.8,.8),w+ve(.01,.26),R+ve(-.8,.8),.13,.17,.12,v%3?16760675:16774349])}uu(J,Ui,(m,d)=>Ui(m,d)>1,19e3),$i(J,h,[15234958,15115463,10970784]);for(let m=0;m<12;m++){let d=25,y=-29-m*16,_=32+m*.68;if(!(m===5||m===8)&&(i.push({x:d,z:y,w:2.5,d:2,top:_+.75}),r.push([d,_/2-3,y,5,_+6,4,5589080],[d,_,y,6,1.5,6,11565651]),![4,7,11].includes(m))){i.push({x:d,z:y-8,w:2.5,d:8.05,top:_+1.6,low:_-.2});for(let v=0;v<18;v++){let b=pe*(v+.5)/18;r.push([d,_-9+8*N(b),y-8+8*oe(b),4.6,2.1,1.48,v%3?9857105:15121026,-b+pe/2])}r.push([d,_+1,y-8,5,1.2,16.1,4734033]),o.push([d-2.52,_+1,y-8,.12,.16,16,16761959])}}for(let m=0;m<24;m++){let d=m*2.4,y=ve(12,41),_=106+N(d)*y,v=-68+oe(d)*y,b=Ui(_,v),S=ve(4,10);i.push({x:_,z:v,w:2.5,d:2.5,top:b+S+.35}),r.push([_,b+S/2-3,v,5,S+6,5,11950915],[_,b+S,v,6,.65,6,4467269]),a.push([_,b+S+2,v,4,4,4,5321809]);for(let T=0;T<3;T++)for(let R of[-1,1])o.push([_+R*1.22,b+S-1.5-T*2,v+2.52,.68,1.1,.09,16763749])}let f=ie(J,-55,Ui(-55,-105),-105);k(f,new Mi(2.3,4,16,18),15520940,0,6,0),k(f,Tt,10371138,0,16,0,3.7,5,3.7);let p=ie(f,0,12,3.5);for(let m=0;m<4;m++){let d=ie(p);d.rotation.z=m*pe/2,Ae(d,4667202,0,5,0,.27,10,.3),Ae(d,16768430,1,6,0,1.8,7,.1);for(let y=3;y<10;y++)Ae(d,8538417,1,y,.1,2,.11,.1)}let g=ie(J,84,Ui(84,143)+9,143);for(let m=0;m<7;m++)et(g,0,0,0,8+m*.2,16759651).rotation.y=m*.46;for(let m of[-1,1])for(let d=0;d<5;d++){let y=m*(13+d*4),_=60-d*9;r.push([y,_/2,-242,4,_,9,2699848]),a.push([y,_+5,-242,3,12,4,14460774])}let x=ie(J,0,56,-246);k(x,xe,1445671,0,0,0,19,19,3,!0);for(let m=0;m<5;m++)et(x,0,0,0,19+m*.8,16759656).rotation.x=.06*m;for(let m=0;m<70;m++){let d=m*sn/70;Ae(x,16766360,25*N(d),25*oe(d),0,.14,m%5?2:7,.2,!0).rotation.z=-d}return Re(J,new Mi(.13,1,2,7),u,!1),Re(J,xt,n,!1),Re(J,xt,s,!1),Sr(Re(J,zt,r),1,1.5,2,.065),Re(J,Tt,a),Re(J,De,l),Re(J,xt,c,!1),Re(J,zt,o,!1,new Ut),m=>{p.rotation.z=m*.47,g.rotation.y=m*.34,x.rotation.z=m*.06}}function l1(){let i=[],e=a1(i),t=wn(),n=wn(!0),s=se(),r=ae=>{let[he,Fe]=gr[ae];return se(he,Ui(he,Fe),Fe)},o=r(5);n.position.copy(o),n.rotation.y=pe;let a=Q.rescues??=[],l=new Set(Q.caught||[]),c=!1,h=0,u=null,f=!1,p=l.size;L.copy(r(0)),Ct=-.065,K("#chapter").textContent="The drowned coast";let g=new Qr([[-10,15,-13],[-68,37,-96],[-153,68,-184],[0,75,-224],[92,58,-80],[164,45,32],[70,51,141],[-125,36,48]].map(ae=>se(...ae)),!0),x=vc(J,So[4].colors,!0);x.scale.setScalar(3.2);let m=!1,d=0,y=!1;function _(){lt||f||m||L.distanceTo(x.position)>46||(m=!0,c=!1,y=!1,s.set(0,0,0),Ye(26),Ke("Space to jump off and fly"))}let v=bn(x,"Ride the sky ray",_,2.9,52),b=[-1,1].map(ae=>{let he=ie(t,0,1.48,0);for(let Fe=0;Fe<16;Fe++){let Le=Fe/15,$=k(he,xe,Fe%3?16771770:8452095,ae*(.32+Le*3.1),.8*N(Le*2.55),.5+.3*Le,.163,.105,1.36-.74*Le,!0);$.rotation.y=ae*(.08+.56*Le)}return he}),S=[["Neri","The wind tore my letters out of my hands. Will you catch them?","One envelope has your name on it. Ivo paid for two tickets."],["Sol","The fire took our roofs. I can still hear the swifts under the tiles.","Three small hearts beat inside your coat. Ivo opened the cages before the fire."],["Ona","I planted a tree for each of my daughters. Follow the blooms to find them.","They\u2019re taller than I am now. Tell Ivo I kept his scarf."],["Tavi","My constellations drifted out to sea. Bring me the brightest three.","I watched your brother turn the ferry around. He was looking for you."]],T=S.map(([ae,he,Fe],Le)=>{let $=r(Le+1),ce=wn();ce.position.copy($);let Ce=ie(J,$.x,$.y+4,$.z);k(Ce,xe,16762726,0,0,0,.64,1,.64,!0),et(Ce,0,0,0,1.55,16766327);let He=Array.from({length:3},(Me,St)=>{let F=ie();F.name="voice";let ct=[16772012,10354175,16746685,16768084][Le];k(F,xe,ct,0,0,0,.43,.43,.43,!0);for(let Ge of[-1,1])k(F,xe,ct,Ge*.72,0,0,.87,.09,.37,!0);return F}),fe=bn(ce,"Hear "+ae,()=>{lt||L.distanceTo($)>17||(y=!1,u=Le,p=0,l.clear(),Q.caught=[],Q.focus=Le,It(),Gt(ae,he,$.clone().add(se(0,1.7,0)),5,4))},3,24);return{origin:$,host:ce,lamp:Ce,motes:He,mark:fe,name:ae,finish:Fe}});Number.isInteger(Q.focus)&&!a.includes(Q.focus)&&(u=Q.focus);let R=bn(n,"Talk to Ivo",()=>{lt||L.distanceTo(o)>18||(f=!0,Gt("Ivo",a.length===4?"Every light is back. We can leave the gate open for whoever comes next.":"I stayed so the others could cross. Will you stay with me, or take me home?",o.clone().add(se(0,1.5,0)),5,4))},3,26);function w(ae){f&&(f=!1,Q.fate=ae,It(),Gt("The last ferry",Q.passages?.length===3?ae==="stay"?Q.passages.includes(0)?"Ada, Sol and Kit marked a new route between the lamps. Ivo and I take the first watch.":"All three travelers sailed. Ivo and I keep the lamps burning in the empty harbor.":Q.passages.includes(1)?"Our friends kept two seats on the ferry. Ivo falls asleep before the shore disappears.":"Three households wave us off. For once Ivo lets the islanders tend the lighthouse.":ae==="stay"?"We light two lanterns on the pier. In the dark, a third answers.":a.length===4?"The ferry is full of familiar voices. For the first time in years, my brother sleeps.":"Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",n.position.clone(),7,10))}let M=it("Keep the lighthouse",()=>w("stay")),E=it("Sail together",()=>w("sail")),C=it("Keep exploring",()=>f=!1),D=o;function U(){y=u!==null,!m&&B()}function B(){let ae=D.clone().sub(L);Ve=Math.atan2(-ae.x,-ae.z),Ct=vt(Math.atan2(ae.y,Math.hypot(ae.x,ae.z))-.065,-.7,.55)}let z=it("Face call",U);ps=ae=>{ae==="KeyF"&&U()};function q(){m&&(m=!1,L.y+=3,s.set(0,0,0)),c=!c,s.y=c?9:-5,Ye(c?24:12)}Fn=()=>"<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>"+S.map(([ae,,he],Fe)=>"<h3>"+gr[Fe+1][4]+"</h3><p>"+ae+". "+(a.includes(Fe)?he:"Listen for a call near the lantern.")+"</p>").join("")+(Q.fate?"<p>"+(Q.fate==="stay"?"You keep the lighthouse with Ivo.":"Ivo sails with you.")+"</p>":"");let O=Array.from({length:36},()=>k(J,xt,16768929,0,0,0,.08,.08,.08,!0)),W=se(),te=d1(),le=S1(r);Xn=ae=>{let he=gt;if(e(he),te(ae,m||f)){le(ae,!0),z.hidden=!0,v.enabled=!1,R.enabled=!1,M.hidden=C.hidden=E.hidden=!0;for(let ye of T)ye.mark.enabled=!1;c=!1,y=!1,s.set(0,0,0),t.position.copy(L).add(se(0,0,-2).applyAxisAngle(se(0,1,0),Ve)),t.rotation.set(0,Ve,0),t.tick(he,!1);for(let ye of[...b,...O])ye.visible=!1;return}for(let ye of b)ye.visible=!0;(m||d>0||L.lengthSq()>245)&&(d=(d+ae/82)%1),x.position.copy(g.getPointAt(d));let Fe=g.getTangentAt(d);x.rotation.y=Math.atan2(-Fe.x,-Fe.z),x.flap(he*.55,!1,.2),x.rotation.z=.08*N(he*.7),v.enabled=!m&&!f&&L.distanceTo(x.position)<46,y&&u!==null&&!En&&$e(ki)+$e(Oi)<.005?B():(En||$e(ki)+$e(Oi)>.005)&&(y=!1),m&&(Ve=x.rotation.y,Ct=-.24);let Le=m?se():ji(),$=Le.lengthSq()>.01,ce=nn.ShiftLeft||nn.ShiftRight;f&&$&&(f=!1);let Ce=(ye,de)=>dt(.08,Ui(ye,de)),He=c?ce?41:23:Ce(L.x,L.z)<.2?16:ce?12:7;W.set(-N(Ve),0,-oe(Ve));let fe=c?Le.dot(W)*N(Ct+.065)*He:0;s.x=pn(s.x,Le.x*He,1-jt(-ae*8)),s.z=pn(s.z,Le.z*He,1-jt(-ae*8)),s.y=c?pn(s.y,fe,1-jt(-ae*3)):dt(-36,s.y-ae*32),L.addScaledVector(s,ae),L.x=vt(L.x,-277,277),L.z=vt(L.z,-277,277);let Me=Ce(L.x,L.z);if(!m)for(let ye of i){let de=L.x-ye.x,be=L.z-ye.z,Pe=ye.w+.35-$e(de),Ze=ye.d+.35-$e(be);Pe<=0||Ze<=0||L.y+2<(ye.low??-1/0)||(L.y-s.y*ae>=ye.top-1.1?Me=dt(Me,ye.top):Pe<Ze?(L.x+=Math.sign(de||1)*Pe,s.x=0):(L.z+=Math.sign(be||1)*Ze,s.z=0))}if(L.y<Me+(c?2.2:0)&&(L.y=Me+(c?2.2:0),s.y=dt(s.y,0)),L.y=ln(L.y,126),m&&(L.copy(x.position),L.y+=1.32,s.set(0,0,0),t.rotation.y=Ve),t.position.copy(L),t.tick(he,$&&!c),$){let ye=Math.atan2(-Le.x,-Le.z)-t.rotation.y;t.rotation.y+=Math.atan2(N(ye),oe(ye))*(1-jt(-ae*12))}t.rotation.x=pn(t.rotation.x,c&&$?-.62:0,1-jt(-ae*7)),t.rotation.z=pn(t.rotation.z,c?.35*(Le.z*N(Ve)-Le.x*oe(Ve)):0,1-jt(-ae*6)),h=pn(h,c?1:.001,1-jt(-ae*8)),b.forEach((ye,de)=>{ye.scale.setScalar(h),ye.rotation.z=(de?1:-1)*N(he*5)*.28}),O.forEach((ye,de)=>{let be=de<2?L:O[de-2].position;de<2?ye.position.copy(t.localToWorld(se((de?1:-1)*h*3.1,1.5,.6))):ye.position.lerp(be,1-jt(-ae*22)),ye.visible=$&&(c||Me<.2),ye.scale.setScalar((1-de/36)*.16)}),Qt.target.position.copy(L),Qt.target.updateMatrixWorld(),Qt.position.copy(L).add(se(45,38,-65)),qt.material.uniforms.night.value=.18+.13*N(he*.017),Q.fate==="stay"?(qt.material.uniforms.night.value=.72,Qt.intensity=1.6):Qt.intensity=3.15,Q.fate==="sail"?(n.position.lerp(L.clone().add(se(2,0,1)),1-jt(-ae*3)),n.rotation.y=t.rotation.y):n.position.copy(o),n.tick(he,Q.fate==="sail"&&$),n.wave(he,Q.fate!=="sail"),R.enabled=!le.active&&!m&&!f&&L.distanceTo(o)<18;let St=R.enabled?R:null,F=1/0;D=o;for(let[ye,de]of T.entries()){let be=L.distanceTo(de.origin),Pe=a.includes(ye),Ze=!le.active&&u===ye;de.host.tick(he,!1),de.host.wave(he,!Pe),de.host.rotation.y=Math.atan2(de.origin.x-L.x,de.origin.z-L.z),de.lamp.rotation.y=he,de.lamp.position.y=de.origin.y+4+.35*N(he*2),de.lamp.visible=!Pe,de.mark.enabled=!le.active&&!m&&!Pe&&!Ze&&be<17,de.mark.enabled&&(St=de.mark),!Pe&&u===null&&be<F&&(D=de.origin,F=be),de.motes.forEach((ut,rt)=>{if(ut.visible=Ze&&!l.has(rt),!ut.visible)return;let I=rt*2.1+he*[.17,.38,.13,.24][ye],A=[21,31,17,46][ye]+rt*3;ut.position.copy(de.origin).add(se(A*oe(I),[6,13,3,22][ye]+rt*2+N(I*3)*2,A*N(I))),ut.rotation.y=-I,ut.rotation.z=N(he*7)*.26,!m&&L.distanceTo(ut.position)<6&&(y=!1,ut.visible=!1,l.add(rt),p=l.size,Q.caught=[...l],It(),Ye(21+p*4),p===3?(a.push(ye),u=null,delete Q.focus,delete Q.caught,It(),Gt(de.name,de.finish,de.origin,5,7)):Ke(p+" of 3 voices"))})}if(u!==null){let ye=T[u];D=ye.motes.find(de=>de.visible)?.position||ye.origin}u===null&&L.distanceTo(o)<45&&(D=o);let ct=gr.find(([ye,de,be])=>Math.hypot(ye-L.x,de-L.z)<be);Yt(ct?.[4]||"The open sea"),Ft(m?"Jump off above any island. Your wings open automatically.":f?"What do we do now?":St?St.el.textContent:u!==null?"Fly through the lights for "+T[u].name+".  "+p+" of 3":Q.fate?"Explore the coast.":a.length===4?"Return to Ivo beneath the eclipse.":"Find Ivo beneath the eclipse or follow a call."),$t(f?"":ei(D)+"    "+a.length+" of 4 stories"),M.hidden=E.hidden=C.hidden=!f,z.hidden=f||m||le.active,le.active&&(y=!1,$t("")),zn(m?"Jump off":f?"":St?St.el.textContent:c?"Fold wings":"Spread wings",St?St.fn:q),le(ae,f||m);let Ge=(m?19:c?10:6)*Mr;Se.position.copy(L).addScaledVector(W,-Ge*oe(Ct)),Se.position.y+=2.3-Ge*N(Ct),Se.position.y=dt(Se.position.y,Ce(Se.position.x,Se.position.z)+1.12),Se.lookAt(L.clone().add(se(0,1.5,0)))}}function ks(i,e){let t=Fn;Fn=()=>"<h3>"+i+"</h3><p>"+e()+"</p>"+(t?.()||"")}function xr(i,e,t,n,s){let r=new nr(e,n,7,120),o=k(i,r,s,0,t,0);return o.rotation.x=pe/2,o}function c1(i){let s=[[0,"Read the timetable","An extra stop is pencilled in. \u2018Mara, age eight. Wait by the pump in Rain garden.\u2019"],[1,"Prime the pump","Water rushes under the table. Across the glass, a wheel starts turning in Glass winter."],[2,"Turn the heater on","A mitten thaws on the rail. The name inside it is mine. Find the engine in Ember city."],[3,"Start the engine","Grandfather drove this train every winter. I used to think the noise was thunder. Go back to the observatory."],[0,"Ring the station bell","He steps off with a paper bag. \u2018Plums,\u2019 he says. \u2018You always ate the red ones first.\u2019"]],r=Q.rail||0,o=ie(),a=[],l=[],c=[],h=[];for(let M=0;M<220;M++){let E=M*sn/220;l.push([11*N(E),.07,11*oe(E),.21,.12,1.53,5319736,0,E])}Re(o,zt,l,!1);for(let M of[10.57,11.43])a.push(xr(o,M,.18,.065,14393939));let u=Rt(5,M=>{let E=ie(o),C=ie(E,0,.51,11);Ae(C,5319736,0,.13,0,2.57,.29,1.3);for(let D of[-1,1])for(let U of[-.83,.83])k(C,De,2105399,U,-.015,.51*D,.29,.11,.29).rotation.x=pe/2,k(C,De,14393939,U,-.015,.58*D,.16,.05,.16).rotation.x=pe/2;if(M===0)k(C,De,1466724,.22,.8,0,.5,1.9,.5).rotation.z=pe/2,k(C,De,2105399,.82,1.42,0,.17,.8,.17),k(C,De,14393939,.82,1.84,0,.24,.12,.24),Ae(C,9516586,-.78,1,0,.92,1.48,1.19),k(C,xe,16772250,1.21,.84,0,.18,.18,.18,!0);else{Ae(C,1264211,0,.92,0,2.38,1.4,1.18);for(let D of[-1,1])for(let U of[-.81,-.27,.27,.81])Ae(C,16766085,U,1.12,D*.6,.39,.56,.04,!0)}return Ae(C,14393939,M?0:-.78,1.76,0,M?2.54:1.22,.13,1.38),E}),f=Rt(14,()=>k(o,xe,new Ut({color:16772305,transparent:!0,depthWrite:!1}))),p=wn(!0);i[0].add(p),p.position.set(-1.55,0,1.4),p.rotation.y=pe;let g=ie(p,.49,.69,-.25);Ae(g,14064981,0,0,0,.38,.47,.28);for(let M=0;M<5;M++)k(g,xe,M%2?9578308:11807533,.119*N(M*2.4),.24+.027*M,.07*oe(M*2.4),.085);k(p,xe,12760484,0,1.76,-.208,.198,.17,.126);for(let M of[-1,1]){let E=k(p,new nr(.088,.012,5,16),12098912,M*.11,1.97,-.267);E.rotation.y=-M*.24}for(let M=0;M<24;M++){let E=M*sn/24,C=15.6*N(E),D=15.6*oe(E);for(let U=0;U<3;U++){c.push([C,2.2+4*U,D,.41,4.1,.41,2105399,0,E],[C,4.1+4*U,D,.74,.21,.74,14393939,0,E]);for(let B=0;B<9;B++){let z=(M+B/9)*sn/24;c.push([15.6*N(z),3.68+4*U+1.41*N(pe*B/9),15.6*oe(z),.54,.27,.39,5319736,0,z,Math.atan(-oe(pe*B/9))])}}h.push([C,6.9,D,.27,1.6,.27,16763506])}Re(i[0],zt,c),Re(i[0],De,h,!1,new Ut);let x=ie(i[0],0,7.3,-12.6);for(let M=0;M<4;M++)et(x,0,0,-M*.11,3.72+M*.15,15185525);let m=[];for(let M=0;M<60;M++){let E=sn*M/60;m.push([3.42*N(E),3.42*oe(E),0,.07,M%5?.18:.55,.08,16767622,0,0,-E])}Re(x,zt,m,!1,new Ut);let d=ie(x);Ae(d,14393939,0,1.4,.1,.12,3.8,.12);for(let[M,E]of i.entries()){let C=[],D=[];for(let U=0;U<120;U++){let B=U*sn/120;C.push([7.6*N(B),0,7.6*oe(B),.38,.055,4.55,[5782083,8609857,6656677,6438206,5325683][M],0,B]),D.push([9.55*N(B),.06,9.55*oe(B),.06,.06,.06,14393939])}Re(E,zt,C,!1),Re(E,xe,D,!1);for(let U of[5.28,9.91,12.34])xr(E,U,.06,.05,14393939)}let y=[1,2,3,4].map(M=>{let E=new _n,C=[];for(let U=0;U<1350;U++)C.push(ve(-16,16),ve(0,15),ve(-16,16));E.setAttribute("position",new Kt(C,3));let D=new js(E,new Es({color:[0,8711423,16777215,16750899,11522559][M],size:[0,.038,.082,.06,.04][M]}));return D.material.transparent=!0,cu(D.material),i[M].add(D),E.attributes.position}),_=i.map((M,E)=>{let C=ie(M,-4.25,0,.25);if(k(C,De,2105399,0,.61,0,.61,1.22,.61),xr(C,.61,1.2,.066,14393939),E===0){Ae(C,5319736,0,1.72,0,1.48,.98,.16);for(let D=0;D<5;D++)Ae(C,16767645,-.09,1.39+D*.16,.1,.84+.31*N(D*7),.048,.032,!0)}else E===1?(k(C,De,2646101,0,1.65,0,.24,1,.24),Ae(C,14393939,.24,2.16,0,.98,.08,.16).rotation.z=.22):E===2?k(C,Tt,11723258,0,2,0,.59,1.88,.59):k(C,xe,14393939,0,1.72,0,.4);return bn(C,"",()=>{if(lt||!s[r]||s[r][0]!==E)return;let[,D,U]=s[r++];Q.rail=r,It(),p.visible=r===5,Gt(D,U,r===5?p.position.clone().add(se(0,1,0)):C.position.clone().add(se(0,1,0)),6,2.4)},1.17,18)}),v=ie(i[2],0,4,-9);for(let M=0;M<14;M++)Ae(v,14393939,0,0,0,.13,6.3,.3).rotation.z=M*pe/14;et(v,0,0,0,3.18,7794687);let b=pe/2,S=!1,T=0,R=it("Ride the train",()=>{Ye(19,1.5),Ye(26,1.6),S=!S,S?(Ct=-.22,Ve=b-.257,Ke("Drag to look around. Walk to leave the train.")):(L.set(0,2.65,6.2),Ve=Ct=0)}),w=it("Face portals",()=>{L.set(0,2.65,6.2),Ve=Ct=0});return ks("The plum train",()=>r===5?"Grandfather made it home with the plums. I can still ride his train.":s[r][1]+" in "+["the observatory","Rain garden","Glass winter","Ember city"][s[r][0]]+". Look left of the portals."),(M,E,C)=>{(C||E!==T||ji().lengthSq()>.001)&&(S=!1),T=E,R.hidden=r<4||!!C;let D=S?"Leave train":"Ride the train";if(R.textContent!==D&&(R.textContent=D),w.hidden=S||!!C||L.distanceTo(se(0,2.65,6.2))<2&&$e(Ve)<.7,d.rotation.z=-gt*.23,p.visible=r===5,p.tick(gt,!1),p.wave(gt,!0),r>=2&&(v.rotation.z+=M*.63),v.position.y=r>=3?7:4,_.forEach((U,B)=>{U.enabled=!C&&B===E&&s[r]?.[0]===B,U.enabled&&U.el.textContent!==s[r][1]&&(U.el.textContent=s[r][1])}),E){let U=y[E-1];for(let B=0;B<U.count;B++)U.setY(B,(U.getY(B)+15+M*[0,-6,-1.4,1.16,.4][E])%15);U.needsUpdate=!0}return r>=4&&(b+=M*.38),S&&(L.set(11*N(b-.257),3.24,11*oe(b-.257)),Ve+=M*.38),u.forEach((U,B)=>U.rotation.y=b-B*.257),f.forEach((U,B)=>{U.visible=r>=4;let z=(gt*.64+B/14)%1,q=b+.073-z*.42;U.position.set(11*N(q),2.38+z*3.78,11*oe(q)),U.scale.setScalar(.17+.68*z),U.material.opacity=.45*(1-z)}),S}}function wd(i,e){let t=ie(i);for(let r of[-1,1])k(t,xe,6371884,r*.49,.24,0,.34,.38,2.13),Ae(t,14587981,r*.68,.46,0,.08,.09,3.05);Ae(t,10315829,0,.28,0,1.28,.18,3.29),k(t,De,4666170,0,2.04,0,.056,4,.056);let n=new ri(1,1,8,10),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+.5,a=s.getY(r)+.5;s.setXYZ(r,(o-.5)*(2.64-1.96*a),.86+2.83*a,.06-.62*N(o*pe)*N(a*pe))}return n.computeVertexNormals(),k(t,n,new jn({side:Un,color:e})),Ae(t,16734519,.38,3.97,0,.82,.18,.03),k(t,xe,16768634,0,.72,-1.42,.13,.21,.13,!0),t}function h1(i,e){let t=ie(J,5,2.8,20),n=8,s=21,r=i(n,s),o=6500137;for(let x of[-1,1]){let m=xr(t,3.1,0,.145,o);m.rotation.set(0,pe/2,0),m.position.x=x*.78,Ae(J,o,5+x*1.04,1,20,.29,5,.32)}for(let x=0;x<20;x++){let m=ie(t);m.rotation.x=sn*x/20,Ae(m,12416315,0,3.12,0,1.93,.17,.82),Ae(m,o,0,1.57,0,.18,3.21,.16)}k(t,De,9328194,0,0,0,.24,3.25,.24).rotation.z=pe/2;let a=ie(J,n+2,r,s);for(let x=0;x<16;x++)Ae(a,x%2?9789509:7620146,0,.3*x-1,0,4.5,.28,3);for(let x of[-1,1]){Ae(a,2639185,x*1.29,4,0,3.14,.2,4.13).rotation.z=-x*.48;for(let m=0;m<3;m++)Ae(a,16764533,x*1.25,.94+m*.45,1.53,.92,.34,.09,!0)}Ae(a,o,0,1,1.6,1,2.36,.14);let l=wn(!0);l.position.set(7.1,i(7.1,24),24);let c=Rt(5,x=>wd(J,[15757622,16308369,2602939,16613722,3303566][x])),h=1,u=bn(l,"Meet Nara",()=>{Q.sluice||(Q.sluice="asked",It()),Gt("Nara, the miller","I counted five roofs under the flood. My children sleep in one of them. Where should I cut the spillway? Look in the Dune sea.",l.position.clone(),6,3)},2.7,20),f=[-1,1].map((x,m)=>{let d=ie(J,5+x*4,i(5+x*4,19),19);return Ae(d,o,0,1,0,.16,2,.16),Ae(d,16037465,x*.4,1.77,0,.87,.49,.1,!0),bn(d,m?"Flood the fields":"Flood the square",()=>{h||Q.sluice!=="asked"||(Q.sluice=m?"fields":"square",It(),Gt("The first cut",m?"She breaks the bank with a spade. The city keeps its school. Her family loses its harvest. Move time to the Inland sea.":"She puts the spade in my hands. At dawn we turn the market into a harbour. Move time to the Inland sea.",d.position.clone(),5,3))},2.6,29)}),p=0,g=bn(c[0],"Read the sail",()=>{Q.sail=!0,It(),Gt("Five roofs",Q.sluice==="square"?"The children drew windows on their sails. Five boats head for the floating market.":"The teacher sewed five names into the sail. Every child made it to school.",c[0].position.clone(),5,4)},4.55,70);return ks("Five roofs",()=>Q.sail?"I found the five names on the sail.":Q.sluice?Q.sluice==="asked"?"Go to the Dune sea. Select which bank to cut by the wheel.":"Look for the orange sail in the Inland sea. You flooded the "+Q.sluice+".":"Look for the miller on the right as you leave the hill in the Sun dynasty."),(x,m)=>{h=Math.round(m);let d=["fields","square"].includes(Q.sluice);u.enabled=l.visible=h===1&&!d,l.tick(gt,!1),l.wave(gt,!0),l.rotation.y=Math.atan2(l.position.x-L.x,l.position.z-L.z),f.forEach(y=>y.enabled=y.obj.visible=h===0&&Q.sluice==="asked"),t.rotation.x+=x*(d?1.85:.24)*Dt(.35,1,m),a.visible=h===1,p+=x*.18,c.forEach((y,_)=>{y.visible=d&&h===3;let v=p+_*1.25;y.position.set((Q.sluice==="square"?0:11)+9*N(v),e.position.y+.13*N(2*v),5+11*oe(v)),y.rotation.y=v-pe/2,y.rotation.z=.067*N(v*4)}),g.enabled=c[0].visible&&!Q.sail}}function u1(i,e,t){let s=ie();k(s,De,15259327,0,0,0,.62,3.12,.62).rotation.z=pe/2;for(let g of[-1,1]){k(s,xe,2371147,g*1.48,0,0,.64,.61,.61);for(let x=0;x<6;x++)Ae(s,2642313,0,.07,g*(.97+x*.5),2.6,.14,.46);Ae(s,10870015,0,.19,g*2.12,.08,.09,3.1,!0)}let r=k(s,xe,16744002,0,.73,0,.2,.2,.2,!0),o=new $r(new _n().setFromPoints([se(),se()]),new $s({color:16759649}));o.frustumCulled=!1,J.add(o);let a=i.map((g,x)=>{let m=ie(g),d=e[x][3];m.position.set(0,d,0);let y=[],_=[];for(let S=0;S<26;S++){let T=S*2.4,R=3.6+2.72*N(S*2.6)**2,w=R*oe(T),M=R*N(T);if(M>1&&$e(w)<2||M<0&&$e(w)<2)continue;let E=1.16+.8*N(S*7);y.push([w,E*.5-1,M,1.41,E+2,1.19,11709610,0,-T],[w,E,M,1.52,.19,1.37,2371147,0,-T]),_.push([w,E-.35,M,1.44,.12,1.22,9497343,0,-T])}g1(m,y),Sr(Re(m,zt,y),2,1,1,.045),Re(m,zt,_,!1,new Ut);let v=ie(m,3,.2,-2);k(v,De,2371147,0,1.62,0,.1,5,.1);let b=ie(v,0,4,0);return k(b,new Gi(1.42,20,10,0,sn,1.9,1.24),new jn({color:15789793,side:Un})).rotation.x=-.84,k(b,xe,16746339,0,.5,-.54,.15,.15,.15,!0),b}),l=0,c=!1,h=Q.pilot||0,u=0,f=it("Hail the shuttle",()=>{if(!(c||lt)){if(!h){h=Q.pilot=1,It(),Gt("Pilot Aru","My daughter is on Jade. If I try to land, the cabin splits. Catch my line as I pass overhead.",s.position.clone(),5,2);return}if(h===1){if(s.position.distanceTo(L)>13)return Ke("Wait until the shuttle is within 13 metres.");h=Q.pilot=2,It(),Ke("Line caught. Fall to Jade.")}else{if(h===2&&l!==2)return t(2);if(h===3&&l!==0)return t(0);h===2&&l===2?(h=Q.pilot=3,It(),Gt("Aru","She knows that scratch on the hull. She put it there with her first bicycle. Take us home.",s.position.clone(),5,2)):h===3&&l===0&&(h=Q.pilot=4,It(),Gt("Landing lights","Every apartment goes dark. A moment later, a little row of bicycle lamps flickers along the runway.",i[0].position.clone().add(se(0,14,0)),6,3))}}}),p=Rt(16,g=>k(i[0],xe,16765812,g%2?1:-1,12.12,3-Math.floor(g/2)*.68,.075,.075,.075,!0));return ks("Aru\u2019s last run",()=>["Hail the passing shuttle.","Stand near the north colony. Catch the shuttle within 13 metres.","Take the shuttle to Jade. Open the airlock.","Return to Home and release the tow.","Two bicycles lean against the old hangar."][h]),(g,x,m)=>{l=x,c=!!m,a.forEach((v,b)=>v.rotation.y=gt*.69+b),u+=g*.52;let d=i[l].position,y=e[l][3]+4;if(h<2)s.position.copy(d).add(se(y*N(u),y*oe(u),-2.3)),s.rotation.z=-u;else if(h<4){let v=L.clone().add(se(3,1.2,-6).applyQuaternion(Se.quaternion));s.position.lerp(v,1-jt(-g*4)),s.quaternion.slerp(Se.quaternion,1-jt(-g*3))}else s.position.set(0,.81,23.6),s.rotation.set(0,0,0);if(o.visible=h===2||h===3,o.visible){let v=L.clone().add(se(.37,-.42,-.72).applyQuaternion(Se.quaternion)),b=o.geometry.attributes.position;b.setXYZ(0,v.x,v.y,v.z),b.setXYZ(1,s.position.x,s.position.y,s.position.z),b.needsUpdate=!0}r.visible=N(gt*8)>0,p.forEach((v,b)=>v.visible=h===4&&N(b*.6-gt*3)>-.6),f.hidden=c||h===4;let _=["Hail the shuttle","Catch line   "+Math.round(s.position.distanceTo(L))+" m",l===2?"Open airlock":"Tow to Jade",l===0?"Release tow":"Return home"][h];_&&f.textContent!==_&&(f.textContent=_)}}function f1(i){let e=(d,y)=>se(d,i(d,y),y),t=e(-39,-46),n=e(-6,-5),s=br(1),r=br(1);s.scale.multiplyScalar(.52),r.position.copy(t);let o=ie(J,...t.toArray()),a=[],l=[],c=[];for(let d=0;d<70;d++){let y=pe*(d%14)/13,_=Math.floor(d/14);a.push([3*oe(y),3.4*N(y)-.4,-_,1.03,.89,.87,4866377,y,_,.1]),d%14>1&&d%14<12&&l.push([3.1*oe(y),3.72*N(y),-_,.94,.68,.84,6918219,y,_])}for(let d=0;d<180;d++){let y=d*2.4,_=3.6+2*N(d*3.87),v=_*oe(y),b=_*N(y)+2;c.push([v,i(t.x+v,t.z+b)-t.y+.19,b,.19,.12,.19,d%2?16742450:16769948])}Re(o,xt,a),Re(o,xe,l),Re(o,xe,c,!1,new Ut);let h=Us(85,16766845,.08);h.position.copy(t),h.scale.setScalar(.085);let u=Rt(50,d=>{let y=d/50,_=pn(n.x,t.x,y)+N(y*sn)*5,v=pn(n.z,t.z,y);return k(J,xe,9764844,_,i(_,v)+.35,v,.081,.092,.18,!0)}),f=Q.cub||0,p=0;s.position.copy(f===2?t:f===1?L:n);let g=bn(s,"Call the cub",()=>{if(!(lt||f!==0)){if(f===0&&p!==1){Ke("The cub shies away. Inhabit a fox and call again.");return}f=Q.cub=1,It(),Ye(32,1),Ye(39,1),Gt("A borrowed voice","My sister taught this cub our breakfast whistle. He answers twice. Lead him along the green tracks as a fox.",s.position.clone(),6,2)}},1.66,21);g.el.classList.add("bell");let x=it("Face den",()=>{if(!f){Ve=Math.atan2(L.x-s.position.x,L.z-s.position.z),Ct=-.19,g.fn();return}Ve=Math.atan2(L.x-t.x,L.z-t.z),Ct=-.18}),m=bn(r,"Untie the ribbon",()=>{f!==1||lt||s.position.distanceTo(t)>8||(f=Q.cub=2,It(),Gt("The lining","Inside the ribbon is a hand drawn map of every house we ever lived in. The last house has four paws.",t.clone(),6,3))},2.4,17);return m.el.classList.add("bell"),ks("Breakfast whistle",()=>["A cub waits west of Ribbon grass. Call it as a fox.","Stay in fox form to lead the cub. Follow the green tracks to the den and check the mother\u2019s ribbon.","Two foxes sleep at the den. My sister marked this place as home."][f]),(d,y,_)=>{p=y;let v=gt;g.enabled=!_&&f===0,x.hidden=!!_||f===2||f===0&&(y!==1||L.distanceTo(s.position)>19);let b=f===0?"Whistle":"Face den";x.textContent!==b&&(x.textContent=b),m.enabled=f===1&&!_&&s.position.distanceTo(t)<8,u.forEach((w,M)=>{w.visible=f===1,w.scale.y=.12+.09*N(v*4-M*.72)}),h.rotation.y=v*.22;let S=f===2?t.clone().add(se(1.6*oe(v),0,1.6*N(v))):f===1?L:n,T=s.position.distanceTo(S),R=T>(f===2?.2:1.8)&&(f===2||y===1&&!_);R&&s.position.lerp(S,ln(1,d*13/dt(T,.01))),s.position.y=i(s.position.x,s.position.z),s.rotation.y=Math.atan2(s.position.x-S.x,s.position.z-S.z),r.rotation.y=Math.atan2(t.x-L.x,t.z-L.z),r.tick(v,!1),s.tick(v,R)}}function d1(){let i=se(-8,0,-58),e=ie(J,i.x,0,i.z),t=[],n=[];for(let b=0;b<26;b++){let S=dt(.72,Ui(-8,-58+b)+.18);if(t.push([0,S,b,3.12,.2,.94,b%2?11301700:9789243]),b%3===0)for(let T of[-1,1])n.push([T*1.51,S/2,b,.145,S+2,.145,5256502])}Re(e,zt,t),Re(e,De,n);for(let b of[-1,1])k(e,xe,16759107,b*1.5,2.2,0,.26,.46,.26,!0);let s=wd(J,15621944);s.scale.setScalar(2.15),s.position.set(-4,0,-59);let r=new Qr([[-4,-59],[10,-67],[17,-98],[0,-132],[-25,-162],[-32,-187]].map(([b,S])=>se(b,.32,S))),o=wn(!0),a=!1,l=!1,c=Q.ferry||0,h=0,u=0,f=0,p=r.getPointAt(1),g=wn();g.position.copy(p).add(se(3,.38,-4)),g.rotation.y=pe;let x=ie(J,p.x,0,p.z);for(let b=0;b<14;b++)Ae(x,10049583,3,.54,-b,3.6,.21,.92);for(let b=0;b<5;b++)k(x,De,5714737,4.59,.28,-b*3,.17,3,.17);c===2&&(s.position.copy(p),h=1);let m=ie(J,p.x,0,p.z);k(m,De,9712177,0,1,0,.45,3,.45),k(m,xe,16771979,0,2.8,0,.46,.5,.46,!0);let d=bn(s,"Take the ferry",()=>{a||lt||!d.enabled||(a=!0,u=0,l=!1,c||(Se.position.copy(s.position).add(se(8,6,12)),Se.lookAt(s.position.clone().add(se(0,2,0))),c=Q.ferry=1,It(),Gt("The empty seat","The ferryman\u2019s daughter has been waiting since the tide turned. Take her to the yellow buoy south of the gate.",s.position.clone(),6,5)),Ve=f,Ct=-.32)},8,100),y=Rt(24,()=>k(J,xe,11856356,0,0,0,.1,.03,.12,!0)),_=it("Follow channel",()=>{if(a&&(l=!l,l)){let b=1/0;for(let S=0;S<=100;S++){let T=s.position.distanceTo(r.getPointAt(S/100));T<b&&(b=T,h=S/100)}}});function v(){a=l=!1,L.copy(s.position),L.x+=2.7,L.y=1}return ks("The empty seat",()=>c===2?"The ferryman and his daughter are together. The boat is yours.":"Look for the red sail off the ferry landing. Steer with A and D. Use W to sail and S to reverse. Follow channel can steer for you. Press Space to leave."),(b,S)=>{g.tick(gt,!1),g.wave(gt,c===2||L.distanceTo(p)<30),S&&(a=!1),d.enabled=!S&&!a&&s.position.distanceTo(L)<93,_.hidden=!a;let T=l?"Take helm":"Follow channel";if(_.textContent!==T&&(_.textContent=T),o.position.copy(c===2?p:s.position).add(c===2?se(2,.37,0):se(0,.86,2.12).applyAxisAngle(se(0,1,0),f)),o.tick(gt,!1),o.wave(gt,!a),s.rotation.z=.054*N(gt*1.7),s.position.y=.22+.15*N(gt*1.6),m.position.y=.2*oe(gt*2),y.forEach((M,E)=>{if(M.visible=a&&(l||$e(u)>1),!M.visible)return;let C=(gt*.69+(E>>1)/12)%1;M.position.set((E%2?1:-1)*(1.2+C*2.3),.14,1.5+C*9).applyAxisAngle(se(0,1,0),f),M.position.x+=s.position.x,M.position.z+=s.position.z,M.scale.set(.27*(1-C),.048,.42)}),!a)return!1;let R=ji().applyAxisAngle(se(0,1,0),-Ve);if(R.lengthSq()>.04&&(l=!1),l){let E=r.getPointAt(h).sub(s.position);E.y=0,E.length()<2&&(h=vt(h+b*.085)),E.length()>.01&&(f+=Math.atan2(N(Math.atan2(-E.x,-E.z)-f),oe(Math.atan2(-E.x,-E.z)-f))*(1-jt(-b*5)),s.position.addScaledVector(E,ln(1,b*17/E.length())))}else{f-=R.x*b*1.45,u=pn(u,-R.z*16,1-jt(-b*3));let M=s.position.x-b*u*N(f),E=s.position.z-b*u*oe(f);$e(M)<270&&$e(E)<270&&Ui(M,E)<.2?s.position.set(M,s.position.y,E):u=0}s.rotation.y=f,L.copy(s.position).add(se(0,1,0)),Ve+=Math.atan2(N(f-Ve),oe(f-Ve))*(1-jt(-b*5));let w=se(N(Ve),.54,oe(Ve));return Se.position.copy(L).addScaledVector(w,17),Se.lookAt(L.clone().add(se(0,2,0))),c===1&&L.distanceTo(p)<5&&(c=Q.ferry=2,It(),l=!1,o.position.copy(p).add(se(2,.37,0)),o.rotation.y=0,Gt("The yellow buoy","She pulls a rope from the water. The bell rings far above us. From the gate her father rings back.",p,6,5)),Ft(c===2?"The boat is yours.":"Sail to the yellow buoy."),Yt(l?"Following the channel":"ontouchstart"in document?"Use the stick to steer":"W to sail    A and D to steer"),$t(c===2?"The open sea":ei(p)),zn("Leave ferry",v),!0}}var $h=new Map;function p1(i){if($h.has(i))return $h.get(i);let e=512,t=Bi(3425+i),n=new Float32Array(e*e);for(let o=4;o<=e;o*=2){let a=Float32Array.from({length:o*o},()=>t()-.5),l=(c,h)=>a[h%o*o+c%o];for(let c=0;c<e;c++){let h=c*o/e,u=Math.floor(h),f=Dt(0,1,h-u);for(let p=0;p<e;p++){let g=p*o/e,x=Math.floor(g),m=Dt(0,1,g-x);n[c*e+p]+=pn(pn(l(x,u),l(x+1,u),m),pn(l(x,u+1),l(x+1,u+1),m),f)*.62/Math.pow(o,.32)}}}for(let o=0;o<2700;o++){let a=Math.floor(t(e)),l=Math.floor(t(e)),c=1+Math.floor(t()**4*9),h=t(sn),u=t(.38)-.09;for(let f=-c;f<=c;f++)for(let p=-c;p<=c;p++){let g=((p*oe(h)+f*N(h))**2+((f*oe(h)-p*N(h))*1.65)**2)/(c*c);g<1&&(n[(l+f+e)%e*e+(a+p+e)%e]+=u*lu(1-g))}}let s=new Uint8Array(n.length*4);for(let o=0;o<n.length;o++){let a=o%e,l=Math.floor(o/e),c=n[o];if(i===1){let u=ln((a+32*(Math.floor(l/32)%2))%64,l%32);c=c*.56+(u<1?-.38:u<2?.14:0)}else if(i===2){let u=ln(a%128,l%128);c=c*.16+(u<2?-.56:u<4?.18:0),a%128>7&&a%128<11&&l%128>7&&l%128<11&&(c=-.4)}let h=vt(196+c*144,30,255);s.set([h,h,h,255],4*o)}let r=new Zr(s,e,e);return r.wrapS=r.wrapT=zr,r.magFilter=di,r.minFilter=qi,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,$h.set(i,r),r}function Sr(i,e,t,n,s){let r=i.material;if(typeof window>"u")return;let o=p1(e),a=i.geometry.clone(),l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*t,l.getY(c)*n);i.geometry=a,r.map=r.bumpMap=o,r.bumpScale=s,r.color.multiplyScalar(1.18),r.needsUpdate=!0}function m1(i,e){let t=[],n=[],s=[],r=[];for(let a of[-1,1])for(let l=0;l<8;l++){let c=11-2.7*l,h=a*(8.8+.6*N(l)),u=e(h,c);for(let f=0;f<4;f++)t.push([h,u-.8-f*.21,c+f*.16,2+f*.22,1.65,2.6,14855800]);r.push([h-.8*a,u+1.28,c-1,.07,2.93,.07,5322034],[h+.8*a,u+1.28,c+1,.07,2.93,.07,5322034]);for(let f=0;f<9;f++)s.push([h,u+2.62,c-1.15+f*.28,2.63,.065,.29,f%2?16768426:l%3?11285797:2129280,0,0,.14*a]);for(let f=0;f<5;f++)n.push([h-.9*a,u+.32,c+.39*f-.78,.37,.32,.35,[14043160,13150773,4488244][(l+f)%3]])}Re(i,zt,t),Re(i,zt,s),Re(i,De,r),Re(i,xe,n);let o=Rt(6,a=>{let l=wn(a%2===0);return i.add(l),l.scale.setScalar(.86),l});return a=>o.forEach((l,c)=>{let h=.22*a+c*1.92,u=(c%2?1:-1)*(7.11+.46*N(h*2)),f=2+8.3*N(h);l.position.set(u,dt(e(u,f),-.8),f),l.rotation.y=oe(h)>0?pe:0,l.tick(a+c,!0)})}function g1(i,e){let t=[],n=[],s=[];for(let r=0;r<e.length;r+=2){let[o,,a,,,,,,l]=e[r],c=e[r+1][1];for(let h of[-1,1])for(let u of[-1,1]){let f=.69*h,p=.58*u;s.push([o+f*oe(l)+p*N(l),c*.5-1,a-f*N(l)+p*oe(l),.094,c+2.15,.094,14124345,0,l])}n.push([o,c+.17,a,.84,.13,.72,5596786,0,l]);for(let h=0;h<5;h++)n.push([o,c+.25,a-.22+.11*h,.48,.054,.064,1583163]);t.push([o+.4,c+.43,a-.21,.036,.98,.036,15983302])}Re(i,zt,n),Re(i,zt,s),Re(i,De,t)}function x1(i){let e=Bi(1949),t=[],n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[];for(let g=0;g<31;g++){let x=sn*g/31,m=17.8+e(1.7),d=m*oe(x),y=m*N(x),_=5+e(9);for(let b=0;b<6;b++){let S=x+b*2.4,T=d+oe(S)*1.78,R=y+N(S)*1.78,w=_*.67+e(2);s.push([d+.82*oe(S),w-1.04,y+.82*N(S),.19,3,.19,4601140,0,-S,-.69]),t.push([T,w,R,2.45,1.04,2.37,[2709057,4686673,6918984][b%3],.12,x,.04]);for(let M=0;M<12;M++){let E=M*sn/12,C=M%2?7316545:4417079;for(let D=0;D<6;D++)n.push([T+oe(E)*1.85+.18*N(D),w-D*.47,R+N(E)*1.86,.17,.39,.1,C,.24,S,.31])}}for(let b=0;b<6;b++){let S=e(sn),T=e(3),R=_*(b?.14+e(.65):1);r.push([d+oe(S)*T,R*.49,y+N(S)*T,.32+e(1.44),R,.5+e(1.2),[5737401,8701417,13560815][b%3],.23*oe(S),x,.27*N(S)]),o.push([d+oe(S)*T,.18,y+N(S)*T,2.4,1.06,2.7,14216447])}let v=_*.83;c.push([d,v*.5,y,2.9,v,2.84,g%2?10045237:14654816,0,-x],[d+.52,v+1,y,.37,3.5,.34,6436410]),l.push([d,v+1,y,2.45,2.46,2.45,6040900,0,-x+.785]);for(let b=0;b<v-1;b+=1.37)for(let S of[-.78,0,.78])a.push([d-1.47*oe(x)-S*N(x),b+.8,y-1.47*N(x)+S*oe(x),.07,.81,.37,e()>.31?16762976:4203062,0,-x]);for(let b=0;b<34;b++){let S=e(.14)+.03;h.push([d+e(6)-3,7+N(x*3)*2+e(3),y+e(6)-3,S,S,S,b%2?16308615:9691135])}}Re(i[1],De,s),Re(i[1],xe,t);let u=Re(i[1],xt,n,!1);Re(i[2],new Mi(.08,1,1,5),r),Re(i[2],xe,o),Sr(Re(i[3],zt,c),1,.62,1.77,.075),Re(i[3],new jr(1,1,4),l),Re(i[3],zt,a,!1,new Ut);let f=Re(i[4],xe,h,!1,new Ut),p=[];for(let g of[-1,1]){let x=ie(i[1],g*6,0,-4);k(x,De,1598835,0,.14,0,2.33,.18,2.33),xr(x,2.38,.27,.11,11370584);let m=[],d=[];for(let y=0;y<20;y++){let _=y*2.4,v=.7+e(1.3),b=v*oe(_),S=v*N(_);if(m.push([b,.26,S,.31,.04,.32,4355144]),y%3===0)for(let T=0;T<7;T++)d.push([b+oe(T*.9)*.09,.36,S+N(T*.9)*.09,.055,.13,.08,16756894,.6,-T*.9,.17])}Re(x,De,m),Re(x,xe,d),p.push(xr(x,.62,.25,.012,10811887))}return g=>{u.rotation.y=.012*N(g*1.6),f.rotation.y=g*.066,p.forEach((x,m)=>x.scale.setScalar(.04+3.2*((g*.62+m*.4)%1)))}}var an=null,ca=[["Dewfall",1],["The frozen lock",2],["Kiln mouth",3],["Coal tram",3],["Blue hour",2],["Lantern marsh",1],["The root bridge",1],["Chimney road",3],["Glacier tongue",2],["Quartz fault",2],["The foundry",3],["Floodplain",1],["Star nursery",4],["The last winter",2],["Daybreak",1]],Td=["Observatory","Rain garden","Glass winter","Ember city","Star nursery"],Ed=["Grandfather taught me to blow glass with a straw and a bowl of soapy water.","In winter we pressed the bubbles against the window. Some lasted until breakfast.","The year I turned eight, he put a door in one.","We had to keep the stove lit. The walls were only a breath thick.","A boy tapped on the other side of the ice. I tapped back.","He said their nights grew longer every time we turned down the lamp.","I planted a plum stone beside his house. By supper it was a forest.","Grandfather measured the rings. A minute here cost them a year.","The boy had grown old before I could ask his name.","I begged Grandfather to crack the glass. He asked what they would breathe.","He built a furnace inside the city. They sent back a drawing of the sun.","There was a little empty chair beside it, just my size.","I know where he went now. Someone had to hold the sky up.","I found the straw in his coat. There was still a bubble on the end.","I opened my hand. Inside the bubble, a girl and her grandfather were making a door."];function y1(){return"<h3>The mirror sea</h3><p>"+Object.values(Q.boroughs||{}).reduce((e,t)=>e+t,0)+" of 45 neighborhoods saved. Rescue one to earn a material. Gold increases towing speed. Blue delays the tide beast after a strike. Each bonus stacks five times. Stay for the rest or return through the atlas. Press R to return to the nearest keeper.</p>"+Ed.map((e,t)=>Q.boroughs?.[t]>=2||Q.prisms?.[t]?"<p>"+e+"</p>":"").join("")}function v1(){let i=document.createElement("div");i.id="courseList",i.innerHTML="<h3>Town atlas</h3><p>Visit a town to save more families. Follow the story portal to earn a material.</p>",ca.forEach(([e,t],n)=>{let s=document.createElement("button");s.innerHTML="<span>"+e+"</span><small>"+Td[t]+"   "+(Q.boroughs?.[n]||0)+" of 3</small>",s.onclick=()=>{lt||an||(K("#book").hidden=!0,nu(t,n,null))},i.append(s)}),K("#entries").append(i)}function Ad(i,e,t){Ai();let n=J.children.filter(a=>a.visible&&a!==qt&&!a.isLight);n.forEach(a=>a.visible=!1);let s={fog:J.fog,up:Se.up.clone(),pos:Se.position.clone(),q:Se.quaternion.clone(),yaw:Ve,pitch:Ct,h:K("h1").textContent,ch:K("#chapter").textContent,light:Qt.position.clone(),target:Qt.target.position.clone()};Ve=Ct=0,Se.up.set(0,1,0),J.fog=t;let r=ie();K("h1").textContent=i,K("#chapter").textContent=e,document.body.classList.add("rolling"),K("#rollHUD").hidden=!1,K("#leapGlass").onclick=()=>an?.use(),K("#resizeGlass").onclick=()=>an?.change(),K("#quitGlass").onclick=()=>an?.leave(!1);function o(){document.body.classList.remove("rolling"),K("#rollHUD").hidden=!0,n.forEach(l=>l.visible=!0);let a=new Set([xt,xe,De,Tt,zt,...Object.values(wo)]);r.traverse(l=>{l.geometry&&!a.has(l.geometry)&&l.geometry.dispose(),l.material&&!a.has(l.material)&&l.material.dispose(),l.isInstancedMesh&&l.dispose()}),J.remove(r),J.fog=s.fog,Se.up.copy(s.up),Se.position.copy(s.pos),Se.quaternion.copy(s.q),Qt.position.copy(s.light),Qt.target.position.copy(s.target),Qt.target.updateMatrixWorld(),Ve=s.yaw,Ct=s.pitch,K("h1").textContent=s.h,K("#chapter").textContent=s.ch,an=null,Ti=[0,0],Object.keys(nn).forEach(l=>nn[l]=!1)}return{root:r,close:o}}function Cd(i,e,t,n,s){Ft(i),Yt(e);for(let[r,o]of[["#rollStats",""],["#resizeGlass",t],["#leapGlass",n],["#quitGlass",s]]){let a=K(r);a.textContent!==o&&(a.textContent=o)}}function _1(i,e){let t=e.x-i.x,n=e.z-i.z;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(Math.atan2(t,-n)*4/pe)+8)%8]+" "+Math.round(Math.hypot(t,n))+" m"}function nu(i,e,t){let[n,s]=ca[e];if(i!==s)throw Error("Town mismatch");let r=[0,1205089,3430013,7351865,2167877][s],o=[0,8184495,13104127,16757596,12227839][s],{root:a,close:l}=Ad(n,Td[s],new Ts([0,11390909,11259117,13665383,5786515][s],.012)),c=Bi(620+e),h=wn(),u=se(0,0,7),f=se();a.add(h);let p=(Q.harbors??={})[e]??={};Q.boroughs??={};let g=null,x=!1,m=1,d=null,y=0,_=!!Q.boroughs[e],v=0,b=fe=>ln(5,Object.values(Q.harbors).flatMap(Object.values).filter(Me=>Me===fe).length),S=Ae(a,r,0,-1.29,0,370,1.9,370);S.castShadow=!1;let T=[],R=[],w=[];for(let fe=0;fe<180;fe++){let Me=c(sn),St=60+c(90),F=St*oe(Me),ct=St*N(Me),Ge=6+c(41),ye=3+c(10);T.push([F,Ge*.34-4,ct,ye,Ge,ye,r,0,Me]),R.push([F,Ge*.83-4,ct,ye*.78,Ge*.26,ye*.78,o,0,Me])}for(let fe=0;fe<1100;fe++)w.push([c(136)-68,-.29,c(136)-68,.26+c(1.7),.017,.054,fe%4?o:16768934]);Re(a,De,T,!1),Re(a,Tt,R,!1);let M=Re(a,zt,w,!1,new Ut),E=[se(-25,0,21),se(25,0,21)],C=16764500,D=8048383;E.forEach((fe,Me)=>{let St=Me?D:C;for(let F=0;F<3;F++)et(a,fe.x,.05+F*.12,fe.z,6+F*.43,St).rotation.x=pe/2;for(let F of[-1,1])k(a,De,7162174,fe.x+F*6,2,fe.z,.27,5,.27),k(a,xe,St,fe.x+F*6,5,fe.z,.6,1,.6,!0)});let B=["Pip","Orla","Jun","Ada","Sol","Kit","Bram","Anya","Lu","Mira","Tom","Bea","Finn","Noor","Joe","Maz","Val","Fleur","Ari","Basil","Lin","Ola","Fern","Iris","Jo","Tao","Mel","Ava","Ruth","Elio","Lena","Nik","Suri","Ben","Dil","Wren","Xia","Cal","Etta","Jin","Asha","Sage","Yara","Gus","Oren"].slice(e*3,e*3+3),z=[["Our children need bread. Take the mill to gold.","Blue has the last safe place for my maps.","My family lives on both shores. You decide."],["My brother is frozen in the grain store. The gold furnaces could thaw him.","Keep our winter songs safe in the blue library.","The lake froze over while I was fishing. Is home still there?"],["Gold can turn our last coal into heat for hundreds.","My ledger lists every miner still below. Blue can send help.","We lost the kiln. All I have left is its key."],["The little suns need flour to burn. Gold has enough.","That blue beacon is my mother's handwriting.","We keep finding tiny copies of our own town inside the stars."]],q=Rt(2+O(),fe=>{let Me=(fe%2?1:-1)*(10+Math.floor(fe/2)*7),St=6+Math.floor(fe/2)*7,F=ie(a,Me,0,St),ct=[0,6413777,11262975,16740661,14518783][s];for(let ye=0;ye<3;ye++){let de=et(F,0,.12+ye*.11,0,3.9-ye,ct);de.rotation.x=pe/2}let Ge=k(F,s===2?Tt:xe,s===2?12577535:ct,0,.18,0,1.8,.46,1.8,s!==2);return{a:F,core:Ge,i:fe}});function O(){return Math.floor(e/5)}let W=[null,"Currents pull sideways.","Ice carries your momentum.","Avoid the fire vents.","Gravity wells bend your path."][s],te=Rt(3,fe=>{let Me=ie(a),St=se(fe===0?0:fe===1?-23:23,0,fe===0?-5:-14-c(15));Me.position.copy(St),k(Me,De,7881778,0,-.88,0,6.4,1.56,6.4),k(Me,De,o,0,-.09,0,6.5,.18,6.5);let F=[],ct=[],Ge=[];for(let rt=0;rt<8;rt++){let I=-2.18+rt*.614,A=4.6*N(I),X=-4.6*oe(I),j=1.9+c(4.5);ct.push([A,j/2,X,1.83,j,1.76,rt%2?16772563:12028001,0,-I]),Ge.push([A,j+.87,X,1.8,2,1.8,[9645107,1457232,14842931][fe],0,I]);for(let ue=1;ue<j;ue+=1.34)F.push([A-.91*N(I),ue,X+.91*oe(I),.53,.68,.13,16761945,0,-I])}Re(Me,zt,ct),Re(Me,Tt,Ge),Re(Me,zt,F,!1,new Ut);let ye=[],de=[];for(let rt=0;rt<6;rt++){let I=(rt%2?1:-1)*(1.7+c(1.6)),A=2+c(1.5);de.push([I,.72,A,.13,1.5,.13,6766897]),ye.push([I,1.8,A,.76,i===2?2.1:1.08,.76,[0,3315301,15335423,5781576,10574268][i]])}Re(Me,De,de),Re(Me,i===1?xe:Tt,ye);let be=wn(!0);Me.add(be),be.position.set(0,0,2),be.rotation.y=pe;let Pe=An(Me,0,3.7,2,C),Ze=ie(Me,0,6.1,-2);k(Me,De,7881778,0,3,-2.2,.28,6,.28);for(let rt=0;rt<4;rt++){let I=ie(Ze);I.rotation.z=rt*pe/2,Ae(I,16771258,.22,1.43,0,.58,2.64,.11)}let ut=p[fe]!==void 0;return ut&&Me.position.copy(E[p[fe]]).add(se((fe-1)*14,0,17)),{node:Me,npc:be,lamp:Pe,origin:St,blade:Ze,i:fe,safe:ut,talked:!1}}),le=Ae(a,C,0,0,0,.14,.14,1,!0),ae=ie(a);k(ae,xe,2630459,0,.6,0,1.8,1.5,4);for(let fe of[-1,1])k(ae,xe,16734266,fe*.88,1,-2.89,.22,.17,.19,!0),k(ae,xe,3879767,fe*2,.5,.3,2.1,.24,1);k(ae,Tt,3285313,0,2,.3,.7,2,.9);let he=et(ae,0,.16,0,4.5,16736835);he.rotation.x=pe/2;let Fe=Rt(11,()=>k(a,xt,C,0,.3,0,.14,.18,.42,!0));function Le(){g&&(g=null,Ke("Tow released.")),x=!x,Ye(x?8:28)}function $(){if(g){g=null;return}if(!d||d.node.position.distanceTo(u)>9)return Ke("Go closer to the waving keeper.");x?d.talked?(g=d,Ye(11)):Ke("Shrink and speak to the keeper first."):(d.talked=!0,Ye(26),Ke(B[d.i]+"   "+z[i-1][d.i]))}function ce(fe,Me){l(),_&&!Me&&t&&t()}function Ce(){d&&u.copy(d.node.position).add(se(0,0,5)),f.set(0,0,0),g=null,x=!1}function He(fe){y+=fe,v=dt(0,v-fe);let Me=y,St=ji().applyAxisAngle(se(0,1,0),-Ve);m=pn(m,x?3.6:1,1-jt(-6*fe)),h.scale.setScalar(m),f.lerp(St.multiplyScalar(g?7+b(0):x?17:10),1-jt(-fe*(s===2?2.4:10)));let F="";for(let{a:be,core:Pe,i:Ze}of q){let ut=.5+.5*N(2.36*Me+Ze);be.rotation.y=Me,Pe.scale.y=s===3?.15+3*ut:s===2?1.5:.5+.33*ut;let rt=u.clone().sub(be.position);rt.length()>4.2||(F=W,s===1&&(f.x+=fe*(Ze%2?-1:1)*32),s===2&&f.addScaledVector(rt.normalize(),fe*6),s===3&&ut>.65&&f.addScaledVector(rt.normalize(),fe*67),s===4&&f.addScaledVector(rt.normalize(),-fe*46))}g&&s===4&&(f.x+=fe*22*N(Me)),u.addScaledVector(f,fe),u.x=vt(u.x,-48,48),u.z=vt(u.z,-48,48),h.position.copy(u),h.tick(Me,f.length()>1),f.length()>1&&(h.rotation.y=Math.atan2(-f.x,-f.z)),M.position.x=N(Me*.72),ae.position.set(35*N(Me*.52+e),.23*N(Me*3),8+6*oe(Me*.79)),ae.rotation.y=Math.atan2(-17*oe(Me*.52+e),4.74*N(Me*.79)),ae.visible=!v,d=null;for(let be of te)be.blade.rotation.z+=fe*(be.safe?2:.55),be.npc.tick(Me,!1),be.npc.wave(Me,!be.safe),be.lamp.visible=!be.safe&&!be.talked,be.node.position.y=.09*N(Me*2+be.i),!be.safe&&((!d||u.distanceTo(be.node.position)<u.distanceTo(d.node.position))&&(d=be),!be.talked&&be.i!==0&&(be.node.position.x=be.origin.x+N(Me*.47+be.i)*4));if(g){let be=g.node.position,Pe=u.clone().sub(be).setY(0);if(Pe.length()>7&&be.addScaledVector(Pe.normalize(),(be.distanceTo(u)-7)*(1-jt(-fe*5))),!v&&be.distanceTo(ae.position)<4.5)v=4+b(1),g=null,f.multiplyScalar(-.6),Ke("The tide beast cut the line. Press Space to retie it.");else{let Ze=E.findIndex(ut=>ut.distanceTo(be)<6.5);if(Ze>=0){let ut=g;ut.safe=!0,g=null,p[ut.i]=Ze,Q.boroughs[e]=Object.keys(p).length,_=!0,It(),Ye(28),be.copy(E[Ze]).add(se((ut.i-1)*14,0,17)),Gt(B[ut.i],Q.boroughs[e]===2?Ed[e]:Ze?"The library opens. Our maps still show the path to your grandfather.":"The mill turns. Tonight every family gets a warm loaf.",be.clone().add(se(0,3,0)),4,14)}}}if(le.visible=!!g,g){let be=g.node.position.clone().add(se(0,2,0));le.position.copy(u).setY(4).lerp(be,.5),le.lookAt(be),le.scale.z=2*le.position.distanceTo(be)}d=g||te.filter(be=>!be.safe).sort((be,Pe)=>u.distanceTo(be.node.position)-u.distanceTo(Pe.node.position))[0];let ct=g?E[u.x>0?1:0]:d?.node.position;Fe.forEach((be,Pe)=>{be.visible=!!ct,ct&&(be.position.lerpVectors(u,ct,(Pe+1)/12),be.position.y=.38+.14*N(Me*5-Pe),be.lookAt(ct))});let Ge=ct&&ct.distanceTo(u)<9,ye=g?F||"Tow past gold for food or blue for books. Avoid the red wake.":d?d.talked?x?"Press Space near the island to tow it.":"Grow into a giant with Q.":x?"Shrink to speak with "+B[d.i]+".":Ge?"Press Space to talk to "+B[d.i]+".":"Walk with WASD toward "+B[d.i]+".":"The town is safe. Return to the observatory.";Cd(ye,(ct?_1(u,ct)+"     ":"")+(Q.boroughs[e]||0)+" of 3 safe",x?"Shrink":"Grow",g?"Release":x?"Tow":"Talk",_&&t?"Take material":"Return");let de=13+m*4.2;Se.position.set(u.x,de*.86,u.z+de*.77),Se.lookAt(u.x,m,u.z-2),Qt.target.position.copy(u),Qt.target.updateMatrixWorld(),Qt.position.copy(u).add(se(25,40,16))}an={use:$,change:Le,retry:Ce,update:He,leave:ce,pos:u,islands:te,docks:E,get active(){return g},get nearest(){return d},get earned(){return _},get giant(){return x}},He(0)}function b1(i,e,t){let n=Q.plots??=[],s=1,r=!1,o=null,a=[];function l(m){let d=Bi(m.seed),y=ie(J,m.x,i(m.x,m.z),m.z),_=ie(y),v=ie(y),b=[],S=[];for(let M=0;M<18;M++){let E=M*2.4,C=1+d(4.3),D=C*oe(E),U=C*N(E),B=i(m.x+D,m.z+U)-y.position.y,z=1.7+d(3.1);b.push([D,B+z*.45,U,.14,z,.14,6435875]),S.push([D,B+z,U,1.1,1.6,1.1,m.type===1?M%2?16757881:13324619:M%2?2848331:8626993])}Re(_,De,b),Re(_,xt,S);for(let M of[-1,1])Ae(v,14861719,M*2,1,0,2.1,2,2.2),k(v,Tt,8860971,M*2,2.65,0,2,1.8,2),Ae(v,16768115,M*2,1,1.12,.51,.6,.1,!0);let T=wn(!0);v.add(T);let R=k(y,De,16768404,0,.7,0,.12,1.4,.12),w=k(y,xe,m.type?16749667:7798714,0,1.53,0,.23,.23,.23,!0);a.push({a:m,root:y,live:_,camp:v,walker:T,stake:R,lamp:w})}n.forEach(l);function c(){for(let d of n)d.link=n.some(y=>d!==y&&!y.type&&Math.hypot(d.x-y.x,d.z-y.z)<=15);let m=n.filter(d=>!d.type&&d.link).length;Q.basin={groves:m,villages:n.filter(d=>d.type&&d.link).length,drop:ln(5,m*1.22)}}c();let h=it("Shape history",()=>{r=!r});function u(m){if(!r||s>1)return;if(o)return Ke("Move at least six meters from the last plot.");if(n.length>=16)return Ke("Clear a plot first.");let d={x:L.x,z:L.z,type:m,era:s,seed:Math.floor((L.x+76)*833+(L.z+72)*101)};n.push(d),l(d),c(),It(),Ye(20),Ke(m?"An orchard will feed a village near a forest.":"Plant another grove within 15 m to hold the river.")}let f=it("Plant forest",()=>u(0)),p=it("Plant orchard",()=>u(1)),g=it("Clear plot",()=>{if(!o||s>o.a.era)return;let m=a.indexOf(o);J.remove(o.root),a.splice(m,1),n.splice(m,1),o=null,c(),It()}),x=it("See flood",()=>Bn.value=s===3?0:1e3);return ks("Roots and roofs",()=>"<p>Choose Shape history. In the first two ages, plant forests 6 to 15 m apart. Each connected forest lowers the final flood by 1.22 m, up to 5 m. Orchards within 15 m of a forest support villages. Return to the planting era to clear land. Four linked forests and two villages unlock a new ending.</p>"),{before(m){s=Math.round(m);let d=Dt(2.04,3,m);e.position.y-=Q.basin.drop*d,t.scale.y+=d*.13*Q.basin.drop;for(let{a:y,live:_,camp:v,walker:b,root:S,stake:T,lamp:R}of a){let w=Dt(y.era,y.era+1.4,m);S.visible=m>=y.era-.03,_.visible=w>.01,_.scale.setScalar(.05+w),v.visible=!!(y.type&&y.link&&w>.65),v.position.y=dt(0,e.position.y-S.position.y+.18),T.visible=R.visible=w<.3,v.visible&&(b.position.set(3*N(ft),0,2.6),b.rotation.y=oe(ft)>0?-pe/2:pe/2,b.tick(ft,!0))}},after(){o=a.find(({a:m})=>Math.hypot(m.x-L.x,m.z-L.z)<6),h.textContent=r?"Story trail":"Shape history",f.hidden=p.hidden=!r||s>1,g.hidden=!r||!o||s>o.a.era,x.hidden=!r,x.textContent=s===3?"First age":"See flood",r&&(Ft(s>1?"Inspect the new shoreline. Rewind to change it.":o?"Walk 6 to 15 m to link another plot.":"Plant two neighboring forests. Add an orchard nearby."),Yt(Q.basin.groves+" linked forests    "+Q.basin.villages+" villages    Flood reduced "+Q.basin.drop.toFixed(1)+" m"))}}}function M1(i,e){let{root:t,close:n}=Ad("Lifeboat",e[i][5]+" orbit",new Ts(2234691,.004)),s=Q.fleet??={jobs:[],cells:0,engine:0},r=se(0,0,15),o=se(),a=ie(t);k(a,Tt,16774085,0,0,0,.78,3,.8).rotation.x=-pe/2,k(a,xe,2504024,0,.35,-.42,.39,.44,.55);for(let D of[-1,1])Ae(a,15172430,.66*D,0,.42,.96,.23,1.3).rotation.y=D*.48;let l=k(a,Tt,10091519,0,0,1.8,.36,2,.3,!0);l.rotation.x=pe/2;let c=se(0,0,15),h=et(t,0,0,15,3,7864266);h.rotation.x=pe/2;for(let D=0;D<8;D++)Ae(t,9296854,3*oe(D*pe/4),0,15+3*N(D*pe/4),.38,.48,.63);let u=k(t,xe,e[i][4],0,-2,0,5.4),f=et(t,0,-.3,0,6,16756089);f.rotation.x=pe/2;for(let D=0;D<26;D++){let U=D*2.399,B=1-D/13,z=Math.sqrt(1-B*B),q=ie(u,5.12*z*oe(U),5.12*B,5.12*z*N(U));q.quaternion.setFromUnitVectors(se(0,1,0),q.position.clone().normalize()),k(q,De,3621471,0,.18,0,.24,.62+D%4*.18,.24),k(q,xe,16764544,0,.69+D%4*.09,0,.14,.12,.14,!0)}let p=[],g=Bi(i+2026);for(let D=0;D<460;D++){let U=g(sn),B=23+g(11),z=g(.63);p.push([B*oe(U),-6+g(2),B*N(U),z,z,z,D%2?5852528:14001556])}Re(t,xt,p,!1);let x=[];for(let D=0;D<1e3;D++)x.push([g(125)-62,-8-g(9),g(125)-62,.055,.055,.055,15334399]);Re(t,xt,x,!1,new Ut);let m=Rt(3,D=>{let U=ie(t);return k(U,De,14731181,0,0,0,.65,1.3,.65),et(U,0,.3,0,1.5,16767570).rotation.x=pe/2,U}),d=Rt(9,()=>k(t,xt,16768884,0,0,0,.12,.11,.26,!0)),y=-1,_=0,v=100,b=0,S=0,T;function R(){r.copy(c),o.set(0,0,0),v=100,y=-1,S=b=0}function w(){M()||!S&&v>=9&&(v-=9,S=.55,Ye(18))}function M(){return r.distanceTo(c)>3||s.cells<2||s.engine>=4?!1:(s.cells-=2,s.engine++,It(),Ye(29),Ke("Thrusters improved."),!0)}function E(){b=.72}function C(D){_+=D;let U=ji().applyAxisAngle(se(0,1,0),-Ve);b=dt(0,b-D),S=dt(0,S-D);let B=Math.ceil(D*90);for(let te=0;te<B;te++){let le=D/B;if(r.distanceTo(c)<2.95&&U.length()<.01&&o.length()<.55){o.set(0,0,0);continue}if(o.addScaledVector(r,-le*(170+i*35)/Math.pow(dt(5,r.length()),3)),v>0&&(o.addScaledVector(U,(8+s.engine*2)*(S?3:1)*le),v=dt(0,v-le*(U.length()*2+(b?1:0))),b&&o.multiplyScalar(jt(-5*le))),o.clampLength(0,21),r.addScaledVector(o,le),r.length()<5.7||r.length()>41||v===0){R(),Ke("Lifeboat recovered. Try a wider orbit.");break}}let z=c,q=1/0;m.forEach((te,le)=>{let ae=le*sn/3+1.02+i*.33+(le===1?-1:1)*_*(.09+i*.012),he=11+le*3;te.position.set(he*oe(ae),0,he*N(ae)),te.visible=!s.jobs.includes(i*3+le)&&y!==le,te.rotation.y=_;let Fe=te.position.distanceTo(r);te.visible&&y<0&&Fe<q&&(z=te.position,q=Fe,T=le)}),y<0&&q<2.4&&o.length()<5&&(y=T,Ye(23),z=c),r.distanceTo(c)<3&&o.length()<4&&(v=100,y!==-1&&(s.jobs.push(i*3+y),s.cells++,y=-1,It(),Ye(32),Ke("Crew home. Two cells upgrade the engine at the dock."))),a.position.copy(r),o.length()>.3&&(a.rotation.y=Math.atan2(-o.x,-o.z)),l.visible=U.length()>.1,l.scale.y=S?4:1.5+.21*N(48*_),u.rotation.y=_*.2,d.forEach((te,le)=>{te.position.lerpVectors(r,z,(le+1)/10),te.lookAt(z)});let W=y!==-1?"Return to the green dock below 4 m per second.":q===1/0&&y===-1?"All three crews are safe. Visit another planet.":q<5?"Brake below 5 m per second to catch the pod.":"Thrust with WASD. Brake near a gold pod. Avoid the planet.";Cd(W,Math.round(o.length())+" m per second    Fuel "+Math.ceil(v)+"    "+s.jobs.length+" of 15 crews",r.distanceTo(c)<=3&&s.cells>=2&&s.engine<4?"Upgrade":"Boost","Brake","Land"),Se.position.set(r.x*.72,39,r.z*.72+9),Se.lookAt(r.x*.72,0,r.z*.72)}an={pos:r,vel:o,pods:m,base:c,get cargo(){return y},change:w,use:E,update:C,retry:R,leave:n},C(0)}function S1(i){let e=[["Ada",1,3,"When my wife died I planted lavender on her grave. I thought she might follow the smell back.","We planted the cuttings together. She knew me by the dirt under my nails.","I left a sprig on the ferry seat. The woman beside me reached for my hand."],["Sol",7,2,"I promised my father I would finish his kiln. I was twelve. I never even liked clay.","Father handed me his apron. I hung it on the wall. Today we made bread instead.","He waved from the chimney. For once he let me choose where to go."],["Kit",6,4,"I watched that roof every night. My mother kept the telescope pointed at our window.","The telescope was still warm. She taught me the names of my own stars.","I took the lens with me. Now every ship has a way to find north."]],t=Q.passages??=[],n=!1,s=!1,r=100,o=0,a=0,l=wn(!0),c=k(l,Tt,6881270,0,.93,.12,.53,1.4,.53,!0),h=[16760663,9564671,15964368],u=new Wi(16766070,0,12);J.add(u);let f=gr.map((_,v)=>{let b=i(v),S=ie(J,b.x,b.y,b.z);k(S,De,4862267,0,3,0,.24,6,.24);let T=k(S,xe,16768100,0,6.2,0,.74,1.42,.74,!0),R=et(S,0,1,0,10,16761686);return R.rotation.x=pe/2,{v:b,a:S,flame:T}}),p=Rt(4,_=>{let v=ie(),b=Bi(_+34),S=[],T=[];for(let M=0;M<40;M++)S.push([b(27)-13,35+b(6),b(27)-13,6,4,7,3748437]);for(let M=0;M<140;M++)T.push([b(28)-14,b(34),b(28)-14,.049,1+b(3),.049,12430586,0,0,.14]);Re(v,xt,S,!1);let R=Re(v,zt,T,!1,new Ut),w=et(v,0,.7,0,19,13082879);return w.rotation.x=pe/2,{a:v,streak:R}}),g=it("Night watch",()=>{n=!n,s=!1,r=100,o=t.length,a=0}),x=it("Change shore",()=>{a=1-a,Ye(20)}),m,d=it("Face lantern",()=>{m&&(Ve=Math.atan2(L.x-m.x,L.z-m.z),Ct=-.06)});ks("Night watch",()=>"Meet a traveler at the lantern. Take them home to make future crossings brighter or guide them to the gate to quiet a storm. Fly clear of violet rain. Rest near an island to refill the light. "+t.map((_,v)=>e[v][4+_]).join(" "));let y=(_,v)=>{let b=v||t.length===3;g.hidden=b,g.textContent=n?"End watch":"Night watch";let S=n&&!b;x.hidden=!S||!s,d.hidden=!S;let T=!1,R=!1;if(f.forEach(({v:z,a:q,flame:O},W)=>{let te=t.some((le,ae)=>!le&&e[ae][2]===W);q.visible=S||te,O.scale.y=1.5+.4*N(gt*4+W),Math.hypot(z.x-L.x,z.z-L.z)<18&&(R=!0)}),p.forEach(({a:z,streak:q},O)=>{z.visible=S&&O>=t.filter(Boolean).length,z.position.set(136*N(gt*.23+O*1.73),0,-170+87*O+24*oe(gt*.28+O)),q.position.y=-(gt*18)%4,z.visible&&Math.hypot(z.position.x-L.x,z.position.z-L.z)<19&&(T=!0)}),l.visible=S,u.intensity=S?r*.54:0,!S)return;let[w,M,E,C,D,U]=e[o];c.material=pu(h[o]),m=f[s?a?5:E:M].v;let B=Math.hypot(L.x-m.x,L.z-m.z);if(s){if(l.wave(gt,!1),l.tick(gt,!0),l.position.lerp(L.clone().add(se(1.8*oe(Ve),1.8,-1.8*N(Ve))),1-jt(-_*4)),l.rotation.y=Ve,r=vt(r+_*(R?28:T?-26:-4+t.filter(z=>!z).length),0,100),!r){s=!1,a=0,r=100,Ke(w+" returned to the first lantern. Take shelter between flights.");return}if(B<12&&$e(L.y-m.y)<18){t.push(a),It(),n=!1,s=!1,Gt(w,a?U:D,m.clone().add(se(0,3,0)),6,8);return}}else if(l.position.copy(m).add(se(2,0,0)),l.tick(gt,!1),l.wave(gt,!0),B<12&&$e(L.y-m.y)<18){s=!0,r=100,Gt(w,C,m.clone().add(se(0,2,0)),5,6);return}u.position.copy(l.position).add(se(0,2,0)),x.textContent=a?"Take home":"Take to gate",Ft((T&&!R?"Leave the rain! ":"")+(s?"Guide "+w+" to ":"Meet "+w+" at ")+gr[s?a?5:E:M][4]+"."),Yt(ei(m)+"    Lantern "+Math.round(r)+"    "+t.length+" of 3")};return Object.defineProperty(y,"active",{get:()=>n}),y}var w1=[["The first warning came in a paper boat.","The ink was still wet. I knew my own handwriting.","\u201COpen the river before they build the city.\u201D"],["At midnight the last ferry missed its turn.","Five transmitters went quiet, one after another.","Then a child broke the silence. \u201CCan anybody hear us?\u201D"],["My sister tied her red ribbon to my wrist before she left.","By sunrise, the knot had come undone.","A fox stepped out of the trees. It was wearing her ribbon."],["Grandfather made a tiny winter for every year he was away.","On the last night, a star fell out of the smallest globe.","His note said, \u201CBuild it a home before you bring it back.\u201D"],["My brother held the gate. I ran for the boat.","The bell rang once. Then I was back where I started.","This time I saw myself running. I knew how to get him out."]];function T1(i){let e=new Yr,t=16764535,n=1644596,s=[13462608,1052207,13929064,3155011,1644864][i];e.fog=new Ts(s,[.034,.007,.039,.05,.024][i]),e.background=ai(s);let r=new so(16767895,2.5);r.position.set(-3,7,4),e.add(r,new io(13363967,11625834,1.17));function o(g,x,m,d,y){let _=new Wi(d,y,18);return _.position.set(g,x,m),e.add(_),_}let a=o(-2,3,1,t,28),l=Bi(i+593),c=Rt(800,()=>[l(34)-17,l(22)-3,l(36)-25,.019,.019,.019,i===3?11988991:t]),h=Re(e,xt,c,!1,new Ut),u=(g,x,m,d)=>(e.add(g),g.position.set(x,m,d),g),f=k(e,xe,i===4?10021631:16768913,-6,8,-24,4,4,4,!0),p;if(i===0){let g=Ae(e,3176320,0,-.6,0,80,1,80),x=Re(e,zt,Rt(490,()=>[l(32)-16,0,l(27)-18,.13+l(2),.012,.045,l()<.25?16764035:7388601]),!1,new Ut),m=ie(e);for(let b=-6;b<=6;b++){let S=2+l(6),T=b*2.2;Ae(m,15382152,T,S/2,-10,2,S,3),k(m,Tt,1600116,T,S+1,-10,1.57,2.42,1.6);for(let R=0;R<3;R++)Ae(m,t,T,S-1-R*1.5,-8.47,.38,.73,.1,!0)}let d=ie(e,0,5,-6);k(d,De,5649715,0,0,0,2.1,.55,2.1).rotation.x=pe*.5,et(d,0,0,.36,2,t);for(let b=0;b<12;b++)Ae(d,t,1.78*N(b*pe/6),1.78*oe(b*pe/6),.37,.048,.22,.045,!0).rotation.z=-b*pe/6;for(let b of[-1,1])k(e,De,8929067,b*1.15,1,-6,.25,5,.25);let y=ie(d);Ae(y,t,0,.8,.45,.12,1.75,.1,!0);let _=ie(e);for(let b of[-1,1]){let S=Ae(_,16772553,0,.23,.25*b,2,.53,.033);S.rotation.x=b*.5,k(_,Tt,16766623,b*.34,.48,0,.59,.98,.18).rotation.z=-b*.3}let v=k(_,xe,13513247,0,.29,.33,.16,.16,.05);p=(b,S,T)=>{let R=Dt(7,16,b)*2.8+.04*N(b*3);g.position.y=R-.52,x.position.y=R,x.position.x=N(b*.65),_.position.set(pn(-3,1,Dt(0,12,b)),R+.06,-3+4*Dt(0,11,b)),_.rotation.set(.1*N(b*2),.3*N(b*.73),.08*oe(b*2.4)),v.rotation.z=b,y.rotation.z=-b*.75;let w=_.position;return S?S===1?[[w.x+1.9-T*2,w.y+1.1,w.z+2.3],[w.x,w.y+.38,w.z]]:[[-3+T*5,2+R*.7,5],[0,4,-6]]:[[8-T*5,7-T*4,10],[0,2,-5]]}}else if(i===1){f.visible=!1;let g=ie(e,0,-18,-24);Tc(g,21,13325369);for(let y=0;y<6;y++)et(g,0,0,0,26+y*.87,15248509).rotation.x=1.31;g.rotation.z=.28;let x=[];for(let y=0;y<5;y++){let _=ie(e,(y-2)*4,0,-9+$e(y-2)*1.2);k(_,De,6058646,0,-1,0,.14,5,.14),et(_,0,1,0,.78,11001087),x.push(k(_,xe,8780543,0,1,0,.5,.5,.5,!0))}let m=ie(e);k(m,xe,15262922,0,0,0,1.48,.74,.75);for(let y of[-1,1]){Ae(m,2706290,0,.13,y*1.5,1.7,.1,2.6);for(let _=0;_<6;_++)Ae(m,9428991,-.8+_*.31,.21,y*1.5,.03,.02,2.45,!0)}k(m,xe,9240063,-1.29,0,0,.35,.46,.46,!0);let d=et(m,0,0,0,1,9240575);p=(y,_,v)=>(m.position.set(-5+9*Dt(0,16,y),3+.7*N(y),1),m.rotation.z=-.18+.18*N(y),x.forEach((b,S)=>b.visible=y<5.6+S*.92||y>13&&S===2),d.visible=_===2,d.scale.setScalar(.5+y*2%5),_?_===1?[[-5+v*10,2,1],[0,.5,-9]]:[[m.position.x+3,5.6,6-v*2],[m.position.x,m.position.y,1]]:[[3,9-v*4,14],[0,2,-8]])}else if(i===2){Ae(e,7833409,0,-.15,0,56,.3,56),$i(e,Rt(80,()=>[(l(13)+4)*(l(2)>1?1:-1),0,l(28)-19,1+l(1.7)]),[15569462,10893353,16760139]),Re(e,Tt,Rt(2800,()=>[l(27)-13,.1,l(24)-16,.042,.16+l(.25),.035,l()<.07?16772512:10400596,.32,0,.17]));let g=u(wn(),-1,0,0),x=u(br(1),0,0,0),m=new ri(1,1,1,42),d=k(e,m,new jn({color:15344667,side:Un}));d.frustumCulled=!1;let y=o(1,3,-3,16759897,45);p=(_,v,b)=>{g.visible=_<9,g.position.set(-1,0,-1.55*_),g.tick(_,!0),x.visible=_>8,x.position.set(.45*N(.75*_),0,-8+8*Dt(8,14,_)),x.rotation.y=pe+.18*N(_),x.tick(_,_<14),d.visible=_<10.5;let S=m.attributes.position;for(let T=0;T<=42;T++){let R=T/42,w=vt((_-R*1.3)/9.6),M=-1+.38*N(_*2-R*4)+w,E=1.5+2.25*N(w*pe)+.35*N(R*7+_*2)-w*.42;for(let C=0;C<2;C++){let D=C?.12:-.12;S.setXYZ(T*2+C,M+D*oe(_+R*4),E+D*N(_+R*4),1.2-w*8+R*2.6)}}return S.needsUpdate=!0,m.computeVertexNormals(),y.position.z=x.position.z,v?v===1?[[2.5,3.4,-2-b*1.5],se().fromBufferAttribute(S,38).toArray()]:[[1.7-b*.7,1.25,x.position.z+4.1-b],x.position.clone().add(se(0,.96,0)).toArray()]:[[2.4-b*3,2.3,4-b*3],[-1,1.5,-_*.8]]}}else if(i===3){Ae(e,5451570,0,-.5,0,30,1,30);for(let d=0;d<26;d++){let y=l(28)-14,_=l(4);Ae(e,3481921,y,_,-7,.8,8,1.4),Ae(e,t,y,_+2,-6.25,.7,.09,.05,!0)}let g=[-1,0,1].map(d=>{let y=ie(e,d*4,1.82,$e(d)*-1.7);k(y,De,11895111,0,-1.58,0,1.55,.45,1.55);let _=k(y,xe,new eo({color:11525631,opacity:.14,transparent:!0,depthWrite:!1,shininess:95}),0,0,0,1.86);et(y,0,0,0,1.87,16765062),k(y,xe,15508853,0,-.95,0,1.5,.45,1.5);for(let v=-1;v<=1;v++)k(y,Tt,2382179,v*.71,-.15,0,.52,1.7,.52);return y}),x=An(e,0,0,0,16763990),m=o(0,3,1,t,25);p=(d,y,_)=>(g.forEach((v,b)=>v.rotation.y=.38*N(.55*d+b)),x.position.set(Dt(7,13,d)*2.18,2.6+N(d)*.18+N(pe*Dt(6,14,d))*2.3-Dt(11,15,d)*2,1.3*Dt(8,14,d)),x.rotation.y=d*1.8,x.scale.setScalar(.42),m.position.copy(x.position),y?y===1?[[2.5,3.5,4.5],x.position.toArray()]:[[4.2,2.7-_*1.7,5],x.position.clone().add(se(-.45,0,0)).toArray()]:[[-8+_*6,5,8],[0,1.9,0]])}else{Ae(e,1651784,0,-.89,0,90,1,90);for(let v=-8;v<=10;v++)Ae(e,6768970,0,0,v,5,.22,.95);for(let v of[-3,3]){Ae(e,3355982,v,5,-5,1.3,10,2),Ae(e,t,v,5,-3.95,.17,10,.11,!0);for(let b=0;b<6;b++)k(e,De,5653568,v,0,b*2,.22,3,.22)}Ae(e,n,0,10,-5,8,1,3);let g=Ae(e,8537137,0,8,-5,5,8,.46),x=ie(e,0,9,-3.7);k(x,new Mi(.52,1.16,2,24),14258481,0,-1,0),et(x,0,-2,0,1.17,t).rotation.x=pe/2;let m=u(wn(!0),1,.12,-4),d=u(wn(),0,.12,0),y=u(wn(),0,.12,0),_=new Ut({transparent:!0,opacity:.48,color:7012347});y.traverse(v=>{v.isMesh&&(v.material=_)}),p=(v,b,S)=>(m.tick(v,!1),m.wave(v,!0),m.rotation.y=pe,d.tick(v,!0),y.tick(v,!0),d.rotation.y=y.rotation.y=pe,d.position.z=-4+v%10.6*1.4,y.position.set(-1,.13,-4+(v-10.6)*1.85),y.visible=b===2,g.position.y=8-Dt(6,8,v)*4,x.rotation.z=.73*N(v*4)*Dt(4,7,v),b?b===1?[[-1,5,2],[0,6,-4]]:[[-3+S*4,2,d.position.z+5],[0,1.4,d.position.z]]:[[4-S*2,3,10],[0,1.8,d.position.z-1]])}return{set:e,frame(g){let x=ln(2,Math.floor(g/5.3)),m=vt((g-5.3*x)/5.3),[d,y]=p(g,x,m);return h.rotation.y=g*.056,a.intensity=24+N(g*3)*4,Se.up.set(0,1,0),Se.position.set(...d),Se.lookAt(...y),x}}}var lt=null,Q={},Fn,ps,E1,iu,vo=[["The water clock","The last letter from the capital arrived wet. It was dated three thousand years from tomorrow."],["A broken orbit","Five colonies drift in silence. Their emergency transmitters are buried just over the horizon."],["Borrowed breath","My sister walked into the valley as a human. At dawn a fox came back wearing her ribbon."],["The glassmaker","Grandfather left me a box of winters and a note. \u201CNever bring a naked star home.\u201D"],["The bell keeper","The bell tolls every twenty seconds. The dead repeat their last walk. Tonight, I need them to remember mine."]];function It(){try{localStorage.setItem(iu,JSON.stringify(Q))}catch{}}function Gt(i,e,t=null,n=5.6,s=0){Fs(!1),Ai(),lt={title:i,line:e,t:0,duration:n,pos:Se.position.clone(),q:Se.quaternion.clone(),focus:t,wide:s},lt.up=Se.up.clone(),lt.paused=!1,lt.lastBeat=-1,K("#hold").textContent="Pause",K("#filmSound").textContent=Ls?"Sound on":"Sound off",K("#elapsed").style.transform="scaleX(0)",document.body.classList.remove("switching"),Object.keys(nn).forEach(r=>nn[r]=!1),Ti=[0,0],K("#subtitle").textContent=e,K("#sceneName").textContent=i,document.body.classList.add("movie"),Ye(7),Ye(19)}function vr(){if(lt){if(Se.up.copy(lt.up),lt.stage){let i=new Set([zt,xt,xe,De,Tt,...Object.values(wo)]),e=new Set;lt.stage.set.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()}),e.forEach(t=>{i.has(t)||t.dispose()}),Q.seen=!0,It()}Se.position.copy(lt.pos),Se.quaternion.copy(lt.q),lt=null,document.body.classList.remove("movie")}}function fu(i){let e=lt;if(e.paused||document.hidden)return;e.t+=i;let t=vt(e.t/e.duration),n=Dt(0,1,t),s=1-n;if(K("#elapsed").style.transform="scaleX("+t+")",e.stage){let l=e.stage.frame(e.t);l!==e.lastBeat&&(e.lastBeat=l,K("#subtitle").textContent=(yo()?o1:w1[nt])[l],K("#sceneName").textContent=l===0?vo[nt][0]:"",Ye([14,22,19][l]),Ye([21,26,31][l])),t>=1&&vr();return}let r=se(0,0,-1).applyQuaternion(e.q),o=e.focus||e.pos.clone().addScaledVector(r,nt===3?10:16),a=se(1,0,0).applyQuaternion(e.q).multiplyScalar((e.wide||6)*s);Se.position.copy(e.pos).add(a).addScaledVector(Se.up,(e.wide||5)*s*.71).addScaledVector(r,s*(nt===3?3:4)),Se.lookAt(o),Se.quaternion.slerp(e.q,Dt(.43,1,t)),t===1&&vr()}function ei(i){let e=i.x-L.x,t=i.z-L.z,n=Math.atan2(e,-t)+Ve;return["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(n*4/pe)%8+8)%8]+" "+Math.round(Math.hypot(e,t))+" m"}function Yt(i){K("#status").textContent!==i&&(K("#status").textContent=i)}function A1(i){vr(),document.body.classList.remove("conversation"),K("#book").hidden=!0,K("#status").textContent="",K("#tools").replaceChildren(),Fn=ps=E1=null,iu="elsewhere.story.2."+(i===4&&!Ki&&!hn&&!Mt?"coast":i),Q={};try{Q=JSON.parse(localStorage.getItem(iu))||{}}catch{}document.body.classList.remove("switching")}function it(i,e){let t=document.createElement("button");return t.textContent=i,t.onclick=e,K("#tools").append(t),t}function du(i){K("#entries").hidden=i!=="log",K("#manual").hidden=i!=="input",K("#session").hidden=i!=="time",K("#replay").hidden=i!=="log",K("#fresh").hidden=i!=="log"||!!Mt||hn;for(let e of["log","input","time"])K("#"+e+"Tab").setAttribute?.("aria-pressed",String(i===e));K("#book").scrollTop=0}for(let i of["log","input","time"])K("#"+i+"Tab").onclick=()=>du(i);function _r(){lt&&vr(),Fs(!1),Ai();let i=K("#book");if(i.hidden=!i.hidden,i.hidden)return;K("#cameraSettings").hidden=Eo(),K("#tabs").hidden=!1,du("log"),K("#session").innerHTML=vu.report();let e=hn?So[nt].name:Mt?Mo[nt][0]:yo()?"The drowned coast":vo[nt][0],t=hn?So[nt].start:Mt?Mo[nt][1]:yo()?"Ivo traded his place on the last ferry for mine. I came back for him.":vo[nt][1];K("#entries").innerHTML="<small>"+wc[nt]+"</small><h2>"+e+"</h2><p>"+t+"</p><div id='objective'><small>Current task</small><p>"+K("#mission").textContent+"</p></div>"+(Fn?.()||""),nt===3&&!Mt&&!hn&&!an&&v1()}K("#journal").onclick=_r;K("#close").onclick=_r;K("#skip").onclick=vr;K("#fresh").onclick=()=>{confirm("Start this story over? This clears its saved progress on this device.")&&(Q={},It(),Ei(nt))};var _o=new Set;function Rd(){lt&&vr(),K("#book").hidden=!0;let i=mo;Gt(...vo[nt],null,15.9),lt.stage=T1(nt),mo=i,fu(0)}function C1(){(!_o.has(nt)||!Q.seen)&&(_o.add(nt),Rd())}function Id(){lt&&(lt.paused=!lt.paused,K("#hold").textContent=lt.paused?"Resume":"Pause")}K("#hold").onclick=Id;K("#filmSound").onclick=()=>{K("#sound").onclick(),K("#filmSound").textContent=Ls?"Sound on":"Sound off"};K("#rewatch").onclick=()=>{lt&&(lt.t=0,lt.lastBeat=-1,lt.paused=!1,K("#hold").textContent="Pause",fu(0))};K("#replay").onclick=K("#opening").onclick=Rd;function wi(i,e,t){return"<h3>"+i+"</h3>"+e.map((n,s)=>'<p style="opacity:'+(t(s)?1:.62)+'">'+(t(s)?"\u25C6 ":"\u25C7 ")+n+"</p>").join("")}var bo=[["Snow leopard",11,15130055,1.22,23,"spots"],["Arctic fox",1,15660287,.84,16],["Yak",5,4601400,1.26,13,"horn"],["Snowy owl",6,16184034,1.24,30],["Mountain goat",9,14933962,.92,18],["Pronghorn",9,14259792,1,25],["Bison",5,5320482,1.43,16,"horn"],["Prairie dog",4,12023858,.8,9],["Kestrel",3,13402197,.58,34],["Coyote",7,11637865,.89,19],["Moose",2,6436645,1.38,17],["Black bear",5,2696760,1,14],["Wolverine",7,4730400,.7,14,"stripe"],["Goshawk",3,7570581,.85,35],["Tundra swan",10,16775153,2,26,"neck"],["Puma",11,11764561,1.24,26,"tail"],["Red panda",1,11485729,.87,11,"stripe"],["Musk deer",9,7692356,.76,15],["Vulture",10,5784368,2.5,27],["Luna moth",8,11534267,1.1,11],["Tiger",11,15239472,1.51,24,"stripe"],["Elk",2,10052928,1.18,21],["Peregrine",10,4413814,1.33,49],["Badger",7,6907753,.69,12,"mask"],["Monarch",8,16750636,.92,16],["Cheetah",11,16236622,1.17,38,"spots"],["Gazelle",9,14854001,.86,27],["Zebra",7,16512749,1.45,22,"stripe"],["Lion",11,13737289,1.44,21,"mane"],["Secretary bird",3,12830412,.91,23,"crest"],["Jaguar",11,14455584,1.31,22,"spots"],["Tapir",5,3617604,.72,12,"saddle"],["Macaw",10,14629168,1.61,32,"crest"],["Morpho",8,2468607,1.3,14],["Ocelot",11,12750935,.88,19,"spots"],["Caribou",2,9598308,1.1,19],["Silver fox",1,6713472,1.12,17],["Puffin",10,2633801,1.08,22,"bill"],["Mountain hare",4,15922687,1.14,16],["Lammergeier",3,9263422,1.42,36],["Fennec",1,16175760,.69,14,"ears"],["Oryx",9,14342335,1.16,26],["Jackal",7,10315316,.79,21],["Desert lynx",11,14915926,1.05,23,"ears"],["Barn owl",6,16113581,.97,27]],fs=i=>bo[i-12]?.[1]??i;function R1(i){let[,e,t,n,,s]=bo[i-12],r=br(e);r.scale.multiplyScalar(n),r.traverse(a=>{if(!a.isMesh)return;let l=a.material.color.getHex();[2694192,2826802,16756007,15389091,16700821,15386528,16771006].includes(l)||(a.material=pu(t))});let o=3154737;s==="mane"&&k(r,xe,8798756,0,1.26,-.65,.62,.67,.41),s==="saddle"&&k(r,xe,16644074,0,.9,.24,.73,.66,.53),s==="neck"&&(k(r,De,t,0,.55,-.5,.1,1,.1),k(r,xe,t,0,1,-.53,.18)),s==="bill"&&(k(r,Tt,16747814,0,.26,-.76,.21,.54,.23).rotation.x=-pe/2),s==="crest"&&k(r,Tt,16768097,0,.6,-.43,.15,.51,.1);for(let a of[-1,1]){if(s==="ears"&&(k(r,Tt,t,a*.27,1.66,-.72,.16,.65,.12).rotation.z=-a*.32),s==="horn"&&(k(r,Tt,14991766,a*.46,1.34,-.77,.16,.81,.1).rotation.z=-a*1.1),s==="stripe")for(let l=0;l<5;l++)k(r,xe,o,a*.29,1,.24*l-.48,.16,.39,.055).rotation.x=.19;if(s==="spots")for(let l=0;l<10;l++)k(r,xt,o,a*.389,.82+.21*(l%2),.11*l-.47,.043,.077,.065);s==="mask"&&k(r,xe,16775402,a*.15,1.25,-1.1,.053,.25,.11)}return e===11&&(k(r,xe,t,0,.94,1.26,.11,.12,.78).rotation.x=-.19),r}function I1(i,e,t){let n=Q.hunt??={cleared:[],drops:[],amber:0,power:0,heart:0},s=[];bo.forEach(([,_],v)=>{let b=Math.floor(v/5),S=(b%3-1)*600,T=(Math.floor(b/3)-1)*600;for(let R=0;R<9;R++){let w=42+R*29,M=1.257*(v%5)+R*2.4;e(v+12,S+w*N(M),T-w*oe(M))}}),e(32,-9,-12),e(34,6,-10),e(36,12,-23);for(let _=0;_<27;_++){let v=(_%3-1)*600+[-145,15,144][Math.floor(_/9)],b=(Math.floor(_/3)%3-1)*600+[90,-46,-164][Math.floor(_/9)],S=se(v,i(v,b),b),T=_>=18,R=ie(J,v,S.y,b);for(let B=0;B<5;B++)k(R,Tt,4796500,3*N(B*1.25),1,3*oe(B*1.25),.42,3+B*.61,.4);let w=k(R,xe,16729190,0,5,0,.8,1.5,.8,!0),M=ie(),E=ie(M,0,1.4,0);k(E,xe,2104370,0,0,0,1.3,1.5,1.15);for(let B of[-1,1])k(E,Tt,7353169,B*.72,1.3,0,.33,1.89,.3).rotation.z=-B*.28,k(E,xe,16737615,B*.38,.22,-1.04,.26,.092,.11,!0);let C=et(M,0,.13,0,5,16729139);C.rotation.x=pe/2,T&&E.scale.setScalar(1.45),M.position.copy(S);let D=An(J,v,S.y+1,b,16767071),U=n.drops.find(B=>B.id===_);U&&D.position.fromArray(U.at),s.push({m:M,origin:S,fire:w,face:E,danger:C,drop:D,id:_,hp:T?14:6,boss:T,wind:0,cool:0})}let r=0,o=null,a=0,l=6+n.heart*2,c=0,h=!1,u=!1,f=et(J,0,0,0,1,16772242);f.rotation.x=pe/2;function p(){if(u||a>0||!o)return;let _=fs(r),v=[3,6,8,10].includes(_)?29:[2,5,9].includes(_)?9:14;if(o.m.position.distanceTo(L)>v)return Ke("Get closer. Range "+v+" m.");a=_===11?.32:.67,f.position.copy(o.m.position),f.position.y+=.6,o.face.rotation.z=.26,o.hp-=([2,5,9].includes(_)?4:_===11?2:1)+n.power,Ye(7),o.cool+=.13,o.hp<=0&&(n.cleared.push(o.id),o.drop.position.copy(o.m.position),o.drop.position.y+=1,n.drops.push({id:o.id,at:o.drop.position.toArray()}),o=null,It(),Ke("Collect the amber where the shade fell."))}let g=it("Strike",p),x=it("Hunt shades",()=>{if(h=!h,h){let _=s.filter(v=>!n.cleared.includes(v.id)).sort((v,b)=>v.m.position.distanceTo(L)-b.m.position.distanceTo(L))[0];_&&(Ve=Math.atan2(L.x-_.m.position.x,L.z-_.m.position.z),Ct=-.13)}});function m(_){let v=n[_]+1;n.amber<v||n[_]>=4||(n.amber-=v,n[_]++,l=6+2*n.heart,It(),Ye(23))}let d=it("Power",()=>m("power")),y=it("Heart",()=>m("heart"));return{attack:p,log:()=>"<h3>The hollow court</h3><p>Press B near a shade to strike. Leave its red circle before the pulse. Birds can strike from above. Cats strike quickly. Heavy forms hit hardest. Walk into amber to collect it. Spend it on power or health.</p><p>"+n.cleared.length+" of 27 dens cleared. Amber "+n.amber+". Power "+n.power+". Hearts "+(6+2*n.heart)+".</p>"+t.map((_,v)=>"<p>"+_+". "+bo.slice(v*5,v*5+5).map(b=>b[0]).join(", ")+"</p>").join(""),tick(_,v,b){u=b,r=v,a=dt(0,a-_),c=dt(0,c-_),f.visible=a>.02,f.scale.setScalar(1+(1-a/.68)*4);let S=1/0,T=null,R=null;o=null;for(let w of s){let{m:M,origin:E,fire:C,danger:D,drop:U,face:B}=w,z=n.cleared.includes(w.id);if(C.visible=M.visible=!z,U.visible=z&&n.drops.some(O=>O.id===w.id),U.visible&&(U.rotation.y=gt*3,U.position.distanceTo(L)<4?(n.drops=n.drops.filter(O=>O.id!==w.id),n.amber+=w.boss?3:1,l=6+n.heart*2,Ye(27),It(),Ke("Amber collected. Choose power or health.")):(!R||U.position.distanceTo(L)<R.distanceTo(L))&&(R=U.position)),z)continue;let q=M.position.distanceTo(L);if(q<S&&(S=q,T=M.position),!(q>43||b||!h&&q>22&&!w.wind)){if((!o||q<o.m.position.distanceTo(L))&&(o=w),B.rotation.z*=jt(-9*_),B.rotation.y=Math.atan2(M.position.x-L.x,M.position.z-L.z),B.position.y=1.7+.26*N(gt*4),w.cool=dt(0,w.cool-_),D.visible=w.wind>0,w.wind>0)w.wind-=_,D.scale.setScalar(1+.08*N(gt*24)),w.wind<=0&&q<5.5&&c<=0&&(c=1,l-=w.boss?3:2,Ni=.42,Ye(-6),l<=0&&(L.set(0,i(0,0),3),l=6+n.heart*2,c=4,Ke("Your sister calls you back to the tree.")));else if(q<5&&!w.cool)w.wind=1.15,w.cool=2.5;else if(q>2&&E.distanceTo(L)<47){let O=L.clone().sub(M.position).setY(0).normalize();M.position.addScaledVector(O,_*(w.boss?6:4)),M.position.y=i(M.position.x,M.position.z)}}}x.textContent=h?"Return to trail":"Hunt shades",g.hidden=!o||b,g.textContent="Strike   B";for(let[w,M,E]of[[d,"power","Power"],[y,"heart","Health"]])w.hidden=n.amber<=n[M]||n[M]>=4,w.textContent=E+"   "+(n[M]+1)+" amber";b||(o?(Ft(o.wind>0?"Dodge the red circle!":"Press B to strike the shade. Move closer for a hit."),Yt("Health "+l+"    Shade "+o.hp+"    "+ei(o.m.position))):R&&(h||R.distanceTo(L)<32)?(Ft("Collect amber"),Yt(ei(R))):h&&(Ft(T?"Follow the red flame. Defeat its shade.":"All dens are clear."),Yt(n.cleared.length+" of 27    "+(T?ei(T):""))))}}}function wn(i=!1){let e=ie(),t=ie(e,0,1.03,0),n=[],s=i?14121253:1855575,r=2365748,o=10904392,a=2956325;k(t,De,s,0,.27,0,.33,.76,.24),k(t,xe,o,0,.92,-.035,.248,.298,.24),k(t,xe,a,0,1,.034,.285,.296,.27),i||k(t,xe,a,0,1.27,.13,.169,.17,.16),i&&(k(t,xe,2311774,0,1.17,0,.32,.23,.32),k(t,De,3696513,0,1.07,0,.34,.09,.34),e.scale.setScalar(.91));let l=[];for(let h of[-1,1])l.push(k(t,xe,2431008,h*.108,.927,-.25,.027,.046,.018)),k(t,xe,o,h*.235,.925,0,.053,.082,.05),Ae(t,a,h*.105,.998,-.243,.077,.018,.017);k(t,xe,7025444,0,.825,-.251,.045,.012,.012),k(t,De,i?4426400:14632994,0,.68,0,.345,.17,.31),k(t,De,14653769,0,.026,0,.346,.083,.245),Ae(t,7354659,0,.34,.275,.49,.51,.18),Ae(t,13139777,0,.46,.33,.52,.23,.16),Ae(t,16764003,0,.36,.42,.09,.14,.036);for(let h of[-1,1]){let u=ie(t,.161*h,-.05,0),f=ie(t,.389*h,.55,0);k(u,De,3485760,0,-.32,0,.139,.65,.133),k(u,De,r,0,-.76,0,.132,.36,.131),k(u,xe,r,0,-.9,-.06,.137,.115,.21),k(f,De,s,0,-.245,0,.112,.59,.113),k(f,xe,o,0,-.62,0,.094,.15,.095),n.push(u,f)}let c=ie(t,-.19,.64,.3);for(let h=0;h<8;h++){let u=ie(c,0,0,.15);Ae(u,i?5618640:15680793,0,0,0,.16,.025,.185),c=u}return e.wave=(h,u)=>{u?(n[1].rotation.x=2.36+.25*N(h*4),n[1].rotation.z=-.32+.17*oe(4*h)):n[1].rotation.z=0},e.tick=(h,u)=>{for(let g of l)g.scale.y=.046*(1-.94*Dt(.988,1,oe(h*1.9)));t.rotation.y=u?.084*N(10*h):.08*N(h*1.1),t.rotation.z=.021*N(h*(u?10:1.7));let f=u?N(h*10):.035*N(h*2);t.position.y=1.03+$e(f)*.06,n.forEach((g,x)=>g.rotation.x=f*(x===0||x===3?.65:-.65));let p=c;for(let g=0;g<8;g++,p=p.parent)p.rotation.x=.13*N(5*h+g*.5)+(g===7?u?.2:.84:0),p.rotation.y=.15*oe(h*3-g*.42)},e}var Zi=["Human","Fox","Stag","Eagle","Hare","Bear","Owl","Wolf","Moth","Ibex","Raven","Lynx",...bo.map(i=>i[0])];function br(i){if(i>=12)return R1(i);if(!i)return wn();if(i===1){let h=vd(0,J);return k(h,De,15680793,0,1,-.54,.44,.13,.42),h}if([3,6,8,10].includes(i)){let h=vd(i===8?2:1,J);if(i===8&&(h.scale.setScalar(1.4),h.remove(...h.children.filter(u=>u.isLight))),i===6||i===10)if(h.traverse(u=>{u.isMesh&&(u.material=pu(i===6?13087639:2303548))}),i===6){k(h,xe,16772557,0,.34,-.54,.42,.4,.32);for(let u of[-1,1])k(h,xe,16756007,u*.145,.37,-.81,.092)}else h.scale.setScalar(.67);return h}let e=ie(),t=i===4?.47:i===5?1.48:i===2?1.27:1,n=[0,0,10375987,0,14138020,5715497,0,7172483,0,9594183,0,14060359][i],s=2826802;e.scale.setScalar(t);let r=[],o=i===2||i===9,a=i===5,l=o?1.25:.88;k(e,xe,n,0,l,0,a?.7:.41,a?.65:.45,.96);let c=ie(e,0,l+(o?.67:.33),-.74);k(e,xe,n,0,l+.21,-.58,.36,o?.67:.44,.41),k(c,xe,n,0,0,0,.42,.43,.42),k(c,xe,15386528,0,-.11,-.31,.26,.22,.32),k(c,xt,s,0,-.06,-.59,.114);for(let h of[-1,1]){if(k(c,xt,s,.235*h,.09,-.32,.058),k(c,a||i===4?xe:Tt,n,h*.26,i===4?.75:.39,0,.135,i===4?.55:.32,.12).rotation.z=-h*.26,o){let u=ie(c,h*.24,.25,0);u.rotation.z=-.42*h;for(let f=0;f<4;f++)k(u,De,15389091,0,f*.21,0,.06,.28,.06).rotation.x=.25,i===2&&f>0&&(k(u,Tt,16700821,h*.13,f*.21,0,.06,.43,.06).rotation.z=-h*.78)}for(let u of[-1,1]){let f=ie(e,h*(a?.38:.227),l,u*.53);k(f,De,n,0,-l*.47,0,a?.19:.107,l,.117),k(f,xe,s,0,-l+.074,-.04,.125,.11,.18),r.push(f)}}return k(e,xe,i===4?16777215:n,0,l,.93,.18,.21,i===7?.67:.23),e.tick=(h,u)=>{r.forEach((f,p)=>f.rotation.x=u?.58*N(h*9+(p===1||p===2?pe:0)):0),c.rotation.y=.24*N(h*1.5),c.rotation.x=.12*oe(h*2)},e}function pu(i){return wo[i]??=new jn({color:i,flatShading:!0})}function Pd(i=null){Ns(2450076,16767917,.0036);let e=[[1,-3,-12,"Ribbon grass","Track scent","The ribbon smells of pine. A hoofprint cuts across the trail."],[2,46,-89,"Antler pass","Leap","Her footprints end at the cliff. A feather turns in the wind."],[3,148,-211,"Wind cathedral","Ride thermals","Above the trees I see her signal. Three fires in a triangle."],[4,347,-129,"Burrow hill","Burrow","She hid her notebook underground. The first page is a map of the drowned road."],[5,521,56,"Honey falls","Break stone","Behind the broken wall I hear a lullaby. It plays only after dark."],[6,370,287,"Moon orchard","Night sight","She was trying to wake the valley. She gave each animal a piece of her voice."],[7,46,495,"The long howl","Call pack","The wolves answer in harmony. One note is still missing."],[8,-247,371,"Lantern fen","Illuminate","A thousand wings light the way to the spine of the world."],[9,-540,151,"Knife ridge","Bound","On the ridge I find a nest lined with pages from home."],[10,-623,-216,"Black sails","Dive","The last page reads, \u201CFind the cat who walks without a shadow.\u201D"],[11,-290,-464,"Silent steps","Stalk","My sister is waiting under the first tree. She asks for my own voice."],[0,0,0,"The home tree","Call home","We sing the missing note together. The valley answers in twelve voices."]],t=["Juniper coast","Copper wood","White teeth","Iris marsh","Redleaf basin","Honey terraces","Starfall cliffs","Lavender reach","Saffron flats"],n=i?0:Q.step||0,s=new Set(Q.animals||[]),r=0,o,a=null,l=0,c=0,h=0,u=0,f=0,p=[],g=[],x=H=>[3,6,8,10].includes(fs(H)),m=(H,me)=>vt(Math.floor((H+900)/600),0,2)+3*vt(Math.floor((me+900)/600),0,2);function d(H,me){let ke=Math.hypot(H,me),Nt=N(H*.011+me*.004)*19+N(me*.016)*12+N(H*.041+oe(me*.024))*4+oe(me*.047)*3,pt=72*jt(-((H+480)**2+(me-156)**2)/43e3)+54*jt(-((H-192)**2+(me+320)**2)/28e3);return 5+N(.14*H)*.38+oe(.15*me)*.37+Dt(19,180,ke)*(Nt+pt+6)+Dt(820,1080,ke)*65}let y=(H,me)=>dt(.18,d(H,me)),_=[5470036,12236623,7772044,9017704,9349960,13477210,5342062,8815012,13936973];hu(d,(H,me,ke)=>ke>60?15001049:ke>43?9210233:ke<1.3?14797204:_[m(H,me)],2200,370);let v=B1(d,m);pa(1604752,0).scale.setScalar(7);let S=[],T=[],R=[],w=[];for(let H=0;H<13400;H++){let me=ve(-1e3,1e3),ke=ve(-1e3,1e3),Nt=d(me,ke),pt=ve(2.3,7.8),yn=m(me,ke);if(Nt<.8||$e(me)<6&&$e(ke)<32||e.some(Zt=>Math.hypot(me-Zt[1],ke-Zt[2])<15))continue;if(H%4===0||Nt>56){R.push([me,Nt-1,ke,pt,pt*ve(.5,2.4),pt*1.4,7498099,ve(),ve(),ve()]);continue}if(N(me*.038)+oe(ke*.047)<-.45)continue;S.push([me,Nt+pt*.5-1,ke,pt*.117,pt*1.5,pt*.12,6308666]);let Mn=[2647644,15633208,2646376,9918105,14772771,14062119,2711368,11689097,12932656][yn];if(H%3===0||yn===2)for(let Zt=0;Zt<3;Zt++)w.push([me,Nt+pt*(1+Zt*.5),ke,pt*(.81-Zt*.17),pt*1.51,pt*(.81-Zt*.17),2381138]);else for(let Zt=0;Zt<3;Zt++)T.push([me+oe(Zt*2)*pt*.37,Nt+pt*(1.55-.24*Zt),ke+N(Zt*2)*pt*.37,pt*.76,pt*.65,pt*.82,Zt==1?16759380:Mn,0,me,.23])}for(let[H,me]of[[De,S],[xt,T],[Tt,w],[xt,R]]){let ke=new Map;for(let Nt of me){let pt=Math.floor(Nt[0]/220)*100+Math.floor(Nt[2]/220);ke.has(pt)||ke.set(pt,[]),ke.get(pt).push(Nt)}for(let Nt of ke.values())Re(J,H,Nt)}let M=[];for(let H=0;H<210;H++){let me=ve(0,sn),ke=ve(48,139);M.push([oe(me)*1100,0,N(me)*1100,ke,ve(100,290),ke,12171457,0,me,.1])}Re(J,Tt,M,!1);let E=[];for(let H=0;H<70;H++){let me=ve(-57,57),ke=ve(-60,34);$e(me)>9&&E.push([me,d(me,ke),ke,ve(1,3)])}$i(J,E,[15896368,11156260,14982199,14111770]),uu(J,d,(H,me)=>$e(H+N(me*.13)*2)>1.7,41e3);let C=[],D=2696502;for(let H=0;H<26;H++){let me=ie();for(let ke of[-1,1])k(me,xt,D,ke*.65,0,0,.78,.053,.19);C.push(me)}let U=Us(1200),B=k(J,new Gi(60,40,24),16772548,-132,114,-376,1,1,1,!0),z=et(J,0,0,0,75);z.rotation.z=.5,z.rotation.x=1.18;let q=ie(),O=An(q,0,4,0),W=[];for(let H=0;H<8;H++){let me=H*sn/8;k(q,De,5784633,oe(me)*6,1,N(me)*6,.53,3,.53);let ke=k(q,De,16770967,oe(me)*6,2.6,N(me)*6,.57,.1,.57,!0);W.push(ke)}et(q,0,.22,0,6).rotation.x=pe*.5;let te=k(q,De,new Ut({color:16772509,transparent:!0,opacity:.16,depthWrite:!1}),0,52,0,.46,104,.46),le=k(J,xe,16777147,0,0,0,.33,.33,.33,!0),ae=et(J,0,0,0,1);ae.rotation.x=pe/2;let he=["Call home","Track scent","Leap","Ride thermals","Burrow","Break stone","Night sight","Call pack","Illuminate","Bound","Dive","Stalk"],Fe=[7,13,18,37,11,10,23,19,12,17,41,21];for(let[,H,,,me]of bo)he.push(he[H]),Fe.push(me);let Le=Array.from({length:18},()=>k(J,xt,16772025,0,0,0,.12,.09,.32,!0));function $(H,me,ke,Nt=1){let pt={id:H,x:me,z:ke,offset:ve(0,sn),model:null,scale:Nt};return p.push(pt),pt}for(let H of e)H[0]&&$(H[0],H[0]===1?0:H[1]+8,H[0]===1?-6:H[2]+3);for(let H=0;H<720;H++)$(1+H%11,ve(-966,966),ve(-966,966));for(let[H,me,ke]of[[2,8,-16],[3,-16,-30],[4,11,5],[7,-24,21],[10,19,-41],[8,-8,23]])$(H,me,ke);let ce=new Map;function Ce(H){H.model&&(H.model.visible=!1,H.label.enabled=!1,H.label.el.hidden=!0,(ce.get(H.id)||ce.set(H.id,[]).get(H.id)).push([H.model,H.label]),H.model=null)}function He(H){let me=ce.get(H.id)?.pop();me?([H.model,H.label]=me,H.model.visible=!0):(H.model=br(H.id),J.add(H.model),H.label=bn(H.model,Zi[H.id],null,x(H.id)?1.12:2.54,52)),H.label.fn=()=>Te(H),H.label.el.onclick=H.label.fn}function fe(H){o&&(o.visible=!1),Me[H]||(Me[H]=br(H),J.add(Me[H])),o=Me[H],o.visible=!0,r=H,l=x(H)?H===8?2:8:0,c=0,f=0}let Me=[];fe(0);let St=e[dt(0,n-1)];L.set(n?St[1]:0,0,n?St[2]+5:3),L.y=y(L.x,L.z),Ct=-.14;let F=[],ct=[],Ge=[],ye=[15259820,11565656,7557471,5735813,13745041];for(let[H,me,ke]of e){let Nt=y(me,ke);if(H!==0){for(let pt=0;pt<10;pt++){let yn=pt*2.3999,Mn=me+oe(yn)*(17+3*pt),Zt=ke+N(yn)*(17+3*pt),un=3+(pt*17+H*5)%16,Yn=y(Mn,Zt),Vn=.64+.25*(H%3);if([1,4,7].includes(H)){Ge.push([Mn,Yn,Zt,2,un*.26,2,5065027,0,yn,.3]);continue}F.push([Mn,Yn+un*.47,Zt,Vn,un,Vn,ye[H%5]]),ct.push([Mn,Yn+un*.9,Zt,Vn+.15,.28,Vn+.15,16768900])}if([2,3,5,8,10].includes(H))for(let pt=0;pt<4;pt++){let yn=et(J,me,Nt+5+H*.7,ke-pt*4,10+pt*1.75,[16770961,8716268,16747607][H%3]);yn.rotation.x=pt*.11,yn.rotation.y=H*.46}}}Re(J,De,F),Re(J,De,ct,!1,new Ut),Re(J,xt,Ge);let de=Us(850,16767592,.15),be=[],Pe=[],Ze=[];for(let H=0;H<9;H++){let me=(H%3-1)*648+124,ke=(Math.floor(H/3)-1)*648-121,Nt=y(me,ke),pt=An(J,me,Nt+9,ke,9437166);pt.scale.setScalar(3.5);let yn=[],Mn={stone:pt,id:H};be.push(Mn);for(let Zt=0;Zt<9;Zt++){let un=Zt*2.4,Yn=ve(15,50),Vn=me+Yn*oe(un),at=ke+Yn*N(un),Pt=y(Vn,at),In=ve(4,15);Ze.push([Vn,Pt+In*.47,at,5,In,5,ye[H%5],0,un]);for(let Qi of[-1,1]){let Bs=Vn+Qi*2.53*N(un),zs=at+Qi*2.53*oe(un);yn.push([Bs,Pt+2,zs,1.12,1.57,.09,16761433,0,un]),In>8&&yn.push([Bs,Pt+5,zs,1.6,1.2,.09,16768661,0,un])}Pe.push([Vn,Pt+In+1.5,at,4,5,4,9717809,0,un])}Mn.windows=Re(J,zt,yn,!1,new Ut),Mn.windows.visible=!1}Re(J,zt,Ze),Re(J,Tt,Pe);let ut=new Set(Q.routes||[]),rt=!1,I=null,A=Q.trial||0,X=ie(),j=et(X,0,0,0,3.5,10092529),ue=An(X,0,0,0,11272142),re=ie(X),je=[];for(let H=0;H<11;H++)je.push(k(re,xt,8417901,N(H*2.4)*2,H%4-1,oe(H*2.4)*2,1.4,1.9,1.3));let Ie=["","Leap through the jade arches.","Fly through the hanging rings. Look up to climb.","Burrow through three root walls.","Break each rock pile at close range.","Use night sight to read the glyphs.","Howl beside the three pack stones.","Light the lost lanterns.","Bound up through the mountain gates.","Dive through the low rings.","Stalk through the three watch posts."];function We(){if(!n||n>10||A>=3||e[n][0]!==r)return null;let[,H,me]=e[n],ke=n*2.16+A*1.67,Nt=[31,54,26][A],pt=H+Nt*N(ke),yn=me+Nt*oe(ke),Mn=n===2?[10,21,8][A]:n===9?3:2.3;return se(pt,y(pt,yn)+Mn,yn)}function st(){let H=We();if(X.visible=!!H,!H)return;X.position.copy(H),j.lookAt(Se.position),ue.rotation.y=ft;let me=Math.hypot(L.x-H.x,L.z-H.z),ke=$e(L.y-H.y);re.visible=n===4||n===3,!(me>5.8||a||![!1,l>1.1,ke<5,f>1.3,h>.4,u>0,h>.45,u>0,l>1.6,ke<4,f>.3][n])&&(Q.trial=++A,It(),Ye(22+A*3),Ni=.25,Ke(A<3?"Memory "+A+" of 3":"Return to the golden circle"),ot())}function we(){return be.filter(me=>!ut.has(me.id)).sort((me,ke)=>L.distanceTo(me.stone.position)-L.distanceTo(ke.stone.position))[0]?.stone.position}let Ne=null;function ot(){if(ki=Oi=0,Ne)return Ne.face();let H=e[n];H?q.position.set(H[1],y(H[1],H[2]),H[2]):q.visible=!1;let me=g.find(Nt=>Nt.id===H?.[0]&&Nt.label.enabled);if(!rt&&me){let Nt=me.model.position;Ve=Math.atan2(L.x-Nt.x,L.z-Nt.z),Ct=vt(Math.atan2(Nt.y-L.y-1,Math.hypot(L.x-Nt.x,L.z-Nt.z)),-.72,.6);return}let ke=rt&&we()||We()||H&&q.position;ke&&(Ve=Math.atan2(L.x-ke.x,L.z-ke.z),Ct=-.14)}ot(),n||(Ve=0,Ct=-.1);let Je=it("Lost towns",()=>{rt=!rt,ot()}),Oe=it("Face trail",()=>{ot(),Ct=-.14}),Et=it("Return to human",()=>Te(null));Oe.dataset&&(Oe.dataset.key="F",Et.dataset.key="H",Je.dataset.key="T");let V=i?null:ny(be,ut,t,y,()=>{rt=ut.size<9,ot()});function Te(H){V?.active||a||lt||H&&(!H.model||H.id===r||H.model.position.distanceTo(L)>48)||!H&&!r||(ru(!0),a={b:H,from:L.clone(),to:H?H.model.position.clone():L.clone().setY(y(L.x,L.z)),u:0,dir:Ve},Ye(19),Ye(26),h=0)}function Ue(){if(V?.active)return V.listen();if(a)return;h=1,Ye(16),f=3;let H=fs(r);if([2,4,9].includes(H)&&(c=H===9?20:13),H===3&&!i&&(l=ln(125,l+9)),H===10&&(l=1),(H===6||H===8)&&(u=18),H===7&&p.length<1260&&$(7,L.x+N(-Ve)*10,L.z-oe(Ve)*10),i)return;let me=e[n];if(me)if(r===me[0]&&Math.hypot(L.x-me[1],L.z-me[2])<16){if(n>0&&n<11&&A<3){ot();return}Q.trial=A=0,n++,Q.step=n,It(),Gt(me[3],n===12&&ut.size===9?"She sings one note. Nine towns sing it back. By morning every window in the valley burns gold.":me[5],q.position.clone().add(se(0,3,0)),5.4,9),ot()}else r?fs(r)===1&&Ke("Follow the golden scent."):Ke("Click a nearby animal to borrow its body.")}zn("Call home",Ue),ps=H=>{if(!a){if(H==="KeyQ"){V?.toggle();return}if(V?.active){let me=["KeyZ","KeyX","KeyC"].indexOf(H);me>=0&&V.play(me);return}H==="KeyB"&&Ht?.attack(),H==="KeyT"&&!i&&Je.onclick(),H==="KeyC"&&Ne&&Ne.call(),H==="KeyH"&&Te(null),H==="KeyF"&&ot()}},Fn=()=>"<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>"+(Ht?.log()||"")+wi("Field guide    "+s.size+" of "+(Zi.length-1),Zi.slice(1).map((H,me)=>H+". "+he[me+1]),H=>s.has(H+1))+wi("Lost towns    "+ut.size+" of 9",t.map((H,me)=>H+(ut.has(me)?". "+po[me][2]:"")),H=>ut.has(H))+wi("The lost voice",e.map((H,me)=>H[3]+(n>me?". "+H[5]:"")),H=>H<n);let Xe=0,_e=wn();_e.scale.setScalar(.96);let ge=ie(J,0,y(0,0),0),Qe=ie(ge,7,0,9);$i(Qe,[[0,0,0,3.6]],[15907648,15494433,13320497]),_e.position.set(2,y(2,0),0);let _t=new Wi(16764280,0,14);J.add(_t);let rn=ty(y),Ht=i?null:I1(y,$,t),Ci=i?null:f1(y);i&&(Oe.hidden=Je.hidden=!0,Ne=j1(i,y,$,q,x,he)),Xn=H=>{if(V?.active){V.tick(H);return}K("h1").textContent="Soulshift";let me=gt,ke=e[n],Nt=ji(),pt=Nt.length()>.05;if(me>=Xe&&!a){Xe=me+.38;let at=p.filter(Pt=>Math.hypot(L.x-Pt.x,L.z-Pt.z)<99).sort((Pt,In)=>Math.hypot(L.x-Pt.x,L.z-Pt.z)-Math.hypot(L.x-In.x,L.z-In.z)).slice(0,14);g.forEach(Pt=>{at.includes(Pt)||Ce(Pt)}),g=at;for(let Pt of g)Pt.model||He(Pt)}for(let at of g){let Pt=at.model,In=at.offset+me*(x(at.id)?.44:.25),Qi=at.id===1?1.15:4,Bs=at.x+oe(In)*Qi,zs=at.z+N(In)*Qi;Pt.position.set(Bs,y(Bs,zs)+(x(at.id)?(at.id===8?1.4:4)+N(In*3):0),zs),Pt.rotation.y=pe-In,Pt.tick(me+at.offset,!0),at.label.priority=at.id===(Ne?.species||ke?.[0]),at.label.enabled=!a&&at.id!==r&&Pt.position.distanceTo(L)<43}if(f=dt(0,f-H),h=dt(0,h-H*.8),u=dt(0,u-H),!a){let at=nn.ShiftLeft||f>0&&[4,5,7,10,11].includes(fs(r));L.addScaledVector(Nt,Fe[r]*H*(at?1.65:1)),L.x=vt(L.x,-994,994),L.z=vt(L.z,-994,994),x(r)?pt&&(l=vt(l+H*Fe[r]*N(Ct+.12),1.15,125)):(c-=32*H,l=dt(0,l+c*H),l||(c=0)),L.y=pn(L.y,y(L.x,L.z)+l,1-jt(-H*15))}if(Ci?.(H,r,a),st(),v(),de.position.copy(q.position),de.rotation.y=.09*me,V)V.check();else for(let at of be)at.stone.visible=!1;let yn=ke?Math.hypot(ke[1]-L.x,ke[2]-L.z):0;o.position.copy(L),o.rotation.y=Ve,o.tick(me,pt),fs(r)===4&&f>2&&(o.position.y-=.48),fs(r)===11&&(o.scale.y=o.scale.x*(f>0?.68:1));let Mn=se(0,0,-1).applyEuler(new Ln(Ct,Ve,0,"YXZ")),Zt=L.clone().add(se(0,x(r)?.5:1.46,0)),un=Zt.clone().addScaledVector(Mn,(x(r)?-8:-5.8)*Mr);if(un.addScaledVector(se(oe(Ve),0,-N(Ve)),.98),un.y=dt(un.y+.65,y(un.x,un.z)+1.1),Se.position.copy(un),Se.lookAt(Zt.clone().addScaledVector(Mn,6)),_e.visible=n>=11,_e.visible&&(_e.tick(me,!1),_e.rotation.y=Math.atan2(_e.position.x-L.x,_e.position.z-L.z)),le.visible=!!a,_t.intensity=a?24:fs(r)===8?14:0,_t.position.copy(Zt),a){let at=a;if(at.u=vt(at.u+H/1.36),at.b&&at.to.copy(at.b.model.position),rn(at,Mn,le,_t,x(at.b?.id)),at.u===1){ru(!1);let Pt=at.b?.id||0;fe(Pt),L.copy(at.to),Pt&&(s.add(Pt),Ce(at.b),g=g.filter(In=>In!==at.b),p.splice(p.indexOf(at.b),1),$(Pt,at.b.x+5,at.b.z-4)),i||(Q.animals=[...s],It()),a=null,Ye(31),o.position.copy(L),Ke(Zi[Pt])}}ae.visible=h>0,ae.position.copy(L),ae.position.y+=.55,ae.scale.setScalar(.25+(1-h)*21);let Yn=u?1:.5-.5*oe(me*.019);qt.material.uniforms.night.value=Yn,qt.material.uniforms.high.value.set(2522563).lerp(ai(529484),Yn),J.fog.color.set(16768443).lerp(ai(5592962),Yn),qt.material.uniforms.low.value.copy(J.fog.color),pr.intensity=1.54-Yn*.81,Qt.intensity=2.33-Yn*1.83,Qt.target.position.copy(L),Qt.target.updateMatrixWorld(),Qt.position.copy(L).add(se(35,44,-22)),B.position.copy(L).add(se(-132,114,-376)),z.position.copy(B.position),U.position.copy(L),U.rotation.y=me*.06,C.forEach((at,Pt)=>{at.position.set(59*N(me*.13+Pt*.032),35+Pt*.4,60*oe(me*.13+Pt*.032)-56+Pt),at.rotation.y=me*.13,at.children.forEach((In,Qi)=>In.rotation.z=(Qi?1:-1)*N(me*5+Pt)*.49)}),O.rotation.y=me,O.position.y=4+N(me),te.material.opacity=.13+.07*N(me*2);for(let at=0;at<Le.length;at++){let Pt=Le[at];Pt.visible=!!ke&&([1,6,8].includes(fs(r))||yn<35),Pt.visible&&(Pt.position.lerpVectors(L,q.position,(at+.5)/19),Pt.position.y=y(Pt.position.x,Pt.position.z)+.51+.16*N(at+me*3),Pt.rotation.y=Ve)}if(mn.textContent=he[r],mn.hidden=!r&&(!!i||n!==11),Et.hidden=!r,Ne){Le.forEach(at=>at.visible=!1),Ne.tick(H,r,a,h,l,Et);return}Oe.hidden=!ke&&!rt,Je.hidden=ut.size>=9,Je.textContent=rt?"Story":"Lost towns",K("#chapter").textContent=t[m(L.x,L.z)],$t(Zi[r]),Ft(ke?r!==ke[0]?ke[0]?"Find a "+Zi[ke[0]].toLowerCase()+" near "+ke[3]+". Click it to change bodies.":"Return to human form at the home tree.":yn<16?"Use "+ke[4]+" inside the circle.":"Reach "+ke[3]+" as a "+Zi[r].toLowerCase()+".":"Your sister is home. Explore the valley."),Yt(ke?ke[3]+"   "+ei(q.position):s.size+" species discovered");let Vn=We();Vn&&(Ft(Ie[n]),Yt("Memory "+(A+1)+" of 3    "+ei(Vn)+(n===2?"    "+Math.round(Vn.y-L.y)+" m vertical":""))),rt&&we()&&(Ft("Find the blue ember and listen to the town\u2019s song."),Yt(ut.size+" of 9 towns    "+ei(we())),q.visible=!1,Le.forEach(at=>at.visible=!1)),V.nearby&&!a&&(Ft("Listen to the lanterns to bring the town back to life."),Yt(po[V.nearby.id][0])),Ht?.tick(H,r,!!a)}}function P1(i,e,t,n,s){let r=[[1,1,15,"Read the flood letter","The water reached the tower from below. Someone had sealed the old river."],[0,-12,5,"Excavate the buried spring","In the dry sand a stone wheel still turns."],[1,-5,-13,"Open the temple sluice","The river wakes under the market. A seed drifts to the shore."],[2,7,10,"Gather the last acorn","The tree bears a copper tag. It carries your name."],[0,13,-17,"Plant the acorn before the city","Roots grip the cliff where the east wall will stand."],[2,13,-17,"Climb the memory tree","From its crown you see a roof above the coming flood."],[3,0,-24,"Salvage the brass bell","A family of swifts is nesting in the bell."],[1,0,-9,"Warn the people","The bell rings three thousand years early. Lanterns climb the hill."],[3,-21,16,"Count the survivors","Everyone escaped except the keeper of the clock."],[0,-23,-17,"Uncover the keeper\u2019s sundial","A shadow points north, even at noon."],[2,3,-30,"Follow the shadow","The keeper carved a choice into the bark. One city or a living sea."],[1,0,-12,"Return to the sluice","The river is yours to name."]],o=Q.step||0,a=An(J,0,0,0),l=ie(),c=Q.anchor,h=ie(),u=[],f=1,p=!1;$i(h,[[13,i(13,-17),-17,2.6]],[16756003,13457450,16767091]);for(let b=0;b<60;b++)u.push(k(J,xt,16769179,ve(-24,24),ve(6,13),ve(10,29),.17,.26,.17,!0));let g=bn(a,"",d,1.65,15);function x(){let b=r[o];b&&(Ve=Math.atan2(L.x-b[1],L.z-b[2])),Ct=-.15}function m(b,S){Q.ending=b,It(),Q.orchard===6&&b!=="The orchard republic"&&(Q.ending="The living archive",It(),b=Q.ending,S="The hive floats the archive above the water. At dawn the swifts return to the roof."),Bn.value=Q.ending==="The high city"?333:1e3,Gt(b,S,a.position.clone(),6),mn.hidden=y.hidden=!0}function d(){if(v.use(f)||Q.ending)return;if(o===r.length){m("The high city","You divert the river. The archive survives. The swifts never return.");return}if(!p){x();return}let b=r[o];if(f!==b[0])return Ke("Move time to "+s[b[0]]);if(o===5&&!c)return Ke("Pin the oak in Wildwood before the flood.");Q.step=++o,It(),Ye(26),[1,3,5,6,8,11,12].includes(o)?Gt(b[3],b[4],a.position.clone(),4.7):Ke(b[4]),x()}zn("Face the trail",d);let y=it("Pin oak",()=>{if(o===r.length)return m("The floating city","You leave the gates open. The city sails on the branches of a tree you planted.");o===5&&f===2&&p&&(Q.anchor=c=!0,It(),Ke("This tree will survive the flood."))}),_=it("Found the orchard republic",()=>{o!==r.length||Q.ending||!(Q.basin?.groves>=4&&Q.basin?.villages>=2)||m("The orchard republic","The water stops below the school steps. The orchard keepers carry the books home by hand. The last ferry becomes a market stall.")}),v=iy(i,e,s);if(Fn=()=>wi("River bees",dr.map((b,S)=>S<(Q.orchard||0)?b[4]:b[3]),b=>b<(Q.orchard||0))+wi("Letters from the flood",r.map((b,S)=>s[b[0]]+"    "+b[3]+(S<o?". "+b[4]:"")),b=>b<o),o){let b=r[o-1];L.set(b[1],0,b[2]+4),Bn.value=b[0]*333,x()}return(b,S)=>{f=Math.round(b);let T=r[o];if(h.visible=o>=5,h.scale.y=c?1:dt(.02,Dt(0,2,b)),u.forEach((C,D)=>{C.visible=o>=8,C.position.y=8+N(ft*.6+D)*2+D%9}),y.hidden=!(o===5&&p&&f===2&&!c||!T&&!Q.ending),_.hidden=!!T||!!Q.ending||!(Q.basin?.groves>=4&&Q.basin?.villages>=2),v.tick(f)){_.hidden=!0,y.hidden=g.enabled=a.visible=!1;return}if(!T){a.visible=g.enabled=!1,Ft(Q.ending||"Choose what survives when the water returns."),$t("The keeper\u2019s choice"),Yt("12 of 12    "+s[f]),mn.hidden=!!Q.ending,mn.textContent="Save the archive",y.textContent="Let the river run";return}let[R,w,M,E]=T;a.position.set(w,dt(i(w,M),e.position.y)+1.7+.23*N(ft*2),M),a.rotation.y=ft,p=Math.hypot(w-L.x,M-L.z)<6,g.enabled=a.visible=R===f,g.el.textContent=p?E:"Approach",mn.textContent=p?R===f?E:"Find "+s[R]:"Face the trail",$t(s[f]+"    "+Math.round(-5e3+b*3e3).toLocaleString("en-US")+" yr"),Ft(E+". "+(f===R?"Approach the gold marker.":"Move time to "+s[R]+".")),Yt(ei(a.position)+"    "+o+" of 12    "+(o>=7?"Brass bell":c?"Oak pinned":o>=4?"Acorn":"Flood letter"))}}function L1(i,e,t){let n=Q.step||0,s=[0,1,1,2,3,3,4,2,1,4,0,0],r=["We stopped receiving weather reports before the stars went dark.","The mine is intact. Someone stripped its transmitter.","A child has scratched the frequency into a window.","The signal points to a hospital ship trapped in orbit.","The hull is cold. The flight recorder still has power.","A voice says, \u201CDo not bring us home until you find the cure.\u201D","A violet lichen grows on the sunless side of Rose.","The greenhouses can grow enough for all five colonies.","The furnace lights. The first capsules leave the surface.","The ship has answered. Two hundred heartbeats.","There is one last cable under the old observatory.","The radio fills with voices. For the first time in years, nobody is alone."],o=ie(),a=An(o,0,3,0),l=k(o,De,11828555,0,1,0,.23,2,.23),c=bn(a,"Tune",S,1.6,18),h=!1,u=0,f=0,p=0,g=!1,x=0,m=0,d=se(),y=!1;for(let T=0;T<3;T++)et(o,0,3,0,1.4+T*.23,16763779).rotation.x=pe/2;let _=sy(i,e),v=()=>(Q.fleet?.jobs.length||0)>(Q.crewUsed||0),b=!1;function S(){if(b||n>=12||y)return;if(u!==s[n])return t(s[n]);if(f>.28){h=!h;return}let T=v();if(T&&(Q.crewUsed=(Q.crewUsed||0)+1,x=3),!g&&!T){g=!0,x=0,m=0;return}if(T||$e(N(m))<.43?(x++,Ye(17+x*4),m=pe*.5):(Ke("Wait for the center"),x=dt(0,x-1)),x>=1+Math.floor(n/4)){let w=n++;g=!1,h=!1,Q.step=n,It(),Gt(e[u][5]+"    Transmission "+(w+1),w===11&&Q.signals?.length===5?"Five rescue ships turn toward home. A gardener finally hears his daughter sing.":r[w],a.getWorldPosition(se()),4.6,3)}}return zn("Approach",S),Fn=()=>"<p>Walk around the planet or use Follow bearing. Start tuning beside the station. Pulse when the cursor crosses the middle of the dial. Later transmitters need consecutive pulses.</p>"+wi("Passengers",Bd.map((T,R)=>Q.signals?.includes(R)?T:e[R][5]),T=>Q.signals?.includes(T))+wi("Radio log",r.map((T,R)=>R<n?T:e[s[R]][5]),T=>T<n),(T,R,w,M,E)=>{y=!!E,u=R;let C=s[n];if(o.visible=c.enabled=!1,K("#tuner").hidden=!0,b=_(T,u,y),b){h=g=!1;return}if(mn.hidden=!1,C===void 0){Ft("Radio link restored. Explore the five colonies."),Yt("12 of 12"),$t(e[u][5]),mn.hidden=!0;return}if(y||C!==u){g=h=!1,Ft("Take the signal to "+e[C][5]+"."),Yt(n+" of 12"),mn.textContent="Fall to "+e[C][5],$t(y?"Free fall":e[u][5]);return}let D=se(N(n*2.74+.4),oe(n*1.82+.8),-oe(n*2.12)).normalize();if(f=w.angleTo(D),d.copy(D).projectOnPlane(w).normalize(),f<.23&&(h=!1),h&&T>0){let B=w.clone().applyAxisAngle(w.clone().cross(d).normalize(),ln(T*.48,f));w.copy(B),M.copy(D).projectOnPlane(w).normalize(),L.copy(i[C].position).addScaledVector(w,e[C][3]+1.7)}o.visible=!0,o.position.copy(i[C].position).addScaledVector(D,e[C][3]),o.quaternion.setFromUnitVectors(se(0,1,0),D),a.rotation.y=ft,c.enabled=f<.28,f>.28&&(g=!1);let U=Math.atan2(d.dot(M.clone().cross(w)),d.dot(M));mn.textContent=v()&&f<.28?"Call crew":g?"Pulse":f<.28?"Tune transmitter":h?"Stop":"Follow bearing",Yt(e[C][5]+"    "+n+" of 12    "+Math.ceil(f*e[C][3])+" m"),g?(m+=T*(1.63+n*.09),zd(N(m)),$t("Pulses    "+x+" of "+(1+Math.floor(n/4))),Ft($e(N(m))<.43?"Pulse now!":"Wait for the center.")):(Ft(v()&&f<.28?"Call a rescued crew to tune this station.":"Reach the transmitter or pilot the skiff to rescue a crew."),$t(f<.28?"Signal locked":$e(U)<.36?"\u2191 Straight ahead":U>0?"\u21BB Turn right":"\u21BA Turn left"))}}function D1(i,e){let t=[["A lens for the blind","Dew","Ice","Lens",[1,2,3,0],"Through the lens, a tiny city appears in the ash."],["A fire that can travel","Cinder","Coal","Lantern",[3,2,1,0],"Light returns to the glassmaker\u2019s desk. A moth circles it."],["A tree that remembers","Pip","Sprout","Frost pine",[1,3,2,0],"A tree grows a branch for each winter he spent alone."],["A shell for the sun","Quartz","Glass","Cradle",[2,3,1,0],"The shell opens. It is just big enough for a star."],["A new constellation","Star","Blue star","Living sun",[4,2,1,0],"The old man was building a morning. Now you can finish it."]],n=Q.step||0,s=Q.craft||0,r=[],o=0;for(let[y,_]of i.entries()){let v=An(_,0,2,-2.8,[16760688,10221468,12053759,16745305,16769186][y]);v.scale.setScalar(.56),r.push({pedestal:v,t:bn(v,"Work",h,.04)})}let a=0,l=!1;function c(){an||l||g.active||s===3||!t[n]||t[n][4][s]!==a||nu(a,n*3+s,()=>h(!0))}function h(y=!1){if(g.active)return;let _=t[n];if(!l){if(a&&a!==_?.[4][s])return nu(a,f(a),null);if(!(!_||a!==_[4][s])){if(s<3&&y!==!0)return c();s++,Ye(14+s*3),s===4?(n++,s=0,Gt(_[0],n===5&&Q.garden===4?"Your grandfather steps out of the night garden. The sun rises for both of you.":_[5],r[a].pedestal.position.clone(),4.6)):Ke(_[s]+" acquired"),Q.step=n,Q.craft=s,It()}}}function u(){let y=t[n];return y?s===0?"Gather "+y[1]:s===3?"Install "+y[3]:"Make "+y[s+1]:"Dawn restored"}function f(y){let _=ca.findIndex(b=>b[1]===y),v=ca.findIndex((b,S)=>b[1]===y&&(Q.boroughs?.[S]||0)<3);return v<0?_:v}let p=it("Gather",h),g=ry(i[0],e),x=it("Town atlas",()=>{_r(),K("#courseList")?.scrollIntoView?.({block:"start"})});Fn=()=>"<p>Walk on the mirror sea. Talk to the island keeper at human size. Grow into a giant with Q. Press Space to tow the island to a harbor. A gold harbor feeds the city. A blue harbor preserves the glass library. Rescue a second or third neighborhood for its letter. Install each finished piece at the observatory.</p>"+y1()+wi("Winter garden",yc.map(([y,,_],v)=>v<(Q.garden||0)?_:y),y=>y<(Q.garden||0))+wi("Glassmaker\u2019s notebook",t.map(y=>y[0]+". "+y[4].map(_=>e[_]).join(" \u2192 ")),y=>y<n);let m=ie(i[0]),d=t.map((y,_)=>{let v=An(m,(_-2)*1.26,5.4,-3,[10025727,16757849,11333753,16748735,16769423][_]);return v.scale.setScalar(.31),v});return{next(){return g.active?null:t[n]?.[4][s]},enter:g.enter,arrived(y){a=y,l=!1,c()},allowed:y=>y.to===4&&n<4?(Ke("Build the cradle first"),!1):!0,tick(y,_,v,b){a=_,l=!!b;let S=t[n],T=S?.[4][s];d.forEach((M,E)=>{M.visible=E<n,M.rotation.y=ft});let R=_>0&&_!==T,w=R?"Visit "+ca[f(_)][0]:s===3?u():"Visit town";if(r.forEach(({pedestal:M,t:E},C)=>{M.rotation.y=ft,M.visible=E.enabled=C===_&&(R||C===T)&&!l,E.el.textContent=w}),x.hidden=l||g.active,p.hidden=l||!R&&a!==T,p.textContent=w,Ft(S?S[0]+"    "+u()+" in "+e[T]+".":"The sun is home. Every world is open."),$t(e[_]+"    Depth "+v.length+"    "+n+" of 5"),Yt("Carrying "+(S?s?S[s].toLowerCase():"nothing":"sunlight")+(v.length?"    "+v.map(M=>e[M]).join(" \u203A "):"")),g.tick(_,v,b,n)){p.hidden=!0;for(let M of r)M.t.enabled=M.pedestal.visible=!1}return n===5&&(qt.material.uniforms.low.value.set(16767371),qt.material.uniforms.high.value.set(5676008)),n===5}}}var gc=[["The bell","My brother held the west door until his hands bled. This time I can hold it for him.",[-7,2],[7,2]],["The crossing","The keeper stole a second from everyone who entered. Follow the cold light.",[-10,-3],[0,4],[10,-3]],["The orchard","I planted three bells here. The roots remember the order.",[9,5],[-9,-3],[-3,2]],["Low tide","The tide recedes only when all four voices sing.",[-11,3],[-5,-3],[5,-3],[11,3]],["The choir","The youngest voice always starts last. Cross the amber marks before the blue ones.",[10,-4],[-10,4],[9,5],[-7,-3]],["One more morning","At last I hear his footsteps beyond the gate. He was holding it from the other side.",[-10,-3],[10,-3],[-5,3],[5,3],[0,-2]]],jh,Ld=()=>{},ha=!0;function U1(){let i=qt.material.uniforms;i.realm={value:nt},qt.material.fragmentShader=qt.material.fragmentShader.replace("void main()",`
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
 gl_FragColor=vec4(c,1.);`),O1(i),pr.groundColor.set(10781046),pr.color.set(12968703),Qt.color.set(16767895),Qt.shadow.radius=2;let e=[],t=[];J.traverse(l=>{l.isPoints&&(t.push(l),l.material.blending=Rs,l.material.depthWrite=!1),l.geometry?.type==="TorusGeometry"&&e.push(l)});let n=nt===2?.83:nt===0?.81:1.12;nt!==2&&(pr.intensity=1.12,Qt.intensity=3.15);let s=new Set;J.traverse(l=>{let c=l.material;!c||s.has(c)||!c.isMeshStandardMaterial||c.onBeforeCompile!==si.prototype.onBeforeCompile||(s.add(c),c.onBeforeCompile=h=>{h.uniforms.sunClock=To,h.vertexShader=`varying vec3 stonePos;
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
 #include <opaque_fragment>`)})});let r=[];function o(l,c,h,u,f,p){let g=new Wi(u,f,p);g.position.set(l,c,h),J.add(g),r.push(g)}if(!hn&&!Mt&&(nt===4&&Ki||nt===3)){for(let h of[-1,1])o(h*(nt===4?7:3),3,nt===4?2:-4,h<0?5300991:16750645,90,17);o(0,6,-10,16763750,165,24);let l=[],c=[];for(let h=0;h<170;h++){let u=h*2.4,f=26+h%23*2.2,p=6+27*(.5+.5*oe(h*2.8)),g=N(u)*f,x=oe(u)*f;l.push([g,p*.42-8,x,1.7,p,1.7,2105657,0,u,.06]),c.push([g,p*.92-8,x,1.77,.08,1.77,16763778,0,u])}if(Re(J,zt,l,!1),Re(J,zt,c,!1,new Ut),nt===4){let h=ie(J,0,12,-25);for(let u=0;u<9;u++)et(h,0,0,-u*.5,6+u*.88,u%2?16169829:8578047);for(let u=0;u<72;u++){let f=u*pe/36;Ae(h,16764805,10*oe(f),10*N(f),0,u%6?1:4,.079,.1,!0).rotation.z=f}h.name="orrery"}}!Mt&&nt===0&&o(0,6,-9,16755257,220,26);for(let l of e)l.material.isMeshBasicMaterial&&l.material.color.r>.7&&!l.material.userData.hot&&(l.material.color.multiplyScalar(1.8),l.material.userData.hot=!0);let a=J.getObjectByName("orrery");Ld=()=>{a&&(a.rotation.z=ft*.056),nt===2&&(pr.intensity=n+.32*(1-i.night.value),Qt.intensity=3.33-2.57*i.night.value);for(let l=0;l<t.length;l++)t[l].material.opacity=.68+.22*N(l+ft*.85)}}function F1(){let i=new mi(1,1,{type:oi.extensions.has("EXT_color_buffer_float")?Ps:xi,depthTexture:new Qs(1,1),samples:0}),e=new mi(1,1,{depthBuffer:!1}),t=e.clone(),n=new Dn(new ri(2,2)),s=new rr(-1,1,1,-1,0,1);n.frustumCulled=!1;let r={src:{value:i.texture},lightMap:{value:e.texture},depthMap:{value:i.depthTexture},texel:{value:new At},axis:{value:new At},flare:{value:new G},realm:{value:0}};function o(c){return new $n({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform sampler2D src,depthMap,lightMap;uniform vec2 texel,axis;uniform vec3 flare;uniform float realm;
 `+c})}let a=o(`void main(){
 vec3 c=vec3(0.);
 for(int i=-5;i<=5;i++){
 float f=float(i);vec3 rgb=texture2D(src,coord+f*axis).rgb;
 if(axis.x>0.)rgb=max(vec3(0.),rgb-.64)*.78;
 c+=rgb*exp(-.105*f*f);
 }
 gl_FragColor=vec4(c*.185,1.);}`),l=o(`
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
 }`);return()=>{let c=qn.width,h=qn.height;(i.width!==c||i.height!==h)&&(i.setSize(c,h),e.setSize(Math.ceil(c/4),Math.ceil(h/4)),t.setSize(e.width,e.height),r.texel.value.set(1/c,1/h));let u=se(.48,.34,-1).add(Se.position).project(Se);r.flare.value.set(u.x*.5+.5,u.y*.5+.5,u.z<1?1:0),oi.setRenderTarget(i),oi.render(lt?.stage?.set||J,Se),n.material=a,r.src.value=i.texture,r.axis.value.set(3/c,0),oi.setRenderTarget(t),oi.render(n,s),r.src.value=t.texture,r.axis.value.set(0,3/h),oi.setRenderTarget(e),oi.render(n,s),r.src.value=i.texture,n.material=l,oi.setRenderTarget(null),oi.render(n,s)}}function N1(){if(Ld(),!ha)return oi.render(lt?.stage?.set||J,Se);jh||(jh=F1()),jh()}function Tc(i,e,t){let n=k(i,new er(1,5),t,0,0,0,e);return n.material=n.material.clone(),n.material.flatShading=!1,Sr(n,0,16,8,.14),n.material.onBeforeCompile=s=>{s.vertexShader=`varying vec3 globePosition;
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
 #include <opaque_fragment>`)},n}function k1(i,e){let t=[],n=[],s=Bi(333);for(let[r,o,a,l,c,h,u]of e){for(let f=0;f<48;f++){let p=f*2.39996,g=s(2)-1,x=lu(1-g*g),m=.16+s(.21);t.push([r+oe(p)*x*l,o+g*c,a+N(p)*x*h,l*m,c*m*.62,h*m,u,s(.83),p,s(1)-.5])}n.push([r,o-c*.9,a,.12*l,c*1.8,.12*h,5649719,.3,r,.5])}Re(i,xt,t,!1,new ir),Re(i,De,n)}var Qh;function O1(i){typeof window>"u"||(Qh??=new $o().load(new URL("firmament.png",document.currentScript?.src||document.querySelector('script[src*="game.js"]')?.src||location.href).href),Qh.colorSpace=Jn,i.stars={value:Qh},i.board={value:+!!Mt},qt.material.fragmentShader=`uniform sampler2D stars;uniform float board;
`+qt.material.fragmentShader.replace("gl_FragColor=vec4(c,1.);",`
 vec3 facing=normalize(v*mat3(viewMatrix));
 vec2 galactic=vec2(.5+atan(v.x,-v.z)/6.283185,.5+asin(clamp(v.y,-1.,1.))/3.14159);
 vec2 envelope=.5+facing.xy*vec2(.62,.81);
 vec2 skyUV=mix(galactic,envelope,board);
 vec3 vapor=texture2D(stars,skyUV).rgb;
 float blendAmount=board>.5?1.:smoothstep(0.,.1,min(galactic.x,1.-galactic.x));
 float exposed=realm==1.?1.:(realm==3.||realm==4.? .68:night*.65);
 vec3 ink=realm==3.?vec3(1.8,.56,1.56):realm==4.?vec3(.61,.8,1.47):vec3(1.1);
 c=mix(c,c*(board>.5?.06:.33)+vapor*ink*1.6,exposed*blendAmount);
 gl_FragColor=vec4(c,1.);`))}function Dd(i){return new $n({transparent:!0,depthWrite:!1,uniforms:{sea:{value:ai(i)},clock:To,fogLight:{value:J.fog.color}},vertexShader:`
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
 }`})}function B1(i,e){let n=[],s=[8690262,13804355,10857347,9665953,11514942,14853715,7639649,11898550,13481559],r="",o=new Sn,a=new _n;a.setAttribute("position",new Kt([-.046,0,0,.046,0,0,-.03,.62,.073,.03,.62,.073,0,1,.215],3)),a.setIndex([0,2,1,1,2,3,2,4,3]),a.computeVertexNormals();let l=new ir({side:Un});l.onBeforeCompile=c=>{c.uniforms.clock=To,c.vertexShader=`uniform float clock;
`+c.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 vec3 stem=instanceMatrix[3].xyz;
 transformed.x+=.18*sin(clock*2.+stem.x*.68+stem.z*.31)*position.y*position.y;`)};for(let c=0;c<9;c++){let h=new Jr(a,l,2400);h.receiveShadow=!0,h.frustumCulled=!1,J.add(h),n.push(h)}return()=>{let c=Math.round(L.x/16),h=Math.round(L.z/16),u=c+"/"+h,f=ha&&L.y-i(L.x,L.z)<20;for(let g of n)g.visible=f;if(!f||u===r)return;r=u;let p=[];for(let g=c-1;g<=c+1;g++)for(let x=h-1;x<=h+1;x++){let m=n.find(v=>v.userData.x===g&&v.userData.z===x);if(m){p.push(m);continue}let d=n.find(v=>!p.includes(v)&&(v.userData.x==null||$e(v.userData.x-c)>1||$e(v.userData.z-h)>1));d.userData={x:g,z:x},p.push(d);let y=Bi(14e4+g*491+x),_=0;for(let v=0;v<2400;v++){let b=(g+y()-.5)*16,S=(x+y()-.5)*16,T=i(b,S);T<.28||T>58||$e(b)<36&&$e(S)<36||(o.position.set(b,T-.062,S),o.rotation.y=y(sn),o.scale.set(1.1,.3+y(.72),1),o.updateMatrix(),d.setMatrixAt(_,o.matrix),d.setColorAt(_++,ai(s[e(b,S)]).multiplyScalar(.46+y(.84))))}d.count=_,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}}function z1(i,e){let t=ie(),n=[13189670,16767619,1602415],s=[];for(let o=0;o<7;o++){let a=ie(t);s.push(a),k(a,xe,6764849,0,.06,0,.43,.28,1.43),k(a,De,6963253,0,1.21,0,.04,2.4,.04);let l=new _n;l.setAttribute("position",new Kt([0,.57,-.06,0,2.37,0,.16,.74,1.12,-.09,.6,-.84,0,2.28,-.04,0,.61,0],3)),l.computeVertexNormals(),k(a,l,new jn({color:n[o%3],side:Un}))}let r=[];for(let o=0;o<18;o++){let a=o%2?1:-1,l=a*(6.52+o%3*.12),c=9-o*1.92;k(i,De,7554600,l,2,c,.053,6,.053);let h=Ae(i,n[o%3],l+a*.53,4.27,c,1.06,1.37,.048);r.push(h),Ae(i,16758595,l+a*.53,3.67,c,1.12,.084,.067,!0)}return o=>{t.visible=e.position.y>-1.51,t.position.y=e.position.y,s.forEach((a,l)=>{let c=39-(o*1.4+l*12)%84;a.position.set(7*N(c*.13)+N(l*3.45)*.47,.065*N(o*1.7+l),c),a.rotation.set(.032*N(l+o),Math.atan(.91*oe(c*.13)),.065*oe(o*1.7+l))}),r.forEach((a,l)=>a.rotation.y=.29*N(o*2+l))}}function Ud(i){let t=new Float32Array(5850),n=new _n,s=new kn(t,3);n.setAttribute("position",s);let r=i.region===10||i.region===1,o=new qo(n,new $s({color:r?16777215:10676479,opacity:r?.59:.38,transparent:!0,depthWrite:!1})),a=Bi(i.code+37),l=Rt(975,()=>[a(46),a(30),a(48)]);return o.frustumCulled=!1,J.add(o),(c,h)=>{if(o.visible=h,!!h){for(let u=0;u<975;u++){let[f,p,g]=l[u],x=6*u,m=(f+c*4)%46-23,d=15-(p+c*(r?3:20))%30;t[x]=m,t[x+1]=d,t[x+2]=g-24,t[x+3]=m+(r?.072:.151),t[x+4]=d-(r?.08:.79),t[x+5]=g-24}s.needsUpdate=!0,o.position.copy(L)}}}var Ec=-999,Qn=null,Mt=!1,pc=0,eu=0,Bt;var mu=[["Salt delta","River of glass","Cradle valley","Rose quarry","Stone gardens","Wind terraces","Floodplain","Amber caves","Twin marshes","Clock forest","Sunken capital","Headwaters"],["Perihelion","Pale giants","Reef of moons","The divide","Coronal sea","Nebula nine","Graveyard","Hall of ice","Falling stars","Red tide","Binary dawn","Aphelion"],["Redleaf basin","Starfall cliffs","Juniper coast","Knife ridge","Honey terraces","Copper wood","Lavender reach","Wind cathedral","Iris marsh","Black sails","White teeth","Saffron flats"],["Sea glass","Moth lantern","Winter seed","Black mirror","Fountain","Paper sun","Cloud pearl","Ivory tower","Rain barrel","Snow globe","Prism garden","Grand Orrery"],["The pier","Embalmer","Ash fields","Priory","Silent wells","The vault","Chapel","Iron bridge","Lighthouse","River mouth","The choir","Last crossing"]],Mo=[["Water remembers","The inland sea has receded. Reach back into the past and reroute the aqueducts before the wells run dry.","A heron lands beside the first full cistern. A village can return."],["Drift pilots","The last courier missed her burn. Trace her route and carry her cargo through the gravity wells.","The mail pod opens. Families read their first letters in years."],["The great migration","Something is driving the animals out of their homes. Lead the stragglers across the valley before the herds separate.","At the edge of the valley, the herd answers your call."],["The light inside","A mirror broke inside the last snow globe. Restore the paths of light that keep the sleeping cities warm.","The smallest window in the smallest house lights up."],["The ferryman","Each door remembers who stood at its threshold. Leave echoes at the seals to guide the lost through the maze.","A boat slips from the pier with every seat filled."]];function Bi(i){let e=(i+1)*1597334677>>>0;return(t=1)=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296*t)}function Rt(i,e){return Array.from({length:i},(t,n)=>e(n))}var Fd=i=>"elsewhere.atlas.1."+i;function Nd(i){try{return JSON.parse(localStorage.getItem(Fd(i)))||{}}catch{return{}}}function V1(){try{localStorage.setItem(Fd(nt),JSON.stringify(Qn))}catch{}}function Ji(){Mt&&(Qn.runs[Mt-1]=Bt,V1())}function xc(i){Mt&&Ji(),hn=!1,Mt=i,Ei(nt)}function H1(i){if(Qn=Nd(i),Qn.runs??={},Bn.oninput=null,Bn.setAttribute?.("aria-label",Mt&&i===1?"Heading":"Time"),pc=0,eu=4,K("#trips").textContent=Mt?"Atlas":"Expeditions",K("#choose").textContent=Mt?"Story":"Games",K("#reset").textContent=Mt?"Retry leg":"\u21BB Retry",K("#fresh").hidden=!!Mt,K("#replay").hidden=!!Mt,!Mt){[Qx,e1,Pd,n1,Ki?i1:l1][i]();return}let e=Mt-1,t=Math.floor(e/12),n=e%12;Bt=Qn.runs[e]??={leg:0,seconds:0,errors:0},Qn.recent=e,Bt.done&&(Bt.leg=0,Bt.done=!1,Bt.errors=Bt.seconds=0,Bt.camp=0,Bt.assists=0);let s=Bt.leg,r=6+Math.floor(n/3)+Math.floor(t/4),o=Math.min(11,Math.floor((t+n)/2)+Math.floor(s/4)),a={id:e,region:t,index:n,leg:s,count:r,difficulty:o,name:mu[i][t],code:1+e*37+s+nt*100003};a.random=Bi(a.code);let l=a.name+"    Route "+(n+1);K("#chapter").textContent=l;let c=Mo[i],h=!1;a.hint=()=>{Bt.assists=(Bt.assists||0)+1,Ji()},a.fail=()=>{Bt.errors++,Ji()},a.advance=()=>{if(h)return;h=!0,Bt.leg++,Bt.best=Bt.leg===r?ln(Bt.best||1/0,Bt.seconds):Bt.best,Bt.leg===r&&(Bt.done=!0,Bt.clean=Bt.clean||!Bt.errors&&!Bt.assists),Ji(),Ye(19),Ye(26),K("#tools").replaceChildren(),Bn.hidden=!0;let p=Bt.done;for(let g of da)g.enabled=!1;ps=null,Ft(p?c[2]:"Checkpoint saved. Continue when ready."),$t(p?"Expedition complete":Bt.leg+" of "+r+" complete"),Yt(l+"    "+bc(Bt.seconds)+"    "+Bt.errors+" misses    "+(Bt.assists||0)+" assists"),Xn=()=>{},zn(p?"Return to atlas":"Continue",()=>{p?gu():Ei(nt)}),p&&Gt(a.name,c[2],null,4.4)},a.status=p=>Yt(s+1+" of "+r+"    "+p),[W1,Y1,$1,X1,J1][i](a);let u=Xn;Xn=p=>{h||(!document.hidden&&p>0&&(ft-Ec<24||Object.values(nn).some(Boolean)||Ti.some(Boolean))&&(Bt.seconds+=p,Qn.active=(Qn.active||0)+p,pc+=p,pc>eu&&(eu=pc+5,Ji())),u(p))};let f=Fn;Fn=()=>"<h3>"+l+"</h3><p>"+c[1]+"</p><p>Leg "+(s+1)+" of "+r+"    "+bc(Bt.seconds)+" in this expedition    "+Bt.errors+" misses    "+(Bt.assists||0)+" assists</p>"+(f?.()||""),Ji()}function bc(i){return Math.floor(i/60)+"m "+Math.floor(i%60)+"s"}function gu(){if(!K("#book").hidden){K("#book").hidden=!0;return}_r(),K("#replay").hidden=K("#fresh").hidden=!0,K("#manual").hidden=!0,K("#tabs").hidden=!0;let i=Qn.recent||0,e=Object.values(Qn.runs),t=e.filter(s=>s.best!=null).length,n=s=>{K("#entries").innerHTML="<small>"+wc[nt]+" expeditions</small><h2>"+Mo[nt][0]+"</h2><p>"+Mo[nt][1]+"</p><p>"+t+" of 144 finished    "+e.filter(a=>a.clean).length+" flawless    "+bc(Qn.active||0)+' active</p><div class="row" id="quick"></div><hr><div class="row" id="region"></div><div id="atlasGrid"></div><p>Choose any route. Each leg saves automatically when you finish it. Your story has a separate save.</p>';function r(a,l,c){let h=document.createElement("button");return h.textContent=l,h.onclick=c,K(a).append(h),h}r("#quick",Mt?"Back to story":"Keep playing story",()=>{hn?Rc(!1):Mt?xc(0):_r()});let o=Qn.runs[i];o?.done||(r("#quick",o?"Continue route "+(i+1):"Begin route 1",()=>xc(i+1)).className="active"),r("#region","\u2039 Prev",()=>n((s+11)%12)),r("#region",s+1+"    "+mu[nt][s],()=>{}),r("#region","Next \u203A",()=>n((s+1)%12));for(let a=0;a<12;a++){let l=s*12+a,c=Qn.runs[l],h=6+Math.floor(a/3)+Math.floor(s/4),u=c?.done?"Replay    "+bc(c.best):c?.leg?"Resume    "+c.leg+" of "+h:h+" legs",f=r("#atlasGrid","",()=>xc(l+1));f.innerHTML="<strong>"+String(l+1).padStart(3,"0")+(c?.clean?" \u2726":c?.best?" \u2713":"")+"</strong>"+u,c&&!c.done&&(f.className="active")}};n(Math.floor(i/12))}K("#trips").onclick=gu;K("#choose").onclick=()=>{Fs(!1),hn?Rc(!1):Mt?xc(0):document.body.classList.toggle("switching")};K("#quality").onclick=()=>{ha=!ha,K("#quality").textContent=ha?"FX on":"FX off"};function G1(){if(!Mt){C1();return}let i="arrival"+nt;Bt.seen&&_o.has(i)||(_o.add(i),Bt.seen=!0,Ji(),Gt(mu[nt][Math.floor((Mt-1)/12)],Mo[nt][1],null,5))}function Ac(i){Ns(...[[1325928,16757619],[395300,4079710],[2381945,15445129],[2364478,13330321],[1052969,6771301]][nt],.006),qt.material.uniforms.night.value=nt===0?.18:.86,Us(2200);let t=[];for(let s=0;s<160;s++){let r=ve(0,sn),o=ve(48,115),a=ve(1,4),l=ve(3,26);t.push([o*N(r),-8,o*oe(r),a,l,a,3028294,0,r,.09])}(nt===0||nt===4)&&Re(J,nt===4?zt:xt,t,!1),qt.material.uniforms.high.value.offsetHSL(i.region*.037,0,0),qt.material.uniforms.low.value.offsetHSL(i.region*.037,0,0);let n=new Wi([16760680,9038591,16768899,16752093,7065087][nt],240,38);n.position.set(-5,9,-4),J.add(n)}function Cc(i,e=.8){let t=i*(1.1+dt(0,1.38-Se.aspect)*.4);Se.position.set(0,t*N(e),t*oe(e)),Se.lookAt(0,0,0)}function xu(i,e){let t={obj:i,fn:e,enabled:!0,range:300};return da.push(t),t}var Mc=[[0,-1],[1,0],[0,1],[-1,0]];function Ds(i,e,t){let n=i%t+Mc[e][0],s=Math.floor(i/t)+Mc[e][1];return n<0||s<0||n>=t||s>=t?-1:s*t+n}function kd(i,e){let t=Math.floor(e(i*i)),n=Rt(i*i,()=>[]),s=new Set([t]),r=[t];for(;r.length;){let o=Math.floor(e(r.length)),a=r[o],l=Rt(4,u=>u).filter(u=>Ds(a,u,i)>=0&&!s.has(Ds(a,u,i)));if(!l.length){r.splice(o,1);continue}let c=l[Math.floor(e(l.length))],h=Ds(a,c,i);s.add(h),r.push(h),n[a].push(c),n[h].push((c+2)%4)}return{start:t,lanes:n}}function W1(i){Ac(i);let e=4+Math.floor(i.difficulty/3),t=i.random,{start:n,lanes:s}=kd(e,t),r=Rt(e*e,S=>S===n?0:Math.floor(t(4))),o=2.25,a=[],l=0,c=[],h=[],u=0,f=0,p=-1;pa(1467515,-1.8);let g=ie(),x=[12810568,3971205,6317198],m=i.difficulty<2?1:i.difficulty<7?2:3,d=Rt(e*e,S=>S%m),y=it("Next era",()=>{l=(l+1)%m,v()});y.hidden=m===1;function _(S){if(S!==n){if(d[S]!==l){Ke("Switch to "+["dawn","noon","dusk"][d[S]]);return}a.push(S),r[S]=(r[S]+1)%4,Ye(10+S%e),f++,v()}}for(let S=0;S<e*e;S++){let T=(S%e-(e-1)/2)*o,R=(Math.floor(S/e)-(e-1)/2)*o,w=ie(g,T,0,R),M=ie(w),E=ie(M);Ae(w,2503489,0,-1.12,0,2.17,2.2,2.17);let C=Ae(w,x[d[S]],0,0,0,2.11,.19,2.11),D=new Ut({color:16245171});k(E,De,D,0,.15,0,.24,.13,.24);for(let z of s[S]){let q=ie(E);q.rotation.y=-z*pe/2,Ae(q,3159108,0,.12,-.54,.53,.12,1.14),Ae(q,D,0,.2,-.54,.24,.06,1.14)}let U=ie(w);S===n?An(U,0,.95,0,10289151).scale.setScalar(.51):s[S].length===1&&(k(U,De,16767650,0,.51,0,.28,.68,.28),k(U,Tt,14052152,0,1,0,.46,.48,.46));let B=k(w,xt,x[d[S]],-.76,.19,-.76,.12,.12,.12,!0);xu(w,()=>_(S)),c.push({a:E,light:D,top:C,crown:U,marker:B,tile:w})}function v(){let S=new Set([n]);for(let T of S)for(let R of s[T]){let w=(R+r[T])%4,M=Ds(T,w,e);M>=0&&s[M].includes((w+6-r[M])%4)&&S.add(M)}u=S.size,c.forEach(({a:T,light:R,top:w,marker:M},E)=>{T.rotation.y=-r[E]*pe/2,R.color.set(S.has(E)?3599359:16770474).multiplyScalar(S.has(E)?2.15:.83),w.material=wo[x[d[E]]+!1],w.visible=d[E]===l||E===n,M.visible=!w.visible}),u===e*e&&i.advance()}zn("Undo",()=>{if(!a.length)return;let S=a.pop();r[S]=(r[S]+3)%4,v()}),it("Trace fault",()=>{let S=s.findIndex((T,R)=>T.some(w=>!T.includes((w+r[R])%4)));S>=0&&(p=S,l=d[S],v(),Ke("Turn the raised tile "+(4-r[S])+" times"),i.hint())}),Fn=()=>"<p>Turn tiles to connect every channel to the crystal. Blue channels carry water. In later regions each era unlocks a different set of raised tiles. All three eras share one network.</p>",K("#keys").textContent="Click a tile to turn it clockwise    Space undoes one turn";function b(){Cc(e*2.88,1.12);for(let[S,T]of c.entries())T.tile.position.y=pn(T.tile.position.y,S===p?.38:T.top.visible?.12:0,.16),S===p&&!s[S].some(R=>!s[S].includes((R+r[S])%4))&&(p=-1);qt.material.uniforms.night.value=l*.34,Ft(m===1?"Turn the aqueducts. Supply every tile with blue water.":"Turn raised tiles. Change era to reach the others."),i.status(u+" of "+e*e+" irrigated"),$t(["Dawn","Noon","Dusk"][l]+"    "+f+" turns")}Xn=b,b(),v()}function X1(i){Ac(i);let e=i.random,t=4+Math.floor(i.difficulty/4),n=i.difficulty>=7?3:2,s=i.index%4,r=["Cross","Diagonals","Row and column","Ring"][s],o=Rt(t*t,y=>Rt(t*t,_=>{let v=$e(y%t-_%t),b=$e(Math.floor(y/t)-Math.floor(_/t));return[v+b<=1,v===b&&v<=1,v===0||b===0,dt(v,b)<=1][s]?_:-1}).filter(_=>_>=0)),a=Rt(t*t,()=>0),l=[],c=Rt(t*t,()=>0),h=-1,u=0;function f(y,_){for(let v of o[y])c[v]=(c[v]+n+_)%n;a[y]=(a[y]+n+_)%n}function p(){if(c.flatMap((_,v)=>_?[v]:[]).length<4)return!0;for(let _=0;_<a.length;_++){f(_,1);let v=c.flatMap((S,T)=>S?[T]:[]),b=v.length===0||v.every(S=>c[S]===n-1)&&o.some(S=>S.length===v.length&&S.every((T,R)=>v[R]===T));if(f(_,-1),b)return!0}return!1}for(let y=0;y<64;y++){a.fill(0),c.fill(0);for(let _=0;_<6+i.difficulty+i.leg+i.id%3;_++)f(Math.floor(e(t*t)),1);if(!p())break}let g=[],x=[16762730,5560831,16671932];function m(y){l.push(y),f(y,1),h=-1,u++,Ye(12+2*(y%t)),c.every(_=>!_)&&i.advance()}let d=ie();for(let y=0;y<t*t;y++){let _=y%t,v=Math.floor(y/t),b=ie(d,(_-(t-1)/2)*3,0,(v-(t-1)/2)*3),S=k(b,De,1382199,0,-.48,0,1.23,.77,1.23),T=k(b,new Gi(1.04,24,18),new Jo({color:11262716,transparent:!0,opacity:.18,depthWrite:!1,roughness:.12,metalness:.42}),0,.74,0),R=ie(b,0,.6,0),w=new Ut({color:16777215}),M=et(b,0,.04,0,1.16);M.material=w,M.rotation.x=pe/2;let E=k(R,new tr(.64),w);for(let D=0;D<7;D++)k(R,xt,w,.72*oe(D*.9),.09*N(D*2),.72*N(D*.9),.067);let C=et(b,0,.77,0,.92);C.material=w,xu(b,()=>m(y)),g.push({m:w,inner:R,a:b,satellite:C,gemShape:E})}zn("Undo",()=>{l.length&&f(l.pop(),-1),h=-1}),it("Reveal move",()=>{h=a.findIndex(y=>y!==0),h>=0&&(i.hint(),Ke("Turn the raised star "+(n-a[h])+" time"+(n-a[h]>1?"s":"")))}),Fn=()=>"<p>A click changes the selected globe and its neighbors in the indicated pattern. Turn every globe gold. The late puzzles add pink between blue and gold. The raised hint always has a route back to gold.</p>",K("#keys").textContent="Click to change a group    Space to undo",Xn=()=>{Cc(t*3.94,1.1);let y=0;g.forEach(({a:_,m:v,inner:b,satellite:S,gemShape:T},R)=>{let w=c[R];w||y++,v.color.set(x[w]).multiplyScalar(1.64),b.rotation.y=ft*(w+1)*.36,S.rotation.x=w===0?1.55:w===1?.19:-.72,_.position.y=pn(_.position.y,R===h?.85:0,.12),T.scale.y=w===0?.58:1.16}),Ft("Turn every globe gold. Each move affects a "+r.toLowerCase()+"."),i.status(y+" of "+c.length+" restored"),$t(r+"    "+u+" turns    "+(n===2?"Blue \u2192 gold":"Blue \u2192 pink \u2192 gold"))}}function su(i,e,t,n=se(-11,.65,0)){let s=n.x,r=n.z,o=oe(e)*t,a=N(e)*t,l=[se(s,.65,r)];for(let c=0;c<900;c++){for(let h of i){let u=h.x-s,f=h.z-r,p=u*u+f*f;if(p<h.s*h.s)return l;let g=h.mass/((p+.24)**1.5*90);o+=u*g,a+=f*g}if(s+=o/90,r+=a/90,$e(r)>9.7||$e(s)>12.5)return l;l.push(se(s,.65,r))}return l}function q1(i){let e=i.random;for(let n=0;n<40;n++){let s=Rt(2+Math.floor(i.difficulty/4),c=>({x:-5+3.7*c+e(1.6),z:(c%2===0?-1:1)*(1.5+e(4.3)),s:.82+e(1.05),mass:28+e(65)})),r=(Math.floor(e(101))-50)*pe/180,o=5+Math.floor(e(60))*.1,a=su(s,r,o),l=a.findIndex(c=>c.x>9.4);if(l>0)return{wells:s,angle:r,power:o,trace:a.slice(0,l+1)}}let t=[{x:0,z:-4,s:1.5,mass:42},{x:0,z:4,s:1.5,mass:42}];return{wells:t,angle:0,power:9,trace:su(t,0,9).filter(n=>n.x<=10)}}function Y1(i){Ac(i);let e=q1(i),{wells:t}=e,n=Rt(2+Math.floor(i.difficulty/4),M=>e.trace[Math.round((e.trace.length-1)*(M+1)/(2+Math.floor(i.difficulty/4)))]),s=[];for(let[M,E]of t.entries()){let C=ie(J,E.x,.65,E.z);Tc(C,E.s,[14179897,5416644,12089009,7843455][M]);let D=et(C,0,0,0,E.s*1.43);D.rotation.x=1.24,D.rotation.y=M,s.push(C)}let r=n.map((M,E)=>{let C=ie(J,...M.toArray()),D=et(C,0,0,0,.92,10158079);D.rotation.x=pe*.5;let U=et(C,0,0,0,.77,16318463);return U.rotation.x=pe*.5,E===n.length-1&&An(C,0,0,0).scale.setScalar(.52),C}),o=ie();k(o,Tt,16774064,0,0,0,.22,.91,.22,!0).rotation.z=-pe/2;let a=k(o,xt,6155775,-.48,0,0,.29,.12,.14,!0),l=[],c=Rt(100,()=>k(J,xt,14743551,0,0,0,.044,.044,.044,!0)),h=0,u=8,f=0,p=0,g=!1,x=!1,m=i.difficulty>=2||i.leg>=2,d=se(-11,.65,0),y=()=>{if(!p)return[e.angle*180/pe,e.power];let M=e.trace.indexOf(n[p-1]),E=e.trace[M].clone().sub(e.trace[M-1]).multiplyScalar(90);return[Math.atan2(E.z,E.x)*180/pe,E.length()]};function _(){[h,u]=y(),x=!0,S(),Ke("Flight computer aligned")}let v=ie(o);for(let M of[-1,1])k(v,xt,8112895,-.14,0,M*.23,.39,.08,.14,!0),k(v,Tt,16756066,-.5,0,M*.23,.1,.56,.1,!0).rotation.z=pe/2;let b=Rt(28,()=>k(J,xt,7536639,0,0,0,.1,.06,.1,!0));function S(){l=su(t,h*pe/180,u,d),c.forEach((M,E)=>{M.visible=E*4<l.length,M.visible&&M.position.copy(l[E*4])}),Bn.value=500+h/(p?.36:.14),o.position.copy(l[0]),o.rotation.y=-h*pe/180}function T(M,E){if(g)return;x=!1;let C=p?180:70;h=vt(h+M,-C,C),u=vt(Math.round((u+E)*10)/10,p?1:4,p?30:13),S()}function R(){if(g){w();return}f=0,g=!0,Ye(16)}function w(){g=!1,x&&(p=0,d=se(-11,.65,0),x=!1),i.fail(),Ke(p+" gates cleared. Adjust your course."),m||(p=0),f=0,S()}zn("Launch",R),it("\u2212 2\xB0",()=>T(-2,0)),it("+ 2\xB0",()=>T(2,0)),it("\u2212 thrust",()=>T(0,-.25)),it("+ thrust",()=>T(0,.25)),it("Navigator",()=>{g||(i.hint(),_())}),Bn.hidden=!1,Bn.value=500,Bn.oninput=()=>T(Math.round((+Bn.value-500)*(p?.36:.14))-h,0),ps=M=>{M==="KeyA"&&T(-1,0),M==="KeyD"&&T(1,0),M==="KeyW"&&T(0,.1),M==="KeyS"&&T(0,-.1)},Fn=()=>"<p>Set your heading and thrust to cross the gates from left to right. Dots preview the first part of your trajectory. Heavy worlds bend the route. Later routes dock at each ring. Set a new heading and speed before you leave. Navigator flies a valid route and counts as an assist.</p>",K("#keys").textContent="A and D heading    W and S thrust    Space launch or abort",S(),Xn=M=>{if(Cc(24,1.38),b.forEach((E,C)=>{let D=Math.floor(f)-C*2;E.visible=g&&D>=0&&D<l.length,E.visible&&(E.position.copy(l[D]),E.scale.setScalar(.094*(1-C/28)))}),s.forEach((E,C)=>E.rotation.y=ft*.09*(C+1)),r.forEach((E,C)=>{E.rotation.y=ft,E.visible=C>=p}),a.scale.x=.34+.16*N(ft*37),g){let E=f+M*90;for(let C=Math.floor(f)+1;C<=Math.floor(E);C++){if(C>=l.length){w();return}o.position.copy(l[C]);let D=l[C].clone().sub(l[C-1]);if(o.rotation.y=-Math.atan2(D.z,D.x),l[C].distanceTo(n[p])<.91){if(Ye(14+p*4),p++,p===n.length){i.advance();return}if(m&&!x){d=n[p-1],f=0,g=!1,h=0,u=8,S(),Ke("Docked. Set the next burn.");return}}}f=E}Ft(m?"Dock at each ring. Adjust your next burn before launch.":"Bend your flight through all "+n.length+" rings. Avoid the planets."),i.status(p+" of "+n.length+" gates"),$t(Math.round(h)+"\xB0    "+u.toFixed(1)+" thrust"),mn.textContent=g?"Abort":"Launch"}}function Z1(i){let e=6+Math.floor(i.difficulty*.5),t=i.random,{start:n,lanes:s}=kd(e,t),r=[n],o={};o[n]=-1;for(let u of r)for(let f of s[u]){let p=Ds(u,f,e);o[p]===void 0&&(o[p]=u,r.push(p))}let a=r.pop(),c=r.filter(u=>u!==n&&s[u].length===1).concat(r.filter(u=>u!==n&&s[u].length>1)),h=[];for(;h.length<2+Math.floor(i.difficulty/3);)h.push(c.splice(Math.floor(t(ln(c.length,8))),1)[0]);return{n:e,start:n,lanes:s,seals:h,exit:a,pred:o}}function J1(i){Ac(i);let{n:e,start:t,lanes:n,seals:s,exit:r}=Z1(i),o=t,a=[t],l=[],c=0,h=o,u=U=>se((U%e-(e-1)/2)*2,.56,(Math.floor(U/e)-(e-1)/2)*2),f=[],p=[],g=[],x=[];n.forEach((U,B)=>{let z=u(B);p.push([z.x,-.48,z.z,1.98,.86,1.98,B%2?3556958:2502729]);let q=Ae(J,new Ut({transparent:!0,opacity:0,depthWrite:!1}),z.x,.16,z.z,1.96,.04,1.96);xu(q,()=>{b.length||c>0||(b=m(B))});for(let O of[0,1,2,3]){if(U.includes(O)||O===0&&B>=e||O===3&&B%e!==0)continue;let W=z.x+Mc[O][0],te=z.z+Mc[O][1];f.push([W,.38,te,O%2?.14:2.06,.85,O%2?2.06:.14,8939612]),g.push([W,.83,te,O%2?.06:2,.042,O%2?2:.06,16759157])}}),Re(J,zt,f),Re(J,zt,p),Re(J,zt,g,!1,new Ut);function m(U){let B=new Map([[o,[]]]);for(let[z,q]of B){if(z===U)return q;for(let O of n[z]){let W=Ds(z,O,e);B.has(W)||B.set(W,[...q,W])}}return[]}function d(U){let B=ie();return k(B,Tt,U,0,0,0,.38,1,.38,!0),k(B,xe,U,0,.54,0,.24,.24,.24,!0),B}let y=d(16740918);y.position.copy(u(o));let _=et(J,...u(t).toArray(),.67);_.rotation.x=pe/2;let v=An(J,...u(r).toArray());v.scale.setScalar(.6);let b=[],S=0,T=0,R=s.map(U=>{let B=et(J,...u(U).toArray(),.69,9299967);return B.rotation.x=pe/2,B}),w=Rt(Math.min(4,Math.floor((i.difficulty+1)/3)),U=>{let B=ie();k(B,xe,16724553,0,0,0,.39,.39,.39,!0),et(B,0,0,0,.6,16724553).rotation.x=pe/2;let z=Rt(e*e,W=>W).filter(W=>W!==t&&W!==r&&!s.includes(W)),q=z[Math.floor(i.random(z.length))],O=[q];for(let W=0;W<5;W++){let te=n[q];q=Ds(q,te[Math.floor(i.random(te.length))],e),O.push(q)}return{t:B,route:O.concat(O.slice(1,-1).reverse())}});function M(){if(s.indexOf(o)<0||c>0||l.some(B=>B.end===o)){Ke("Stop on an empty cyan seal first");return}l.push({end:o,steps:a.slice(),pawn:d(8519679)}),E(),Ye(22)}function E(){b=[],o=h=t,y.position.copy(u(t)),a=[t],c=S=0}zn("Rewind",M),it("Return to entrance",E),it("Undo echo",()=>{l.length&&J.remove(l.pop().pawn),E()});function C(U){c>0||!n[o].includes(U)||(b=[Ds(o,U,e)])}ps=U=>C(["KeyW","KeyD","KeyS","KeyA"].indexOf(U)),K("#keys").textContent="Click a floor tile to walk    WASD step    Space rewind",it("Freeze sentries",()=>{w.length&&(i.hint(),w.forEach(U=>U.t.visible=!1),w.length=0,Ke("Sentries frozen"))}).hidden=!w.length,Fn=()=>"<p>Send the orange keeper to a cyan ring. Rewind to leave a copy. Once all rings hold echoes, reach the gold exit. Red sentries reset the active walk. You can make short moves to wait for a gap.</p>",Xn=U=>{Cc(e*2.77,1.29),S+=U,!c&&b.length&&(h=o,o=b.shift(),c=.21,a.push(o)),c=dt(0,c-U),y.position.lerpVectors(u(h),u(o),1-c/.21),l.forEach(z=>{let q=S/.21,O=ln(z.steps.length-1,Math.floor(q));z.pawn.position.lerpVectors(u(z.steps[O]),u(z.steps[ln(O+1,z.steps.length-1)]),q%1)}),T=0,R.forEach((z,q)=>{let O=l.some(W=>W.end===s[q]&&S>=(W.steps.length-1)*.21);O&&T++,z.visible=!O});let B=T===s.length;for(let[z,q]of w.entries()){let O=S*(1.2+z*.2),W=Math.floor(O)%q.route.length;q.t.position.lerpVectors(u(q.route[W]),u(q.route[(W+1)%q.route.length]),O%1),!B&&o!==t&&!s.includes(o)&&y.position.distanceTo(q.t.position)<.57&&(E(),i.fail(),Ke("Caught. Your echoes remain."))}if(v.rotation.y=ft,v.scale.setScalar(B?.88:.39),!c&&o===r&&B){i.advance();return}Ft(B?"Reach the gold exit.":l.length===R.length?"Wait for the echoes to arrive.":"Walk to each cyan seal and rewind."+(w.length?" Dodge red sentries.":"")),i.status(T+" of "+R.length+" seals"),$t(D())};function D(){return a.length-1+" steps    "+l.length+" echoes"}}function K1(i){let e=i.random,t=[[0,0],[-500,570],[-615,-610],[-495,154],[624,23],[10,-635],[-20,650],[158,-318],[-652,3],[-655,-316],[632,-595],[647,689]],[n,s]=t[i.region];n+=e(290)-145,s+=e(290)-145;let r=e(sn),o=4+Math.floor(i.difficulty/3),a=Rt(o,(c,h)=>{r+=e(1.95)-.975;let u=118+e(128);function f(p){return $e(p)>923?Math.sign(p)*(1846-$e(p)):p}return n=f(n+N(r)*u),s=f(s+oe(r)*u),[n,s]}),l=1+(i.index+i.region*3+i.leg*5)%11;return{points:a,species:l}}function $1(i){Pd(i)}function j1(i,e,t,n,s,r){let{points:o,species:a}=K1(i),l=s(a),c=Bt.camp||0,h=Rt(3,E=>{let C=br(a);return J.add(C),C.scale.multiplyScalar(.63+E*.065),C}),u=An(J,0,0,0,10747869),f=!1,p=0,g=!1,x=0,m=0,d=Rt(26,()=>k(J,xt,10485759,0,0,0,.115,.1,.27,!0)),y=et(J,0,0,0,7,9502707);y.rotation.x=pe/2;let _=o[dt(0,c-1)],v=se(),b=Ud(i);L.set(_[0],e(..._),_[1]+18);function S(){let E=o[c];v.set(E[0],e(...E),E[1]),n.visible=!0,n.position.copy(v),y.position.copy(v),y.position.y+=.51}S();function T(){let E=f?v:u.position;Ve=Math.atan2(L.x-E.x,L.z-E.z),Ct=f?-.13:vt(Math.atan2(E.y-L.y-5,11),-.8,.5)}function R(){let E=L.x+2,C=L.z-11;t(a,E,C),u.position.set(E,e(E,C)+5,C)}R(),T(),h.forEach((E,C)=>E.position.copy(L).add(se((C-1)*2,0,4)));let w=it("Face trail",T);w.dataset&&(w.dataset.key="F");let M=it("Call herd",()=>{x>0||(p=6,x=11,Ye(24))});return M.dataset&&(M.dataset.key="C"),Fn=()=>"<p>Storms slow the herd. Whistle when they fall behind, then let your call recharge. In bird form, descend before using your ability. Inhabit the animal beneath the blue light. Cross the valley with all three young animals. Lost animals follow your whistle. Use your ability at each spring when all three have caught up. Shift sprints. F faces the spring.</p>",{face:T,species:a,call:()=>M.onclick(),tick(E,C,D,U,B,z){if(g)return;w.hidden=!1,M.hidden=!f,z.hidden=!C,!D&&C===a&&!f&&(f=!0,u.visible=!1,Ke("Three young follow your footsteps")),f&&C!==a&&(f=!1,R(),u.visible=!0,T());let q=i.difficulty>=2&&N(gt*.16+i.leg)>.22;b(gt,q),x=dt(0,x-E),M.textContent=x>0?"Call in "+Math.ceil(x)+"s":"Call herd",J.fog.density=pn(J.fog.density,q?.012:.0036,E);let O=0,W=0;p=dt(0,p-E);for(let[Fe,Le]of h.entries()){let ce=L.clone().add(se((Fe-1)*2.45,0,3+Fe*.77).applyAxisAngle(se(0,1,0),Ve)).sub(Le.position);ce.y=0;let Ce=ce.length();if(f&&Ce>.45){let He=(l?35:17)*(p>0?2.6:q?.54:.9);Le.position.addScaledVector(ce,ln(1,He*E/Ce)),Le.rotation.y=Math.atan2(-ce.x,-ce.z)}Le.position.y=e(Le.position.x,Le.position.z)+(l?2+Fe+N(ft*3+Fe)*.45:0),Le.tick(ft+Fe,f&&Ce>.45),Math.hypot(Le.position.x-v.x,Le.position.z-v.z)<18&&W++,O=dt(Ce,O)}let te=Math.hypot(v.x-L.x,v.z-L.z);u.rotation.y=ft,d.forEach((Fe,Le)=>{Fe.visible=f,f&&(Fe.position.lerpVectors(L,v,ln(1,(Le+1)*2.6/dt(te,1))),Fe.position.y=e(Fe.position.x,Fe.position.z)+.83+N(ft*3+Le*.6)*.27,Fe.rotation.y=Math.atan2(v.x-L.x,v.z-L.z))});let le=f&&te<11&&W===3,ae=l&&B>15,he=[2,9].includes(C);if(le&&ae&&Ft("Descend below 15 m to meet the herd."),Ft(f?O>32?"Slow down and call the young back to you.":le?ae?"Descend below 15 m to meet the herd.":"Use "+r[C]+" to awaken the spring.":te<11?"Wait for the entire herd.":"Guide all three young to the golden spring.":"Find the "+Zi[a].toLowerCase()+" near the blue light. Click to inhabit it."),i.status("Spring "+(c+1)+" of "+o.length+"    "+ei(f?v:u.position)),$t(Zi[C]+"    "+(f?(q?"Storm    ":"")+"Herd distance "+Math.ceil(O)+" m"+(l?"    Height "+Math.ceil(B)+" m":""):"Seeking "+Zi[a])),le&&!ae&&(!he||B>1.1)&&U>.51&&!D){if(c++,Bt.camp=c%o.length,Ji(),c===o.length){g=!0,i.advance();return}S(),T(),Ke("The spring runs clear")}}}}var li=!1,ma=0,ga=0,ki=0,Oi=0,Mr=1,Sc=1,fo=100,yi=!1,Os=!1,Fi=null,ds=null;function Eo(){return!!Mt&&nt!==2}function Ai(){li=!1,ma=ga=0,ki=Oi=0,En=null,document.pointerLockElement===qn&&document.exitPointerLock()}function Fs(i){K("#options").hidden=!i,K("#menu").setAttribute?.("aria-expanded",String(i)),i&&Ai()}function tu(){lt||!K("#book").hidden||Eo()||(li=!0,ds=null,ma=ga=0,Ke("Move the pointer from center to turn. Esc releases it."))}function Q1(){if(!(Eo()||lt||!K("#book").hidden||Os)){if(yi||li)return Ai();if(!qn.requestPointerLock)return tu();try{qn.requestPointerLock()?.catch(tu)}catch{tu()}}}function ru(i){Os=i,document.body.classList.toggle("shifting",i),ki=Oi=0,Fi=null}if(typeof window<"u"){try{fo=vt(Number(localStorage.getItem("elsewhere.look"))||100,25,200)}catch{}let i=K("#sensitivity");i.value=fo,i.oninput=()=>{fo=+i.value;try{localStorage.setItem("elsewhere.look",fo)}catch{}},K("#menu").onclick=()=>Fs(K("#options").hidden),K("#guide").onclick=()=>{_r(),du("input")},document.addEventListener("pointerlockchange",()=>{li=!1,yi=document.pointerLockElement===qn,ds=En=null,ki=Oi=0,yi&&Ke("Press Esc to release the mouse")}),document.addEventListener("pointerdown",e=>{e.target.closest("aside")||Fs(!1)})}function ou(i,e){an||Os||lt||document.body.classList.contains("listening")||Eo()||(ki-=i*fo*36e-6,Oi-=e*fo*32e-6)}function ey(i){if(li){let t=n=>Math.sign(n)*Math.pow(dt(0,$e(n)-.1),1.5);ou(t(ma)*820*i,t(ga)*510*i)}let e=1-jt(-32*i);Ve+=ki*e,Ct=vt(Ct+Oi*e,nt===2?-1.12:-1.42,nt===2?1.1:1.42),ki*=1-e,Oi*=1-e,Mr=pn(Mr,Sc,1-jt(-12*i))}function yu(){let i=nt===2&&!hn,e=innerWidth/2,t=innerHeight/2,n=K("#sight");n.hidden=Eo()||!i&&!yi&&!li;let s=1/0,r=null,o=1/0;Fi=null;let a=Se.getWorldDirection(se());for(let l of xo){if(!l.enabled||!l.obj.visible){l.el.hidden||(l.el.hidden=!0);continue}if(document.body.classList.contains("listening")&&!l.el.classList.contains("bell")){l.el.hidden=!0;continue}let c=l.obj.getWorldPosition(se()),h=c.clone().sub(Se.position);if(h.dot(a)<=0||h.length()>=l.range){l.el.hidden=!0;continue}let u=c.clone();if(u.y+=i&&!l.el.classList.contains("bell")?l.dy*.32:l.el.classList.contains("bell")?2:0,u.project(Se),c.y+=l.dy,c.project(Se),$e(c.x)>.99||$e(u.y)>.98){l.el.hidden=!0;continue}let f=e*(1+u.x),p=t*(1-u.y),g=Math.hypot(f-e,p-t),x=i?vt(1.75*t/h.length(),44,92):36;if(g<x&&g<s&&(Fi=l,s=g),ds&&!yi&&!li&&!En){let d=Math.hypot(ds.x-f,ds.y-p);d<x&&d<o&&(r=l,o=d)}l.el.hidden&&(l.el.hidden=!1);let m=Math.min(e,Math.max(48,12+l.el.textContent.length*3.8));l.el.style.left=vt(e*(1+c.x),m,innerWidth-m)+"px",l.el.style.top=vt(l.el.classList.contains("bell")?t*(1-c.y):Math.min(t*(1-c.y),p-(i?32:0)),18,innerHeight-28)+"px"}if(n.classList.toggle("ready",!!Fi),i){for(let c of xo){if(c.el.hidden)continue;let h=c===(r||Fi)||c.priority||c.el.classList.contains("bell");c.el.classList.toggle("point",!h),c.el.classList.toggle("focused",h)}qn.style.cursor=En?"grabbing":r?"pointer":"grab";let l=matchMedia("(pointer:coarse)").matches?"Drag to look. Tap an animal to switch.":r||Fi?"E   "+((r||Fi).el.classList.contains("bell")?"":"Inhabit ")+(r||Fi).el.textContent:li?"Move from center to turn. Esc to exit":yi?"Aim at wildlife to switch":"Drag to look. Press L for free look.";K("#hint").textContent!==l&&(K("#hint").textContent=l)}return r}function Od(i){if(an||Os||lt||!K("#book").hidden)return;!yi&&!li&&(ds={x:i.clientX,y:i.clientY});let e=yu();if((yi||li)&&Fi)return Fi.fn();if(nt===2&&e)return e.fn();$x(yi||li?{clientX:innerWidth/2,clientY:innerHeight/2}:i)}function ty(i){let e=ie();e.visible=!1;let t=Rt(4,u=>{let f=new ri(1,1,1,60),p=new Ut({color:[8190719,16767849,16775392,8781774][u],transparent:!0,depthWrite:!1,side:Un,blending:Rs}),g=new Dn(f,p);return g.frustumCulled=!1,e.add(g),g}),n=Rt(3,u=>et(e,0,0,0,1,new Ut({color:u===1?6291445:16769441,transparent:!0,depthWrite:!1,blending:Rs}))),s=380,r=new _n,o=new kn(new Float32Array(s*3),3);r.setAttribute("position",o);let a=new js(r,cu(new Es({color:16770729,size:.093,transparent:!0,depthWrite:!1,blending:Rs})));a.frustumCulled=!1,e.add(a);let l=se(),c=se(),h=se(0,1,0);return function(u,f,p,g,x){e.visible=u.u<1;let m=u.u,d=Dt(.05,.93,m),y=N(d*pe),_=u.from.distanceTo(u.to);c.set(oe(u.dir),0,-N(u.dir));let v=vt(_*.17,2.3,7);function b(M){return l.lerpVectors(u.from,u.to,M).addScaledVector(c,N(M*pe)*ln(3,_*.24)*oe(M*pe)),l.y=dt(l.y,i(l.x,l.z))+pn(1.25,.74,M)+v*N(M*pe),l}let S=b(d).clone();p.position.copy(S),g.position.copy(S),g.intensity=35+y*82,p.scale.setScalar(.16+.23*y),t.forEach((M,E)=>{let C=M.geometry.attributes.position;for(let D=0;D<=60;D++){let U=D/60,B=vt(d-U*.65*(1-Dt(.71,1,m))),z=12*B+m*5+E*pe*.5,q=(.1+.52*N(pe*B))*(1-U),O=(E===0?.13:.076)*(1-U)*(.45+y),W=b(B).addScaledVector(c,oe(z)*q).addScaledVector(h,N(z)*q);for(let te=0;te<2;te++){let le=(te?1:-1)*O;C.setXYZ(D*2+te,W.x+c.x*le,W.y+le*N(z+1),W.z+c.z*le)}}C.needsUpdate=!0,M.material.opacity=.87*(1-Dt(.85,1,m))});for(let M=0;M<s;M++){let E=(M*.61803+m*.9)%1,C=vt(d-E*.46),D=M*2.39996+5*m,U=E*(.33+2*y+Dt(.68,.96,m)*3),B=b(C).addScaledVector(c,U*oe(D));o.setXYZ(M,B.x+.55*U*N(M*37),B.y+U*N(D),B.z+.55*U*oe(M*34))}o.needsUpdate=!0,a.material.opacity=1-Dt(.84,1,m),n.forEach((M,E)=>{let C=vt((m-.56-E*.056)*3.25);M.position.copy(u.to),M.position.y+=.7+C*(E===1?1:.24),M.scale.setScalar(.01+5*(1-(1-C)**2)),M.rotation.x=pe/2+(E-1)*.26,M.rotation.y=.24*N(E+m*3),M.material.opacity=N(C*pe)});let T=u.to.clone().addScaledVector(h,x?.5:1.46),R=Se.position.clone().lerp(T.clone().addScaledVector(f,-(x?8:5.8)*Mr).addScaledVector(h,.65).addScaledVector(c,.98),d);R.addScaledVector(c,y*ln(4,1.4+_*.13)).addScaledVector(h,y*(v+.7)),R.y=dt(R.y,i(R.x,R.z)+1.1);let w=u.from.clone().addScaledVector(h,1.46).lerp(T,d).addScaledVector(f,6).lerp(S,y*.94);Se.position.copy(R),Se.lookAt(w),Se.rotateZ(.065*N(sn*d)*y),Se.fov=ua()+y*14,Se.updateProjectionMatrix(),!u.chime&&m>.67&&(u.chime=!0,Ye(38,1.3))}}var po=[["The ferryman","The last boat left in fog. Ring the bells from the far shore back to the pier.","A ferry knocks against the jetty. Its passenger is a fox with a ribbon in its teeth.","31221","reverse"],["Copper leaves","Each autumn the trees keep one note for themselves. Play the missing beat where the light fades.","A hundred copper leaves turn over. Each one bears a name.","121323","silent"],["The snow line","The mountain answers each low note with a high one. The middle note stays the same.","Snow slips off the roofs. Someone left two pairs of boots beside the door.","1332123","mirror"],["Water glass","The rushes lean with the wind. Answer the bells in reverse order.","A woman stands in the reeds. She holds a paper boat your sister made.","32312","reverse"],["The empty chair","A child has been tapping the same three notes on the kitchen table. Answer her.","The shutters fly open. A small voice asks if you will stay for supper.","132","echo"],["The beekeeper","The hive hums in two voices. Swap the low and high notes.","The beekeeper puts a jar on the sill. A single bee circles the sun.","21233","mirror"],["The falling star","Read the lanterns even when their sound falls away.","A falling star stops above the town. For the first time in years, it casts a shadow.","3112321","silent"],["The night garden","Repeat the gardener\u2019s tune. Watch for the double note.","The gate swings inward. Nine rows of lavender bend toward the mountain.","221312","echo"],["The last loom","Unpick the weaver\u2019s song. Start at the last note and work back to the first.","A strip of red cloth runs through every window. The loose end is tied around your wrist.","13231221","reverse"]];function bd([,,,i,e]){return e==="reverse"?[...i].reverse().join(""):e==="mirror"?[...i].map(t=>4-Number(t)).join(""):i}function ny(i,e,t,n,s){let r=[12,16,19],o=[7207166,16764004,16748736],a=ie(),l=ie(a);a.visible=!1;let c=Rt(3,E=>{let C=ie(l,(E-1)*3,0,0);k(C,De,4405322,0,1,0,.23,4,.23),k(C,Tt,4016212,0,3.7,0,1.34,1.1,1.34);for(let z of[.75,3.2])k(C,De,11893561,0,z,0,1,.15,1);let D=k(C,xe,o[E],0,2,0,.65,1.04,.65,!0),U=et(C,0,2,0,1.2,o[E]),B=bn(C,["Z    Low","X    Middle","C    High"][E],()=>R(E),-.5,55);return B.el.className="tag bell",B.enabled=!1,{g:C,core:D,rim:U,label:B}}),h=null,u=null,f=0,p=-1,g="",x=-1,m=0,d=0,y=it("Listen",b);y.hidden=!0,y.dataset&&(y.dataset.key="Q");let _=it("Repeat tune",v);_.hidden=!0,_.dataset&&(_.dataset.key="Space");function v(){f=-.65,p=-1,g="",x=-1,d++}function b(){if(h){S();return}if(!u||Os||lt)return;Ai(),h=u;let E=h.stone.position;a.position.set(E.x,E.y-7,E.z),a.visible=!0,h.stone.visible=!1,c.forEach(C=>C.label.enabled=!0),document.body.classList.add("listening"),y.className=_.className="song",y.textContent="Leave",_.hidden=!1,d=0,v()}function S(){c.forEach(E=>E.label.enabled=!1),a.visible=!1,h=null,_.hidden=!0,y.textContent="Listen",document.body.classList.remove("listening")}function T(E,C=!0){x=E,m=.52,C&&Ye(r[E],1.5)}function R(E){if(!h||lt||f<po[h.id][3].length*.79)return;let C=po[h.id],D=bd(C);if(D[g.length]!==String(E+1)){Ye(3),Ke("Listen again"),v();return}if(T(E),g+=String(E+1),g===D){let U=h.id;e.add(U),Q.routes=[...e],It(),h.windows.visible=!0,S(),y.hidden=!0,u=null,s(),Gt(t[U],C[2]+(e.size===9?" The valley remembers every name.":""),a.position.clone(),6,13)}}function w(){u=null;for(let E of i){if(E.windows.visible=e.has(E.id),E.stone.visible=!E.windows.visible&&h!==E,!E.stone.visible)continue;E.stone.rotation.y=gt*.6;let C=E.stone.position;Math.hypot(L.x-C.x,L.z-C.z)<16&&$e(L.y-C.y)<22&&(u=E)}y.hidden=!u&&!h}function M(E){let[C,D,,U,B]=po[h.id];f+=E,m-=E;let z=Math.floor(f/.79),q=z<U.length;z!==p&&q&&z>=0&&(p=z,T(+U[z]-1,B!=="silent"||z%2===0)),c.forEach(({core:W,g:te,rim:le},ae)=>{let he=ae===x?vt(m*2):0;W.scale.setScalar(.43+.62*he),W.scale.y*=1.5,te.position.y=.13*N(ft*1.5+ae)+he*.4,le.scale.setScalar(1+.6*he),le.rotation.y=.26*N(ft+ae)}),Se.position.copy(a.position).add(se(0,4.3,10.5)),Se.lookAt(a.position.clone().add(se(0,1.9,0))),K("#chapter").textContent=t[h.id],K("h1").textContent=C,Ft(D),Yt(q?"Listen and watch":"Play your answer");let O=d>=3?bd(po[h.id]):"";$t([...U].map((W,te)=>te<g.length?"\u25C6":O?"ZXC"[+O[te]-1]:"\u25C7").join("    "))}return{check:w,tick:M,play:R,get active(){return!!h},get nearby(){return u},toggle:b,listen:v}}var dr=[[0,22,21,"Bury the pear seeds","The children packed their last lunch in this tin. A note inside asks for shade."],[2,22,21,"Graft a branch","A bee lands on your thumb. Its wings are dusted with blue pollen."],[1,-23,23,"Give pollen to the mason","She presses the pollen into wet clay. The bricks will bloom underwater."],[3,-23,23,"Dive for the clay hive","The bees have learned to breathe in silver bubbles."],[0,-25,-19,"Hide the hive in the cliff","The cliff starts to hum. Even the keeper can hear it."],[2,-25,-19,"Release the river bees","The first white flower opens on the roof of the archive."]];function iy(i,e,t){let n=!1,s=Q.orchard||0,r=An(J,0,0,0,8519665),o=ie(),a=Rt(3,p=>{let[,g,x]=dr[p*2],m=ie(o,g,i(g,x),x);return $i(m,[[0,0,0,1.32],[4,0,3,.86],[-5,0,-3,1.04]],[16759981,16768966,16159657]),m}),l=Rt(32,()=>k(o,xt,16767561,0,0,0,.066,.058,.11,!0)),c=it("River bees",()=>{n=!n,c.textContent=n?"Main story":"River bees",h()});function h(){if(!n)return;let[,p,g]=dr[s];Ve=Math.atan2(L.x-p,L.z-g),Ct=-.1}function u(p){if(!n)return!1;let[g,x,m,d,y]=dr[s];return p!==g?(Ke("Set time to "+t[g]),!0):Math.hypot(L.x-x,L.z-m)>5?(h(),!0):(Q.orchard=++s,It(),Gt(d,y,r.position.clone(),4,4),s===dr.length?(n=!1,c.hidden=!0):h(),!0)}function f(p){if(c.hidden=s===dr.length||!!Q.ending,a.forEach((y,_)=>{y.visible=s>=_*2+1,y.scale.y=.24+p*.43,y.position.y=dt(i(y.position.x,y.position.z),e.position.y-.5)}),l.forEach((y,_)=>{y.visible=s>=2;let v=a[_%Math.floor(dt(s,2)/2)].position;y.position.set(v.x+N(ft+_*7)*4,v.y+2+N(ft*3+_),v.z+oe(ft*.73+_)*3)}),r.visible=n,!n)return!1;let[g,x,m,d]=dr[s];return r.position.set(x,dt(i(x,m),e.position.y)+1.8,m),r.rotation.y=gt,Ft(d+" in "+t[g]+"."),Yt("River bees    "+(s+1)+" of 6    "+ei(r.position)),$t(t[p]),mn.hidden=!1,mn.textContent=p!==g?"Find "+t[g]:Math.hypot(L.x-x,L.z-m)>5?"Face the grove":d,!0}return{use:u,tick:f}}var Bd=["A gardener whistles the tune he taught his daughter before launch.","An engineer taps the hull. Three knocks mean the air still holds.","A nursery sends the sound of rain to children born in orbit.","The pilot asks you to leave one light burning on the landing strip.","A small voice answers the gardener. She knows the second verse."];function sy(i,e){let t=!1,n=0,s=0,r=-1,o=new Set(Q.signals||[]),a=it("Search radio",()=>{t=!t,s=n=0}),l=i.map((c,h)=>{let u=ie(c);for(let f=0;f<4;f++){let p=ie(u);p.rotation.y=f*pe/2;let g=ie(p,e[h][3]+5,0,0);k(g,xe,16772039,0,0,0,.36,.44,1),Ae(g,9895935,0,0,0,1.78,.075,.42,!0)}return u});return function(c,h,u){if(l.forEach((x,m)=>{x.visible=o.has(m),x.rotation.set(m*.53,gt*.23,m*1.13)}),(r!==h||u)&&(t=!1,s=n=0,r=h),a.hidden=u||o.has(h),a.textContent=t?"Cancel search":"Search radio",!t)return!1;let f=N(n*1.27+h)*.76;n+=c*(.65+.08*h);let g=$e(N(n*2.3)-f)<.29;return Ft("Hold Space or press the dial while the needle is inside the band. Release outside it."),$t("Reception    "+Math.floor(s*100)+"%"),Yt(e[h][5]+"    "+o.size+" of 5 recordings"),zd(N(n*2.3),f,.29),mn.hidden=!0,(nn.Space||xa)&&(s=vt(s+c*(g?.46:-.32))),s>=1&&(o.add(h),Q.signals=[...o],It(),t=!1,Gt("A voice from "+e[h][5],Bd[h],null,5)),!0}}var xa=!1;function zd(i,e=0,t=.43){let n=K("#tuner");n.hidden=!1,n.style.left="50%",K("#band").style.width=t*100+"%",K("#band").style.left=50*(1+e-t)+"%",K("#needle").style.left=50*(i+1)+"%",K("#needle").style.background=$e(i-e)<t?"#8dffcf":"white"}K("#tuner").onpointerdown=i=>{i.currentTarget.setPointerCapture(i.pointerId),xa=!0};K("#tuner").onpointerup=K("#tuner").onpointercancel=()=>xa=!1;var yc=[["Rain fern",[1,2,3],"Cold dew wakes the fern. It feeds on cinders."],["Glass orchid",[2,1,3,1],"A flower grows a second window. You can see your grandfather waving."],["Cinder vine",[1,3,1,2,3],"A vine stitches the crack in the ceiling. Warm rain falls on the desk."],["Night fruit",[2,3,1,2,3,4],"A tiny moon ripens in your hand. It will keep the sun company."]];function ry(i,e){let t=Q.garden||0,n=!1,s=0,r=yc.map((a,l)=>{let c=ie(i,(l-1.5)*2,0,-.3);for(let h=0;h<12;h++){let u=ie(c,0,.13*h,0);u.rotation.y=h*2.4,k(u,De,5535320,0,0,0,.035,.19,.035),k(u,xe,h<6?6008697:[6422514,16751317,16760440,14071295][l],.24,0,0,.29,.056,.1,h>=6).rotation.z=.38}return c}),o=it("Winter garden",()=>{n=!n,s=0});return{enter(a){if(!n)return;let l=yc[t][1];if(!(s>=l.length)){if(l[s]!==a){s=0,Ke("The seed cooled. Return to the observatory.");return}s++,Ye(18+s*2)}},tick(a,l,c,h){if(r.forEach((g,x)=>{g.visible=x<t,g.rotation.y=N(ft+x)*.34}),o.hidden=t===4||!!c||!n&&(a!==0||t===3&&h<4),o.textContent=n?"Put seed away":"Winter garden",!n)return!1;let[u,f,p]=yc[t];return!c&&a===0&&s===f.length?(Q.garden=++t,It(),n=!1,Gt(u,p,r[t-1].position.clone(),5,3),!1):(!a&&s>0&&s<f.length&&!c&&(s=0),Ft(s===f.length?"Bring the seed back to the observatory.":s===0&&a!==0?"Return home to collect a new seed.":"Carry the seed through these worlds in order."),Yt(s===f.length?"Return home":f.slice(s).map(g=>e[g]).join(" then ")),$t(u+"    "+s+" of "+f.length),!0)},get active(){return n}}}function oy(i,e){let t=new Set(Q.rescued||[]),n=!1,s=0,r=it("Rescue a spirit",()=>{n=!n,s=0}),o=Rt(3,a=>{let l=[-8,7,-5][a]*(i%2?-1:1),c=[10,6,-3][a],h=An(J,l,1.52,c,16746448),u=bn(h,"Follow",()=>e(se(l,0,c)),1.1);return{a:h,label:u}});return{reset(){s=0},tick(a,l){r.hidden=l||!a||t.has(i),r.hidden&&(n=!1),r.textContent=n?"Leave the spirit":"Rescue a spirit",o.forEach(({a:c,label:h},u)=>{c.visible=h.enabled=n&&s===u,c.rotation.y=ft,c.visible&&Math.hypot(c.position.x-L.x,c.position.z-L.z)<1.8&&(c.visible=h.enabled=!1,s++,Ye(17+u*5))}),n&&(s===3?(t.add(i),Q.rescued=[...t],It(),Ke("A spirit follows you through the gate"),n=!1):(Ft("Catch all three pink lights before the bell rings."),Yt("Spirit "+(i+1)+"    "+(s+1)+" of 3    "+ei(o[s].a.position))))}}}var vu=(()=>{let i=["Story","Sky story","Expeditions"],e=0,t="",n=-1/0;function s(h,u){return"elsewhere.active.1."+h+"."+u}function r(h){try{return dt(0,Number(localStorage.getItem(h))||0)}catch{return 0}}function o(){if(e&&t){try{localStorage.setItem(t,String(r(t)+e))}catch{}e=0}}function a(h,u,f){let p=h-n;n=h;let g=s(nt,hn?1:Mt?2:0);if(t!==g){o(),t=g;return}!f||!u||p<=0||p>.75||(e+=p,e>=10&&o())}typeof window<"u"&&(window.addEventListener("pagehide",o),window.addEventListener("blur",o));function l(){o();let h=i.map((p,g)=>r(s(nt,g))),u=h.reduce((p,g)=>p+g,0),f=p=>p>=3600?Math.floor(p/3600)+" h "+Math.floor(p%3600/60)+" min":p>=60?Math.floor(p/60)+" min":Math.floor(p)+" s";return"<h3>Active play on this device</h3><p>"+f(u)+" in "+c()+"</p>"+i.map((p,g)=>"<div>"+p+"    "+f(h[g])+"</div>").join("")+"<p>Estimates include retries. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"}function c(){return K("h1").textContent}return{frame:a,flush:o,report:l}})(),hn=!1,_u=null,au=null,So=[{name:"The drowned meridian",start:"At noon the sea climbed the clock tower. My mother is still up there, winding it by hand.",colors:[6834529,16757868,1332326,16102499,9060661],night:.14,stops:[["The brass quay",0,14,-36,"The tide runs backwards when I touch the hour hand."],["The dry cistern",-74,8,-69,"Below the water, a second town still waits for sunrise."],["The sundial",59,43,-91,"Mother has two keys. One opens the locks. The other stops time."]],choice:["Open the locks","Stop the clock"],fork:[["The spillway",92,10,28,"The lower town empties into a river. Someone rings a school bell."],["The frozen wave",-94,56,33,"Every drop hangs in the air. Mother walks across the water."]],end:["The minute hand",0,65,-118],ends:["Across the new river, two towns build a bridge from the old clock hands.","Mother puts the spring in my palm. Tomorrow, she says, we can take our time."]},{name:"The long return",start:"Four people left the orbital nursery. The launch manifest has five names. Find the missing pressure suit.",colors:[1643341,7423844,2103372,8711679,13323554],night:1,stops:[["Service dock",0,21,-41,"Oxygen is still flowing into the fifth suit."],["Relay seven",83,48,-24,"A tiny voice counts the stars. Someone is hiding in the service pod."],["Cold storage",-43,14,-94,"The child will come out if we promise to take the greenhouse too."]],choice:["Tow the greenhouse","Carry the seeds"],fork:[["The freight arm",89,60,53,"The greenhouse is heavy. Our engines are running hot."],["The seed vault",-89,10,31,"She makes me count all forty envelopes before we leave."]],end:["Docking cradle",0,77,-115],ends:["The first thing the rescue crew sees is a lemon tree drifting through the airlock.","We plant the first seed in a boot. She writes her name on the side."]},{name:"The wind nursery",start:"My sister taught me the call of the sailback. Tonight a calf answers from the other side of the storm.",colors:[2384267,16763025,1267556,8781789,15690054],night:.18,stops:[["Reed island",0,17,-34,"A strip of red cloth hangs from a fin. My sister found this calf before I did."],["The kelp forest",-73,8,-49,"It can hear me, but it is afraid to cross the open water."],["Cloud shelf",68,49,-83,"Two calls answer. Its mother is high above us. The rest of the pod has gone south."]],choice:["Follow its mother","Lead the pod back"],fork:[["The nesting cliff",-86,67,-91,"Its mother circles once and lowers a wing."],["Shelter bay",81,11,55,"One by one the missing sailbacks rise from the mist."]],end:["The crown",0,70,-122],ends:["The calf falls asleep against her wing. For a moment I feel my sister\u2019s hand in mine.","The whole pod takes up our call. Nine towns hear the tune before morning."]},{name:"The glass ocean",start:"A hairline crack runs across Grandfather\u2019s last globe. Inside it, the people have started to see our sky.",colors:[2500955,16625083,5780597,16762608,7366616],night:.68,stops:[["The prism",0,18,-38,"The first shard holds a street. Every door has my number."],["The rose window",74,37,-65,"A girl in the glass copies every move I make except one. She waves."],["The blue kiln",-64,13,-70,"She asks me to leave a way out. The glassmaker taught me never to leave a seam."]],choice:["Cut a doorway","Make a window"],fork:[["The thin place",-94,47,50,"There is a warm breeze on both sides of the glass."],["The lens",84,22,36,"She draws a map in the condensation. A second sun shines through."]],end:["The inner sky",0,56,-118],ends:["In the morning two sets of footprints cross the glassmaker\u2019s desk.","Every night she lights a lamp. Every night I light one too."]},{name:"The last crossing",start:"The ferryman counted six souls on the pier. A seventh shadow keeps pace with my boat.",colors:[530493,9397647,1517376,9694463,5069191],night:.96,stops:[["The jetty",0,10,-32,"A bell rings where the boat was a moment ago."],["The drowned choir",-76,20,-65,"The shadow follows my old footsteps. It knows my brother\u2019s name."],["Vigil tower",67,39,-78,"I remember now. The seventh shadow is the part of me that stayed with him."]],choice:["Invite it aboard","Give it the boat"],fork:[["The quiet bend",78,9,40,"It sits beside me. For once the oars dip together."],["The far shore",-84,29,42,"It sails away alone. I find I can walk on the river."]],end:["The seventh bell",0,59,-109],ends:["The ferryman counts again. Six souls. My shadow is finally under my feet.","Long after I have gone home, a lamp moves on the river. Someone else is getting a ride."]}];function vc(i,e,t=!1){let n=(c,h,u)=>Math.atan((.028*N(h-c*.27)-c*.00756*oe(h-c*.27)-u*.054)/.24),s=ie(i),r=[],o=[],a=e[4],l=e[3];k(s,xe,a,0,0,.15,.85,.44,1.82),k(s,xe,16772557,0,-.18,-.16,.8,.29,1.54);for(let c of[-1,1]){k(s,xe,1318968,.61*c,.07,-.83,.19,.14,.25),k(s,xe,l,.735*c,.1,-.95,.085,.075,.106,!0);let h=new ri(1,1,32,12),u=h.attributes.position,f=h.attributes.uv,p=[];for(let x=0;x<u.count;x++){let m=f.getX(x),d=f.getY(x),y=ai(a).lerp(ai(l),Dt(.52,.96,m)*.84);(d<.12||d>.94||$e(m-.7)<.03)&&(y=ai(16770732)),p.push(...y.toArray())}h.setAttribute("color",new Kt(p,3));let g=k(s,h,new jn({vertexColors:!0,side:Un,roughness:.56,metalness:.2}));g.frustumCulled=!1,r.push({side:c,shape:h,pos:u,uv:f})}for(let c=0;c<19;c++){let h=.25*(1-c/22);o.push(k(s,xe,c%5===0?l:a,0,0,1+c*.24,h,h,.24,c%5===0))}if(!t){let c=wn();s.add(c),c.scale.setScalar(.48),c.position.set(0,.28,0),c.tick(0,!1),s.rider=c}return s.flap=(c,h,u)=>{let f=c*2.7;for(let{side:p,shape:g,pos:x,uv:m}of r){for(let d=0;d<x.count;d++){let y=m.getX(d),_=m.getY(d),v=N(f-y*2.5+_*.65);x.setXYZ(d,p*(.28+y*4.5),y*(.28+v*(h?1.45:.73)+u*p*.42)+N(_*pe)*.23,(_-.5)*(3.1*(1-y**1.32)+.06)+y*y*1.65-.2)}x.needsUpdate=!0,g.computeVertexNormals()}o.forEach((p,g)=>{p.position.x=g*.028*N(f-g*.27)-u*g*.054,p.position.y=g*.022*oe(f*.7-g*.22),p.rotation.y=n(g,f,u)}),s.rider&&(s.rider.tick(c,!1),s.rider.rotation.x=-.29+(h?-.2:0),s.rider.rotation.z=u*.28)},s}function ay(i,e){let t=[7354181,3418963,3425875,7423856,2570062][i],n=[],s=[],r=[],o=[],a=ie(J,0,0,-161),l=[];function c(u,f,p,g,x=0){let m=et(u,0,p,0,f,g);return m.rotation.x=x,m}for(let u=0;u<65;u++){let f=u*2.4,p=N(f)*ve(185,279),g=oe(f)*ve(183,252),x=ve(18,102);g<0&&$e(p)<90||s.push([p,0,g,ve(14,37),x,32,t,0,f,.12*oe(f)])}if(i===0){for(let p=-3;p<=3;p++){let g=p*21,x=82-$e(p)*11;Ae(a,t,g,x/2,0,16,x,15),k(a,Tt,3438963,g,x+9,0,11,23,11);for(let m=0;m<x-4;m+=8)Ae(a,e[3],g,m,0,17,.51,16,!0)}let u=ie(a,0,74,13);for(let p=0;p<12;p++)Ae(u,16773056,23*N(p*pe/6),23*oe(p*pe/6),0,1,4,1,!0).rotation.z=-p*pe/6;c(u,26,0,e[3]),c(u,22,0,e[3]);let f=ie(u);Ae(f,e[3],0,10,1,1,21,1,!0),l.push(p=>f.rotation.z=-p*.36)}else if(i===1){let u=ie(a,0,108,-57);Tc(u,68,14111284);for(let p=0;p<8;p++)c(u,85+p*2.1,0,p%3===0?e[3]:12083550,1.25).rotation.z=.4;u.rotation.z=.4;let f=ie(a,0,57,0);c(f,46,0,e[3]);for(let p=0;p<8;p++){let g=ie(f);g.rotation.z=p*pe/4,Ae(g,t,0,24,0,2,45,3),Ae(g,16767661,0,46,0,18,7,6),Ae(g,e[3],0,46,3.1,15,1,1,!0)}l.push(p=>f.rotation.z=p*.085)}else if(i===2){for(let u of[-1,1]){let f=ie(a,u*35,0,0);for(let p=0;p<10;p++){let g=-u*32*(p/10)**3;k(f,xt,6633520,g,10*p+2,0,16-p*.65,18,16-p*.55);for(let x=0;x<4;x++){let m=x*1.57+p*.8;p>=6&&r.push([u*35+g+oe(m)*19,10*p+3,-161+N(m)*19,3.8])}}}for(let u=0;u<15;u++){let f=ve(24,72),p=ve(-62,62),g=ie(a,p,102,ve(-14,14));k(g,De,3230038,0,-f/2,0,.18,f,.18),k(g,xe,e[3],0,-f,0,.86,1.9,.86,!0),l.push(x=>g.rotation.z=.05*N(x+u))}}else if(i===3){for(let u=0;u<5;u++){let f=ie(a,0,52,0);f.rotation.z=u*.66,c(f,35+u*6,0,u%2?16747137:e[3]);for(let p=0;p<8;p++)k(f,new tr(1),e[4],(35+u*6)*oe(p*.7854),(35+u*6)*N(p*.7854),0,3,6,3);l.push(p=>f.rotation.y=.94*N(p*.26+u))}k(a,xe,16773044,0,52,0,20,20,20,!0)}else{for(let f=-4;f<=4;f++){let p=100-$e(f)*13;Ae(a,t,f*18,p*.5,0,9,p,10),k(a,Tt,4007766,f*18,p+14,0,9,32,9);for(let g=0;g<3;g++)Ae(a,e[3],f*18+g*2-2,p-17,5.1,.38,25,1,!0)}let u=ie(a,0,65,23);k(u,new Mi(7,15,24,32),12086837,0,-8,0),c(u,15,-20,16759910,pe/2),k(u,xe,e[3],0,-24,0,4,4,4,!0),l.push(f=>u.rotation.z=N(f)*.31)}for(let u=0;u<70;u++){let f=u*2.3999,p=ve(42,173),g=N(f)*p,x=oe(f)*p,m=ve(1,10);$e(g)<14||x<-135||(s.push([g,-.7,x,8,m,8,t,0,f,0]),i===2||i===0?r.push([g,m-.9,x,ve(.7,1.7)]):n.push([g,m+2,x,2,ve(6,19),2,t,0,f,.1]))}for(let u=0;u<200;u++){let f=ve(-128,128),p=ve(-128,120),g=ve(1,5);o.push([f,g,p,.13,.52,.13,e[3]])}r.length&&$i(J,r,i===2?[13785142,16758844,15426348]:[2388325,3446657,7648877]),n.length&&Re(J,zt,n),Re(J,xt,s);let h=Re(J,xe,o,!1,new Ut);return u=>{for(let f of l)f(u);h.position.y=.67*N(u),h.rotation.y=u*.01}}function ly(i){let e=So[i],t=e.colors;Ns(t[0],t[1],.0039),qt.material.uniforms.night.value=e.night;let n=pa(t[2],0);n.scale.setScalar(3);let s={value:0},r=ay(i,t),o=vc(J,t),a=vc(J,t,!0);a.scale.setScalar(.54);let l="elsewhere.flight.1."+i,c={leg:0,choice:-1,history:[]};try{Object.assign(c,JSON.parse(localStorage.getItem(l)||"{}"))}catch{}let h=()=>{try{localStorage.setItem(l,JSON.stringify(c))}catch{}},u=c.leg,f=c.choice,p=!1,g=!1,x=()=>[...e.stops,e.fork[dt(0,f)],e.end],m=I=>se(...x()[I].slice(1,4)),d=se(),y=se(),_=0,v=0,b=0,S=!1,T=!1,R=ie(),w=et(R,0,0,0,6,new Ut({color:t[3]})),M=An(R,0,0,0,16773042),E=9,C=bn(M,"Fly here",()=>{T?go?.():fe()},3,360),D=Rt(18,I=>k(J,xt,t[3],0,0,0,.12,.1,.35,!0)),U=ie(),B=Rt(26,I=>k(U,xt,t[3],0,0,0,.14,.14,.14,!0)),z=["Set the hour","Cool engines","Call the calf","Turn prism","Leave echo"],q=c.choice===1&&i===0,O=it(e.choice[0],()=>Me(0)),W=it(e.choice[1],()=>Me(1)),te=it("Main story",()=>Rc(!1)),le=0,ae=0,he=!1,Fe=["Advance the clock to the requested hour.","Brake and hold still to dock. Tap to vent heat.","Call when the calf comes close to you.","Match the colours in the lantern.","Leave an echo and fly clear. Return after it lights up."],Le=[8185595,16755783,16744879,13565830],$=["blue","amber","rose","green"],ce=()=>u===0?se(0,19,36):m(u-1);function Ce(){d.copy(m(ln(u,4))),R.position.copy(d),v=le=ae=0,b=0,he=S=!1,y.set(0,0,0),He()}function He(){let I=d.clone().sub(L);Ve=Math.atan2(-I.x,-I.z),Ct=Math.atan2(I.y,Math.hypot(I.x,I.z)),ki=Oi=0}function fe(){if(!(p||g)){if(S){S=!1;return}He(),S=!0}}function Me(I){!p||lt||(c.choice=f=I,p=!1,h(),Ce(),q=f===1&&i===0,Ke(e.choice[I]),de())}function St(){if(g||p||lt)return;let I=x()[u];u++,c.leg=u,h(),Ye(19),Ye(26),u===3&&f<0&&(p=!0),u===5&&(g=!0,c.history=[...new Set([...c.history,f])],h()),!p&&!g?Ce():(y.set(0,0,0),S=!1),de(),Gt(I[0],g?e.ends[f]:I[4],o.position.clone(),5.5,7)}function F(){if(!(lt||p)){if(g){c.leg=0,c.choice=-1,h(),Ei(i);return}if(!T){fe();return}i===0&&(ae=(ae+1)%12,Ye(13+ae),ae===(u*5+2+(f===1?3:0))%12&&St()),i===1&&(v=ln(1,v+.18),y.multiplyScalar(.25),Ye(13+Math.floor(v*10))),i===2&&(a.position.distanceTo(L)<6?(le++,Ye(19+le*3),b=0,le>=2&&St()):Ke("Wait for the calf to fold its wings")),i===3&&(ae=(ae+1)%4,Ye(14+ae*4)),i===4&&!he&&(he=!0,S=!1,Ye(15))}}function ct(){!T||i!==3||p||g||lt||(ae===Ge()?(le++,Ye(24),le===3&&St()):(le=0,Ke("The lantern went dark. Try the first colour again.")))}function Ge(){return(u+le*(f===1?3:1)+1)%4}let ye=it("Seal colour",ct);ps=I=>{if(be.active){I==="KeyF"&&be.pointAtGate();return}I==="KeyF"&&He(),I==="KeyQ"&&ct()};function de(){if(T=L.distanceTo(d)<E,C.el.textContent=T?z[i]:"Fly here",R.visible=C.enabled=!p&&!g,O.hidden=W.hidden=!p,ye.hidden=i!==3||!T||p||g,te.hidden=!g,zn(g?"Fly again":p?"":T?z[i]:S?"Brake":"Fly to beacon",F),p){Ft(e.stops[2][4]),Yt("Choose your course"),$t("");return}if(g){Ft(e.ends[f]),Yt("Landing complete"),$t(c.history.length+" of 2 endings");return}let I=d.distanceTo(L),A=Math.round(d.y-L.y);Yt(x()[u][0]+"    "+Math.ceil(I)+" m    "+ei(d).split(" ")[0]+($e(A)>3?"    "+$e(A)+" m "+(A>0?"above":"below"):""));let X=T?Fe[i]:"Follow the lights or select the beacon to glide there.",j="";i===0&&T&&(j="Hand "+(ae||12)+"    Set to "+((u*5+2+(f===1?3:0))%12||12)),i===1&&T&&(j="Docking    "+Math.floor(v*100)+"%"),i===2&&T&&(j="Calls    "+le+" of 2",a.position.distanceTo(L)<6&&(X="Call now while the calf is close.")),i===3&&T&&(j="Prism    "+$[ae]+"    Need "+$[Ge()],X="Turn to "+$[Ge()]+", then seal the colour. "+le+" of 3 sealed."),i===4&&he&&(X=v?"Return to the echo.":"Move at least 15 m away from the echo.",v||zn("Fly clear",()=>{y.set(0,0,135),S=!1,Ct=0,Ve=0}),j=v?"Echo awake":"Echo waiting"),Ft(X),$t(j||"Crossing "+(u+1)+" of 5")}u>=5&&(g=!0),p=u===3&&f<0,L.copy(ce()),Ce(),K("#chapter").textContent="Sky story",K("h1").textContent=e.name,K("#keys").textContent="WASD   Fly and turn    Drag to steer    Space   Interact    F   Face beacon    Shift   Accelerate"+(i===3?"    Q   Seal colour":""),K("#choose").textContent="Main story",K("#reset").textContent="Retry crossing",K("#trips").textContent="Expeditions",Fn=()=>"<h3>"+e.name+"</h3><p>"+e.start+"</p><p>"+Fe[i]+"</p>"+wi("Flight log",x().map((I,A)=>u>A?I[4]||e.ends[f]:"Undiscovered"),I=>I<u)+wi("Endings",e.choice,I=>c.history.includes(I));let be=hy(i,c,h,y,()=>{L.copy(ce()),Ce(),de()}),Pe=Ud({region:i===3?10:3,code:235+i}),Ze=Ve,ut=i===2?Rt(3,I=>{let A=vc(J,[...t.slice(0,4),1730439],!0);return A.scale.setScalar(I===0?4:1.4),A}):[],rt=I=>{r(I);let A=!be.active&&!g&&u===2&&(i===2||i===3||i===4);Pe(I,A),J.fog.density=A?.007:.0039,ut.forEach((j,ue)=>{if(j.visible=u>=3&&(ue===0||f===1),!j.visible)return;let re=I*.24+ue*.34;j.position.set(54*oe(re),53+5*N(re*3)-ue*6,-90+21*N(re)+ue*7),j.rotation.y=pe-re,j.flap(I*.53+ue,!1,0)}),o.flap(I,y.length()>13,_),a.flap(I+1.1,a.position.distanceTo(L)>6,-_);let X=i===2&&T?8+5*oe(b*2.25):6;a.position.copy(L).add(se(oe(I*.45)*X,1.4+N(I*2),N(I*.45)*X)),a.rotation.y=-I*.45,a.visible=i===2||u>=3,R.lookAt(Se.position),M.rotation.y=I,w.rotation.z=I*.3,i===3&&w.material.color.set(Le[ae]),i===0&&(n.material.uniforms.clock=q?s:To,n.material.uniforms.sea.value.set(q?8969706:t[2]))};_u=rt,Xn=I=>{if(be.active?!be.over:!p&&!g){let j=+!!nn.KeyD-+!!nn.KeyA+Ti[0],ue=+!!nn.KeyW-+!!nn.KeyS-Ti[1];$e(ue)+$e(j)>.08&&(S=!1),Ve-=j*I*1.55;let re=se(0,0,-1).applyEuler(new Ln(Ct,Ve,0,"YXZ")),je=se(),Ie=nn.ShiftLeft?37:19;if(i===1&&f===0&&(Ie*=.7),S&&!be.active){let We=d.clone().sub(L);We.length()<4?(S=!1,y.multiplyScalar(.15)):je.copy(We).normalize().multiplyScalar(ln(Ie,We.length()*1.7))}else je.copy(re).multiplyScalar(ue*Ie);y.lerp(je,1-jt(-I*5.8)),L.addScaledVector(y,I),L.x=vt(L.x,-145,145),L.z=vt(L.z,-137,146),L.y=vt(L.y,4,118),_=pn(_,vt((Ve-Ze)*9,-.62,.62),1-jt(-I*5)),Ze=Ve}o.position.copy(L),o.rotation.set(Ct*.66,Ve,_,"YXZ");let A=se(0,0,-1).applyEuler(new Ln(Ct,Ve,0,"YXZ"));if(Se.position.copy(L).addScaledVector(A,-12*Mr),Se.position.y=dt(2.2,Se.position.y+4.7),Se.lookAt(L.clone().addScaledVector(A,9).add(se(0,2,0))),be.active){S=!1,R.visible=C.enabled=!1,O.hidden=W.hidden=ye.hidden=te.hidden=!0,U.visible=!1,D.forEach(j=>j.visible=!1),be.animate(I),be.show(),rt(gt);return}be.show();let X=L.distanceTo(d);D.forEach((j,ue)=>{j.visible=!g&&!p&&X>E,j.position.lerpVectors(L,d,(ue+gt%1)/19),j.lookAt(d)}),T=X<E,b+=I,i===1&&T&&!p&&!g&&(v=vt(v+(y.length()<1.8?.19:-.1)*I),v>=1&&St()),i===4&&he&&!g&&!p&&(X>15&&(v=1),v&&T&&St()),U.position.copy(d),U.visible=he&&!p&&!g,B.forEach((j,ue)=>j.position.set(4*oe(ue*.242+gt),4*N(ue*.242+gt),N(gt*2+ue))),v&&i===4&&U.scale.setScalar(1.6),rt(gt),de()},au=c}function Rc(i){Mt&&Ji(),Mt=0,hn=i,Ei(nt)}K("#flight").onclick=()=>Rc(!hn);var cy=[[[0,19,-19],[-35,17,-50],[-78,12,-92],[-46,40,-103],[18,65,-88],[69,48,-64],[86,17,16],[52,10,71],[-42,17,94],[0,19,36]],[[0,29,-19],[36,54,-47],[94,74,-63],[104,38,-9],[73,24,66],[0,49,103],[-62,83,60],[-76,44,1],[-52,17,-75],[0,19,36]],[[0,15,-20],[28,12,-51],[65,36,-89],[28,67,-105],[-21,71,-104],[-75,37,-75],[-105,17,-18],[-73,25,37],[-39,42,89],[0,19,36]],[[0,24,-21],[-27,42,-63],[-78,61,-62],[-87,26,10],[-24,11,49],[41,36,51],[92,64,-4],[68,31,-63],[21,21,-91],[0,19,36]],[[0,14,-22],[20,10,-65],[58,24,-92],[94,52,-41],[61,39,8],[22,15,57],[-38,23,81],[-87,40,49],[-58,17,-19],[0,19,36]]];function hy(i,e,t,n,s){let r=cy[i].map(v=>se(...v)),o=!1,a=0,l=0,c=[],h=!1,u=ie();u.visible=!1;let f=r.map((v,b)=>{let S=ie(u);return S.position.copy(v),S.lookAt(r[(b+r.length-1)%r.length]),et(S,0,0,0,8.5,new Ut({color:10288618,transparent:!0,opacity:.42}))}),p=ie(u);for(let v of[-1,1])k(p,xe,10747894,v*1.4,0,0,1.94,.15,.75,!0).rotation.z=.25*v;let g=it("Time trial",m),x=it("Leave trial",()=>{o=!1,u.visible=!1,s()});x.hidden=!0;function m(){Ai(),o=!0,h=!1,l=0,c=[],a=0,L.set(0,19,36),n.set(0,0,0),u.visible=!0,d(),Ye(14),y()}function d(){let v=r[a].clone().sub(L);Ve=Math.atan2(-v.x,-v.z),Ct=Math.atan2(v.y,Math.hypot(v.x,v.z)),ki=Oi=0}function y(){if(g.hidden=o,x.hidden=!o,!o)return;let v=e.bestTime?"Best "+e.bestTime.toFixed(2)+" s":"First attempt";if(h){zn("Try again",m),Ft("Circuit complete. Race your fastest flight."),$t(l.toFixed(2)+" s"),Yt(v);return}let b=r[a];zn("Face next gate",d),Ft("Fly through the gold gates. Hold W to fly and Shift to sprint."),Yt("Gate "+(a+1)+" of 10    "+ei(b)+"    "+Math.round(b.y-L.y)+" m vertical"),$t(l.toFixed(2)+" s    "+v)}function _(v){if(h)return;(n.length()>.05||l)&&(l+=v),c.length<3e3&&c.length<=l*8&&c.push(L.toArray().map(T=>Math.round(T*10)/10));let b=e.track,S=l*8|0;if(p.visible=!!b?.[S+1],p.visible){let T=se(...b[S+1]);p.position.set(...b[S]).lerp(T,l*8-S),p.lookAt(T)}L.distanceTo(r[a])<8.5&&(Ye(15+a*2),++a===r.length&&(h=!0,n.set(0,0,0),(!e.bestTime||l<e.bestTime)&&(e.bestTime=l,e.track=c,t()))),f.forEach((T,R)=>{T.visible=R>=a,T.material.opacity=R===a?1:.23,T.material.color.set(R===a?16763480:9106431)})}return{show:y,animate:_,pointAtGate:d,get active(){return o},get over(){return h}}}if(typeof window<"u"){for(let i of["keydown","pointerdown","wheel"])window.addEventListener(i,()=>Ec=ft,{passive:!0});window.addEventListener("pagehide",()=>{Mt&&Ji()})}function Ei(i){if(an&&an.leave(!1,!0),vu.flush(),Ec=-1/0,qn.style.cursor="",Ai(),ru(!1),Fs(!1),Mr=Sc=1,ds=null,document.body.classList.toggle("wild",i===2&&!hn),K("#hint").textContent="",document.body.classList.remove("listening"),K("#tuner").hidden=!0,xa=!1,_u=au=null,Mt&&(hn=!1),K("#flight").textContent=hn?"Main story":"Sky story",i!==4&&(Ki=!1),K("#shore").hidden=i!==4||!!Mt||hn,K("#shore").textContent=Ki?"Open coast":"Echo chambers",A1(i),document.body.classList.toggle("board",!!Mt&&i!==2),document.body.classList.toggle("helm",!!Mt&&i===1),J){let t=new Set;J.traverse(n=>{n.geometry&&t.add(n.geometry),n.material&&t.add(n.material),n.shadow?.dispose()}),t.forEach(n=>n.dispose())}nt=i,J=new Yr,Se.up.set(0,1,0),Se.fov=ua(),Se.updateProjectionMatrix(),L=se(),Ve=Ct=gt=0,mo=1101,xo=[],da=[],wo={},K("#tags").replaceChildren(),Bn.hidden=!0,zn("",null),$t(""),_c=0,Ni=.35,Ti=[0,0],document.querySelectorAll("nav button").forEach((t,n)=>t.classList.toggle("on",n===i)),K("h1").textContent=wc[i],K("#chapter").textContent=vo[i][0],K("#keys").textContent=["WASD to explore    Drag to look    Scroll to change time","WASD to walk    Drag to look    Click to fall","WASD move    Drag to look    Click wildlife    Space ability","WASD to move    Click a miniature to enter    Space talks or tows    Q changes size    Backspace returns","WASD to move    Drag to look    Space to rewind"][i],yo()&&(K("#keys").textContent="WASD   Move    Drag   Look    Space   Spread or fold wings    Shift   Surge    F   Face the next call    E   Interact"),hn?(Qn=Nd(i),Qn.runs??={},ly(i)):H1(i),K("#keys").textContent=K("#keys").textContent.replace(/ {3,}/g,`
`)+`
J   Journal
X   Expeditions`,i===2&&!hn&&(K("#keys").textContent+=`
E   Inhabit the highlighted animal
Wheel   Zoom
H   Return to human form
F   Face the trail
Shift   Sprint`+(Mt?`
C   Call herd`:`
T   Lost towns
B   Strike a shade`)),U1(),Xn(0),hn?((!au.leg||!_o.has("sky"+i))&&Gt(So[i].name,So[i].start,null,8,12),_o.add("sky"+i)):G1();let e=hn?"?chapter=sky":yo()?"":nt===4&&Ki&&!Mt?"?chapter=chambers":Mt?"?route="+Mt:"";try{location.protocol==="file:"?history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&")):document.body.dataset.start?history.replaceState(null,"","../"+["eons","falling-up","soulshift","worlds-within","afterlife"][i]+"/"+e):history.replaceState(null,"","?variant="+(i+1)+e.replace("?","&"))}catch{}}wc.forEach((i,e)=>{let t=document.createElement("button");t.innerHTML="<b>0"+(e+1)+"</b>"+i,t.onclick=()=>{Mt=0,Ei(e)},K("nav").append(t)});K("#reset").onclick=()=>Ei(nt);onkeydown=i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(lt){if(i.repeat)return;if(i.code==="Space"){i.preventDefault(),Id();return}if(i.code==="KeyR"){K("#rewatch").onclick();return}["Escape","Enter"].includes(i.code)&&(i.preventDefault(),vr());return}if(i.code==="Escape"&&(yi||li)){Ai();return}if(i.code==="Escape"&&!K("#options").hidden){Fs(!1);return}if(i.repeat&&["KeyX","KeyJ","Escape","Space"].includes(i.code)){i.preventDefault();return}if(i.code==="KeyX"&&!an&&!document.body.classList.contains("listening")){gu();return}if(i.code==="KeyJ"||i.code==="Escape"){i.code==="KeyJ"||!K("#book").hidden?_r():document.body.classList.contains("switching")?document.body.classList.remove("switching"):Fs(!0);return}if(!(!K("#book").hidden||!K("#options").hidden)&&!document.body.classList.contains("conversation")&&(nn[i.code]=!0,!i.repeat)){if(an){i.code==="Space"&&(i.preventDefault(),an.use()),i.code==="KeyQ"&&an.change(),i.code==="KeyR"&&an.retry(),i.key==="Backspace"&&(i.preventDefault(),an.leave(!1));return}if(document.body.classList.contains("listening")){i.code==="Space"?(i.preventDefault(),go?.()):ps?.(i.code);return}if(i.code==="KeyL")return Q1();if(i.code==="KeyE"&&!Eo()&&!Os){(yu()||Fi)?.fn();return}ps?.(i.code),i.code==="Space"&&(i.preventDefault(),go?.()),i.key==="Backspace"&&nt===3&&!hn&&(i.preventDefault(),go?.()),i.code==="KeyR"&&Ei(nt),/^[1-5]$/.test(i.key)&&(Mt=0,Ei(+i.key-1))}}};onkeyup=i=>nn[i.code]=!1;onblur=()=>{Object.keys(nn).forEach(i=>nn[i]=!1),Ti=[0,0],xa=!1,En=null,Ai()};qn.oncontextmenu=i=>i.preventDefault();qn.onpointerdown=i=>{if(!(an||lt||Os||document.body.classList.contains("conversation"))){if(yi||li){i.button===0?Od(i):i.button===2&&Ai();return}qn.setPointerCapture(i.pointerId),En={id:i.pointerId,x:i.clientX,y:i.clientY,moved:!1}}};qn.onpointermove=i=>{if(li){ma=i.clientX*2/innerWidth-1,ga=i.clientY*2/innerHeight-1;return}if(yi){ou(i.movementX,i.movementY);return}if(i.pointerType==="mouse"&&(ds={x:i.clientX,y:i.clientY}),!En||En.id!==i.pointerId)return;let e=i.clientX-En.x,t=i.clientY-En.y;!En.moved&&Math.hypot(e,t)<5||(En.moved=!0,ou(e,t),En.x=i.clientX,En.y=i.clientY)};qn.onpointerleave=()=>{ds=null,ma=ga=0};qn.onpointerup=i=>{if(yi||En?.id!==i.pointerId)return;let e=!En.moved&&i.button===0;En=null,e&&Od(i)};qn.onpointercancel=()=>En=null;onwheel=i=>{an||lt||!K("#book").hidden||Os||((nt===2||hn||yo())&&(Sc=vt(Sc*Math.exp(vt(i.deltaY,-150,150)*.0015),.62,2.6)),nt===0&&!Mt&&!hn&&(Bn.value=vt(+Bn.value+i.deltaY*.7,0,1e3)))};var yr=K("#pad");yr.onpointerdown=i=>{yr.setPointerCapture(i.pointerId),yr.onpointermove(i)};yr.onpointermove=i=>{if(i.buttons){let e=yr.getBoundingClientRect();Ti=[(i.clientX-e.x-e.width/2)/25,(i.clientY-e.y-e.height/2)/25]}};yr.onpointerup=yr.onpointercancel=()=>Ti=[0,0];function Vd(i){let e=ln(.06,i*.001-ft);ft=i*.001,To.value=ft,vu.frame(ft,ft-Ec<15||Object.values(nn).some(Boolean)||Ti.some(Boolean),document.hasFocus()&&!document.hidden&&!lt&&K("#book").hidden&&K("#options").hidden&&!document.body.classList.contains("switching")),lt?(lt.stage||_u?.(gt+lt.t),fu(e)):K("#book").hidden&&K("#options").hidden&&!document.body.classList.contains("switching")&&!document.hidden&&(an||ey(e),gt+=e,Xn(e)),qt.position.copy(Se.position),qt.material.uniforms.time.value=ft,Se.updateMatrixWorld(),!lt&&!an&&K("#book").hidden&&yu(),_c-=e,K("#toast").style.opacity=_c>0?1:0,Ni=dt(0,Ni-e*1.6),K("#veil").style.opacity=Ni,Ls&&!lt&&ft>yd&&(yd=ft+1.8,Ye([0,7,12,16,19,24][Math.floor(ve(0,6))],5)),N1(),requestAnimationFrame(Vd)}Mt=Number(new URLSearchParams(location.search).get("route"));Ki=new URLSearchParams(location.search).get("chapter")==="chambers";hn=!Mt&&new URLSearchParams(location.search).get("chapter")==="sky";(!Number.isInteger(Mt)||Mt<1||Mt>144)&&(Mt=0);Ei(vt(parseInt(new URLSearchParams(location.search).get("variant"))||Number(document.body.dataset.start)||1,1,5)-1);requestAnimationFrame(Vd);})();
